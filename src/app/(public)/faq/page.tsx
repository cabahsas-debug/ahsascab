import type { Metadata } from 'next';
import Link from 'next/link';
import { Fragment } from 'react';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { DataTable, Section, SectionHeading } from '@/components/home/sections/ui';
import { CtaBox } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, HelpFinalCta, HelpHeader, MessageTemplate, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import {
    DISTANCES, FAQ_COUNT, FAQ_PATH, FAQ_UPDATED, FARE_TABLE_CARS, HOURLY_FROM, HUB_TOPICS, QUICK_ANSWERS, STATION_RIDE, fareTableRows, type HubLink,
} from '@/data/faq-hub';

const TITLE = 'Umrah Taxi FAQ: 100 Answers | Ahsas Cab Makkah';
const DESCRIPTION = `100 answers on Umrah taxi fares, Jeddah Airport, Makkah to Madinah, Ihram, Nusuk, visas, luggage and families. Ask on WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I have a question: ');
const MESSAGE = 'Assalamu alaikum. I have a question about (your question). Travel date (date), (number) people, (number) bags.';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Umrah taxi FAQ', 'Jeddah Airport to Makkah taxi questions', 'Makkah to Madinah taxi fare', 'Umrah transport questions', 'Ahsas Cab FAQ'],
        canonicalUrl: FAQ_PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

function LinkList({ items }: { items: HubLink[] }) {
    return (
        <>
            {items.map((l, i) => (
                <Fragment key={l.href}>
                    {i > 0 && (i === items.length - 1 ? ' and ' : ', ')}
                    <Link href={l.href} className={link}>{l.label}</Link>
                </Fragment>
            ))}
        </>
    );
}

// Question numbers run 1 to 100 across all topics.
const starts = HUB_TOPICS.reduce<number[]>((acc, t, i) => [...acc, i === 0 ? 1 : acc[i - 1] + HUB_TOPICS[i - 1].faqs.length], []);

export default function FaqHubPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={`Ahsas Cab FAQ Hub: ${FAQ_COUNT} Answers on Umrah Taxi, Fares, Airports and Travel`} crumb="FAQ" whatsapp={WHATSAPP}>
                <p className="text-sm font-semibold text-slate-600">
                    Last updated: <time dateTime={FAQ_UPDATED.iso}>{FAQ_UPDATED.label}</time>
                </p>
                <p className={`text-base md:text-lg ${prose}`}>
                    This page answers {FAQ_COUNT} questions pilgrims commonly ask before and during Umrah: how to book, what each ride costs,
                    what happens at Jeddah Airport, how to get between Makkah and Madinah, Ihram and Nusuk, visas and seasons, luggage, families
                    and elders, and our cars and drivers. Each answer is short and direct, with a link to the full guide when you need more.
                </p>
                <p className={prose}>
                    <strong>Quick contacts:</strong> WhatsApp and phone {BUSINESS_PHONE.display}. WhatsApp 24 hours, reply in under 5 minutes;
                    office 9 am to 10 pm. Email <a href={`mailto:${BUSINESS_EMAIL}`} className={link}>{BUSINESS_EMAIL}</a>.
                </p>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, serving pilgrims since 2015. Fares are from our own rate list.
                </p>
            </HelpHeader>

            {/* Topic jump links */}
            <Section tone="muted">
                <SectionHeading title="Jump to a Topic" />
                <nav aria-label="FAQ topics">
                    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {HUB_TOPICS.map((t, i) => (
                            <li key={t.id}>
                                <a href={`#${t.id}`} className="flex items-center justify-between gap-3 rounded-[15px] bg-white p-4 shadow-sm ring-1 ring-slate-200 hover:ring-amber-300">
                                    <span className="font-semibold text-slate-900">{i + 1}. {t.title}</span>
                                    <span className="shrink-0 text-sm text-slate-600">Q{starts[i]} to {starts[i] + t.faqs.length - 1}</span>
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>
            </Section>

            <Section>
                <SectionHeading title="The 10 Quickest Answers" />
                <DataTable caption="The 10 quickest answers" headers={['Question', 'Short answer']} rows={QUICK_ANSWERS} stickyFirstColumn />
            </Section>

            <Section tone="muted">
                <SectionHeading title="All Fares at a Glance" intro="One price for the whole car, one way. Source: Ahsas Cab rate list." />
                <DataTable caption="All Ahsas Cab fares per car" headers={['Route', ...FARE_TABLE_CARS.map(([label]) => label)]} rows={fareTableRows()} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>
                    Hourly hire from SAR {HOURLY_FROM}. Makkah hotel to Haramain station: Camry SAR {STATION_RIDE}. Pay after the ride, no deposit,
                    no cancellation charge.
                </p>
            </Section>

            <Section>
                <SectionHeading title="Distances and Times" />
                <DataTable caption="Distances and driving times" headers={['From and to', 'Distance', 'Time by car']} rows={DISTANCES} stickyFirstColumn />
                <div className="mt-8 max-w-3xl">
                    <h3 className="font-playfair text-xl font-bold text-slate-900">How We Keep These Answers Accurate</h3>
                    <p className={`mt-2 ${prose}`}>
                        Fares come from our own rate list. Rules on visas, Nusuk, the Miqat and the Umrah season are checked against the Ministry
                        of Hajj and Umrah, the Pilgrim Experience Program, Saudi Gazette and other official sources, and reviewed every few months.
                        Where a rule depends on your airline or a moon sighting, the answer says so.
                    </p>
                </div>
            </Section>

            {HUB_TOPICS.map((topic, ti) => (
                <Section key={topic.id} id={topic.id} tone={ti % 2 === 0 ? 'muted' : undefined} className="scroll-mt-24">
                    <SectionHeading title={`${ti + 1}. ${topic.title}`} />
                    <div className="grid gap-5 md:grid-cols-2">
                        {topic.faqs.map((f, fi) => (
                            <article key={f.q} className="rounded-[15px] bg-white p-5 shadow-sm ring-1 ring-slate-200">
                                <h3 className="font-bold text-slate-900">{starts[ti] + fi}. {f.q}</h3>
                                <p className={`mt-2 ${prose}`}>
                                    {f.a}
                                    {f.see && (
                                        <>
                                            {' '}See <LinkList items={f.see} />.
                                        </>
                                    )}
                                </p>
                            </article>
                        ))}
                    </div>
                    {topic.more && (
                        <p className={`mt-6 ${prose}`}>
                            More: <LinkList items={topic.more} />.
                        </p>
                    )}
                </Section>
            ))}

            <Section>
                <SectionHeading title="Still Have a Question?" />
                <CtaBox href={WHATSAPP} button="Ask on WhatsApp">
                    Send it on WhatsApp at {BUSINESS_PHONE.display}, 24 hours a day, or call from 9 am to 10 pm. We reply in under 5 minutes.
                    Pay after the ride, no deposit, no cancellation charge.
                </CtaBox>
                <div className="mt-8 max-w-3xl">
                    <h3 className="font-playfair text-xl font-bold text-slate-900">Copy This WhatsApp Message</h3>
                    <div className="mt-3">
                        <MessageTemplate text={MESSAGE} href={getWhatsAppLink(MESSAGE)} />
                    </div>
                </div>
            </Section>

            <AboutAhsasCab />

            <HelpFinalCta
                title="Ask Us Anything About Your Umrah Rides"
                text={`WhatsApp or call ${BUSINESS_PHONE.display}. Fixed fares per car, paid after the ride.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
