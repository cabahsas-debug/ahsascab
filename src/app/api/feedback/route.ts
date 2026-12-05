import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';
import { escapeHtml } from '@/lib/html';
import { rateLimit } from '@/lib/rate-limit';
import { FeedbackSchema, feedbackSummary } from '@/lib/feedback';

export async function POST(request: Request) {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (!rateLimit(`feedback:${ip}`, { interval: 10 * 60 * 1000, limit: 5 }).success) {
        return NextResponse.json({ success: false, message: 'Too many messages. Please try again later or use WhatsApp.' }, { status: 429 });
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ success: false, message: 'Invalid request' }, { status: 400 });
    }

    const parsed = FeedbackSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ success: false, message: 'Please check the form and try again.' }, { status: 400 });
    }

    // Honeypot filled: pretend success so bots learn nothing.
    if (parsed.data.website) return NextResponse.json({ success: true, emailSent: true });

    const owner = process.env.EMAIL_USER;
    if (!owner) return NextResponse.json({ success: true, emailSent: false });

    const rows = feedbackSummary(parsed.data)
        .map((line) => {
            const [label, ...rest] = line.split(': ');
            return `<tr><td style="padding:4px 12px 4px 0;font-weight:bold;vertical-align:top">${escapeHtml(label)}</td><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(rest.join(': '))}</td></tr>`;
        })
        .join('');

    const emailSent = await sendEmail({
        to: owner,
        subject: `New ride feedback${parsed.data.route ? ` - ${parsed.data.route}` : ''}`,
        html: `<h1>New feedback from ahsascab.com/feedback</h1><table>${rows}</table>`,
    });

    return NextResponse.json({ success: true, emailSent });
}
