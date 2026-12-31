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
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.taxiVsApps;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Umrah Taxi vs Uber, Careem and Airport Taxi in Saudi';
const DESCRIPTION = `Uber, Careem, airport taxi or a booked Umrah taxi? See which ride is best for each part of your Umrah trip. Book on WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Umrah taxi. Flight number and landing time: , airport and terminal: , people: , large bags: , from: , to: , in Ihram: ');
const MESSAGE = 'Umrah taxi. Flight (number), landing (Jeddah or Madinah) (date and time), terminal (number). (Number) people, (number) large bags. From (airport or hotel) to (hotel or city). In Ihram: (yes or no).';

const f = rateFare;
const HOURLY = f('hourly', 'camry');
const MADAIR = f('madair-mad', 'camry');
/** The Madinah Airport official taxi tariff, as published by the airport; also used on the Madinah arrival guide. */
const MAD_AIRPORT_TAXI = { five: 75, seven: 90 };

const TOC = [
    { id: 'glance', label: 'At a glance' },
    { id: 'apps', label: 'Uber and Careem' },
    { id: 'airport-taxi', label: 'Airport taxis' },
    { id: 'booked', label: 'Booked Umrah taxi' },
    { id: 'ride-by-ride', label: 'Ride by ride' },
    { id: 'costs', label: 'Hidden costs' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Ride hailing apps work in Makkah, with strong coverage around the Haram, but need a Saudi data connection.',
    'App cars cannot pick up right outside the Haram gates because of traffic rules.',
    'UberXL takes up to 6 people; larger groups need two cars or a van.',
    'Official airport taxis wait at a rank outside arrivals; use the meter or agree the fare first.',
    'A booked Umrah taxi gives one fixed fare for the whole car. With Ahsas Cab you pay after the ride.',
];

const GLANCE = [
    ['How you get it', 'In the app, when you need it', 'Taxi rank outside arrivals', 'WhatsApp or phone, before you travel'],
    ['Price', 'Shown in the app; can rise at busy times', 'Meter, or agreed at the rank', 'Fixed, for the whole car'],
    ['Needs', 'Saudi data or Wi Fi, an account', 'Cash or card', 'A message before you travel'],
    ['Group size', 'Up to 4, or 6 in a larger car', 'Standard cars; larger cars at some airports', 'Up to 21, with Staria, Hiace and Coaster'],
    ['Luggage', 'Depends on the car that comes', 'Depends on the car', 'The car is matched to your bags'],
    ['Best for', 'Short rides inside a city', 'No booking, short wait', 'Airport arrivals, city to city trips, families'],
];

const BEFORE_LANDING = [
    'A Saudi data connection, through roaming or a local SIM bought after customs',
    'The app installed and your account set up, with a working payment method',
    'Your hotel name and a map pin saved offline',
];

const APP_PROS = [
    ['Easy for short rides inside Makkah or Madinah', 'Needs Saudi data and an app account'],
    ['Price shown before you ride', 'Price can rise at busy times'],
    ['Often the cheapest option for 1 or 2 people on short trips', 'The car may be too small for many bags'],
    ['No booking needed', 'Cannot pick up right outside the Haram gates'],
    ['', 'Large groups need two cars'],
];

const TAXI_PROS = [
    ['No booking, no app', 'Queues in busy hours'],
    ['Licensed and at a fixed rank', 'Fare by meter or agreed at the curb at Jeddah'],
    ['Good value for short rides from Madinah Airport', 'You get the next car in line, not one matched to your bags'],
    ['', 'The driver does not know your plan before you arrive'],
];

const BOOKED_HELPS = [
    'Landing in Ihram: we drop pilgrims in Ihram near the Haram and help with luggage, so you can go straight to Umrah.',
    'Long trips: Makkah to Madinah or Jeddah Airport to Madinah, where you want one driver for 4 to 5 hours.',
    'Families and groups: Staria, H1 Starex, Hiace and Coaster cars mean the whole group rides together.',
    'Many bags: the car is matched to your bag count before it comes.',
    'No data on landing: you saved our number before the flight, and the driver calls you.',
];

const BOOKED_PROS = [
    ['One fixed fare for the whole car', 'Needs a message before you travel'],
    ['The car fits your group and bags', 'Can cost more than an app for 1 or 2 people on a short ride'],
    ['Driver calls you after landing', 'Not ideal for a quick 10 minute hop'],
    ['Pay after the ride, no cancellation charge', ''],
    ['Urdu, Arabic and English speaking team', ''],
];

const RIDE_BY_RIDE = [
    ['Jeddah Airport to Makkah', 'App, airport taxi or booked taxi', `Booked taxi (Camry SAR ${f('jed-mak', 'camry')})`, `Booked taxi (Staria SAR ${f('jed-mak', 'staria')})`, `Booked taxi (Hiace SAR ${f('jed-mak', 'hiace')} or Coaster SAR ${f('jed-mak', 'coaster')})`],
    ['Hotel to the Haram, inside Makkah', 'Walk or app', 'App', 'App, or two cars', 'Hotel bus or a booked van'],
    ['Makkah Ziyarat', 'App or booked taxi', 'Booked taxi', 'Booked taxi', 'Booked van or Coaster'],
    ['Makkah to Madinah', 'Train or booked taxi', `Booked taxi (Camry SAR ${f('mak-mad', 'camry')})`, `Booked taxi (Staria SAR ${f('mak-mad', 'staria')})`, `Booked taxi (Hiace SAR ${f('mak-mad', 'hiace')})`],
    ['Madinah Airport to hotel', 'Official airport taxi', 'Official airport taxi', 'Official airport taxi (7 seats) or booked taxi', 'Booked taxi'],
    ['Makkah to Jeddah Airport', 'App or booked taxi', `Booked taxi (Camry SAR ${f('mak-jed', 'camry')})`, `Booked taxi (Staria SAR ${f('mak-jed', 'staria')})`, `Booked taxi (Hiace SAR ${f('mak-jed', 'hiace')})`],
];

const HIDDEN = [
    ['Mobile data on landing', 'Needed', 'Not needed', 'Not needed if you saved our number'],
    ['A second car for a big group', 'Often', 'Often', 'Not needed; one larger car'],
    ['Bags that do not fit', 'Possible', 'Possible', 'Planned before the car comes'],
    ['Price changes at busy times', 'Possible', 'Agreed at the curb', 'Fixed when you book'],
    ['Walking to a pickup street near the Haram', 'Often', 'No', 'We drop near the Haram'],
];

const KEY_POINTS = [
    ['Jeddah Airport, Terminal 1 and Terminal 4', 'North Jeddah', 'Pickup area by terminal', 'Rank outside arrivals', 'Driver calls you after landing'],
    ['Makkah Haram area', 'Central Makkah', 'Pickup streets, not at the gates', 'Street taxis', 'Drop near the Haram for pilgrims in Ihram'],
    ['Makkah Haramain station', 'Al Rusaifah, a few km from the Haram', 'Works well', 'Taxis at the station', 'Book a pickup from the station'],
    ['Jarwal bus station, Makkah', 'About 1.5 to 2 km from the Haram', 'Works well', 'Street taxis', 'Book a pickup'],
    ['Madinah Airport', '15 to 20 km from Masjid an Nabawi', 'Uber, Careem, Jeeny and Rehla listed', `Official taxi, about SAR ${MAD_AIRPORT_TAXI.five} for 5`, `From SAR ${MADAIR} for a Camry`],
    ['Madinah Haramain station', 'Al Hadra, about 9 to 13 km from the mosque', 'Works well', 'Taxis and buses', 'Book a pickup'],
];

const PRAYER = [
    ['About 30 to 60 minutes before a prayer', 'Roads fill up; cars may be slow to arrive', 'Plan your drop before the crowd builds'],
    ['During and just after a prayer', 'Long waits and higher prices are possible', 'Pickup spot agreed on WhatsApp ahead of time'],
    ['Between prayers', 'Usually quick', 'Easiest time for a drop or pickup'],
    ['Late night, outside Ramadan', 'Usually quick', 'Easy'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the right car for your group and bags, and the fixed fare.',
    'We confirm the ride on WhatsApp with your flight, terminal and hotel.',
    'The driver calls you, meets you and helps with your luggage.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'Does Uber work in Makkah?', answer: 'Yes. Uber and Careem both operate in Jeddah and Makkah, with strong coverage around the Haram. You need Saudi data on your phone.' },
    { question: 'Can Uber pick me up at the Haram gate?', answer: 'No. App cars cannot pick up right outside the Haram gates because of traffic rules. You may need to walk to a nearby pickup street.' },
    { question: 'Is Uber cheaper than an Umrah taxi?', answer: 'For 1 or 2 people on a short ride inside a city, an app is often cheaper. For airport arrivals, long trips and groups, a booked taxi with one fixed fare for the whole car is often better value.' },
    { question: 'Can a big family use Uber?', answer: 'UberXL takes up to 6 people. Larger families, or families with many bags, often need two cars. A booked Staria, H1 Starex or Hiace takes the whole group.' },
    { question: 'Are airport taxis safe in Saudi Arabia?', answer: 'Use the official taxi rank outside arrivals, not a driver who walks up to you inside the terminal. Make sure the meter is running or agree the fare first.' },
    { question: 'What is the cheapest way from Madinah Airport to my hotel?', answer: `For a small group, the official Madinah Airport taxi, about SAR ${MAD_AIRPORT_TAXI.five} for up to 5 people, is often the cheapest. Our Madinah Airport to hotel fare starts at SAR ${MADAIR} for a Camry.` },
    { question: 'Do ride apps work in Madinah?', answer: 'Yes. Uber, Careem, Jeeny and Rehla are listed in Madinah, including at the airport. You need Saudi data on your phone.' },
    { question: 'Do I need a Saudi SIM for a booked Umrah taxi?', answer: 'You do not need an app, but your phone should work when you land, by roaming or a local SIM, so the driver can call you. Save our WhatsApp number before you fly.' },
    { question: 'Can I hire a taxi by the hour for ziyarat?', answer: `Yes. Hourly hire starts from SAR ${HOURLY}. Tell us the places you want to visit and we confirm the time and fare.` },
];

const RELATED = [
    { label: 'Umrah Taxi Service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'How to book an Umrah taxi in Saudi Arabia', href: BLOG_PATHS.bookUmrahTaxi },
    { label: 'Your complete Umrah transport plan', href: BLOG_PATHS.transportPlan },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Landing at Jeddah Airport for Umrah', href: BLOG_PATHS.landingJeddah },
    { label: 'When to leave Makkah for Jeddah Airport', href: BLOG_PATHS.leaveMakkahJeddah },
    { label: 'Landing at Madinah Airport', href: BLOG_PATHS.landingMadinah },
    { label: 'Madinah hotel to airport', href: BLOG_PATHS.leavingMadinah },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Umrah taxi vs Uber', 'Uber in Makkah', 'Careem Makkah Madinah', 'Jeddah airport taxi', 'Madinah airport taxi price'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function TaxiVsAppsPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Umrah Taxi vs Uber and Careem" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    In Saudi Arabia you have more ways than ever to get around on Umrah: Uber and Careem on your phone, official taxis at the
                    airport, and Umrah taxi companies you book ahead. Each one is the best choice in some moments and the wrong one in
                    others. This guide compares them honestly, including where an app is cheaper than us, so you can pick the right ride for
                    each part of your trip. For our own service, see{' '}
                    <Link href="/umrah-taxi-service-saudi-arabia" className={link}>Umrah Taxi Service in Saudi Arabia</Link>.
                </p>
                <ShortAnswer>
                    For short rides inside Makkah or Madinah, a ride hailing app such as Uber or Careem is often the easiest and cheapest
                    choice, if you have Saudi data on your phone. For airport arrivals and long trips between cities, such as Jeddah Airport
                    to Makkah or Makkah to Madinah, a booked Umrah taxi is usually better: a fixed fare for the whole car, a car matched to
                    your bags, a driver who calls you after landing, and payment after the ride. Official airport taxis are a good backup if
                    you have not booked.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims between Jeddah, Makkah and Madinah since 2015. App
                    and airport taxi details checked against published guides in December 2026; fares from the Ahsas Cab rate list.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="glance">
                <SectionHeading title="At a Glance" />
                <DataTable caption="Ride apps, airport taxis and booked Umrah taxis compared" headers={['', 'Ride hailing app', 'Official airport taxi', 'Booked Umrah taxi']} rows={GLANCE} stickyFirstColumn />
            </Section>

            {/* Apps */}
            <Section id="apps" tone="muted">
                <SectionHeading title="Ride Hailing Apps: Uber, Careem and Others" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>How They Work for Pilgrims</SubHeading>
                        <p className={prose}>
                            Uber and Careem both operate in Jeddah and Makkah, and other licensed apps such as Jeeny and Rehla are listed in
                            Madinah. You set your pickup on the map, see the price before you confirm, and pay in the app. Uber offers UberXL
                            for groups of up to 6 people.
                        </p>
                        <div className="mt-6">
                            <SubHeading>What You Need Before You Land</SubHeading>
                        </div>
                        <CheckList items={BEFORE_LANDING} />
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
                        <SubHeading>Near the Haram</SubHeading>
                        <p className={prose}>
                            Apps have strong coverage around the Haram in Makkah, and app fares remove the need to bargain. But app cars cannot
                            pick you up right outside the Haram gates, because of traffic rules near the mosque. At prayer times, you may need to
                            walk to a pickup street and wait longer for a car.
                        </p>
                        <div className="mt-6">
                            <SubHeading>At the Airport</SubHeading>
                        </div>
                        <p className={prose}>
                            At Jeddah Airport, follow the signs to the ride hailing pickup area for your terminal and use the app’s directions.
                            After a long flight, with bags and family, finding the right pickup spot and meeting a driver you have never spoken
                            to can take time.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Pros and Cons</SubHeading>
                        <DataTable caption="Ride hailing app pros and cons" headers={['Pros', 'Cons']} rows={APP_PROS} />
                    </div>
                </div>
            </Section>

            {/* Airport taxis */}
            <Section id="airport-taxi">
                <SectionHeading title="Official Airport Taxis" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>At Jeddah Airport</SubHeading>
                        <p className={prose}>
                            Official taxis wait at a rank outside arrivals. Travel guides advise using that rank, not a driver who walks up to
                            you inside the terminal, and making sure the meter is running or agreeing the fare before you set off. Outside the
                            busiest hours, you rarely wait long.
                        </p>
                        <div className="mt-6">
                            <SubHeading>At Madinah Airport</SubHeading>
                        </div>
                        <p className={prose}>
                            Madinah Airport has an official airport taxi service with set prices into the city, about SAR {MAD_AIRPORT_TAXI.five}{' '}
                            for up to 5 people and SAR {MAD_AIRPORT_TAXI.seven} for up to 7. For a small group going only to a hotel in Madinah,
                            that is cheaper than our Madinah Airport to hotel fare, and we say so openly. See{' '}
                            <Link href={BLOG_PATHS.landingMadinah} className={link}>landing at Madinah Airport</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Pros and Cons</SubHeading>
                        <DataTable caption="Official airport taxi pros and cons" headers={['Pros', 'Cons']} rows={TAXI_PROS} />
                    </div>
                </div>
            </Section>

            {/* Booked */}
            <Section id="booked" tone="muted">
                <SectionHeading title="Booked Umrah Taxi" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>How It Works</SubHeading>
                        <p className={prose}>
                            You send your flight, terminal, hotel, number of people and bags on WhatsApp before you travel. The company confirms
                            a car and one fixed fare for the whole car. After you land, the driver calls you, meets you and helps with your bags.
                            With Ahsas Cab, there is no prepayment, you pay after the ride in cash or by card, and there is no cancellation
                            charge. For the steps and checks, see{' '}
                            <Link href={BLOG_PATHS.bookUmrahTaxi} className={link}>how to book an Umrah taxi in Saudi Arabia</Link>.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Where It Makes the Biggest Difference</SubHeading>
                        </div>
                        <CheckList items={BOOKED_HELPS} />
                    </div>
                    <div>
                        <SubHeading>Pros and Cons</SubHeading>
                        <DataTable caption="Booked Umrah taxi pros and cons" headers={['Pros', 'Cons']} rows={BOOKED_PROS} />
                    </div>
                </div>
            </Section>

            {/* Ride by ride */}
            <Section id="ride-by-ride">
                <SectionHeading
                    title="Which Ride Is Best, Ride by Ride"
                    intro="This is our own guide from driving pilgrims, not a ranking from any authority. It shows what we would pick for each part of a typical Umrah trip."
                />
                <DataTable
                    caption="Best ride by trip leg and group size"
                    headers={['Ride', '1 or 2 people, light bags', '3 or 4 people', '5 to 7 people or many bags', '8 or more people']}
                    rows={RIDE_BY_RIDE}
                    stickyFirstColumn
                />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The pattern: apps win for short rides inside a city. A booked taxi wins for airport arrivals, long rides between cities,
                    and anything with a big group or many bags. At Madinah Airport, the official taxi is often the best value. Planning
                    every ride of the trip? See <Link href={BLOG_PATHS.transportPlan} className={link}>your complete Umrah transport plan</Link>.
                </p>
            </Section>

            {/* Hidden costs */}
            <Section id="costs" tone="muted">
                <SectionHeading title="The Costs People Forget" />
                <DataTable caption="Hidden costs by type of ride" headers={['Hidden cost', 'App', 'Airport taxi', 'Booked Umrah taxi']} rows={HIDDEN} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    For a family of 6 with 8 suitcases, an app may send a car that takes the people but not all the bags. A booked Staria
                    from Jeddah Airport to Makkah is SAR {f('jed-mak', 'staria')} for the whole car, with the bags planned in. For the full
                    Jeddah Airport to Makkah comparison including the train, see{' '}
                    <Link href={BLOG_PATHS.trainBusTaxi} className={link}>Jeddah Airport to Makkah: train, bus or taxi</Link>.
                </p>
                <div className="mt-10">
                    <SubHeading>Ride Options at the Key Umrah Points</SubHeading>
                    <DataTable caption="Ride options at key Umrah points" headers={['Place', 'Where it is', 'App', 'Official taxi', 'Booked Umrah taxi']} rows={KEY_POINTS} stickyFirstColumn />
                </div>
                <div className="mt-10">
                    <SubHeading>How Prayer Times Change Your Ride Near the Haram</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>This is our own experience from driving near both Harams, not an official rule.</p>
                    <DataTable caption="Rides near the Haram by prayer time" headers={['Time', 'Ride hailing app', 'Booked Umrah taxi']} rows={PRAYER} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        The tip: for a ride that must happen on time, such as going to the airport, leave between prayers, and book ahead. See{' '}
                        <Link href={BLOG_PATHS.leaveMakkahJeddah} className={link}>when to leave Makkah for Jeddah Airport</Link> or, from
                        Madinah, <Link href={BLOG_PATHS.leavingMadinah} className={link}>Madinah hotel to airport</Link>.
                    </p>
                </div>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    For the arrival ride, see <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah</Link>;
                    between the cities, <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link>. After
                    landing, see <Link href={BLOG_PATHS.landingJeddah} className={link}>landing at Jeddah Airport for Umrah</Link>. More
                    answers are in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section tone="muted">
                <SectionHeading title="Book Your Umrah Taxi" />
                <CtaBox href={WHATSAPP} button="Get my fixed fare">
                    Send your flight, terminal, hotel and group size on WhatsApp or call {BUSINESS_PHONE.display}. We reply in under 5
                    minutes, 24 hours a day on WhatsApp, with the car and fixed fare. Pay after the ride, no deposit, no cancellation charge.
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
                title="The Right Ride for Every Part of Your Umrah"
                text={`Send your flight and group size on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare for the whole car.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
