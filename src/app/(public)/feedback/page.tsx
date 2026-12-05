import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_EMAIL, BUSINESS_PHONE, GOOGLE_REVIEW_URL } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { CHOICE_QUESTIONS, STAR_QUESTIONS } from '@/lib/feedback';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import FeedbackForm from '@/components/feedback/FeedbackForm';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CallButton, FaqList, NumberedList, PageToc, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import { DRIVERS } from '@/data/home-content';
import {
    AFTER_STEPS, AT_A_GLANCE, FEEDBACK_FAQS, HELPFUL_REVIEW, HELPS_MOST, RELATED, ROUTE_FEEDBACK, SAMPLE_MESSAGES, URGENT,
} from '@/data/feedback-content';

const PATH = '/feedback';
const TITLE = 'Feedback and Reviews | Ahsas Cab';
const DESCRIPTION = `Rate your Ahsas Cab ride, praise your driver or report a problem in Urdu, Arabic or English. We reply within 24 hours. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, my feedback about my ride. Date: , route: , driver: , message: ');

const TOC = [
    { id: 'ways', label: 'Ways to share' },
    { id: 'rate', label: 'Rate your ride' },
    { id: 'routes', label: 'By route' },
    { id: 'urgent', label: 'Urgent problems' },
    { id: 'reviews', label: 'Google review' },
    { id: 'faq', label: 'FAQ' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';
const firstNames = DRIVERS.map((d) => d.split(' ')[0]);

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({ title: TITLE, description: DESCRIPTION, canonicalUrl: PATH });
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
                '@type': 'ContactPage',
                '@id': `${baseUrl}${PATH}#webpage`,
                url: `${baseUrl}${PATH}`,
                name: TITLE,
                description: DESCRIPTION,
                inLanguage: 'en',
                about: { '@id': businessSchemaId(baseUrl) },
                mainEntity: {
                    '@id': businessSchemaId(baseUrl),
                    telephone: BUSINESS_PHONE.e164,
                    email: BUSINESS_EMAIL,
                    contactPoint: {
                        '@type': 'ContactPoint',
                        contactType: 'customer feedback',
                        telephone: BUSINESS_PHONE.e164,
                        email: BUSINESS_EMAIL,
                        availableLanguage: ['Urdu', 'Arabic', 'English'],
                        url: `https://wa.me/${BUSINESS_PHONE.digits}`,
                    },
                },
            },
            faqPageSchema(FEEDBACK_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

const WhatsAppLink = () => (
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={link}>{BUSINESS_PHONE.display}</a>
);
const EmailLink = () => <a href={`mailto:${BUSINESS_EMAIL}`} className={link}>{BUSINESS_EMAIL}</a>;
const ReviewLink = ({ children }: { children: React.ReactNode }) => (
    <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className={link}>{children}</a>
);

export default function FeedbackPage() {
    const ways = [
        ['WhatsApp', 'Quick praise, problems during a trip, photos', <span key="w"><WhatsAppLink />, open around the clock</span>],
        ['Phone', 'Urgent issues on the road', <span key="p"><a href={BUSINESS_PHONE.href} className={link}>{BUSINESS_PHONE.display}</a>, office 9 am to 10 pm</span>],
        ['Email', 'Detailed feedback, group or agent reports', <EmailLink key="e" />],
        ['Feedback form', 'Rating your ride step by step', <a key="f" href="#rate" className={link}>The form on this page</a>],
        ['Google review', 'Helping other pilgrims choose', <ReviewLink key="g">Write a Google review</ReviewLink>],
    ];
    const questions = [
        ...STAR_QUESTIONS.slice(0, 1).map((q) => [q.label, '1 to 5 stars']),
        [CHOICE_QUESTIONS[0].label, 'Yes or no'],
        ...STAR_QUESTIONS.slice(1).map((q) => [q.label, '1 to 5 stars']),
        [CHOICE_QUESTIONS[1].label, 'Yes or no'],
        [CHOICE_QUESTIONS[2].label, 'Yes, maybe or no'],
        ['Anything else you want to tell us?', 'Your words'],
    ];

    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            {/* Header */}
            <Section className="pt-28 md:pt-32">
                <Breadcrumbs overrideLastItem="Feedback" />
                <h1 className="mt-4 max-w-4xl font-playfair text-3xl font-bold text-slate-900 md:text-5xl">Share Your Feedback With Ahsas Cab</h1>
                <div className="mt-6 grid gap-10 lg:grid-cols-2">
                    <div>
                        <p className={`text-base md:text-lg ${prose}`}>
                            JazakAllah khair for riding with us. Every ride between Jeddah, Makkah and Madinah teaches us something, and the
                            best lessons come from you. Whether your driver went the extra mile at 3 am in Jeddah, or something went wrong on
                            the way to Madinah, we want to hear it. Our booking team in Al Jamiah, Makkah reads every message, and the owner
                            sees every complaint.
                        </p>
                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                            <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                            <CallButton />
                        </div>
                    </div>
                    <div>
                        <SectionHeading title="At a Glance" />
                        <DataTable caption="Feedback at a glance" headers={['Topic', 'Details']} rows={AT_A_GLANCE} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            <PageToc items={TOC} />

            {/* Ways */}
            <Section id="ways" tone="muted">
                <SectionHeading title="Ways to Share Your Feedback" />
                <DataTable caption="Ways to share your feedback" headers={['How', 'Best for', 'Details']} rows={ways} stickyFirstColumn />
                <div className="mt-10 max-w-3xl">
                    <SubHeading>What Helps Us Most</SubHeading>
                    <p className={`mb-4 ${prose}`}>A few details let us find your trip and act on it quickly:</p>
                    <CheckList items={HELPS_MOST} />
                </div>
            </Section>

            {/* Rate */}
            <Section id="rate">
                <SectionHeading title="Rate Your Ride" intro="Our short form asks about each part of the trip, so we can see exactly where to improve." />
                <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
                    <FeedbackForm />
                    <div className="space-y-6">
                        <div>
                            <SubHeading>What the Form Asks</SubHeading>
                            <DataTable caption="Questions in the feedback form" headers={['Question', 'Answer']} rows={questions} stickyFirstColumn />
                        </div>
                        <Card>
                            <SubHeading>Praise for a Driver</SubHeading>
                            <p className={prose}>
                                If {firstNames.slice(0, -1).join(', ')}, {firstNames[firstNames.length - 1]} or any of our drivers made your
                                trip easier, please tell us their name. We share every compliment with the driver, and it means a lot to them.
                            </p>
                        </Card>
                        <Card>
                            <SubHeading>Copy a Ready Message</SubHeading>
                            <p className={`mb-3 ${prose}`}>
                                Short on time? These are sample messages, not real reviews. Copy one, change the details to your own trip and
                                send it on WhatsApp.
                            </p>
                            <div className="space-y-3">
                                {SAMPLE_MESSAGES.map((m) => (
                                    <blockquote key={m.lang} className="rounded-[15px] bg-slate-50 p-4 text-sm text-slate-800 ring-1 ring-slate-200">
                                        <span className="font-semibold">{m.lang}:</span> {m.text}
                                    </blockquote>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* Routes + after */}
            <Section id="routes" tone="muted">
                <SectionHeading
                    title="Feedback for Each Route"
                    intro="Each part of a pilgrim's journey has its own moments to get right. Tell us which one your feedback is about."
                />
                <DataTable caption="What to tell us about for each route" headers={['Route', 'What to tell us about']} rows={ROUTE_FEEDBACK} stickyFirstColumn />
                <div className="mt-10 max-w-3xl">
                    <SubHeading>What Happens After You Send Feedback</SubHeading>
                    <NumberedList items={AFTER_STEPS} />
                </div>
            </Section>

            {/* Urgent */}
            <Section id="urgent">
                <SectionHeading title="Urgent Problems During a Ride" intro="If something is wrong right now, do not wait to fill in a form:" />
                <DataTable caption="What to do in an urgent problem" headers={['Situation', 'What to do']} rows={URGENT} stickyFirstColumn />
            </Section>

            {/* Reviews */}
            <Section id="reviews" tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Reviews Help Other Pilgrims" />
                        <p className={prose}>
                            Most families choose a taxi company by reading what other pilgrims say. If your ride went well, a short Google
                            review helps the next family landing in Jeddah at night choose with confidence. Please write in your own words, in
                            any language. We never pay for reviews or offer discounts for good ones.
                        </p>
                        <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-[15px] bg-secondary px-6 py-3 font-bold text-white hover:bg-slate-800">
                            Leave a Google review
                        </a>
                    </div>
                    <div>
                        <SubHeading>What Makes a Review Helpful to Other Pilgrims</SubHeading>
                        <CheckList items={HELPFUL_REVIEW} />
                    </div>
                </div>
            </Section>

            {/* Not happy + privacy */}
            <Section>
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SectionHeading title="If You Are Still Not Happy" />
                        <p className={prose}>
                            We want to solve every problem ourselves first. If you feel we have not, you can also contact the Transport
                            General Authority, or the Ministry of Hajj and Umrah Pilgrim Care Center on <a href="tel:1966" className={link}>1966</a>{' '}
                            inside Saudi Arabia, or <a href="tel:+966920002814" className={link}>+966 920002814</a> from abroad.
                        </p>
                    </Card>
                    <Card>
                        <SectionHeading title="Your Privacy" />
                        <p className={prose}>
                            We use your feedback only to improve our service and reply to you. We do not publish your name or comments
                            without your permission. Read our <Link href="/privacy" className={link}>Privacy Policy</Link>.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Common Questions" />
                <FaqList items={FEEDBACK_FAQS} />
            </Section>

            {/* Send now + related */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Send Your Feedback Now" />
                        <p className={prose}>
                            Message us on WhatsApp at <WhatsAppLink />, email <EmailLink />, or use the <a href="#rate" className={link}>form on this page</a>.
                            May Allah accept your Umrah, and thank you for helping us serve the guests of Allah better.
                        </p>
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
