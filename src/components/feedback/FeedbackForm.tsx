'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { CHOICE_QUESTIONS, FEEDBACK_ROUTES, FeedbackSchema, STAR_QUESTIONS, feedbackSummary, type Feedback } from '@/lib/feedback';
import { getWhatsAppLink } from '@/lib/whatsapp';

type Status = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'error';

const input = 'w-full rounded-[15px] border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/30';
const label = 'mb-1 block text-sm font-semibold text-slate-800';

export default function FeedbackForm() {
    const [status, setStatus] = useState<Status>('idle');
    const [error, setError] = useState('');
    const [ratings, setRatings] = useState<Record<string, number>>({});
    const [choices, setChoices] = useState<Record<string, string>>({});
    const [fallback, setFallback] = useState('');

    async function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const text = (k: string) => String(form.get(k) ?? '');
        const data = {
            name: text('name'),
            contact: text('contact'),
            date: text('date'),
            route: text('route'),
            driver: text('driver'),
            message: text('message'),
            website: text('website'),
            ...ratings,
            ...choices,
        };
        const parsed = FeedbackSchema.safeParse(data);
        if (!parsed.success) {
            setError(parsed.error.issues.find((i) => i.path[0] === 'message') ? 'Please write a few words in your message.' : 'Please check the form and try again.');
            setStatus('error');
            return;
        }
        const waLink = getWhatsAppLink(['Assalamu alaikum, my ride feedback:', ...feedbackSummary(parsed.data as Feedback)].join('\n'));
        setFallback(waLink);
        setStatus('sending');
        setError('');
        try {
            const res = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(parsed.data) });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) {
                setError(json.message || 'We could not send your feedback.');
                setStatus('error');
                return;
            }
            setStatus(json.emailSent ? 'sent' : 'whatsapp');
        } catch {
            setError('We could not send your feedback.');
            setStatus('error');
        }
    }

    if (status === 'sent' || status === 'whatsapp') {
        return (
            <div className="rounded-[15px] bg-emerald-50 p-6 ring-1 ring-emerald-200" role="status">
                <p className="font-playfair text-2xl font-bold text-slate-900">JazakAllah khair</p>
                <p className="mt-2 leading-relaxed text-slate-700">
                    {status === 'sent'
                        ? 'Your feedback has reached our team. If you left a phone number or email, we usually reply within 24 hours.'
                        : 'Please tap the button below to send your feedback to our team on WhatsApp, so it reaches us straight away.'}
                </p>
                <a href={fallback} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-[15px] bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700">
                    {status === 'sent' ? 'Also send photos on WhatsApp' : 'Send on WhatsApp'}
                </a>
            </div>
        );
    }

    return (
        <form onSubmit={onSubmit} className="space-y-6 rounded-[15px] bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-8" noValidate>
            <div className="grid gap-4 md:grid-cols-2">
                <div>
                    <label htmlFor="fb-name" className={label}>Your name (optional)</label>
                    <input id="fb-name" name="name" maxLength={100} autoComplete="name" className={input} />
                </div>
                <div>
                    <label htmlFor="fb-contact" className={label}>Phone or email (optional, for a reply)</label>
                    <input id="fb-contact" name="contact" maxLength={254} autoComplete="email" className={input} />
                </div>
                <div>
                    <label htmlFor="fb-date" className={label}>Date of your ride</label>
                    <input id="fb-date" name="date" type="date" className={input} />
                </div>
                <div>
                    <label htmlFor="fb-route" className={label}>Route</label>
                    <select id="fb-route" name="route" className={input} defaultValue="">
                        <option value="">Choose a route</option>
                        {FEEDBACK_ROUTES.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                </div>
                <div className="md:col-span-2">
                    <label htmlFor="fb-driver" className={label}>Driver&apos;s name, if you remember it</label>
                    <input id="fb-driver" name="driver" maxLength={60} className={input} />
                </div>
            </div>

            <div className="space-y-4">
                {STAR_QUESTIONS.map((q) => (
                    <fieldset key={q.key}>
                        <legend className={label}>{q.label}</legend>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((n) => {
                                const on = (ratings[q.key] ?? 0) >= n;
                                return (
                                    <button
                                        key={n}
                                        type="button"
                                        aria-label={`${n} star${n > 1 ? 's' : ''}`}
                                        aria-pressed={ratings[q.key] === n}
                                        onClick={() => setRatings((r) => ({ ...r, [q.key]: n }))}
                                        className={`h-11 w-11 rounded-full text-2xl leading-none transition-colors ${on ? 'text-amber-500' : 'text-slate-300 hover:text-amber-300'}`}
                                    >
                                        ★
                                    </button>
                                );
                            })}
                        </div>
                    </fieldset>
                ))}
                {CHOICE_QUESTIONS.map((q) => (
                    <fieldset key={q.key}>
                        <legend className={label}>{q.label}</legend>
                        <div className="flex flex-wrap gap-2">
                            {q.options.map((o) => (
                                <button
                                    key={o}
                                    type="button"
                                    aria-pressed={choices[q.key] === o}
                                    onClick={() => setChoices((c) => ({ ...c, [q.key]: o }))}
                                    className={`rounded-[15px] px-4 py-2 text-sm font-semibold ring-1 transition-colors ${choices[q.key] === o ? 'bg-secondary text-white ring-secondary' : 'bg-white text-slate-700 ring-slate-300 hover:ring-amber-600'}`}
                                >
                                    {o}
                                </button>
                            ))}
                        </div>
                    </fieldset>
                ))}
            </div>

            <div>
                <label htmlFor="fb-message" className={label}>Anything else you want to tell us?</label>
                <textarea id="fb-message" name="message" rows={5} maxLength={3000} required className={input} />
                <p className="mt-1 text-xs text-slate-500">Photos help. Send them on WhatsApp after you submit this form.</p>
            </div>

            {/* Honeypot, hidden from people */}
            <div className="hidden" aria-hidden="true">
                <label htmlFor="fb-website">Website</label>
                <input id="fb-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            {status === 'error' && (
                <p className="text-sm font-semibold text-red-700" role="alert">
                    {error}{' '}
                    {fallback && <a href={fallback} target="_blank" rel="noopener noreferrer" className="underline">Send it on WhatsApp instead.</a>}
                </p>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button type="submit" disabled={status === 'sending'} className="whitespace-nowrap rounded-[15px] bg-secondary px-6 py-3 font-bold text-white hover:bg-slate-800 disabled:opacity-60">
                    {status === 'sending' ? 'Sending...' : 'Send feedback'}
                </button>
                <p className="text-xs text-slate-500">
                    We use your feedback only to improve our service. See our <Link href="/privacy" className="underline">Privacy Policy</Link>.
                </p>
            </div>
        </form>
    );
}
