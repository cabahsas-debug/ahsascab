import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { FaqList, faqPageSchema } from '@/components/services/ContentBlocks';
import {
    AT_A_GLANCE, DELAY_CAUSES, DISCLAIMER_FAQS, DISCLAIMER_UPDATED, FARE_POINTS, OUTSIDE_CONTROL, RELATED, ROUTE_GUIDES, RULE_TOPICS, SOURCES,
} from '@/data/disclaimer-content';

const PATH = '/disclaimer';
const TITLE = 'Disclaimer | Ahsas Cab Makkah';
const DESCRIPTION = `Read how Ahsas Cab fares, travel times, Nusuk rules and route guides should be used when you plan your ride. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I want to check a booking number or report something out of date on your website: ');

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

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
                '@type': 'WebPage',
                '@id': `${baseUrl}${PATH}#webpage`,
                url: `${baseUrl}${PATH}`,
                name: TITLE,
                description: DESCRIPTION,
                inLanguage: 'en',
                datePublished: DISCLAIMER_UPDATED.iso,
                dateModified: DISCLAIMER_UPDATED.iso,
                about: { '@id': businessSchemaId(baseUrl) },
                publisher: { '@id': businessSchemaId(baseUrl) },
            },
            faqPageSchema(DISCLAIMER_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

const WhatsAppLink = () => (
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={link}>{BUSINESS_PHONE.display}</a>
);

const LinkGrid = ({ items }: { items: { label: string; href: string }[] }) => (
    <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((r) => (
            <li key={r.href}>
                <Link href={r.href} className={`block rounded-[15px] bg-white p-4 shadow-sm ring-1 ring-slate-200 ${link}`}>{r.label}</Link>
            </li>
        ))}
    </ul>
);

