import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { rateFare } from '@/data/help-content';
import { FAQ_PATH } from '@/data/faq-hub';
import type { FareVehicleId } from '@/data/home-content';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.transportPlan;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Umrah Transport Plan: Every Ride, Timing and Fares';
const DESCRIPTION = `Plan every Umrah ride: airport arrival, Makkah to Madinah, ziyarat and the ride home, with timing and fares. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, full Umrah trip. Landing (Jeddah or Madinah), date and time: , flight: , people: , large bags: , Makkah hotel and dates: , Madinah hotel and dates: , ziyarat: , flying home from: ');
const MESSAGE = 'Full Umrah trip. Landing (Jeddah or Madinah) (date and time), flight (number), terminal (number). (Number) people, (number) large bags. Makkah hotel: (name), (dates). Madinah hotel: (name), (dates). Ziyarat: (Makkah, Madinah or both). Flying home from (Jeddah or Madinah) on (date and time).';

const f = rateFare;
const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
const HOURLY = f('hourly', 'camry');

const CARS: [string, FareVehicleId, number][] = [
    ['Camry, up to 4', 'camry', 4],
    ['Staria or H1 Starex, up to 7', 'staria', 7],
    ['Hiace, up to 11', 'hiace', 11],
    ['GMC Yukon, up to 7', 'gmc', 7],
    ['Coaster, 17 to 21', 'coaster', 21],
];
const NAMES: Record<FareVehicleId, string> = { camry: 'Toyota Camry', staria: 'Hyundai Staria or H1 Starex', starex: 'H1 Starex', hiace: 'Toyota Hiace', gmc: 'GMC Yukon', coaster: 'Toyota Coaster' };
const SEATS: Record<string, string> = { camry: 'Up to 4', staria: 'Up to 7', hiace: 'Up to 11', gmc: 'Up to 7', coaster: '17 to 21' };

/** Makkah first: arrival, Makkah to Madinah, Madinah Ziyarat, then home from Jeddah or from Madinah Airport. */
const HOME_JEDDAH = ['jed-mak', 'mak-mad', 'mad-ziyarat', 'mad-jed'];
const HOME_MADINAH = ['jed-mak', 'mak-mad', 'mad-ziyarat', 'mad-madair'];
const total = (rides: string[], v: FareVehicleId) => rides.reduce((sum, r) => sum + f(r, v), 0);
const MAIN_JED = total(HOME_JEDDAH, 'camry');
const MAIN_MAD = total(HOME_MADINAH, 'camry');
const MAK_ZIYARAT = f('mak-ziyarat', 'camry');
const BUDGET = CARS.map(([car, v, seats]) => [car, sar(total(HOME_JEDDAH, v)), sar(total(HOME_MADINAH, v)), `About ${sar(Math.round(total(HOME_JEDDAH, v) / seats))}`]);

const TOC = [
    { id: 'glance', label: 'Every ride' },
    { id: 'arrival', label: 'Arrival' },
    { id: 'between', label: 'Makkah and Madinah' },
    { id: 'ziyarat', label: 'Ziyarat' },
    { id: 'home', label: 'Ride home' },
    { id: 'planner', label: 'Planner and budget' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Arrive at Jeddah Airport at least 4 hours, and no more than 6 hours, before your flight.',
    'Makkah first: wear Ihram on the plane. Madinah first: enter Ihram at Abyar Ali later.',
    'Makkah to Madinah by car takes about 4.5 to 5 hours.',
    'Makkah Ziyarat takes about 3 to 4 hours by car; Madinah Ziyarat about 3 hours.',
    'Ahsas Cab: no prepayment, no cancellation charge, pay after each ride.',
];

const EVERY_RIDE = [
    ['Jeddah Airport to Makkah hotel', 'Day you land', 'About 1 to 1.5 hours', sar(f('jed-mak', 'camry'))],
    ['Makkah Ziyarat', 'Any free day', 'About 3 to 4 hours', `${sar(MAK_ZIYARAT)}, or by the hour from ${sar(HOURLY)}`],
    ['Makkah to Madinah', 'Middle of the trip', 'About 4.5 to 5 hours', sar(f('mak-mad', 'camry'))],
    ['Madinah Ziyarat', 'Any free day', 'About 3 hours', sar(f('mad-ziyarat', 'camry'))],
    ['Madinah to Jeddah Airport', 'Day you fly home', 'About 4 to 5 hours', sar(f('mad-jed', 'camry'))],
    ['Or: Madinah hotel to Madinah Airport', 'Day you fly home', 'About 20 to 30 minutes', sar(f('mad-madair', 'camry'))],
];

const fareRowsFor = (route: string) => CARS.map(([, v]) => [NAMES[v], SEATS[v], sar(f(route, v))]);
const fareRowsShort = (route: string) => CARS.map(([, v]) => [NAMES[v], sar(f(route, v))]);

const MAKKAH_PLACES = [
    ['Jabal al Nour, Cave of Hira', 'About 4 km north', 'About 1,200 steps to the cave; not for people with mobility problems'],
    ['Jabal Thawr', 'About 6 km south', 'Hard climb, about 60 to 90 minutes; many view it from below'],
    ['Mina', 'About 6 km east', 'Seen from the car; pair it with Arafat'],
    ['Muzdalifah', 'About 10 km east', 'On the way to or from Arafat'],
    ['Arafat, Jabal ar Rahmah', 'About 20 km east', 'Easy by car; closed during Hajj'],
];

const DEPARTURES = [
    ['6:00 am', '12:00 am to 12:30 am'],
    ['12:00 pm', '6:00 am to 6:30 am'],
    ['6:00 pm', '12:00 pm to 12:30 pm'],
    ['11:00 pm', '5:00 pm to 5:30 pm'],
];

const PLANNER = [
    ['7 days', 'Arrival, Makkah to Madinah, Madinah Ziyarat, ride home', 'Ziyarat on a day between prayers in Madinah; skip Makkah Ziyarat or keep it short'],
    ['10 days', 'Arrival, Makkah Ziyarat, Makkah to Madinah, Madinah Ziyarat, ride home', 'Makkah Ziyarat on day 2 or 3, after you rest from Umrah'],
    ['14 days or more', 'All of the above, plus a ride to Masjid Aisha for a second Umrah', 'Spread the ziyarat out; keep the last day free of anything but the airport'],
];

const RULES = [
    'Book all rides in one message before you fly, then confirm each ride a day ahead on WhatsApp.',
    'Leave the long ride for a rested day. Do not plan Makkah to Madinah on the same day as a late night Umrah.',
    'Do ziyarat between prayers, so you are back at the Haram for the next one.',
    'Leave Makkah 5.5 to 6 hours before a Jeddah flight, or 6.5 to 7 hours in busy seasons.',
    'Keep the last day simple: pack the night before, and keep passport, tickets and Zamzam rules in mind.',
];

const ONE_BOOKING = [
    ['Price', 'Found out each time', 'Known before you fly'],
    ['Car size', 'Can change each ride', 'Same right car for your group'],
    ['Contact', 'A new number each time', 'One WhatsApp number for the whole trip'],
    ['Stress on travel days', 'Higher', 'Lower'],
];

const ZIYARAT_ROUTE = [
    ['1. Jabal al Nour', 'About 4 km north', 'Go early, before the heat and crowds'],
    ['2. Mina', 'About 6 km east', 'On the way east'],
    ['3. Muzdalifah', 'About 10 km east', 'Between Mina and Arafat'],
    ['4. Arafat, Jabal ar Rahmah', 'About 20 km east', 'Furthest point of the trip'],
    ['5. Jabal Thawr', 'About 6 km south', 'On the way back toward the Haram'],
];

const POINTS = [
    ['Jeddah Airport, Terminal 1 and Terminal 4', 'North Jeddah', 'Arrival and the ride home'],
    ['Hajj and Umrah Terminal', 'Jeddah Airport', 'Arrival for some Umrah flights; tell us when you book'],
    ['Your Makkah hotel', 'Near the Haram or in districts such as Al Jamiah', 'Arrival, ziyarat and the ride to Madinah'],
    ['Makkah Haramain station', 'Al Rusaifah, a few km from the Haram', `If you take the train for one leg; hotel to station is ${sar(f('mak-train', 'camry'))} for a Camry`],
    ['Masjid Aisha, Taneem', 'About 7 km from the Haram', 'Second Umrah'],
    ['Abyar Ali Miqat', 'About 14 km from Masjid an Nabawi', 'Madinah to Makkah, in Ihram'],
    ['Your Madinah hotel', 'Markaziyah north or south side, or outer districts', 'Arrival, ziyarat and the ride home'],
    ['Madinah Airport', 'About 15 to 20 km from the mosque', 'Ride home if you fly from Madinah'],
];

const MISTAKES = [
    ['Booking the Makkah to Madinah ride the morning after a late night Umrah', 'A tired 5 hour ride', 'Leave a rest day between them'],
    ['Leaving Makkah 3 hours before a Jeddah flight', 'Rushing at check in', 'Leave 5.5 to 6 hours before'],
    ['Doing Makkah Ziyarat at midday in summer', 'Heat at Jabal al Nour', 'Start early in the morning'],
    ['Planning ziyarat across a prayer time', 'Missing the prayer at the Haram', 'Go between prayers'],
    ['Not sending the bag count', 'A small car for many suitcases', 'Send the number of large bags'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the right car for each ride and the fixed fares.',
    'We confirm every ride on WhatsApp, with dates, times, terminals and hotels.',
    'On each day, the driver calls you, meets you and helps with your luggage.',
    'You pay after each ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How many taxi rides do I need for Umrah?', answer: 'A typical trip needs four to six: the arrival ride, Makkah to Madinah, one or two ziyarat trips, and the ride home.' },
    { question: 'How much does Umrah transport cost in total?', answer: `For a Camry, about ${sar(MAIN_JED)} for the main rides with a Madinah Ziyarat if you fly home from Jeddah, or ${sar(MAIN_MAD)} if you fly home from Madinah. Add ${sar(MAK_ZIYARAT)} for a Makkah Ziyarat tour.` },
    { question: 'When should I leave Makkah for my flight from Jeddah?', answer: 'About 5.5 to 6 hours before your flight, or 6.5 to 7 hours in busy seasons, so you reach the airport at least 4 hours early.' },
    { question: 'Can I do Makkah Ziyarat by taxi?', answer: `Yes. The Makkah Ziyarat tour is ${sar(MAK_ZIYARAT)} for a Camry and takes about 3 to 4 hours, covering Jabal al Nour, Jabal Thawr, Mina, Muzdalifah and Arafat. You can also hire a car by the hour from ${sar(HOURLY)}.` },
    { question: 'What does the Madinah Ziyarat include?', answer: `Places such as Masjid Quba, Masjid al Qiblatain and Mount Uhud. It costs ${sar(f('mad-ziyarat', 'camry'))} for a Camry.` },
    { question: 'Can I book all my rides at once?', answer: 'Yes. Send all your rides in one WhatsApp message, and we confirm each car and fare. You pay after each ride.' },
    { question: 'Can I visit Arafat during Hajj?', answer: 'No. Arafat is closed to visitors during Hajj. Plan Makkah Ziyarat outside the Hajj days.' },
    { question: 'Can elderly pilgrims visit Jabal al Nour?', answer: 'The climb to the Cave of Hira is about 1,200 steps and is not suited to people with mobility problems. Many pilgrims view the mountain from the base by car instead.' },
    { question: 'Can you take me from my Makkah hotel to the Haramain station?', answer: `Yes. It is ${sar(f('mak-train', 'camry'))} for a Camry. Tell us your train time when you book.` },
];

const RELATED = [
    { label: 'Umrah Taxi Service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'How to book an Umrah taxi in Saudi Arabia', href: BLOG_PATHS.bookUmrahTaxi },
    { label: 'Umrah taxi vs Uber, Careem and airport taxis', href: BLOG_PATHS.taxiVsApps },
    { label: 'Madinah first or Makkah first', href: BLOG_PATHS.madinahOrMakkahFirst },
    { label: 'How many days in Makkah and Madinah', href: BLOG_PATHS.daysItinerary },
    { label: 'Landing at Jeddah Airport for Umrah', href: BLOG_PATHS.landingJeddah },
    { label: 'Jeddah stopover before your flight', href: BLOG_PATHS.jeddahStopover },
    { label: 'Jeddah Airport to Madinah: train, car, bus or flight?', href: BLOG_PATHS.jeddahMadinahOptions },
    { label: 'Makkah Ziyarat taxi', href: '/routes/makkah-ziyarat-taxi' },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Umrah transport plan', 'Umrah taxi service Saudi Arabia', 'Umrah transport cost', 'Makkah ziyarat taxi', 'Madinah ziyarat taxi'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function TransportPlanPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Umrah Transport Plan" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Many Umrah trips are planned hotel by hotel, but the rides in between are left to the last minute. That is when pilgrims
                    end up bargaining at the airport, squeezing bags into a small car, or rushing to catch a flight. This guide maps every
                    ride of a typical Umrah trip, from the moment you land to the moment you fly home, with timing, Ihram notes and fares, so
                    you can plan all of it before you leave home. For the service itself, see{' '}
                    <Link href="/umrah-taxi-service-saudi-arabia" className={link}>Umrah Taxi Service in Saudi Arabia</Link>.
                </p>
                <ShortAnswer>
                    A typical Umrah trip needs four to six rides: the airport ride on arrival, the ride between Makkah and Madinah, one or two
                    ziyarat trips, and the ride to the airport to fly home. Plan them all at once. Leave your Makkah hotel about 5.5 to 6
                    hours before your flight from Jeddah. With Ahsas Cab, a full Camry trip with ziyarat in both cities costs about{' '}
                    {sar(MAIN_JED + MAK_ZIYARAT)} if you fly home from Jeddah, or about {sar(MAIN_MAD + MAK_ZIYARAT)} if you fly home from
                    Madinah, paid after each ride.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims between Jeddah, Makkah and Madinah since 2015. Airport
                    timing and Ihram guidance checked against official and news sources in December 2026; fares from the Ahsas Cab rate list.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="glance">
                <SectionHeading title="Every Ride at a Glance" />
                <DataTable caption="Every ride of a typical Umrah trip" headers={['Ride', 'When', 'Time by car', 'Camry fare']} rows={EVERY_RIDE} stickyFirstColumn />
            </Section>

            {/* Arrival */}
            <Section id="arrival" tone="muted">
                <SectionHeading title="Ride 1: The Arrival Ride" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>If You Go to Makkah First</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            Wear Ihram on the plane before it passes the Miqat; the Ministry of Hajj and Umrah says pilgrims arriving first in
                            Jeddah must not wait until after landing. After immigration and bags, ride about 1 to 1.5 hours to Makkah. We drop
                            pilgrims in Ihram near the Haram and help with luggage, so you can go to Umrah when you are ready. See{' '}
                            <Link href={BLOG_PATHS.landingJeddah} className={link}>landing at Jeddah Airport for Umrah</Link>.
                        </p>
                        <DataTable caption="Jeddah Airport to Makkah fares by car" headers={['Car', 'Passengers', 'Jeddah Airport to Makkah']} rows={fareRowsFor('jed-mak')} stickyFirstColumn />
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
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>If You Go to Madinah First</SubHeading>
                        <p className={prose}>
                            No Ihram on landing. Ride about 4 to 5 hours from Jeddah Airport to your Madinah hotel, from{' '}
                            {sar(f('jed-mad', 'camry'))} for a Camry. See{' '}
                            <Link href={BLOG_PATHS.jeddahMadinahRoad} className={link}>Jeddah Airport to Madinah by road</Link>, or compare
                            the train in <Link href={BLOG_PATHS.jeddahMadinahOptions} className={link}>Jeddah Airport to Madinah: train, car,
                            bus or flight</Link>. Not sure which city comes first? See{' '}
                            <Link href={BLOG_PATHS.madinahOrMakkahFirst} className={link}>Madinah first or Makkah first</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>What to Send for the Arrival Ride</SubHeading>
                        <p className={prose}>
                            Flight number, landing time, terminal, hotel, number of people and large bags, and whether you will be in Ihram. The
                            driver calls you after you land. For the full booking checklist, see{' '}
                            <Link href={BLOG_PATHS.bookUmrahTaxi} className={link}>how to book an Umrah taxi in Saudi Arabia</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Between cities */}
            <Section id="between">
                <SectionHeading
                    title="Ride 2: Between Makkah and Madinah"
                    intro="The ride between the two cities takes about 4.5 to 5 hours by car. It is the longest ride of most trips, so pick a car with room to rest."
                />
                <div className="grid gap-10 lg:grid-cols-2">
                    <DataTable caption="Makkah to Madinah fares by car" headers={['Car', 'Makkah to Madinah, either way']} rows={fareRowsShort('mak-mad')} stickyFirstColumn />
                    <div>
                        <p className={prose}>
                            Going from Madinah to Makkah? Enter Ihram at Abyar Ali, about 14 km from Masjid an Nabawi, before you continue. A
                            stop there can be arranged; mention it when you book. See{' '}
                            <Link href={BLOG_PATHS.abyarAliMiqat} className={link}>Ihram at Abyar Ali</Link>.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            If you are travelling alone with one bag, the Haramain train can be cheaper. See{' '}
                            <Link href={BLOG_PATHS.makkahMadinahTrain} className={link}>Makkah to Madinah: train, taxi or bus</Link>. For the
                            car service, see <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Ziyarat */}
            <Section id="ziyarat" tone="muted">
                <SectionHeading title="Ride 3: Ziyarat in Makkah" />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    The main ziyarat places around Makkah are spread out, so a car is the easy way to see them in one trip. Many pilgrims view
                    the mountains from the base; climbing takes time and fitness.
                </p>
                <DataTable caption="Makkah ziyarat places and distances" headers={['Place', 'Roughly from the Haram', 'Good to know']} rows={MAKKAH_PLACES} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Our <Link href="/routes/makkah-ziyarat-taxi" className={link}>Makkah Ziyarat tour</Link> is {sar(MAK_ZIYARAT)} for a Camry
                    and takes about 3 to 4 hours. If you want more time or extra stops, hire the car by the hour from {sar(HOURLY)}. Tell us
                    which places you want, and we confirm the time and fare.
                </p>
                <p className={`mt-3 max-w-3xl ${prose}`}>
                    A second Umrah? Pilgrims already in Makkah often enter Ihram again at Masjid Aisha in Taneem, about 7 km from the Haram.
                    Ask us for the fare when you book.
                </p>
                <div className="mt-10">
                    <SubHeading>A Suggested Makkah Ziyarat Route</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>
                        This is the order we suggest, so the car does not go back and forth across the city. It is our own route, and your
                        driver can change it for traffic or prayer times.
                    </p>
                    <DataTable caption="Suggested Makkah ziyarat route order" headers={['Stop', 'Direction from the Haram', 'Why in this order']} rows={ZIYARAT_ROUTE} stickyFirstColumn />
                </div>
            </Section>

            <Section>
                <SectionHeading title="Ride 4: Ziyarat in Madinah" />
                <div className="max-w-3xl">
                    <p className={prose}>
                        The <Link href="/routes/madinah-ziyarat-taxi" className={link}>Madinah Ziyarat</Link> covers places such as Masjid
                        Quba, the first mosque in Islam, Masjid al Qiblatain, and Mount Uhud, in about 3 hours. It costs{' '}
                        {sar(f('mad-ziyarat', 'camry'))} for a Camry, {sar(f('mad-ziyarat', 'staria'))} for a Staria or H1 Starex and{' '}
                        {sar(f('mad-ziyarat', 'hiace'))} for a Hiace.
                    </p>
                    <p className={`mt-3 ${prose}`}>
                        The best time is between prayers, so you are back at Masjid an Nabawi for the next one. Not sure where to stay? See{' '}
                        <Link href={BLOG_PATHS.whereToStayMadinah} className={link}>where to stay in Madinah</Link>.
                    </p>
                </div>
            </Section>

            {/* Home */}
            <Section id="home" tone="muted">
                <SectionHeading title="Ride 5: The Ride Home" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Flying Home From Jeddah</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            Jeddah Airport asks passengers to arrive at least 4 hours, and no more than 6 hours, before the flight. From a Makkah
                            hotel, that means leaving about 5.5 to 6 hours before your flight, or 6.5 to 7 hours in busy seasons.
                        </p>
                        <DataTable caption="When to leave your Makkah hotel by flight time" headers={['Your flight time', 'Leave your Makkah hotel around']} rows={DEPARTURES} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Makkah to Jeddah Airport is {sar(f('mak-jed', 'camry'))} for a Camry. From Madinah to Jeddah Airport, about 4 to 5
                            hours, it is {sar(f('mad-jed', 'camry'))}. See{' '}
                            <Link href={BLOG_PATHS.leaveMakkahJeddah} className={link}>when to leave Makkah for Jeddah Airport</Link>. With
                            hours to spare, see <Link href={BLOG_PATHS.jeddahStopover} className={link}>a Jeddah stopover before your
                            flight</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Flying Home From Madinah</SubHeading>
                        <p className={prose}>
                            Madinah Airport is about 20 to 30 minutes from the mosque. Madinah hotel to Madinah Airport is{' '}
                            {sar(f('mad-madair', 'camry'))} for a Camry. Check your airline’s advice on how early to arrive. See{' '}
                            <Link href={BLOG_PATHS.leavingMadinah} className={link}>Madinah hotel to airport</Link>.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Carrying Zamzam Home</SubHeading>
                        </div>
                        <p className={prose}>
                            Rules differ by airport and airline. At Jeddah, one factory sealed 5 litre Zamzam container is allowed, not inside a
                            suitcase. See <Link href={BLOG_PATHS.jeddahZamzamLuggage} className={link}>Jeddah Airport Zamzam and luggage
                            rules</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Planner and budget */}
            <Section id="planner">
                <SectionHeading
                    title="Ride Planner by Trip Length"
                    intro="This is our own planning guide, built from the trips we drive. Use it as a starting point and change it to fit your hotels and flights."
                />
                <DataTable caption="Rides to plan by trip length" headers={['Trip length', 'Rides to plan', 'Suggested days']} rows={PLANNER} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    For day by day plans, see <Link href={BLOG_PATHS.daysItinerary} className={link}>how many days in Makkah and Madinah</Link>.
                </p>
                <div className="mt-10">
                    <SubHeading>Your Whole Trip Budget</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>
                        Fares for the main rides, Makkah first, with a Madinah Ziyarat. A Makkah Ziyarat tour is on top, from{' '}
                        {sar(MAK_ZIYARAT)} for a Camry.
                    </p>
                    <DataTable
                        caption="Whole Umrah trip taxi budget by car"
                        headers={['Car', 'Fly home from Jeddah', 'Fly home from Madinah', 'Per person, full car, Jeddah']}
                        rows={BUDGET}
                        stickyFirstColumn
                    />
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>The Five Timing Rules We Give Every Pilgrim</SubHeading>
                        <NumberedList items={RULES} />
                    </div>
                    <div>
                        <SubHeading>Why One Booking for All Rides Helps</SubHeading>
                        <DataTable caption="Booking ride by ride or all at once" headers={['', 'Booking ride by ride', 'One booking for all rides']} rows={ONE_BOOKING} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            <Section tone="muted">
                <SectionHeading title="Pickup and Drop Points for Each Ride" />
                <DataTable caption="Pickup and drop points on an Umrah trip" headers={['Point', 'Where it is', 'Which ride']} rows={POINTS} stickyFirstColumn />
                <div className="mt-10">
                    <SubHeading>Timing Mistakes We See Most Often</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>From our own trips, these are the mistakes that cause the most stress.</p>
                    <DataTable caption="Common Umrah timing mistakes" headers={['Mistake', 'What happens', 'Better plan']} rows={MISTAKES} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        Choosing between an app and a booked car for a ride? See{' '}
                        <Link href={BLOG_PATHS.taxiVsApps} className={link}>Umrah taxi vs Uber, Careem and airport taxis</Link>.
                    </p>
                </div>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    More answers are in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section tone="muted">
                <SectionHeading title="Book Your Whole Umrah Trip" />
                <CtaBox href={WHATSAPP} button="Plan all my rides">
                    Send your flights, hotels and dates on WhatsApp or call {BUSINESS_PHONE.display}. We reply in under 5 minutes, 24 hours a
                    day on WhatsApp, with the cars and fixed fares for every ride. Pay after each ride, no deposit, no cancellation charge.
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
                title="Every Ride Planned Before You Fly"
                text={`Send your flights and hotels on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare for each ride, paid after the ride.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
