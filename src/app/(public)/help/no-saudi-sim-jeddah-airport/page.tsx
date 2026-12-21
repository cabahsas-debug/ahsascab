import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, PageToc } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import {
    HELP_PATHS, SIM_CHECKLIST, SIM_FAQS, SIM_FARES, SIM_HOW_WE, SIM_MESSAGE, SIM_NEEDS, SIM_OPTIONS, SIM_RELATED, SIM_WHERE, SIM_WHO,
} from '@/data/help-content';

const PATH = HELP_PATHS.noSaudiSim;
const TITLE = 'No Saudi SIM? Reach Your Driver at Jeddah Airport';
const DESCRIPTION = `No Saudi SIM at Jeddah Airport? Use free WiFi and WhatsApp messages, not calls, or buy a SIM in arrivals. Your driver replies. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I will land without a Saudi SIM. Please message me, not call. Flight number: , hotel: , people: ');

const TOC = [
    { id: 'ways', label: 'Five ways' },
    { id: 'checklist', label: 'Before you fly' },
    { id: 'in-the-city', label: 'Makkah and Madinah' },
    { id: 'how-we', label: 'How we keep in touch' },
    { id: 'faq', label: 'FAQ' },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['no Saudi SIM Jeddah Airport', 'SIM card Jeddah Airport', 'WhatsApp calls Saudi Arabia', 'eSIM Umrah', 'contact driver Jeddah Airport'],
        canonicalUrl: PATH,
    });
    return {
        ...meta,
        title: { absolute: TITLE },
        openGraph: { ...meta.openGraph, title: TITLE },
        twitter: { ...meta.twitter, title: TITLE },
    };
}

export default function NoSaudiSimPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="No Saudi SIM? How to Contact Your Driver at Jeddah Airport" crumb="No Saudi SIM" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    You land at Jeddah, turn on your phone and see “No service.” Your home SIM has no roaming, you have no Saudi SIM yet, and
                    somewhere outside your driver is trying to reach you. It is a common worry for first time pilgrims, and it has an easy fix.
                </p>
                <ShortAnswer>
                    Connect to the free Jeddah Airport WiFi and send your driver a WhatsApp text or voice note. Do not rely on WhatsApp voice
                    calls: in Saudi Arabia, WhatsApp messages work, but voice and video calls are restricted and may not connect. If you want a
                    Saudi number, STC, Mobily and Zain sell visitor SIM cards in the arrivals hall, or you can set up an eSIM before you fly.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, meeting pilgrims at Jeddah and Madinah airports since 2015. Facts on
                    SIM cards, eSIMs and WhatsApp checked against Saudi and telecom sources in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Your Options at a Glance" />
                <DataTable caption="Ways to stay connected at Jeddah Airport" headers={['Option', 'Cost', 'Set up time', 'Best for']} rows={SIM_OPTIONS} stickyFirstColumn />
                <div className="mt-10">
                    <SubHeading>Which Option Is Right for You?</SubHeading>
                    <DataTable caption="Which option is right for you" headers={['You are', 'Our suggestion']} rows={SIM_WHO} stickyFirstColumn />
                </div>
            </Section>

            {/* Five ways */}
            <Section id="ways">
                <SectionHeading title="Your Five Ways to Reach Your Driver Without a Saudi SIM" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>1. Free Airport WiFi</SubHeading>
                        <p className={prose}>
                            King Abdulaziz International Airport offers free high speed WiFi in its terminals. Connect while you wait at
                            immigration or baggage claim, then open WhatsApp and send your driver a message. This is the quickest fix and costs
                            nothing.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            <strong>Important:</strong> WhatsApp text messages, voice notes, photos and location sharing work normally in Saudi
                            Arabia. WhatsApp voice and video calls are restricted and may not connect for all users. So send a voice note or a
                            text instead of pressing the call button, and ask your driver to reply the same way.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>2. Roaming on Your Home SIM</SubHeading>
                        <p className={prose}>
                            If your home operator offers roaming in Saudi Arabia, turn it on before you board. Your driver can then call your
                            normal number. Check the price first: roaming calls and data in Saudi Arabia can be expensive, depending on your home
                            operator and plan. One way to keep the cost down is to switch roaming on only for the first hour, to meet your
                            driver, and then use WiFi.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>3. A Travel eSIM, Set Up at Home</SubHeading>
                        <p className={prose}>
                            A travel eSIM gives you mobile data in Saudi Arabia without changing your SIM card. You buy it online, scan a code in
                            your phone settings before you fly, and it connects when you land. Your home number stays on your phone. Most travel
                            eSIMs are data only, so you use WhatsApp messages to reach your driver. Check first that your phone supports eSIM.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Pilgrims can also activate a Saudi operator’s eSIM remotely through the operator’s app on arrival, without visiting a
                            shop.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>4. A Saudi Visitor SIM at the Airport</SubHeading>
                        <p className={prose}>
                            STC, Mobily and Zain all have kiosks in the arrivals hall at Jeddah Airport, next to each other, just after you come
                            out of customs. At Terminal 1, the shops are close to the large aquarium, near the exit towards the train station.
                            Madinah Airport has kiosks for the same three companies.
                        </p>
                        <p className={`mt-3 mb-2 font-semibold text-slate-800`}>What you need:</p>
                        <CheckList items={SIM_NEEDS} />
                        <p className={`mt-3 ${prose}`}>
                            Prices at the airport are the same as in the city shops. Visitor packages start from about SAR 35 and go up by data
                            and days. With a Saudi SIM, your driver can call you on a normal local call, which always connects.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>5. Borrow a Phone</SubHeading>
                        <p className={prose}>
                            If your phone dies or nothing connects, keep a paper note with your driver’s name and number and our number. Airport
                            staff, a hotel representative or another pilgrim will usually let you make one short call. Our number for calls and
                            WhatsApp is <a href={BUSINESS_PHONE.href} className={link}>{BUSINESS_PHONE.display}</a>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Elderly Parents With a Basic Phone</SubHeading>
                        <p className={prose}>
                            Some older pilgrims travel with a simple phone that cannot use an eSIM or WhatsApp. For them, a Saudi visitor SIM is
                            the safest choice, because your driver can reach them on a normal local call. Put the driver’s number and our number
                            on a card in their pocket, in large print, with the hotel name in Arabic.
                        </p>
                    </Card>
                </div>
                <div className="mt-8 max-w-3xl">
                    <Card>
                        <SubHeading>Why You Will Want Data During Umrah Anyway</SubHeading>
                        <p className={prose}>
                            Meeting your driver is only the first reason. During your stay you will likely use the Nusuk app for permits such as
                            a visit to the Rawdah in Masjid an Nabawi, maps to find your hotel gate, and WhatsApp to stay in touch with family. A
                            cheap visitor SIM or eSIM pays for itself in the first day.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Checklist */}
            <Section id="checklist" tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Before You Fly: A 10 Minute Checklist" />
                        <CheckList items={SIM_CHECKLIST} />
                    </div>
                    <div>
                        <SubHeading>Copy This WhatsApp Message on Landing</SubHeading>
                        <MessageTemplate text={SIM_MESSAGE} href={getWhatsAppLink(SIM_MESSAGE)} />
                        <p className={`mt-4 ${prose}`}>That one line tells your driver to use messages and voice notes, which work on WiFi.</p>
                    </div>
                </div>
            </Section>

            {/* In the city */}
            <Section id="in-the-city">
                <SectionHeading title="Staying in Touch in Makkah and Madinah" />
                <div className="grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>From Your Hotel</SubHeading>
                        <p className={prose}>
                            Most Makkah and Madinah hotels offer WiFi to guests. Before a pickup, message your driver from your room on the hotel
                            WiFi: “Coming down in 10 minutes.” Near the Haram, where roads close at prayer times, your driver sends the pickup
                            point on WhatsApp, so read it before you leave the WiFi.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Around the Haram</SubHeading>
                        <p className={prose}>
                            With millions of people in one place, mobile data near Masjid al Haram and Masjid an Nabawi can be slow at peak
                            times. Agree a meeting point and time with your family before you go in, such as a numbered gate, so you do not
                            depend on your phone to find each other.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>For Groups</SubHeading>
                        <p className={prose}>
                            If you travel as a group, one person with a Saudi SIM or eSIM is enough to keep in touch with the driver. Share that
                            person’s number with us as the group contact. Everyone else can stay on WiFi.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <DataTable caption="Best way to reach your driver by place" headers={['Where you are', 'Best way to reach your driver']} rows={SIM_WHERE} stickyFirstColumn />
                </div>
            </Section>

            {/* How we */}
            <Section id="how-we" tone="muted">
                <SectionHeading title="How Ahsas Cab Keeps in Touch With You" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <CheckList items={SIM_HOW_WE} />
                    <div>
                        <FareTable
                            caption="Fixed fares per car from the airport"
                            headers={['Car', 'Passengers', 'Jeddah Airport to Makkah hotel', 'Madinah Airport to Madinah hotel']}
                            rows={SIM_FARES}
                        />
                        <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list.</p>
                    </div>
                </div>
                <CtaBox href={WHATSAPP} button="Book and say “no SIM”">
                    No Saudi SIM yet? Book on WhatsApp from home and tell us “no SIM.” Your driver will message you on landing instead of
                    calling. If you still cannot see him, read <Link href={HELP_PATHS.cantFindDriver} className="underline">can’t find your
                    driver</Link>.
                </CtaBox>
            </Section>

            {/* FAQ (visible only, no structured data) */}
            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={SIM_FAQS} />
            </Section>

            <RelatedLinks items={SIM_RELATED} />

            <HelpFinalCta
                title="Book Your Airport Pickup"
                text={`Send your flight number, hotel and number of people on WhatsApp or call ${BUSINESS_PHONE.display}. A fixed fare in under 5 minutes, your driver’s name before you fly, and payment only when you arrive.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