export default function DisclaimerPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            {/* Header */}
            <Section className="pt-28 md:pt-32">
                <Breadcrumbs overrideLastItem="Disclaimer" />
                <h1 className="mt-4 font-playfair text-4xl font-bold text-slate-900 md:text-5xl">Disclaimer</h1>
                <p className="mt-3 text-sm text-slate-500">
                    Effective date: <time dateTime={DISCLAIMER_UPDATED.iso}>{DISCLAIMER_UPDATED.label}</time>
                </p>
                <div className="mt-6 max-w-3xl space-y-4">
                    <p className={`text-base md:text-lg ${prose}`}>
                        Ahsas Cab (Ahsas Alrihlat) runs private taxi and transfer services for pilgrims and visitors in Makkah, Madinah and
                        Jeddah. Our website, ahsascab.com, shares fares, route guides and travel tips to help you plan your journey. This
                        page explains what that information can and cannot promise, so you can plan with clear expectations.
                    </p>
                    <p className={prose}>
                        By using our website or booking a ride, you accept this disclaimer together with our{' '}
                        <Link href="/terms" className={link}>Terms and Conditions</Link> and{' '}
                        <Link href="/privacy" className={link}>Privacy Policy</Link>.
                    </p>
                </div>
                <div className="mt-8 max-w-3xl">
                    <SectionHeading title="At a Glance" />
                    <DataTable caption="Disclaimer at a glance" headers={['Topic', 'What it means for you']} rows={AT_A_GLANCE} stickyFirstColumn />
                </div>
            </Section>

            {/* Fares */}
            <Section tone="muted">
                <SectionHeading
                    title="Fares and Prices"
                    intro="The fares on our website come from the Ahsas Cab rate list and are updated from time to time. They show the usual price per car for each route."
                />
                <div className="max-w-3xl">
                    <CheckList items={FARE_POINTS} />
                </div>
            </Section>

            {/* Times */}
            <Section>
                <SectionHeading
                    title="Travel Times, Distances and Routes"
                    intro="Drive times, distances and timetables on our website are estimates based on normal conditions. Real journeys can take longer because of:"
                />
                <div className="max-w-3xl">
                    <CheckList items={DELAY_CAUSES} />
                    <p className={`mt-4 ${prose}`}>
                        The pickup time we suggest for airport drops is our best advice. Please follow your airline&apos;s own check in
                        deadline, and tell us if you want to leave earlier.
                    </p>
                </div>
            </Section>

            {/* Rules */}
            <Section tone="muted">
                <SectionHeading title="Government, Airport and Airline Rules" intro="Our pages explain rules that affect your trip, such as:" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <CheckList items={RULE_TOPICS} />
                        <p className={`mt-4 ${prose}`}>
                            These rules are made by the Ministry of Hajj and Umrah, the Transport General Authority, airport operators,
                            airlines and other bodies, not by Ahsas Cab. They can change at short notice. We write them in good faith from
                            official and trusted news sources, but we cannot promise they are complete or current on the day you travel.
                            Always check with the official source, your airline or your Umrah agent before you rely on them.
                        </p>
                    </div>
                    <div>
                        <SubHeading>How We Check the Information on Our Guides</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            Our route guides are written by the Ahsas Cab team in Al Jamiah, Makkah, from what our drivers see every day on
                            the roads between Jeddah, Makkah and Madinah. We check rules and fares against these sources before we publish
                            and each time something changes:
                        </p>
                        <DataTable caption="Sources we check" headers={['Topic', 'Source we check']} rows={SOURCES} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>Each guide shows the month its fares were last checked.</p>
                    </div>
                </div>
                <div className="mt-8 max-w-3xl">
                    <Card>
                        <SubHeading>Found Something Out of Date?</SubHeading>
                        <p className={prose}>
                            Rules in Makkah, Madinah and Jeddah change often. If you see a fare, terminal or rule on our site that no longer
                            matches what you found, please tell us on WhatsApp at <WhatsAppLink />. We correct it and thank you for helping
                            other pilgrims.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Religious, links, reviews, photos */}
            <Section>
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SectionHeading title="Religious Guidance" />
                        <p className={prose}>
                            Our route guides mention Ihram, the Miqat, Tawaf al Wada and Ziyarat places to help you plan your time on the
                            road. This is general travel information, not a religious ruling (fatwa). For questions about your rites, please
                            ask a qualified scholar or your group&apos;s religious guide.
                        </p>
                    </Card>
                    <Card>
                        <SectionHeading title="Links to Other Websites" />
                        <p className={prose}>
                            We link to other websites, such as Nusuk, the Haramain railway, airlines and news sites, to help you find more
                            information. We do not control these websites and are not responsible for their content, prices, privacy
                            practices or availability. A link does not mean we endorse the site.
                        </p>
                    </Card>
                    <Card>
                        <SectionHeading title="Reviews and Guest Feedback" />
                        <p className={prose}>
                            When we describe what guests say about us, we summarise real reviews from platforms such as Google. Each trip is
                            different, and past reviews do not guarantee the same experience on every ride. We read every review and use
                            feedback to improve.
                        </p>
                    </Card>
                    <Card>
                        <SectionHeading title="Photos and Vehicle Images" />
                        <p className={prose}>
                            Photos on our website show the types of cars in our fleet. The exact car, colour and model year you receive may
                            differ, but it will be the same type and size you booked, or a larger one.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Service limits */}
            <Section tone="muted">
                <SectionHeading
                    title="Service Limits"
                    intro="We work hard to be on time on every ride. Some things are outside our control, and we cannot be responsible for losses they cause, to the extent Saudi law allows. These include:"
                />
                <div className="max-w-3xl">
                    <CheckList items={OUTSIDE_CONTROL} />
                    <p className={`mt-4 ${prose}`}>
                        If a delay is our fault, contact us straight away and we will work with you to put it right, as set out in our{' '}
                        <Link href="/terms" className={link}>Terms and Conditions</Link>.
                    </p>
                </div>
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Rides We Cannot Accept</SubHeading>
                        <p className={prose}>
                            We follow Saudi law. We cannot carry passengers into Makkah during the Hajj season without the required permits,
                            and we may refuse any ride that would break Saudi rules or put passengers or drivers at risk.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Your Belongings</SubHeading>
                        <p className={prose}>
                            Please check the car for passports, phones, Zamzam and bags before you leave it. If you forget something,
                            message us at once and we will do our best to find it and return it to you.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Fake Numbers Using Our Name</SubHeading>
                        <p className={prose}>
                            In busy seasons, some people copy the names of real taxi companies in WhatsApp and Facebook groups. Ahsas Cab
                            books only through <WhatsAppLink />, and we never ask for payment before your ride. We are not responsible for
                            bookings or payments made through any other number. If you are unsure, message our official WhatsApp to check.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Changes */}
            <Section>
                <SectionHeading title="Changes to This Disclaimer" />
                <p className={`max-w-3xl ${prose}`}>
                    We may update this page when our service, our prices or Saudi rules change. The effective date at the top shows the
                    latest version.
                </p>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Common Questions" />
                <FaqList items={DISCLAIMER_FAQS} />
            </Section>

            {/* Contact, related, route guides */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Contact Us" />
                        <ul className={`space-y-2 ${prose}`}>
                            <li>Ahsas Cab, {BUSINESS_ADDRESS_LINE}, Saudi Arabia</li>
                            <li>Phone: <a href={BUSINESS_PHONE.href} className={link}>{BUSINESS_PHONE.display}</a></li>
                            <li>WhatsApp: <WhatsAppLink /></li>
                            <li>Email: <a href={`mailto:${BUSINESS_EMAIL}`} className={link}>{BUSINESS_EMAIL}</a></li>
                        </ul>
                        <div className="mt-10">
                            <SectionHeading title="Related Pages" />
                            <LinkGrid items={RELATED} />
                        </div>
                    </div>
                    <div>
                        <SectionHeading title="Route Guides This Disclaimer Covers" />
                        <LinkGrid items={ROUTE_GUIDES} />
                    </div>
                </div>
            </Section>
        </main>
    );
}
