import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, FareTable, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';
import { EVENT_PATHS, UMRAH_1448 } from '@/data/events-content';
import { FAQ_PATH } from '@/data/faq-hub';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.leavingMadinah;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Madinah Hotel to Airport: Departure Guide for Umrah';
const DEPARTURE = 'mad-madair';
const TO_JEDDAH = 'mad-jed';
const CAMRY = rateFare(DEPARTURE, 'camry');
const DESCRIPTION = `Leaving Madinah? When to leave your hotel, Zamzam and bag rules, and what to expect at Madinah Airport. Camry SAR ${CAMRY}. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Madinah hotel to Madinah Airport. Flight time and date: , hotel: , people: , bags: , Zamzam bottles: ');
const MESSAGE = 'Madinah hotel to Madinah Airport. Flight (number) at (time) on (date). Hotel: (name). (Number) people, (number) bags, (number) Zamzam bottles.';

const TOC = [
    { id: 'when', label: 'When to leave' },
    { id: 'bags', label: 'Bags and Zamzam' },
    { id: 'airport', label: 'At the airport' },
    { id: 'mistakes', label: 'Mistakes to avoid' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Airport: Prince Mohammad bin Abdulaziz International Airport (MED), operated by Tibah Airports.',
    'Drive from the central area: about 20 to 30 minutes.',
    'Arrive: about 3 hours before international flights, about 2 hours before domestic, or as your airline says.',
    'Zamzam: usually one sealed 5 litre official bottle per passenger; rules vary by airline.',
    `Fare: Madinah hotel to Madinah Airport from SAR ${CAMRY} for the whole car.`,
];

const WORK_BACK = [
    ['Reach the airport', 'About 3 hours before', 'About 2 hours before'],
    ['Drive from the central area', '20 to 30 minutes', '20 to 30 minutes'],
    ['Hotel checkout and loading bags', 'About 20 minutes', 'About 20 minutes'],
    ['Leave your hotel room', 'About 4 hours before', 'About 3 hours before'],
];

const ADD_TIME = [
    ['Extra luggage or several Zamzam bottles', '30 to 60 minutes'],
    ['Ramadan, the winter holidays or the weeks after Hajj', 'About 1 hour'],
    ['A group of 10 or more checking in together', 'About 30 minutes'],
    ['An elderly parent or a wheelchair user', 'About 30 minutes'],
];

const EXAMPLES = [
    ['08:00', '05:00', '04:30', 'Pray Fajr at the airport'],
    ['14:00', '11:00', '10:30', 'Fajr, then breakfast and checkout'],
    ['19:00', '16:00', '15:30', 'Dhuhr, and Asr if it falls before you leave'],
    ['01:00 (after midnight)', '22:00', '21:30', 'Maghrib, and Isha if time allows'],
];

const LAST_DAY = [
    ['The night before', 'Pack, weigh bags, buy Zamzam and confirm the airport ride on WhatsApp'],
    ['Morning', 'Fajr at Masjid an Nabawi, send salam at the grave of the Prophet, peace be upon him'],
    ['After breakfast', 'A short visit to Jannat al Baqi next to the mosque, if open at that time; last gifts such as Ajwa dates'],
    ['Checkout', 'Leave bags with the hotel if your flight is later'],
    ['Pickup', 'Meet your driver at the hotel at the agreed time'],
];

const ZAMZAM = [
    ['Buy the official sealed 5 litre bottle', 'Refill plastic bottles or jerry cans'],
    ['Check it in separately, as the airline asks', 'Pack Zamzam inside your suitcase'],
    ['Ask your airline about the rule for your ticket', 'Assume every airline has the same rule'],
];

const HAND_BAG = [
    'Passport and boarding pass, or your airline app.',
    'Medicines for the journey.',
    'Phone, charger and a power bank.',
    'A small amount of riyals for the airport.',
];

const MISTAKES = [
    'Leaving the hotel too late after a last prayer at the mosque.',
    'Packing Zamzam inside your suitcase, or buying unsealed bottles.',
    'Tying bags with rope or wrapping them in cloth.',
    'Forgetting that checkout time may be hours before your flight.',
    'Not checking your airline’s Zamzam and weight rules.',
    'Booking the airport ride at the last minute in busy seasons.',
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the car and the fixed fare.',
    'We confirm the pickup time with you on WhatsApp.',
    'The driver meets you at your hotel and loads your bags and Zamzam.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How early should I leave my Madinah hotel for the airport?', answer: 'About 4 hours before an international flight and about 3 hours before a domestic one, to reach the airport about 3 or 2 hours ahead. Leave earlier in busy seasons.' },
    { question: 'How long is the drive from Masjid an Nabawi to Madinah Airport?', answer: 'About 20 to 30 minutes for about 15 to 20 km.' },
    { question: 'Can I take Zamzam water from Madinah Airport?', answer: 'Usually yes, one sealed 5 litre official Zamzam Project bottle per passenger, checked in separately. Airlines such as flydubai allow it free from Madinah. Check your airline’s rule.' },
    { question: 'Where do I buy Zamzam to fly home?', answer: 'Buy the official sealed 5 litre bottle from the King Abdullah Zamzam Water Project, and ask your hotel where it is sold nearby. Do not carry refilled or unsealed bottles.' },
    {
        question: 'How much is a taxi from my Madinah hotel to the airport?',
        answer: `With Ahsas Cab: Camry SAR ${CAMRY}, Staria or Starex SAR ${rateFare(DEPARTURE, 'staria')}, Hiace SAR ${rateFare(DEPARTURE, 'hiace')}, GMC Yukon SAR ${rateFare(DEPARTURE, 'gmc')} and Coaster SAR ${rateFare(DEPARTURE, 'coaster')}, for the whole car.`,
    },
    { question: 'My flight leaves from Jeddah. When should I leave Madinah?', answer: 'Allow about 4 to 5 hours for the drive, plus about 4 hours at Jeddah Airport before an international flight, so leave Madinah about 8 to 9 hours before take off. For a 20:00 flight, leave around 11:00 to 12:00.' },
    { question: 'Can I leave my bags at the hotel after checkout?', answer: 'Ask at reception the day before whether they can keep your bags after checkout, so you can pray at the mosque before your pickup.' },
    { question: 'What if my flight is delayed or changed?', answer: 'Message us on WhatsApp with the new time, and we move the pickup. There is no cancellation charge, and you pay after the ride.' },
    { question: 'Can I visit Jannat al Baqi on my last day?', answer: 'Jannat al Baqi is right next to Masjid an Nabawi, so a short visit fits easily into a departure morning. Check the visiting times locally, as they can be limited.' },
];

const RELATED = [
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Landing at Madinah Airport for Umrah', href: BLOG_PATHS.landingMadinah },
    { label: 'Too much luggage for your Umrah taxi?', href: HELP_PATHS.luggage },
    { label: 'How many days in Makkah and Madinah', href: BLOG_PATHS.daysItinerary },
    { label: 'Madinah Ziyarat', href: '/services/ziyarat-tours' },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Madinah hotel to airport', 'Madinah Airport departure', 'Zamzam Madinah airport', 'how early Madinah airport', 'Masjid Nabawi to Madinah airport taxi'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function LeavingMadinahPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Leaving Madinah" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Your last day in Madinah is often an emotional one: a final prayer at Masjid an Nabawi, a last walk past the green dome,
                    then the airport. Planning the departure well keeps that day calm. This guide covers when to leave your hotel, how to pack
                    your bags and Zamzam, and what to expect at Prince Mohammad bin Abdulaziz Airport.
                </p>
                <ShortAnswer>
                    Aim to reach Madinah Airport about 3 hours before an international flight and about 2 hours before a domestic one, unless
                    your airline asks for more. The drive from the central area is about 20 to 30 minutes, so leave your hotel about 3.5 to 4
                    hours before an international departure. Airlines such as flydubai allow one sealed 5 litre Zamzam bottle from Madinah,
                    in the official King Abdullah Zamzam Project bottle. With Ahsas Cab, the ride to the airport is SAR {CAMRY} in a Camry.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, taking pilgrims from Madinah hotels to the airport since 2015. Facts
                    checked in December 2026. Airline Zamzam and baggage rules change; we review this guide every few months.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            {/* When to leave */}
            <Section id="when">
                <SectionHeading title="When to Leave Your Hotel" />
                <SubHeading>Work Back From Your Flight</SubHeading>
                <DataTable caption="When to leave your Madinah hotel" headers={['Step', 'International flight', 'Domestic flight']} rows={WORK_BACK} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Add more time in Ramadan, the winter holidays and the weeks after Hajj, when many pilgrims fly out together, and if you
                    have extra luggage.
                </p>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Add Time for Your Situation</SubHeading>
                        <p className={`mb-6 ${prose}`}>
                            Start from 3 hours at the airport for an international flight, then add time for anything that slows you down. These
                            are our working estimates.
                        </p>
                        <DataTable caption="Extra time to add before your flight" headers={['If you have', 'Add']} rows={ADD_TIME} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            A family of six with extra bags in Ramadan, for example, would aim to reach the airport about 4.5 to 5 hours before an
                            international flight.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Hotel Checkout</SubHeading>
                        <p className={prose}>
                            Most hotels have a morning checkout time. If your flight is late in the day, ask the hotel to keep your bags after
                            checkout, or ask for a late checkout, so you can pray at the mosque and rest before you leave.
                        </p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>Example Times for an International Flight</SubHeading>
                    <DataTable
                        caption="Example departure times from a Madinah hotel"
                        headers={['Flight leaves', 'Reach the airport by', 'Leave your hotel by', 'Last prayer at Masjid an Nabawi, usually']}
                        rows={EXAMPLES}
                        stickyFirstColumn
                    />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        These are planning examples; prayer times change through the year, so check a prayer app for your date. Airports have
                        prayer rooms, so you can pray there if the time comes after you leave.
                    </p>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>A Calm Last Day in Madinah</SubHeading>
                    <DataTable caption="A calm last day in Madinah" headers={['Time', 'Plan']} rows={LAST_DAY} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        If you want Quba, Uhud or Masjid al Qiblatain, do them on an earlier day with{' '}
                        <Link href="/services/ziyarat-tours" className={link}>Madinah Ziyarat</Link>, not on departure day.
                    </p>
                </div>
            </Section>

            {/* Bags and Zamzam */}
            <Section id="bags" tone="muted">
                <SectionHeading title="Bags, Zamzam and Gifts" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Zamzam Water</SubHeading>
                        <p className={prose}>
                            Zamzam is the gift most pilgrims want to take home. Airlines such as flydubai allow each passenger to carry 5 litres
                            of Zamzam free on return flights from Madinah, in a standard 5 litre bottle from the King Abdullah bin Abdulaziz Zamzam
                            Water Project. Airport guidance in Saudi Arabia, such as at Riyadh’s King Khalid Airport, also limits Zamzam to one
                            sealed package per person, in the permitted 5 litre volume. Rules differ by airline, so check yours before you buy.
                        </p>
                        <div className="mt-6">
                            <DataTable caption="Zamzam do and do not" headers={['Do', 'Do not']} rows={ZAMZAM} />
                        </div>
                    </div>
                    <figure>
                        <Image
                            src={GUIDE.image}
                            alt={GUIDE.alt}
                            width={GUIDE.imageSize.width}
                            height={GUIDE.imageSize.height}
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="h-auto max-h-[520px] w-full rounded-[15px] object-cover"
                        />
                    </figure>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Packing Your Bags</SubHeading>
                        <p className={prose}>
                            Jeddah Airport refuses bags that are tied with rope, wrapped in cloth, round or irregular in shape, or overweight, and
                            it is safest to pack the same way for Madinah. Use proper suitcases, check your airline’s weight limit, and weigh your
                            bags at the hotel before you leave. Dates, prayer mats and gifts bought in Madinah add weight quickly.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Extra Luggage</SubHeading>
                        <p className={prose}>
                            If you bought a lot in Madinah, tell us when you book the airport ride, and we send a bigger car. Saudi airport
                            guidance also advises arriving earlier when you have excess baggage. See{' '}
                            <Link href={HELP_PATHS.luggage} className={link}>too much luggage for your Umrah taxi</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Keep in Your Hand Bag</SubHeading>
                        <CheckList items={HAND_BAG} />
                    </Card>
                </div>
            </Section>

            {/* At the airport */}
            <Section id="airport">
                <SectionHeading title="At Madinah Airport" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Step 1: The Ride to the Airport</SubHeading>
                        <p className={prose}>
                            Your driver meets you at your hotel at the agreed time and loads your bags. The drive from the central area to the
                            airport takes about 20 to 30 minutes. Confirm your flight is on time before you leave, using your airline app or the
                            airport’s live flight information.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 2: Check In and Bag Drop</SubHeading>
                        <p className={prose}>
                            Madinah Airport has one main terminal for domestic and international flights. Go to your airline’s counter, check in
                            your bags and your Zamzam, and collect your boarding pass. Some groups use dedicated pilgrim lounges at busy times,
                            where staff help with bag inspection and departure steps.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 3: Passport Control and Security</SubHeading>
                        <p className={prose}>
                            International passengers go through passport control and security. Keep your passport, boarding pass and any liquids
                            ready. Prayer rooms are available airside.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 4: Boarding</SubHeading>
                        <p className={prose}>Head to your gate early. Busy pilgrim periods can mean long queues at security.</p>
                    </Card>
                </div>
            </Section>

            {/* Mistakes */}
            <Section id="mistakes" tone="muted">
                <SectionHeading title="Mistakes to Avoid" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <CheckList items={MISTAKES} />
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>Flying Home From Jeddah Instead?</SubHeading>
                            <p className={prose}>
                                If your flight leaves from Jeddah, the drive from Madinah is about 4 to 5 hours, so leave early and add airport
                                time on top. Madinah to Jeddah Airport is SAR {rateFare(TO_JEDDAH, 'camry')} in a Camry. See{' '}
                                <Link href={HELP_PATHS.lateFlight} className={link}>late for your flight from Makkah?</Link> for tips that also
                                apply on this road.
                            </p>
                        </div>
                        <div>
                            <SubHeading>Leaving Near the End of the Umrah Season</SubHeading>
                            <p className={prose}>
                                The 1448 season’s last departure date for Umrah visa holders is {UMRAH_1448.lastDeparture}. Do not plan your
                                flight for the final days; airports are busy and a delay can push you into overstay. See{' '}
                                <Link href={EVENT_PATHS.hajjSeason} className={link}>Hajj season and Umrah 2027</Link>.
                            </p>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading title="Fixed Fares From Your Madinah Hotel" intro="One price for the whole car, bags included, from our published rate list." />
                <FareTable
                    caption="Fixed fares per car from a Madinah hotel"
                    headers={['Car', 'Passengers', 'Madinah hotel to Madinah Airport', 'Madinah to Jeddah Airport']}
                    rows={fareRows([DEPARTURE, TO_JEDDAH])}
                />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.
                </p>
            </Section>

            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    More questions are answered in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section>
                <SectionHeading title="Book Your Airport Ride" />
                <CtaBox href={WHATSAPP} button="Book my airport ride">
                    Send your hotel, flight time and number of bags on WhatsApp or call {BUSINESS_PHONE.display}. We confirm the car and the
                    fixed fare in under 5 minutes, 24 hours a day on WhatsApp.
                </CtaBox>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>What Happens After You Message Us</SubHeading>
                        <NumberedList items={AFTER_MESSAGE} />
                    </div>
                    <div>
                        <SubHeading>Copy This WhatsApp Message</SubHeading>
                        <MessageTemplate text={MESSAGE} href={getWhatsAppLink(MESSAGE)} />
                    </div>
                </div>
            </Section>

            <AboutAhsasCab />

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Leave Madinah Calmly, We Take You to the Airport"
                text={`Send your hotel and flight time on WhatsApp or call ${BUSINESS_PHONE.display}. We confirm the pickup in minutes.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
