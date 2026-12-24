import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Section, SectionHeading } from '@/components/home/sections/ui';
import { HelpFinalCta, HelpHeader, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { EVENT_POSTS } from '@/data/events-content';

const PATH = '/events';
const TITLE = 'Ramadan and Eid Umrah Transport Guides | Ahsas Cab';
const DESCRIPTION = 'Seasonal Umrah transport guides for Makkah and Madinah: Ramadan, the last ten nights and Eid ul Fitr, with expected dates and fixed fares.';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I am planning Umrah for a busy season. Dates: , people: , hotels: ');

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({ title: TITLE, description: DESCRIPTION, canonicalUrl: PATH });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function EventsIndexPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Ramadan and Eid Umrah Transport Guides" crumb="Events" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    The busiest weeks of the Umrah year need their own plan. These guides cover the expected dates, the best hours to travel,
                    road closures near the Haram and how to get to the airport on time. For problems on any day of the year, see our{' '}
                    <Link href="/help" className={link}>help guides</Link>.
                </p>
            </HelpHeader>
            <Section tone="muted">
                <SectionHeading title="Season Guides" />
                <ul className="grid gap-5 md:grid-cols-3">
                    {EVENT_POSTS.map((p) => (
                        <li key={p.href}>
                            <Link href={p.href} className="block h-full rounded-[15px] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md">
                                <h3 className="font-playfair text-xl font-bold text-slate-900">{p.title}</h3>
                                <p className={`mt-2 ${prose}`}>{p.summary}</p>
                                <span className="mt-3 inline-block font-semibold text-amber-700">Read the guide</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Section>
            <HelpFinalCta
                title="Coming in Ramadan or for Eid?"
                text={`Send your dates, hotels and group size on WhatsApp or call ${BUSINESS_PHONE.display}. Fixed fares for every ride, and payment only after each ride.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
