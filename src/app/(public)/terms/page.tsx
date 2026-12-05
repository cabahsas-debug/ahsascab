import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, faqPageSchema } from '@/components/services/ContentBlocks';
import {
    AT_A_GLANCE, BEHAVIOUR, BOOKING_STEPS, CAR_TABLE, CHANGES, DOCUMENTS, FARES, LUGGAGE, PASSENGERS, PAYMENT, PICKUP, RELATED, ROUTE_GUIDES,
    TERMS_FAQS, TERMS_UPDATED, WEBSITE_USE,
} from '@/data/terms-content';

const PATH = '/terms';
const TITLE = 'Terms of Use | Ahsas Cab Makkah';
const DESCRIPTION = `Booking, fares, payment after the ride, free cancellation and rider rules for Ahsas Cab taxis in Makkah and Madinah. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I want to book a ride. Route: , date: , time or flight number: , passengers: , bags: ');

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
                datePublished: TERMS_UPDATED.iso,
                dateModified: TERMS_UPDATED.iso,
                about: { '@id': businessSchemaId(baseUrl) },
                publisher: { '@id': businessSchemaId(baseUrl) },
            },
            faqPageSchema(TERMS_FAQS, `${baseUrl}${PATH}#faq`),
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

/** One numbered clause with a bullet list or free content. */
const Clause = ({ title, items, children }: { title: string; items?: string[]; children?: ReactNode }) => (
    <div>
        <SectionHeading title={title} />
        <div className="max-w-3xl">
            {items && <CheckList items={items} />}
            {children}
        </div>
    </div>
);

