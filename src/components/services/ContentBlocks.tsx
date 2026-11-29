// Shared building blocks for long-form service pages (ziyarat, airport transfers).
import { ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_PHONE } from '@/lib/contact';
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
