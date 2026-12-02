// Shared building blocks for long-form service pages (ziyarat, airport transfers).
import { ChevronDown, MessageCircle, Phone, Star } from 'lucide-react';
import { BUSINESS_ADDRESS, BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_MAP_URL, BUSINESS_PHONE, BUSINESS_SOCIAL } from '@/lib/contact';
import { REVIEWS } from '@/data/home-content';
import { cn } from '@/lib/utils';

export interface FaqItem {
    question: string;
    answer: string;
}

export function WhatsAppButton({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                'inline-flex items-center justify-center gap-2 rounded-[15px] bg-primary px-6 py-3.5 font-bold text-secondary hover:brightness-110 transition',
                className
            )}
        >
            <MessageCircle className="h-5 w-5" aria-hidden />
            {children}
        </a>
    );
}

export function CallButton({ className }: { className?: string }) {
    return (
        <a
            href={BUSINESS_PHONE.href}
            className={cn(
                'inline-flex items-center justify-center gap-2 rounded-[15px] border border-white/30 px-6 py-3.5 font-bold text-white hover:bg-white/10 transition-colors',
                className
            )}
        >
            <Phone className="h-5 w-5" aria-hidden />
            Call {BUSINESS_PHONE.display}
        </a>
    );
}

export function CtaBox({ href, button, children }: { href: string; button: string; children: React.ReactNode }) {
    return (
        <div className="mt-10 flex flex-col gap-4 rounded-[15px] bg-secondary p-6 text-slate-200 md:flex-row md:items-center md:justify-between md:p-8">
            <p className="max-w-2xl leading-relaxed">{children}</p>
            <WhatsAppButton href={href} className="shrink-0">{button}</WhatsAppButton>
        </div>
    );
}

export function NumberedList({ items }: { items: React.ReactNode[] }) {
    return (
        <ol className="space-y-3">
            {items.map((item, i) => (
                <li key={i} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white">{i + 1}</span>
                    <span className="pt-0.5 leading-relaxed text-slate-700">{item}</span>
                </li>
            ))}
        </ol>
    );
}

/** "On this page" jump links shown under the hero. */
export function PageToc({ items }: { items: { id: string; label: string }[] }) {
    return (
        <nav aria-label="On this page" className="border-b border-slate-200 bg-white">
            <div className="container mx-auto max-w-6xl px-4">
                <ul className="flex gap-2 overflow-x-auto py-3 text-sm [scrollbar-width:none]">
                    {items.map((t) => (
                        <li key={t.id} className="shrink-0">
                            <a href={`#${t.id}`} className="inline-block rounded-full border border-slate-200 px-3.5 py-1.5 font-medium text-slate-700 hover:border-primary hover:text-secondary">
                                {t.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

/** Accordion FAQ built on <details>, so it needs no client JavaScript. */
export function FaqList({ items }: { items: FaqItem[] }) {
    return (
        <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-[15px] border border-slate-200 bg-white">
            {items.map((f) => (
                <details key={f.question} className="group px-5 md:px-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold text-secondary [&::-webkit-details-marker]:hidden">
                        <h3 className="text-base md:text-lg">{f.question}</h3>
                        <ChevronDown className="h-5 w-5 shrink-0 text-amber-600 transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="pb-5 leading-relaxed text-slate-700">{f.answer}</p>
                </details>
            ))}
        </div>
    );
}

export function faqPageSchema(items: FaqItem[], id: string) {
    return {
        '@type': 'FAQPage',
        '@id': id,
        mainEntity: items.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
    };
}

/** Real Google reviews from the homepage data. */
export function ReviewCards() {
    return (
        <div className="grid gap-5 md:grid-cols-3">
            {REVIEWS.map((r) => (
                <div key={r.author} className="rounded-[15px] border border-slate-200 bg-white p-6 md:p-7 shadow-sm">
                    <div className="mb-3 flex gap-0.5 text-amber-500" aria-label="5 stars">
                        {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" aria-hidden />)}
                    </div>
                    <blockquote className="leading-relaxed text-slate-700">&ldquo;{r.quote}&rdquo;</blockquote>
                    <p className="mt-3 text-sm font-semibold text-secondary">{r.author}, {r.year}</p>
                </div>
            ))}
        </div>
    );
}

/** Name, address, phone and hours, the same everywhere they appear. */
export function BusinessDetails() {
    const rows: { label: string; value: React.ReactNode }[] = [
        { label: 'Business name', value: <>Ahsas Cab <span lang="ar" dir="rtl">(احساس الرحلات)</span></> },
        {
            label: 'Office',
            value: (
                <a href={BUSINESS_MAP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-amber-700 hover:underline underline-offset-4">
                    {BUSINESS_ADDRESS_LINE} (Plus code {BUSINESS_ADDRESS.plusCode})
                </a>
            ),
        },
        { label: 'Phone and WhatsApp', value: <a href={BUSINESS_PHONE.href} className="hover:text-amber-700 hover:underline underline-offset-4">{BUSINESS_PHONE.display}</a> },
        { label: 'Email', value: <a href={`mailto:${BUSINESS_EMAIL}`} className="hover:text-amber-700 hover:underline underline-offset-4">{BUSINESS_EMAIL}</a> },
        { label: 'Office hours', value: 'Daily, 9 AM to 10 PM (bookings 24/7 on WhatsApp)' },
        {
            label: 'Follow us',
            value: (
                <span className="flex flex-wrap gap-3">
                    <a href={BUSINESS_SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-amber-700 hover:underline underline-offset-4">Facebook</a>
                    <a href={BUSINESS_SOCIAL.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-amber-700 hover:underline underline-offset-4">YouTube</a>
                </span>
            ),
        },
    ];
    return (
        <dl className="divide-y divide-slate-200 rounded-[15px] border border-slate-200 bg-white px-5 md:px-6">
            {rows.map((r) => (
                <div key={r.label} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold text-slate-500">{r.label}</dt>
                    <dd className="text-slate-800">{r.value}</dd>
                </div>
            ))}
        </dl>
    );
}

/** A short question and answer shown inline under a section. */
export function QA({ q, children }: { q: string; children: React.ReactNode }) {
    return (
        <div className="rounded-[15px] bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="mb-1 font-bold text-secondary">{q}</p>
            <p className="leading-relaxed text-slate-700">{children}</p>
        </div>
    );
}
