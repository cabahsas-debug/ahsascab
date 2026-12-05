import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CallButton, CtaBox, FaqList, PageToc, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import {
    ARRIVAL_DAY, AT_A_GLANCE, BEHIND_THE_SCENES, DEPARTURE_DAY, FARE_TABLE, MEETING_POINTS, PLAN_CHANGES, PROCESS_FAQS, RELATED, SAMPLE_MESSAGE,
    STEPS, WHAT_TO_SEND, WORRIES,
} from '@/data/process-content';

const PATH = '/our-process';
const TITLE = 'How Ahsas Cab Works | Book in 5 Minutes, Pay Later';
const DESCRIPTION = `See how an Ahsas Cab ride works: one WhatsApp message, a fixed fare in 5 minutes, a named driver, and payment after the ride. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I want to book a ride. Route: , date: , time or flight number: , passengers: , bags: ');
const SAMPLE_LINK = getWhatsAppLink(SAMPLE_MESSAGE);

const TOC = [
    { id: 'steps', label: 'The 8 steps' },
    { id: 'what-to-send', label: 'What to send' },
    { id: 'on-the-day', label: 'On the day' },
    { id: 'changes', label: 'When plans change' },
    { id: 'groups', label: 'Groups' },
    { id: 'faq', label: 'FAQ' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({ title: TITLE, description: DESCRIPTION, canonicalUrl: PATH, image: '/images/real/gmc-yukon-boot-suitcases.webp' });
    return {
        ...meta,
        title: { absolute: TITLE },
        openGraph: { ...meta.openGraph, title: TITLE },
        twitter: { ...meta.twitter, title: TITLE },
    };
}

function schema() {
    const baseUrl = getBaseUrl();
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'HowTo',
                '@id': `${baseUrl}${PATH}#howto`,
                name: 'How to book and ride with Ahsas Cab',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                totalTime: 'PT5M',
                provider: { '@id': businessSchemaId(baseUrl) },
                step: STEPS.map((s, i) => ({
                    '@type': 'HowToStep',
                    position: i + 1,
                    name: s.name,
                    text: [s.text, ...(s.points ?? [])].join(' '),
                    url: `${baseUrl}${PATH}#step-${i + 1}`,
                })),
            },
            faqPageSchema(PROCESS_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

const WhatsAppLink = () => (
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={link}>{BUSINESS_PHONE.display}</a>
);

export default function OurProcessPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            {/* Header */}
            <Section className="pt-28 md:pt-32">
                <Breadcrumbs overrideLastItem="Our Process" />
                <h1 className="mt-4 max-w-4xl font-playfair text-3xl font-bold text-slate-900 md:text-5xl">
                    Our Process: How Your Ahsas Cab Ride Works, From First Message to Drop Off
                </h1>
                <div className="mt-6 grid gap-10 lg:grid-cols-2">
                    <div>
                        <p className={`text-base md:text-lg ${prose}`}>
                            Since 2015, our team in Al Jamiah, Makkah has moved pilgrims between Jeddah, Makkah and Madinah with one simple
                            promise: you know the price, the driver and the plan before you travel. This page shows exactly what happens at
                            each step, so nothing about your ride is a surprise.
                        </p>
                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                            <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                            <CallButton />
                        </div>
                    </div>
                    <div>
                        <SectionHeading title="At a Glance" />
                        <DataTable caption="Our process at a glance" headers={['Topic', 'What to expect']} rows={AT_A_GLANCE} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            <PageToc items={TOC} />

            {/* Steps */}
            <Section id="steps" tone="muted">
                <SectionHeading title="The 8 Steps of Every Ahsas Cab Ride" />
                <ol className="grid gap-5 md:grid-cols-2">
                    {STEPS.map((s, i) => (
                        <li key={s.name} id={`step-${i + 1}`} className="scroll-mt-24 rounded-[15px] bg-white p-6 shadow-sm ring-1 ring-slate-200">
                            <p className="text-sm font-bold uppercase tracking-wide text-amber-700">Step {i + 1}</p>
                            <h3 className="mt-1 font-playfair text-xl font-bold text-slate-900">{s.name}</h3>
                            <p className={`mt-2 ${prose}`}>{s.text}</p>
                            {s.points && <div className="mt-3"><CheckList items={s.points} /></div>}
                        </li>
                    ))}
                </ol>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-[15px] ring-1 ring-slate-200">
                        <Image src="/images/real/camry-hotel-entrance-night.webp" alt="Ahsas Cab Toyota Camry waiting at a hotel entrance for pickup" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                    </figure>
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-[15px] ring-1 ring-slate-200">
                        <Image src="/images/real/gmc-yukon-boot-suitcases.webp" alt="Suitcases loaded in the boot of an Ahsas Cab GMC Yukon outside a hotel" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                    </figure>
                </div>
            </Section>

            {/* What to send */}
            <Section id="what-to-send">
                <SectionHeading title="What to Send Us When You Book" />
                <DataTable caption="What to send us when you book" headers={['Your trip', 'What we need']} rows={WHAT_TO_SEND} stickyFirstColumn />
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>A Booking Message That Gets a Fare in Minutes</SubHeading>
                        <p className={`mb-3 ${prose}`}>Copy this, fill in your details and send it on WhatsApp:</p>
                        <blockquote className="rounded-[15px] bg-slate-50 p-5 text-slate-800 ring-1 ring-slate-200">{SAMPLE_MESSAGE}</blockquote>
                        <p className={`mt-3 ${prose}`}>
                            With every detail in one message, we can reply with the right car and fare at once, without back and forth.{' '}
                            <a href={SAMPLE_LINK} target="_blank" rel="noopener noreferrer" className={link}>Open this message in WhatsApp</a>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Fixed Fares at Step 2, for Example</SubHeading>
                        <DataTable caption="Example fixed fares per car" headers={['Route', 'Camry', 'Staria', 'Hiace']} rows={FARE_TABLE} stickyFirstColumn />
                        <p className="mt-3 text-sm text-slate-500">
                            Fares per car from the Ahsas Cab rate list. See all of them on our{' '}
                            <Link href="/routes" className={link}>routes and fares</Link> page.
                        </p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>Where We Meet You at Step 6</SubHeading>
                    <DataTable caption="Where we meet you" headers={['Place', 'Meeting point']} rows={MEETING_POINTS} stickyFirstColumn />
                </div>
            </Section>

            {/* On the day */}
            <Section id="on-the-day" tone="muted">
                <SectionHeading title="How the Process Runs on the Day" />
                <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Airport Arrival at Jeddah, Landing at 02:00</SubHeading>
                        <DataTable caption="Airport arrival timeline" headers={['When', 'What happens']} rows={ARRIVAL_DAY} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>Hotel to Jeddah Airport, Flight at 16:00</SubHeading>
                        <DataTable caption="Hotel to airport timeline" headers={['When', 'What happens']} rows={DEPARTURE_DAY} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>On Friday we move the pickup earlier, because roads near the Haram close before Jumuah.</p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>Behind the Scenes</SubHeading>
                    <CheckList items={BEHIND_THE_SCENES} />
                    <p className={`mt-3 ${prose}`}>
                        You can check your booking status any time on our <Link href="/track-booking" className={link}>track booking</Link> page.
                    </p>
                </div>
            </Section>

            {/* Changes */}
            <Section id="changes">
                <SectionHeading title="When Plans Change" />
                <DataTable caption="What we do when plans change" headers={['What changes', 'What we do']} rows={PLAN_CHANGES} stickyFirstColumn />
            </Section>

            {/* Groups + official number */}
            <Section id="groups" tone="muted">
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SectionHeading title="For Groups, Agents and B2B Partners" />
                        <p className={prose}>
                            Group leaders send one list with every leg, the number of people and bags, and flight numbers. We confirm each
                            leg in writing, give the group one contact, and can issue one receipt for all rides. A Coaster carries up to 21
                            people, and a Hiace up to 11, so most masjid groups move together in one or two vehicles.
                        </p>
                    </Card>
                    <Card>
                        <SectionHeading title="Book Only Through Our Official Number" />
                        <p className={prose}>
                            Every real Ahsas Cab booking starts and is confirmed from <WhatsAppLink />. In busy seasons, some people copy
                            taxi company names in WhatsApp and Facebook groups and ask for a deposit. We never ask for payment before a ride.
                            If a message asks you to pay first, it is not from us.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Why */}
            <Section>
                <SectionHeading
                    title="Why We Work This Way"
                    intro="Pilgrims tell us the same worries again and again: drivers who change the price at the car door, nobody waiting after a late flight, and no one to call when something goes wrong. Each step of our process answers one of those worries."
                />
                <DataTable caption="How our process answers common worries" headers={['Common worry', 'How our process answers it']} rows={WORRIES} stickyFirstColumn />
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Common Questions" />
                <FaqList items={PROCESS_FAQS} />
            </Section>

            {/* Start + related */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Start Your Booking" />
                        <CtaBox href={WHATSAPP} button="Send step 1 now">
                            Send your route, date and group size on WhatsApp or call {BUSINESS_PHONE.display}. Step 1 takes one message, and
                            we handle the rest.
                        </CtaBox>
                    </div>
                    <div>
                        <SectionHeading title="Related Pages" />
                        <ul className="grid gap-3 sm:grid-cols-2">
                            {RELATED.map((r) => (
                                <li key={r.href}>
                                    <Link href={r.href} className={`block rounded-[15px] bg-white p-4 shadow-sm ring-1 ring-slate-200 ${link}`}>{r.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Section>
        </main>
    );
}
