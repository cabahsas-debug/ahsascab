import Link from 'next/link';
import type { ReactNode } from 'react';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { DataTable, Section, SectionHeading } from '@/components/home/sections/ui';
import { CallButton, WhatsAppButton } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { DRIVERS } from '@/data/home-content';

export const helpLink = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
export const helpProse = 'leading-relaxed text-slate-700';

/** Light page header for help posts. Breadcrumb JSON-LD is off: help posts carry no structured data. */
export function HelpHeader({ title, crumb, whatsapp, children }: { title: string; crumb: string; whatsapp: string; children: ReactNode }) {
    return (
        <Section className="pt-28 md:pt-32">
            <Breadcrumbs overrideLastItem={crumb} hideJsonLd />
            <h1 className="mt-4 max-w-4xl font-playfair text-3xl font-bold text-slate-900 md:text-5xl">{title}</h1>
            <div className="mt-6 max-w-3xl space-y-4">{children}</div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton href={whatsapp}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                <CallButton />
            </div>
        </Section>
    );
}

/** Author and date line for blog guides. */
export function PostedBy({ author, iso, label }: { author: string; iso: string; label: string }) {
    return (
        <p className="text-sm font-semibold text-slate-600">
            Posted by {author} · <time dateTime={iso}>{label}</time>
        </p>
    );
}

export function ShortAnswer({ children }: { children: ReactNode }) {
    return (
        <div className="rounded-[15px] bg-amber-50 p-5 ring-1 ring-amber-200">
            <p className="font-semibold text-slate-900">Short answer</p>
            <p className={`mt-1 ${helpProse}`}>{children}</p>
        </div>
    );
}

/** Copyable WhatsApp template with a button that opens it prefilled. */
export function MessageTemplate({ text, href }: { text: string; href: string }) {
    return (
        <div>
            <blockquote className="rounded-[15px] bg-white p-4 text-slate-800 ring-1 ring-slate-200">{text}</blockquote>
            <a href={href} target="_blank" rel="noopener noreferrer" className={`mt-3 inline-block ${helpLink}`}>Open this message in WhatsApp</a>
        </div>
    );
}

export function FareTable({ caption, headers, rows }: { caption: string; headers: string[]; rows: { car: string; href: string; cells: string[] }[] }) {
    return (
        <DataTable
            caption={caption}
            headers={headers}
            rows={rows.map((r) => [<Link key={r.car} href={r.href} className={helpLink}>{r.car}</Link>, ...r.cells])}
            stickyFirstColumn
        />
    );
}

export function RelatedLinks({ items }: { items: { label: string; href: string }[] }) {
    return (
        <Section>
            <SectionHeading title="Related Pages" />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((r) => (
                    <li key={r.href}>
                        <Link href={r.href} className={`block rounded-[15px] bg-white p-4 shadow-sm ring-1 ring-slate-200 ${helpLink}`}>{r.label}</Link>
                    </li>
                ))}
            </ul>
        </Section>
    );
}

export function HelpFinalCta({ title, text, whatsapp }: { title: string; text: string; whatsapp: string }) {
    return (
        <Section tone="navy" className="text-center">
            <SectionHeading dark center title={title} intro={text} />
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton href={whatsapp} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                <CallButton className="px-8 py-4 text-lg" />
            </div>
        </Section>
    );
}

/** Business facts table shown at the end of some guides. */
export function AboutAhsasCab() {
    const rows = [
        ['Business', 'Ahsas Cab (Ahsas Alrihlat), Umrah taxi and transfer service'],
        ['Office', BUSINESS_ADDRESS_LINE],
        ['Serving pilgrims since', '2015'],
        ['Drivers', `${DRIVERS.slice(0, -1).join(', ')} and ${DRIVERS[DRIVERS.length - 1]}`],
        ['Languages', 'Urdu, Arabic and English'],
        ['Contact', `WhatsApp and phone ${BUSINESS_PHONE.display}; WhatsApp 24 hours, office 9 am to 10 pm; ${BUSINESS_EMAIL}`],
    ];
    return (
        <Section tone="muted">
            <SectionHeading title="About Ahsas Cab" />
            <DataTable caption="About Ahsas Cab" headers={['Detail', 'Ahsas Cab']} rows={rows} stickyFirstColumn />
        </Section>
    );
}