export default function TermsPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            {/* Header */}
            <Section className="pt-28 md:pt-32">
                <Breadcrumbs overrideLastItem="Terms of Use" />
                <h1 className="mt-4 font-playfair text-4xl font-bold text-slate-900 md:text-5xl">Terms of Use</h1>
                <p className="mt-3 text-sm text-slate-500">
                    Effective date: <time dateTime={TERMS_UPDATED.iso}>{TERMS_UPDATED.label}</time>
                </p>
                <div className="mt-6 max-w-3xl space-y-4">
                    <p className={`text-base md:text-lg ${prose}`}>
                        These terms explain how booking and riding with Ahsas Cab works, and how you may use our website, ahsascab.com. They
                        are written in plain words so every pilgrim, family and group leader knows what to expect before the car arrives.
                        When you book a ride or use our website, you agree to these terms, together with our{' '}
                        <Link href="/privacy" className={link}>Privacy Policy</Link> and <Link href="/disclaimer" className={link}>Disclaimer</Link>.
                    </p>
                    <p className="text-sm text-slate-500">Ahsas Cab (Ahsas Alrihlat), {BUSINESS_ADDRESS_LINE}, Saudi Arabia.</p>
                </div>
                <div className="mt-8 max-w-3xl">
                    <SectionHeading title="At a Glance" />
                    <DataTable caption="Terms at a glance" headers={['Topic', 'What it means for you']} rows={AT_A_GLANCE} stickyFirstColumn />
                </div>
            </Section>

            {/* 1 Booking */}
            <Section tone="muted">
                <SectionHeading title="1. Booking a Ride" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <NumberedList items={BOOKING_STEPS} />
                        <p className={`mt-4 ${prose}`}>
                            If you book for other people, such as parents, family or a pilgrim group, you confirm that you have their
                            agreement and that you will share these terms with them.
                        </p>
                    </div>
                    <div className="space-y-5">
                        <Card>
                            <SubHeading>Group Leaders, Umrah Agents and B2B Partners</SubHeading>
                            <p className={prose}>
                                If you book for a masjid group or as a travel agent, you are the contact for the whole group. Please send one
                                list with every leg, the number of people and bags, and flight numbers. We confirm each leg in writing, keep
                                one driver contact for the group, and can give one receipt for all rides. Special terms for regular partners
                                are agreed in writing.
                            </p>
                        </Card>
                        <Card>
                            <SubHeading>Book Only Through Our Official Number</SubHeading>
                            <p className={prose}>
                                In busy seasons, some people use the names of real taxi companies in WhatsApp and Facebook groups. A booking
                                is with Ahsas Cab only when it is confirmed from <WhatsAppLink />. We never ask for payment before a ride,
                                and we are not responsible for bookings or payments made through any other number.
                            </p>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* 2-5 */}
            <Section>
                <div className="grid gap-12 lg:grid-cols-2">
                    <Clause title="2. Fares" items={FARES} />
                    <Clause title="3. Payment" items={PAYMENT} />
                    <Clause title="4. Changes and Cancellations" items={CHANGES} />
                    <Clause title="5. Pickup and Waiting" items={PICKUP} />
                </div>
            </Section>

            {/* 6-7 */}
            <Section tone="muted">
                <div className="grid gap-12 lg:grid-cols-2">
                    <Clause title="6. Passengers, Seats and Children" items={PASSENGERS}>
                        <div className="mt-6">
                            <DataTable caption="Seats and luggage by car" headers={['Car', 'Most passengers', 'Large suitcases (about)']} rows={CAR_TABLE} stickyFirstColumn />
                        </div>
                    </Clause>
                    <Clause title="7. Luggage and Zamzam" items={LUGGAGE} />
                </div>
            </Section>

            {/* 8-10 */}
            <Section>
                <div className="grid gap-12 lg:grid-cols-2">
                    <Clause title="8. Behaviour in the Car" items={BEHAVIOUR} />
                    <Clause title="9. Visas, Permits and Documents" items={DOCUMENTS} />
                    <Clause title="10. Stops on the Way">
                        <p className={prose}>
                            Short stops for prayer, washrooms or the Miqat (Dhul Hulayfah, Abyar Ali) are included on long routes when you
                            ask. Extra stops such as Masjid Quba, shopping or Ziyarat must be agreed when you book, and may change the fare.
                        </p>
                    </Clause>
                    <Clause title="11. Delays and Things Outside Our Control">
                        <p className={prose}>
                            We plan every ride to be on time. We are not responsible for delays or missed flights caused by things outside
                            our control, such as road closures, checkpoints, orders from the authorities, extreme weather, airline schedule
                            changes or wrong details given at booking. If a delay is our fault, contact us straight away and we will work
                            with you to put it right.
                        </p>
                    </Clause>
                </div>
            </Section>

            {/* 12-14 */}
            <Section tone="muted">
                <div className="grid gap-12 lg:grid-cols-2">
                    <Clause title="12. Lost Property">
                        <p className={prose}>
                            If you leave something in the car, message us on WhatsApp at <WhatsAppLink /> as soon as you can. We will
                            check with the driver and arrange to return it.
                        </p>
                    </Clause>
                    <Clause title="13. Using Our Website" items={WEBSITE_USE} />
                    <Clause title="14. Our Responsibility to You">
                        <p className={prose}>
                            We carry every passenger with care and keep our cars licensed and insured as Saudi law requires. To the extent
                            Saudi law allows, our responsibility for any ride is limited to the fare of that ride, except where a loss is
                            caused by our own fault or negligence. Nothing in these terms takes away any right you have under the laws of the
                            Kingdom of Saudi Arabia.
                        </p>
                    </Clause>
                    <Clause title="15. Complaints">
                        <p className={prose}>
                            If something goes wrong, please tell us first on WhatsApp at <WhatsAppLink /> or by email at{' '}
                            <a href={`mailto:${BUSINESS_EMAIL}`} className={link}>{BUSINESS_EMAIL}</a>. We aim to reply within 24 hours and
                            to solve most problems within a few days. You can also contact the Transport General Authority, or the Ministry
                            of Hajj and Umrah Pilgrim Care Center on <a href="tel:1966" className={link}>1966</a> inside Saudi Arabia.
                        </p>
                    </Clause>
                </div>
            </Section>

            {/* 16-17 */}
            <Section>
                <div className="grid gap-12 lg:grid-cols-2">
                    <Clause title="16. Law and Disputes">
                        <p className={prose}>
                            These terms are governed by the laws of the Kingdom of Saudi Arabia. If a dispute cannot be settled between us,
                            it will be handled by the competent courts in Makkah.
                        </p>
                    </Clause>
                    <Clause title="17. Changes to These Terms">
                        <p className={prose}>
                            We may update these terms when our service or Saudi rules change. The effective date at the top shows the latest
                            version. The terms that apply to your ride are the ones in force on the day you booked.
                        </p>
                    </Clause>
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Common Questions" />
                <FaqList items={TERMS_FAQS} />
            </Section>

            {/* Contact, related, routes */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Contact Us" />
                        <ul className={`space-y-2 ${prose}`}>
                            <li>Ahsas Cab, {BUSINESS_ADDRESS_LINE}, Saudi Arabia</li>
                            <li>Phone: <a href={BUSINESS_PHONE.href} className={link}>{BUSINESS_PHONE.display}</a></li>
                            <li>WhatsApp: <WhatsAppLink /></li>
                            <li>Email: <a href={`mailto:${BUSINESS_EMAIL}`} className={link}>{BUSINESS_EMAIL}</a></li>
                            <li>Office hours: 9 am to 10 pm, WhatsApp open around the clock</li>
                        </ul>
                        <div className="mt-10">
                            <SectionHeading title="Related Pages" />
                            <LinkGrid items={RELATED} />
                        </div>
                    </div>
                    <div>
                        <SectionHeading title="Routes These Terms Apply To" />
                        <LinkGrid items={ROUTE_GUIDES} />
                    </div>
                </div>
                <CtaBox href={WHATSAPP} button="Get my fixed fare">
                    Ready to book? Send your route, date and group size on WhatsApp and get your fixed fare in under 5 minutes.
                </CtaBox>
            </Section>
        </main>
    );
}
