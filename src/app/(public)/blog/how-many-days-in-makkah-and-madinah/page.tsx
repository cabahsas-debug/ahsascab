import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, rateFare } from '@/data/help-content';
import { EVENT_PATHS, UMRAH_1448 } from '@/data/events-content';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.daysItinerary;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'How Many Days in Makkah and Madinah? Umrah Plans';
const DESCRIPTION = `How many nights in Makkah and Madinah? Umrah plans for 7, 10 and 14 days, which city first, and the cost of every ride. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, full Umrah trip. People: , bags: , arrival airport, date and flight: , Makkah hotel and dates: , Madinah hotel and dates: , flight home: , Ziyarat: ');
const MESSAGE = 'Full Umrah trip. (Number) people, (number) bags. Arrive (airport) on (date), flight (number). Makkah hotel (name, dates). Madinah hotel (name, dates). Fly home from (airport) on (date). Need Ziyarat in (Makkah, Madinah or both).';
const HOURLY = rateFare('hourly', 'camry');
const LAST_DEPARTURE = UMRAH_1448.lastDeparture;

const TOC = [
    { id: 'split', label: 'Quick split' },
    { id: 'first', label: 'Makkah or Madinah first' },
    { id: 'itineraries', label: 'Sample itineraries' },
    { id: 'costs', label: 'What the rides cost' },
    { id: 'tips', label: 'Planning tips' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Umrah visa: enter within 30 days of issue; stay up to 90 days after arrival.',
    'A one year multiple entry Umrah visa also exists, with up to 90 days of stay in total.',
    'Umrah in Makkah and the Rawdah in Madinah each need their own Nusuk permit.',
    'Makkah to Madinah: about 450 km, about 4.5 to 5 hours by car.',
    `The 1448 season’s last departure date is ${LAST_DEPARTURE}.`,
];

const SPLIT = [
    ['5 days', '3', '2', '1'],
    ['7 days', '4', '3', '1'],
    ['10 days', '6', '4', '1'],
    ['14 days', '8', '6', '1'],
    ['21 days', '12', '9', '1'],
];

const PRAYERS = [
    ['2', '10'],
    ['3', '15'],
    ['4', '20'],
    ['6', '30'],
    ['8', '40'],
];

const FIRST = [
    ['Fly into', 'Jeddah', 'Madinah, or Jeddah then drive to Madinah'],
    ['Ihram', 'On the plane, before the Miqat', 'Later, at Abyar Ali on the way to Makkah'],
    ['First days', 'Umrah soon after landing, while you are fresh', 'Calm days of prayer and Ziyarat before Umrah'],
    ['Fly home from', 'Madinah or Jeddah', 'Jeddah, close to Makkah'],
    ['Good for', 'Pilgrims who want to do Umrah first', 'First timers, elders, families who want a gentle start'],
];

const TO_DO = [
    ['Umrah: Tawaf, Sai, hair cut', 'Prayers at Masjid an Nabawi'],
    ['Prayers in Masjid al Haram', 'Rawdah visit, with a Nusuk permit'],
    ['Extra Tawaf at quiet hours', 'Salam at the grave of the Prophet, peace be upon him'],
    ['Makkah Ziyarat: Jabal al Nour, Jabal Thawr, Mina, Arafat, Muzdalifah', 'Madinah Ziyarat: Quba, Uhud, Masjid al Qiblatain'],
    ['A second Umrah from Masjid Aisha, if you wish', 'Shopping for dates and gifts'],
];

const STAY = [
    ['Makkah', 'Clock Tower and Ajyad', 'Next to the Haram; costs more; some hotels are in the pedestrian zone'],
    ['Makkah', 'Ibrahim Al Khalil Road', 'Short walk, good balance of price and distance'],
    ['Makkah', 'Aziziyah and Misfalah', 'Lower prices; a daily ride or bus to the Haram'],
    ['Madinah', 'Central area around Masjid an Nabawi', 'Walk to every prayer; best for short stays'],
    ['Madinah', 'A little further out', 'Cheaper, but you need a ride for prayers'],
];

const ride = (href: string, label: string) => <Link key={href + label} href={href} className={link}>{label}</Link>;

const PLAN_7: ReactNode[][] = [
    ['1', 'Land in Jeddah in Ihram, perform Umrah', ride('/services/jeddah-airport-transfer', 'Jeddah Airport to Makkah hotel')],
    ['2 to 4', 'Prayers in the Haram, extra Tawaf at quiet hours', 'None, or hourly hire for Makkah Ziyarat'],
    ['5', 'Travel to Madinah after Fajr, Dhuhr at Masjid an Nabawi', ride('/services/makkah-madinah-taxi', 'Makkah to Madinah')],
    ['6', 'Madinah Ziyarat in the morning, Rawdah at your Nusuk time', ride('/services/ziyarat-tours', 'Madinah Ziyarat')],
    ['7', 'Prayers, shopping for dates', 'None'],
    ['8', 'Fly home', ride('/services/madinah-airport-transfer', 'Madinah hotel to Madinah Airport')],
];

const PLAN_10: ReactNode[][] = [
    ['1', 'Land in Madinah, rest', ride('/services/madinah-airport-transfer', 'Madinah Airport to hotel')],
    ['2 to 4', 'Prayers, Rawdah, Madinah Ziyarat on one morning', 'Madinah Ziyarat'],
    ['5', 'Leave after Fajr, Ihram at Abyar Ali, Umrah in the evening', ride(BLOG_PATHS.abyarAliMiqat, 'Madinah to Makkah with a Miqat stop')],
    ['6 to 10', 'Prayers in the Haram, Makkah Ziyarat on one morning', 'Hourly hire for Makkah Ziyarat'],
    ['11', 'Fly home; leave your hotel about 5.5 to 6 hours before an international flight', ride('/routes/makkah-to-jeddah-airport', 'Makkah hotel to Jeddah Airport')],
];

const PLAN_14: ReactNode[][] = [
    ['1', 'Land in Jeddah in Ihram, perform Umrah', 'Jeddah Airport to Makkah hotel'],
    ['2 to 8', 'Prayers, Makkah Ziyarat, a second Umrah from Masjid Aisha if you wish', 'Hourly hire as needed'],
    ['9', 'Travel to Madinah', 'Makkah to Madinah'],
    ['10 to 14', 'Prayers, Rawdah, Madinah Ziyarat', 'Madinah Ziyarat'],
    ['15', 'Fly home', 'Madinah hotel to Madinah Airport, or Madinah to Jeddah Airport'],
];

const SEASONS: ReactNode[][] = [
    ['Ramadan', <>Some pilgrims spend the last ten nights in Makkah; book early. See <Link href={EVENT_PATHS.ramadan} className={link}>Ramadan Umrah transport</Link>.</>],
    ['Winter holidays', 'Mild weather and busy weeks; good for families and elders. Book hotels and rides early.'],
    ['Summer', 'Travel between cities after Fajr or after Asr, and do Tawaf at night.'],
    ['Before Hajj', <>Umrah pauses each year; the 1448 season’s last departure is {LAST_DEPARTURE}. See <Link href={EVENT_PATHS.hajjSeason} className={link}>Hajj season and Umrah</Link>.</>],
];

const CARS = ['camry', 'staria', 'hiace'] as const;
type Car = (typeof CARS)[number];
const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;

function costRows(rides: [string, string][]) {
    const rows = rides.map(([label, id]) => [label, ...CARS.map((c) => sar(rateFare(id, c)))]);
    const totals = CARS.map((c) => rides.reduce((sum, [, id]) => sum + rateFare(id, c), 0));
    return { rows: [...rows, ['Total', ...totals.map(sar)]], totals };
}

const MAKKAH_FIRST = costRows([
    ['Jeddah Airport to Makkah hotel', 'jed-mak'],
    ['Makkah to Madinah', 'mak-mad'],
    ['Madinah Ziyarat', 'mad-ziyarat'],
    ['Madinah hotel to Madinah Airport', 'mad-madair'],
]);
const MADINAH_FIRST = costRows([
    ['Madinah Airport to hotel', 'madair-mad'],
    ['Madinah Ziyarat', 'mad-ziyarat'],
    ['Madinah to Makkah (ask for the Miqat stop)', 'mad-mak'],
    ['Makkah hotel to Jeddah Airport', 'mak-jed'],
]);
const COST_HEADERS = ['Ride', 'Camry, up to 4', 'Staria, up to 7', 'Hiace, up to 11'];
const gap = CARS.map((_, i) => Math.abs(MADINAH_FIRST.totals[i] - MAKKAH_FIRST.totals[i]));
const camryPerPerson = [MAKKAH_FIRST.totals[0], MADINAH_FIRST.totals[0]].map((t) => Math.round(t / 4)).sort((a, b) => a - b);

const tc = (c: Car, plan: typeof MAKKAH_FIRST) => sar(plan.totals[CARS.indexOf(c)]);

const TIPS = [
    'Book the Rawdah early. The Rawdah in Masjid an Nabawi needs its own Nusuk permit, and slots can fill weeks ahead.',
    'Do not cut Madinah too short. Two nights is the least we suggest; three or four lets you pray, visit the Rawdah and do Ziyarat without rushing.',
    'Travel between cities after Fajr. You reach the other city in time for Dhuhr and rest.',
    'Book all rides at once. Send the whole plan in one WhatsApp message and we confirm every ride and fare together.',
    `Check the season. Ramadan and the winter holidays are the busiest; Umrah pauses for Hajj each year, and the 1448 season’s last departure is ${LAST_DEPARTURE}.`,
    'Stay within your visa. Enter within 30 days of the visa being issued, and leave before your permitted stay ends.',
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the car and fixed fare for every ride of your plan.',
    'We confirm each pickup time with you on WhatsApp; at the airport, the driver calls you after you land.',
    'The driver helps with your bags on every ride.',
    'You pay after each ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How many days should I spend in Makkah and Madinah?', answer: 'A simple rule is a little more time in Makkah than in Madinah: for example 4 and 3 nights for a week, 6 and 4 for 10 days, or 8 and 6 for two weeks.' },
    { question: 'Is it better to go to Makkah or Madinah first?', answer: 'Both are fine. Makkah first suits pilgrims landing in Jeddah who want to perform Umrah straight away. Madinah first gives a calmer start, with Ihram at Abyar Ali on the way to Makkah.' },
    { question: 'How long can I stay in Saudi Arabia on a Umrah visa?', answer: 'You must enter within 30 days of the visa being issued, and you can then stay up to 90 days. A one year multiple entry Umrah visa allows up to 90 days of stay in total.' },
    { question: 'Do I need a permit for the Rawdah?', answer: 'Yes. The Rawdah in Masjid an Nabawi needs a separate Nusuk permit from your Umrah permit. Book early, because slots fill up.' },
    { question: 'How much does transport cost for a full Umrah trip?', answer: `With Ahsas Cab, the four main rides of a Makkah first trip cost ${tc('camry', MAKKAH_FIRST)} in a Camry, ${tc('staria', MAKKAH_FIRST)} in a Staria or ${tc('hiace', MAKKAH_FIRST)} in a Hiace, one price for the whole car.` },
    { question: 'Is 2 days in Madinah enough?', answer: 'It is the least we suggest. Three or four nights give you time for prayers, the Rawdah and Ziyarat without rushing.' },
    { question: 'Can I do more than one Umrah on one trip?', answer: 'Yes. Some pilgrims perform another Umrah from Masjid Aisha at Taneem. Each Umrah needs its own Nusuk permit, so check availability in the app.' },
    { question: 'What are the 40 prayers in Madinah?', answer: 'Some pilgrims try to pray 40 prayers at Masjid an Nabawi, about 8 days, based on a narration that scholars discuss. It is not a requirement; ask your scholar if you want guidance.' },
    { question: 'Which city should I fly home from?', answer: 'The city where your trip ends. If you finish in Madinah, fly from Madinah Airport; if you finish in Makkah, fly from Jeddah, about 1 to 1.5 hours away by car. Leave your Makkah hotel about 5.5 to 6 hours before an international flight.' },
];

const RELATED = [
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Makkah to Madinah: train, bus or taxi?', href: BLOG_PATHS.makkahMadinahTrain },
    { label: 'Madinah to Makkah: Ihram at Abyar Ali', href: BLOG_PATHS.abyarAliMiqat },
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Late for your flight from Makkah?', href: HELP_PATHS.lateFlight },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['how many days in Makkah and Madinah', 'Umrah itinerary 7 days', 'Umrah itinerary 10 days', '14 day Umrah plan', 'Makkah or Madinah first'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function DaysItineraryPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Days in Makkah and Madinah" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Almost every pilgrim asks the same question before booking hotels: how many nights in Makkah, and how many in Madinah? The
                    answer shapes your flights, your Nusuk bookings and your rides between the two cities. This guide gives simple splits for 7,
                    10 and 14 day trips, which city to start in, and the transport you need for each plan, including the{' '}
                    <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link> between them.
                </p>
                <ShortAnswer>
                    Spend a little more time in Makkah, where you perform Umrah, and at least 3 to 4 nights in Madinah. For 7 days, try 4 nights
                    in Makkah and 3 in Madinah; for 10 days, 6 and 4; for 14 days, 8 and 6. Once you enter Saudi Arabia on a Umrah visa you can
                    stay up to 90 days, but the visa must be used within 30 days of issue. Book the Rawdah visit in Madinah on Nusuk early,
                    because slots fill up.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Checked by the Ahsas Cab team in Al Jamiah, Makkah, planning rides for pilgrims between Makkah and Madinah since 2015. Rules
                    checked in December 2026. Visa and Nusuk rules change often; we review this guide every few months.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            {/* Split */}
            <Section id="split">
                <SectionHeading title="Quick Split Table" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <DataTable caption="Nights in Makkah and Madinah by trip length" headers={['Trip length', 'Nights in Makkah', 'Nights in Madinah', 'Ride between cities']} rows={SPLIT} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            This is a starting point, not a rule. Pilgrims who want more quiet days of prayer in Madinah can shift one or two nights
                            there.
                        </p>
                    </div>
                    <div>
                        <SubHeading>How Many Prayers at Masjid an Nabawi?</SubHeading>
                        <DataTable caption="Prayers at Masjid an Nabawi by nights in Madinah" headers={['Nights in Madinah', 'Prayers, about']} rows={PRAYERS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            At five prayers a day, it works out roughly as above. Some pilgrims aim for 40 prayers, based on a narration that scholars
                            discuss. It is not a requirement of Umrah or of visiting Madinah, so plan the nights that suit your time and budget, and
                            ask your scholar if you want guidance.
                        </p>
                    </div>
                </div>
            </Section>

            {/* First */}
            <Section id="first" tone="muted">
                <SectionHeading title="Makkah First or Madinah First?" />
                <p className={`mb-6 max-w-3xl ${prose}`}>Both work. The choice usually depends on your flights and how you want to start.</p>
                <DataTable caption="Makkah first against Madinah first" headers={['', 'Makkah first', 'Madinah first']} rows={FIRST} stickyFirstColumn />
                <div className="mt-6 max-w-3xl space-y-4">
                    <p className={prose}>
                        Makkah first suits most pilgrims landing in Jeddah: you land in Ihram, perform Umrah, then end the trip in the calm of
                        Madinah and fly home from there. Our guide to{' '}
                        <Link href={BLOG_PATHS.landingJeddah} className={link}>landing at Jeddah Airport for Umrah</Link> covers the first day.
                    </p>
                    <p className={prose}>
                        Madinah first gives you time to rest and settle. You enter Ihram at Abyar Ali on the way to Makkah; see{' '}
                        <Link href={BLOG_PATHS.abyarAliMiqat} className={link}>Madinah to Makkah: Ihram at Abyar Ali</Link>. Ending in Makkah also
                        means a short ride to Jeddah Airport for your flight home.
                    </p>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>What to Do in Each City</SubHeading>
                        <DataTable caption="What to do in Makkah and Madinah" headers={['Makkah', 'Madinah']} rows={TO_DO} />
                    </div>
                    <div>
                        <SubHeading>Where to Stay in Each City</SubHeading>
                        <DataTable caption="Where to stay in Makkah and Madinah" headers={['City', 'Area', 'Why']} rows={STAY} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            For short trips, staying close saves the most time. If you stay further out, our hourly hire starts from SAR {HOURLY}.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Itineraries */}
            <Section id="itineraries">
                <SectionHeading title="Sample Itineraries With Every Ride" />
                <div className="space-y-10">
                    <div>
                        <SubHeading>7 Nights: Makkah First, Fly Home From Madinah</SubHeading>
                        <DataTable caption="7 night Umrah itinerary, Makkah first" headers={['Day', 'Plan', 'Ride']} rows={PLAN_7} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>10 Nights: Madinah First, Fly Home From Jeddah</SubHeading>
                        <DataTable caption="10 night Umrah itinerary, Madinah first" headers={['Day', 'Plan', 'Ride']} rows={PLAN_10} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>14 Nights: Makkah First, With a Second Umrah</SubHeading>
                        <DataTable caption="14 night Umrah itinerary with a second Umrah" headers={['Day', 'Plan', 'Ride']} rows={PLAN_14} stickyFirstColumn />
                    </div>
                </div>
                <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
                    <div className="space-y-8">
                        <div>
                            <SubHeading>A Short 5 Night Trip</SubHeading>
                            <p className={prose}>
                                With only 5 nights, keep it simple: 3 in Makkah, 2 in Madinah, and fly out of Madinah. Skip Ziyarat in one city if
                                you are short of time, and book the Rawdah on Nusuk before you travel.
                            </p>
                        </div>
                        <div>
                            <SubHeading>Travelling With Elders</SubHeading>
                            <p className={prose}>
                                Add one rest day in each city, keep the Makkah to Madinah ride in the morning, and choose hotels close to each
                                mosque. See <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>Umrah with elderly parents</Link>.
                            </p>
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
                <div className="mt-10">
                    <SubHeading>Adjust the Plan to the Season</SubHeading>
                    <DataTable caption="How to adjust your Umrah plan by season" headers={['Season', 'Change to the plan']} rows={SEASONS} stickyFirstColumn />
                </div>
            </Section>

            {/* Costs */}
            <Section id="costs" tone="muted">
                <SectionHeading title="What the Rides Cost for Each Plan" intro="All fares are one price for the whole car, from the Ahsas Cab rate list." />
                <div className="space-y-10">
                    <div>
                        <SubHeading>Makkah First, Fly Home From Madinah (7 or 14 Nights)</SubHeading>
                        <DataTable caption="Ride costs, Makkah first plan" headers={COST_HEADERS} rows={MAKKAH_FIRST.rows} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>Madinah First, Fly Home From Jeddah (10 Nights)</SubHeading>
                        <DataTable caption="Ride costs, Madinah first plan" headers={COST_HEADERS} rows={MADINAH_FIRST.rows} stickyFirstColumn />
                    </div>
                </div>
                <div className="mt-6 max-w-3xl space-y-4">
                    <p className={prose}>Makkah Ziyarat or any extra local ride is by the hour, from SAR {HOURLY}.</p>
                    <p className={prose}>
                        What the numbers show: the two plans cost almost the same, only SAR {Math.min(...gap)} to {Math.max(...gap)} apart for the
                        whole car. So choose Makkah first or Madinah first by your flights and how you want to start, not by transport cost. A
                        family of 4 in a Camry pays about SAR {camryPerPerson[0]} to {camryPerPerson[1]} a person for every ride of the trip.
                    </p>
                </div>
            </Section>

            {/* Tips */}
            <Section id="tips">
                <SectionHeading title="Planning Tips" />
                <div className="max-w-3xl">
                    <CheckList items={TIPS} />
                    <p className={`mt-6 ${prose}`}>
                        Choosing between the train and a car for the ride between cities? See{' '}
                        <Link href={BLOG_PATHS.makkahMadinahTrain} className={link}>Makkah to Madinah: train, bus or taxi</Link>.
                    </p>
                </div>
            </Section>

            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <Section>
                <SectionHeading title="Book All Your Rides in One Message" intro="Pay after each ride, no deposit, no cancellation charge." />
                <CtaBox href={WHATSAPP} button="Plan my rides">
                    Send your dates, hotels and flights on WhatsApp at {BUSINESS_PHONE.display}. We plan every ride of your trip and confirm the
                    fixed fares in under 5 minutes, 24 hours a day.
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
                title="Every Ride of Your Umrah, One Message"
                text={`Send your full plan on WhatsApp or call ${BUSINESS_PHONE.display}. Fixed fares for every ride, paid after each one.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
