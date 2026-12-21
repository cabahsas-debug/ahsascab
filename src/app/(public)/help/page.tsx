import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Section, SectionHeading } from '@/components/home/sections/ui';
import { HelpFinalCta, HelpHeader, helpProse as prose } from '@/components/help/HelpParts';
import { BUSINESS_PHONE } from '@/lib/contact';
import { HELP_POSTS } from '@/data/help-content';

const PATH = '/help';
const TITLE = 'Umrah Taxi Help: Delays, Meeting Points | Ahsas Cab';
const DESCRIPTION = 'Help for pilgrims using Ahsas Cab: delayed flights, finding your driver at Jeddah or Madinah Airport, and what to do when plans change.';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I need help with my ride: ');

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({ title: TITLE, description: DESCRIPTION, canonicalUrl: PATH });
    return {
        ...meta,
        title: { absolute: TITLE },
        openGraph: { ...meta.openGraph, title: TITLE },
        twitter: { ...meta.twitter, title: TITLE },
    };
}

export default function HelpIndexPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Help for Your Umrah Ride" crumb="Help" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    Short guides for the problems pilgrims ask us about most, from late flights to finding your driver in a busy arrivals hall.
                    If something is wrong right now, message us on WhatsApp and our team answers around the clock.
                </p>
            </HelpHeader>
            <Section tone="muted">
                <SectionHeading title="Help Guides" />
                <ul className="grid gap-5 md:grid-cols-2">
                    {HELP_POSTS.map((p) => (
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
                title="Need Help Right Now?"
                text={`WhatsApp or call ${BUSINESS_PHONE.display}. WhatsApp is answered 24/7, and our office in Al Jamiah, Makkah is open 9 am to 10 pm.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
