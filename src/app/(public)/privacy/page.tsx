import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { FaqList, NumberedList, faqPageSchema } from '@/components/services/ContentBlocks';
import {
    AT_A_GLANCE, COLLECT, COVERS, PRIVACY_FAQS, PRIVACY_UPDATED, RELATED, RETENTION, RIGHTS, SECURITY, SHARING, USES, WHO_WE_ARE,
} from '@/data/privacy-content';

const PATH = '/privacy';
const TITLE = 'Privacy Policy | Ahsas Cab Makkah';
const DESCRIPTION = `How Ahsas Cab collects, uses and protects your booking, flight and passport details under Saudi PDPL. Questions? WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I have a question about my personal data. Name: , phone: , request: ');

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
                datePublished: PRIVACY_UPDATED.iso,
                dateModified: PRIVACY_UPDATED.iso,
                about: { '@id': businessSchemaId(baseUrl) },
                publisher: { '@id': businessSchemaId(baseUrl) },
            },
            faqPageSchema(PRIVACY_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

const WhatsAppLink = () => (
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={link}>{BUSINESS_PHONE.display}</a>
);
const EmailLink = () => <a href={`mailto:${BUSINESS_EMAIL}`} className={link}>{BUSINESS_EMAIL}</a>;

export default function PrivacyPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            {/* Header */}
            <Section className="pt-28 md:pt-32">
                <Breadcrumbs overrideLastItem="Privacy Policy" />
                <h1 className="mt-4 font-playfair text-4xl font-bold text-slate-900 md:text-5xl">Privacy Policy</h1>
                <p className="mt-3 text-sm text-slate-500">
                    Effective date: <time dateTime={PRIVACY_UPDATED.iso}>{PRIVACY_UPDATED.label}</time>
                </p>
                <div className="mt-6 max-w-3xl space-y-4">
                    <p className={`text-base md:text-lg ${prose}`}>
                        Ahsas Cab carries pilgrims and visitors between Jeddah, Makkah and Madinah. To pick you up on time, we need some
                        details about you and your trip. This policy explains, in plain words, what we collect, why we need it, who sees it
                        and how you can control it.
                    </p>
                    <p className={prose}>
                        We follow the Personal Data Protection Law of the Kingdom of Saudi Arabia (PDPL) and its Implementing Regulations,
                        overseen by the Saudi Data and Artificial Intelligence Authority (SDAIA).
                    </p>
                </div>
                <div className="mt-8 max-w-3xl">
                    <SectionHeading title="Our Privacy Promise at a Glance" />
                    <DataTable caption="Our privacy promise at a glance" headers={['Promise', 'Details']} rows={AT_A_GLANCE} stickyFirstColumn />
                </div>
            </Section>

            {/* Who we are */}
            <Section tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Who We Are" />
                        <DataTable caption="Who we are" headers={['Detail', 'Ahsas Cab']} rows={WHO_WE_ARE} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Ahsas Cab is the controller of your personal data. That means we decide why and how your data is used, and we
                            are responsible for keeping it safe.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Who This Policy Covers" />
                        <p className={`mb-4 ${prose}`}>This policy applies when you:</p>
                        <CheckList items={COVERS} />
                        <p className={`mt-4 ${prose}`}>
                            If you book for other people, please share this policy with them, and only give us their details with their
                            agreement.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Collect */}
            <Section>
                <SectionHeading title="Information We Collect" intro="We only ask for what we need to run your ride. Here is the full list." />
                <DataTable caption="Information we collect" headers={['Type', 'Examples', 'Where it comes from']} rows={COLLECT} stickyFirstColumn />
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Sensitive Information</SubHeading>
                        <p className={prose}>
                            We do not ask about your health or religion beyond what a trip needs. If you tell us that a passenger uses a
                            wheelchair or needs extra help, we use that only to send the right car and to help that passenger on the day.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Information We Do Not Collect</SubHeading>
                        <p className={prose}>
                            We do not collect bank account numbers, card PINs or passwords. Our drivers will never ask for them. If anyone
                            claiming to be from Ahsas Cab asks for these, please do not share them and tell us at once.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Protect Yourself From Fake Booking Numbers</SubHeading>
                        <p className={prose}>
                            During Umrah season, some people copy the names of real taxi companies in WhatsApp and Facebook groups. Ahsas
                            Cab only books through <WhatsAppLink />, and we never ask for a deposit or payment before your ride. If a
                            number you do not know asks for money or passport photos in our name, do not reply, and report it to us.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Uses */}
            <Section tone="muted">
                <SectionHeading title="How We Use Your Information, and Why" />
                <DataTable caption="How we use your information and our reason" headers={['What we do', 'Why we are allowed to']} rows={USES} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>We do not sell your personal data. We do not use it to make automatic decisions about you.</p>
            </Section>

            {/* Sharing */}
            <Section>
                <SectionHeading title="Who We Share It With" intro="We share only what each party needs, and nothing more." />
                <DataTable caption="Who we share your data with" headers={['Who', 'What they see', 'Why']} rows={SHARING} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>Every company that handles data for us must keep it safe and use it only for our service.</p>
                <div className="mt-8 max-w-3xl">
                    <SubHeading>Data Stored Outside Saudi Arabia</SubHeading>
                    <p className={prose}>
                        Some of the tools we use, such as WhatsApp and email, may store data on servers outside the Kingdom. When that
                        happens, we follow the PDPL rules on transfers outside Saudi Arabia and use providers that offer strong protection
                        for your data. We do not send passport details outside the Kingdom except through tools you use to message us.
                    </p>
                </div>
            </Section>

            {/* Retention + security */}
            <Section tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="How Long We Keep Your Data" />
                        <DataTable caption="How long we keep your data" headers={['Data', 'How long']} rows={RETENTION} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            When the time ends, we delete your data or make it anonymous so it no longer identifies you.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="How We Keep It Safe" />
                        <CheckList items={SECURITY} />
                        <p className={`mt-4 ${prose}`}>
                            No system is perfect, but we work hard to protect your data and we review our steps often.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Cookies */}
            <Section>
                <SectionHeading title="Cookies on Our Website" />
                <p className={`max-w-3xl ${prose}`}>
                    Our website uses cookies, small files saved in your browser. Some are needed for the site to work. Others help us count
                    visits and see which pages are useful, through Google Analytics. You can change your choice on our{' '}
                    <Link href="/cookie-preferences" className={link}>cookie preferences</Link> page, or block and delete cookies in your
                    browser settings. The site will still work, but some features may not.
                </p>
            </Section>

            {/* Rights */}
            <Section tone="muted">
                <SectionHeading title="Your Rights" intro="Under the PDPL you have the right to:" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <NumberedList items={RIGHTS} />
                    <div className="space-y-6">
                        <Card>
                            <SubHeading>How to Use Your Rights</SubHeading>
                            <p className={prose}>
                                Send a WhatsApp message to <WhatsAppLink /> or an email to <EmailLink />. Tell us your name, phone number and
                                what you want. We may ask a simple question to confirm it is really you.
                            </p>
                            <p className={`mt-3 ${prose}`}>
                                We reply within 30 days. If we need more time, we tell you why, and we will not take more than another 30
                                days.
                            </p>
                        </Card>
                        <Card>
                            <SubHeading>If You Are Not Happy</SubHeading>
                            <p className={prose}>
                                Please talk to us first, and we will try to fix it. You can also complain to the{' '}
                                <a href="https://sdaia.gov.sa" target="_blank" rel="noopener noreferrer" className={link}>Saudi Data and Artificial Intelligence Authority (SDAIA)</a>.
                                Complaints should usually be made within 90 days of the problem.
                            </p>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* Children + changes */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Children" />
                        <p className={prose}>
                            We do not knowingly collect data from children on their own. When a child travels with us, a parent or guardian
                            gives the details we need, such as name and age for the right seat.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Changes to This Policy" />
                        <p className={prose}>
                            We may update this policy when our service or the law changes. We will post the new version on this page with a
                            new effective date. If a change matters a lot to you, we will tell you by WhatsApp or email.
                        </p>
                    </div>
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Common Questions About Your Privacy" />
                <FaqList items={PRIVACY_FAQS} />
            </Section>

            {/* Related + contact */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-2">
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
                    <div>
                        <SectionHeading title="Contact Us" />
                        <ul className={`space-y-2 ${prose}`}>
                            <li>Ahsas Cab, {BUSINESS_ADDRESS_LINE}, Saudi Arabia</li>
                            <li>Phone: <a href={BUSINESS_PHONE.href} className={link}>{BUSINESS_PHONE.display}</a></li>
                            <li>WhatsApp: <WhatsAppLink /></li>
                            <li>Email: <EmailLink /></li>
                            <li>Office hours: 9 am to 10 pm, WhatsApp open around the clock</li>
                        </ul>
                    </div>
                </div>
            </Section>
        </main>
    );
}
