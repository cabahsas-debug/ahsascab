import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { UMRAH_TAXI_HUB } from '@/lib/site-paths';
import Hero from '@/components/common/Hero';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CallButton, CtaBox, FaqList, NumberedList, PageToc, QA, ReviewCards, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import { DRIVERS, GOOGLE_RATING } from '@/data/home-content';
import { BLOG_PATHS } from '@/data/blog-guides';
import {
    ARABIC, COMPARE, ESSENTIAL_CAMRY, FAMILY_SAVER, FARE_HEADERS, FARE_ROWS, FIRST_NIGHT, FLEET, LEG_GUIDES, P, PACKAGES, PER_PERSON,
    PKG_HEADERS, QUICK_FACTS, TIPS, TRUST, UMRAH_FAQS,
} from '@/data/umrah-taxi-content';

const PATH = UMRAH_TAXI_HUB;
const TITLE = 'Umrah Taxi Service in Saudi Arabia | From SAR 200';
const DESCRIPTION = 'Umrah taxi service in Saudi Arabia with fixed fares per car: Jeddah Airport to Makkah SAR 200, Makkah to Madinah SAR 350. Pay after the ride, no deposit.';
const HERO_IMAGE = '/images/routes/makkah-madinah-route-hero.png';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Umrah taxi booking. Flight number: , terminal: , hotels: , dates: , people: , bags: ');

const TOC = [
    { id: 'fares', label: 'Fares' },
    { id: 'routes', label: 'Routes' },
    { id: 'fleet', label: 'Fleet' },
    { id: 'families', label: 'Families and elders' },
    { id: 'nusuk', label: 'Nusuk and rules' },
    { id: 'compare', label: 'Taxi vs train vs bus' },
    { id: 'packages', label: 'Packages' },
    { id: 'booking', label: 'How to book' },
    { id: 'why-us', label: 'Why us' },
    { id: 'faq', label: 'FAQ' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Umrah taxi service in Saudi Arabia', 'Umrah taxi fares', 'Jeddah Airport to Makkah taxi', 'Makkah to Madinah taxi', 'Umrah transport packages', 'تاكسي العمرة'],
        canonicalUrl: PATH,
        image: HERO_IMAGE,
    });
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
                '@type': 'Service',
                '@id': `${baseUrl}${PATH}#service`,
                name: 'Umrah Taxi Service in Saudi Arabia',
                serviceType: 'Umrah taxi and transfers',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: ['Makkah', 'Madinah', 'Jeddah', 'Taif'].map((name) => ({ '@type': 'City', name })),
                hoursAvailable: 'Mo-Su 00:00-23:59',
                hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: 'Umrah taxi fares per car (Camry)',
                    itemListElement: FARE_ROWS.map((r) => ({
                        '@type': 'Offer',
                        name: r.label,
                        price: r.fares[0],
                        priceCurrency: 'SAR',
                        url: `${baseUrl}${r.href}`,
                    })),
                },
            },
            faqPageSchema(UMRAH_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function UmrahTaxiServicePage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="Umrah Taxi Service in Saudi Arabia | Fixed Fares From Airport to Airport"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle={`Your whole Umrah, from Jeddah or Madinah airport to Makkah, Madinah, Ziyarat and back, in one WhatsApp booking. You get one fixed price per car and pay after the ride, with drivers who speak Urdu, Arabic and English and have carried pilgrims since 2015. A Camry to your Makkah hotel costs SAR ${P.jedMak.camry}.`}
                bgImage={HERO_IMAGE}
                ctaText="Get my fixed fare on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs overrideLastItem="Umrah Taxi Service" />}
                alt="Private car on the highway between Makkah and Madinah"
            />

            <PageToc items={TOC} />

            {/* Intro + quick facts */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                        <p className={`text-base md:text-lg ${prose}`}>
                            You have saved for this trip, planned your permit and packed your Ihram. The last thing you need is a crowd of
                            drivers calling out prices at arrivals while your parents wait with the bags. Ahsas Cab is a Makkah based Umrah
                            taxi service in Saudi Arabia that runs every leg of the pilgrim journey at a price you know before you land.
                        </p>
                        <p className="mt-4 text-sm text-slate-500">
                            Written by the Ahsas Cab team in Al Jamiah, Makkah, who have driven pilgrims since 2015. Fares checked against our
                            rate list in December 2026.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Quick Facts" />
                        <DataTable caption="Ahsas Cab quick facts" headers={['Quick facts', 'Ahsas Cab']} rows={QUICK_FACTS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Umrah Taxi Fares in Saudi Arabia: Every Route, Every Car"
                    intro="Every fare below is for the whole car, one way, in Saudi riyals. It is the price you pay at the end of the ride. Nothing more is added on the road."
                />
                <DataTable
                    caption="Umrah taxi fares per car by route and vehicle (SAR)"
                    stickyFirstColumn
                    headers={FARE_HEADERS}
                    rows={FARE_ROWS.map((r) => [<Link key={r.href} href={r.href} className="hover:text-amber-700 hover:underline underline-offset-4">{r.label}</Link>, ...r.fares.map(String)])}
                />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list, updated November 2026. Hourly hire inside Makkah starts from SAR {P.hourly}. Makkah hotel to
                    the Haramain station costs SAR {P.train} in a Camry.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="How much is a taxi from Jeddah Airport to Makkah?">
                        With Ahsas Cab it is SAR {P.jedMak.camry} for a Camry, SAR {P.jedMak.staria} for a Staria or Starex, SAR{' '}
                        {P.jedMak.hiace} for a Hiace, SAR {P.jedMak.gmc} for a GMC Yukon and SAR {P.jedMak.coaster} for a Coaster. That is
                        one fixed price for the car, and you pay after you reach your hotel.
                    </QA>
                    <div>
                        <SubHeading>Per Person Cost by Group Size</SubHeading>
                        <DataTable caption="Per person cost by group size" headers={['Your group', 'Best car', 'Jeddah Airport to Makkah', 'Each person pays']} rows={PER_PERSON} stickyFirstColumn />
                    </div>
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <Card>
                        <SubHeading>Why Our Fares Are Fixed Per Car, Not Per Seat</SubHeading>
                        <p className={prose}>
                            A per seat price looks cheap until you count heads. Shared vans also wait until every seat is full. A price per
                            car means your family pays the same whether you are three people or seven, and the car leaves the moment you
                            sit down.
                        </p>
                    </Card>
                    <QA q="Is the return to the airport cheaper?">
                        Yes. Makkah to Jeddah Airport is SAR {P.makJed} in a Camry, and your Madinah hotel to Madinah Airport is only SAR{' '}
                        {P.madToAir}. The return costs less because the driver does not wait at arrivals for a delayed flight.
                    </QA>
                    <QA q="Are there extra charges at night or in Ramadan?">
                        The fare you agree on WhatsApp is the fare you pay, day or night. Demand rises in the last ten nights of Ramadan
                        and in school holidays, so book early for those dates and confirm the fare in writing; see our{' '}
                        <Link href="/services/ramadan-transport" className={link}>Ramadan transport</Link> plan.
                    </QA>
                </div>
                <CtaBox href={WHATSAPP} button="Get my fixed fare">
                    Have your flight number ready? Send it with your hotel name on WhatsApp and get your fixed fare in under 5 minutes.
                </CtaBox>
            </Section>

            {/* Routes */}
            <Section id="routes">
                <SectionHeading
                    title="Pilgrim Routes Covered by Our Umrah Taxi in Saudi Arabia"
                    intro="Most pilgrims make four or five car journeys during one Umrah. These are the routes our drivers run every day."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Jeddah Airport to Makkah Hotel</SubHeading>
                        <p className={prose}>
                            King Abdulaziz International Airport now sends international pilgrims through Terminal 1, the new Terminal 4 and
                            the Hajj and Umrah Terminal. Since 17 October 2026, flights that used the old North Terminal moved to Terminal 4 and
                            the Hajj and Umrah Terminal, so check your terminal on your ticket and send it to us. The drive to a Makkah hotel
                            takes about 1 hour 20 minutes to 1 hour 30 minutes. If you fly in for Umrah, put on Ihram on the plane when the
                            crew announces the Miqat. Full guide:{' '}
                            <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah taxi</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Makkah Hotel to Jeddah Airport</SubHeading>
                        <p className={prose}>
                            We pick you up from your hotel lobby in Ajyad, Misfalah, Aziziyah, Kudai or Al Shisha. Plan to leave Makkah about
                            5.5 to 6 hours before an international flight. Traffic near the Haram after Friday prayer and after Isha can add 30
                            minutes.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Makkah to Madinah, Hotel to Hotel</SubHeading>
                        <p className={prose}>
                            The road trip is about 450 km on the Hijrah highway and takes 4 to 5 hours with one rest stop. A Camry costs SAR{' '}
                            {P.makMad.camry} and a Staria SAR {P.makMad.staria}. Your driver drops you at your Madinah hotel in the Central
                            Area, near Masjid an Nabawi, not at a bus stand by Masjid Bilal. See the{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link> guide.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Jeddah Airport to Madinah</SubHeading>
                        <p className={prose}>
                            If your Umrah starts with Madinah, you can ride straight from Jeddah arrivals to your Madinah hotel. That costs
                            SAR {P.jedMad} in a Camry, and the drive is about 400 to 420 km.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Madinah Airport to Your Hotel</SubHeading>
                        <p className={prose}>
                            Prince Mohammad bin Abdulaziz International Airport is about 25 to 30 minutes from the Central Area by car. A Camry
                            costs SAR {P.madAir}, and the drive passes Mount Uhud on the way in. See the{' '}
                            <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to hotel taxi</Link> guide.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Madinah Ziyarat in a Private Car</SubHeading>
                        <p className={prose}>
                            For SAR {P.madZiyarat} in a Camry, your driver takes you to Masjid Quba, Mount Uhud and the Martyrs of Uhud, and
                            Masjid al Qiblatain. Most families finish in 2 to 3 hours. Go early in the morning, before the heat.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Makkah Ziyarat in a Private Car</SubHeading>
                        <p className={prose}>
                            We drive you to Jabal al Nour (Cave of Hira), Jabal Thawr, Arafat, Muzdalifah and Mina. Book by the hour, from
                            SAR {P.hourly}. Wear good shoes if you plan to climb Jabal al Nour. See our{' '}
                            <Link href="/services/ziyarat-tours" className={link}>ziyarat places in Makkah</Link> guide.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Makkah Hotel to Haramain Station</SubHeading>
                        <p className={prose}>
                            Taking the train to Madinah? A Camry from your hotel to Makkah Haramain station in Al Rusayfah costs SAR {P.train}.
                            Arrive 45 minutes before departure so you have time to clear security with your bags.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Your First Night: A Late Arrival in Jeddah, Step by Step</SubHeading>
                    <DataTable caption="A late arrival in Jeddah, step by step" headers={['Time after landing', 'What happens']} rows={FIRST_NIGHT} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        Immigration can be quicker or slower depending on how many flights land together. Your driver tracks the flight, so
                        you never need to rush.
                    </p>
                </div>
                <div className="mt-10">
                    <Card>
                        <SubHeading>Taxi Services in Saudi Arabia Beyond the Holy Cities</SubHeading>
                        <p className={prose}>
                            Many of our riders live in the Kingdom and come for a weekend Umrah. Others want one day trip after their rituals
                            are done. From Riyadh, Makkah is about 870 km by road, so most families drive with one overnight rest or take a
                            SAPTCO coach. A private car lets you stop at Qarn al Manazil, in As Sayl al Kabir, to put on Ihram before you
                            enter Makkah. Taif is about 90 minutes from Makkah up the Al Hada mountain road, a cool escape in summer. Send your
                            pickup point and dates, and we reply with one fixed price; distances are on our{' '}
                            <Link href="/services/intercity-transfer" className={link}>intercity travel</Link> page.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Fleet */}
            <Section id="fleet" tone="muted">
                <SectionHeading
                    title="Umrah Taxi Fleet: Which Car Fits Your Group"
                    intro="Pick the car by bags, not only by people. Zamzam cans, prayer mats and gifts from the Makkah markets fill a boot fast on the way home."
                />
                <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
                    <DataTable
                        caption="Umrah taxi fleet with passengers, bags and Jeddah Airport to Makkah fare"
                        stickyFirstColumn
                        headers={['Car', 'Passengers', 'Large suitcases (about)', 'Best for', 'Jeddah Airport to Makkah']}
                        rows={FLEET.map(([car, pax, bags, best, fare, href]) => [<Link key={href + car} href={href} className="hover:text-amber-700 hover:underline underline-offset-4">{car}</Link>, pax, bags, best, fare])}
                    />
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] bg-white shadow-sm ring-1 ring-slate-200">
                        <Image src="/images/fleet/hiace.png" alt="Toyota Hiace for Umrah groups in Makkah" fill sizes="(max-width: 1024px) 100vw, 35vw" className="object-contain p-6" />
                    </div>
                </div>
                <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <SubHeading>Toyota Camry</SubHeading>
                        <p className={prose}>A clean sedan for up to four people. It is the lowest fare on every route and a good fit for couples with two or three suitcases.</p>
                    </Card>
                    <Card>
                        <SubHeading>Hyundai Staria and H1 Starex</SubHeading>
                        <p className={prose}>Both seat seven. The Staria is newer, with sliding doors and more legroom, which helps when grandparents climb in. The Starex costs the same and suits families who mostly need space.</p>
                    </Card>
                    <Card>
                        <SubHeading>GMC Yukon</SubHeading>
                        <p className={prose}>
                            Our premium choice. Wide seats, strong air conditioning and a smooth ride on the long Makkah to Madinah highway.
                            Many families book it for elderly parents. See our <Link href="/services/vip-transport" className={link}>VIP transport</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Toyota Hiace</SubHeading>
                        <p className={prose}>A van with eleven seats and a full luggage bay. Pilgrims on Reddit say SAR 300 is about right for a Hiace from Jeddah Airport, and that is our fixed fare.</p>
                    </Card>
                    <Card>
                        <SubHeading>Toyota Coaster</SubHeading>
                        <p className={prose}>A small bus for masjid groups and Umrah agents. One Coaster from Jeddah Airport to Makkah costs SAR {P.jedMak.coaster}, which is about SAR {Math.round(P.jedMak.coaster / 20)} each for twenty people.</p>
                    </Card>
                </div>
            </Section>

            {/* Families */}
            <Section id="families">
                <SectionHeading
                    title="Premium Umrah Taxi Service in Saudi Arabia for Families and Elders"
                    intro="Premium does not only mean a bigger car. It means the driver is already there when you walk out, lifts the suitcases, and drives gently so Ammi can rest after a long flight."
                />
                <div className="grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Elders, Wheelchairs and Women Travelling Without a Mahram</SubHeading>
                        <p className={prose}>
                            Tell us about a wheelchair when you book. A folding chair fits in the Staria, GMC or Hiace, and the driver helps
                            your parent in and out at the hotel door. Women travelling in a group get the driver&apos;s name and number before
                            landing, and can share the trip with family at home. The car carries only your group, never strangers.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Night Arrivals and Delayed Flights</SubHeading>
                        <p className={prose}>
                            Many flights from Lahore, Karachi, London and Dhaka land late at night. Your driver tracks your flight number, so
                            a late landing does not mean a lost pickup. Switch on your phone after immigration and you will find a WhatsApp
                            message with the meeting point.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Any Group Size: Masjid Groups and Umrah Agents</SubHeading>
                        <p className={prose}>
                            We work with B2B partners and group leaders from Pakistan, India and the UK. One Coaster or two Hiace vans can move
                            a whole group, with every leg priced from the same rate list. Group leaders get one contact for every transfer,
                            from airport arrival to the final drop.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Nusuk */}
            <Section id="nusuk" tone="muted">
                <SectionHeading
                    title="Hajj and Umrah Transport Service in Saudi Arabia: Nusuk, Permits and Rules"
                    intro="The rules changed for the 1447 season. Read this before you book any car."
                />
                <div className="grid gap-4 md:grid-cols-2">
                    <QA q="Do I need Nusuk transport on an Umrah visa?">
                        Yes. On a dedicated Umrah visa, you must link confirmed Nusuk hotel and transport bookings before the visa is
                        issued. That covers your airport arrival, the Makkah to Madinah ride and your airport departure. Book with a Nusuk
                        registered company so your rides count. On a tourist, visit or residence visa you can book any licensed car.
                    </QA>
                    <QA q="How do I check a transport company?">
                        Before you pay any company, ask for its Transport General Authority licence number and its Nusuk registration, and
                        check that the name on WhatsApp matches the name on the booking. Saudi Arabia has suspended Umrah companies for
                        transport failures, so this check protects you.
                    </QA>
                    <QA q="Why do taxis ask for my passport details?">
                        A company needs your passport details to link your rides in Nusuk for an Umrah visa. Share them only with a
                        registered company you have checked. Never send documents to an unknown number from a group chat.
                    </QA>
                    <QA q="Stopping at the Miqat for Ihram">
                        Coming from Madinah, your driver stops at Dhul Hulayfah, also called Abyar Ali, about 15 minutes from the Central
                        Area. You can bathe, put on Ihram, pray two rakat and make your intention there. Plan 20 to 30 minutes for the stop.
                        Coming from Riyadh or Taif, the Miqat is Qarn al Manazil in As Sayl al Kabir.
                    </QA>
                    <QA q="Umrah permit times">
                        Your Nusuk app shows a time slot for Umrah. Send it to us when you book, and we plan the arrival so you reach your
                        hotel, rest and still make the slot. If your flight lands late, you can change the slot in the app.
                    </QA>
                </div>
            </Section>

            {/* Compare */}
            <Section id="compare">
                <SectionHeading
                    title="Umrah Taxi vs Haramain Train vs Bus: An Honest Comparison"
                    intro="You have three real choices: train, bus or car. Pick by budget, bags and the size of your group."
                />
                <DataTable caption="Private car, Haramain train, bus and ride apps compared" headers={['', 'Ahsas Cab private car', 'Haramain train', 'Intercity bus', 'Uber or airport taxi']} rows={COMPARE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Train and bus fares change by date and class. Check sar.hhr.sa before you travel.</p>
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Thinking of Uber, Careem or the airport taxi rank instead? See our ride by ride guide,{' '}
                    <Link href={BLOG_PATHS.taxiVsApps} className={link}>Umrah taxi vs Uber, Careem and airport taxis</Link>.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="Is the Haramain train cheaper than a taxi from Jeddah Airport?">
                        For one or two people, often yes. But the train stops at Makkah station in Al Rusayfah, and you still need a car to
                        the hotel, about 12 to 15 minutes more. For three or more people with luggage, a private car is usually cheaper door
                        to door and you skip the wait for the next train.
                    </QA>
                    <QA q="What is the cheapest way from Makkah to Madinah?">
                        The bus is cheapest per seat, but it takes 6 to 8 hours. Shared vans near the Haram charge about SAR 50 a seat and
                        wait until full. A family of four in a Camry pays SAR {P.makMad.camry}, under SAR {Math.ceil(P.makMad.camry / 4 / 10) * 10} each, and leaves when you
                        are ready.
                    </QA>
                    <QA q="Should I take the free bus at the airport?">
                        Several pilgrims on Reddit report unexpected fees and long waits on the free airport bus. It can work for a single
                        traveller with light bags. A family with elders is usually better off in a pre booked car.
                    </QA>
                </div>
            </Section>

            {/* Packages */}
            <Section id="packages" tone="muted">
                <SectionHeading
                    title="Book Your Whole Umrah Journey in One Package"
                    intro="Each package is simply our fixed fares added together, so you can check every number against the rate list above. Book all legs in one message and get one driver contact for the whole trip."
                />
                <DataTable
                    caption="Umrah transport packages and totals (SAR)"
                    stickyFirstColumn
                    headers={PKG_HEADERS}
                    rows={PACKAGES.map((p) => [p.name, p.legs, ...p.totals.map((t) => `SAR ${t.toLocaleString('en-US')}`)])}
                />
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Essential Umrah</SubHeading>
                        <p className={prose}>
                            The three rides almost every pilgrim needs. In a Camry it costs SAR {ESSENTIAL_CAMRY} in total. On Reddit,
                            pilgrims call SAR 1,500 a good price for a full transport plan, which helps you judge any quote you receive.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Family Group Saver</SubHeading>
                        <p className={prose}>
                            Eleven people in one Hiace with Madinah Ziyarat pay SAR {FAMILY_SAVER.toLocaleString('en-US')} for every leg, about
                            SAR {Math.round(FAMILY_SAVER / 11)} each for the whole trip.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Build Your Own Route</SubHeading>
                        <p className={prose}>
                            Add Makkah Ziyarat by the hour from SAR {P.hourly}, a ride to the Haramain station, or a Taif day trip. Tell us your
                            dates and we send one total.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Booking */}
            <Section id="booking">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading
                            title="How Umrah Taxi Transportation Online Works in Saudi Arabia"
                            intro="Booking takes one message and about five minutes. Nothing is charged online."
                        />
                        <NumberedList
                            items={[
                                `Send your details on WhatsApp to ${BUSINESS_PHONE.display}: flight number, arrival terminal, hotel names, dates and how many people and bags.`,
                                'Get one fixed fare for every leg, in writing, usually in under 5 minutes.',
                                "Receive your driver's name and number before you fly, plus the meeting point at arrivals.",
                                'Pay after each ride, in cash or by card.',
                            ]}
                        />
                        <p className={`mt-4 ${prose}`}>
                            For the full checklist and red flags, see{' '}
                            <Link href={BLOG_PATHS.bookUmrahTaxi} className={link}>how to book an Umrah taxi in Saudi Arabia</Link>. To
                            plan every ride from landing to flying home, see{' '}
                            <Link href={BLOG_PATHS.transportPlan} className={link}>your complete Umrah transport plan</Link>.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <QA q="Can I cancel my booking?">
                            Yes, with no cancellation charge. Flights change and permit slots move, so just send a message and we update or
                            cancel the ride.
                        </QA>
                        <Card>
                            <SubHeading>Track Your Booking</SubHeading>
                            <p className={prose}>
                                Families at home can follow every booking on our{' '}
                                <Link href="/track-booking" className={link}>guest booking portal</Link>. Share the link with your children or
                                your group leader.
                            </p>
                        </Card>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                            <CallButton className="bg-secondary" />
                        </div>
                    </div>
                </div>
            </Section>

            {/* Why us */}
            <Section id="why-us" tone="muted">
                <SectionHeading
                    title="Why Pilgrims Choose Ahsas Cab for Transport Umrah Services in Saudi Arabia"
                    intro="Check four things before you book any Umrah transport: a TGA licence, Nusuk registration for Umrah visa rides, a fixed price per car in writing, and no payment before the ride."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <DataTable caption="What to check and how Ahsas Cab answers" headers={['What to check', 'Ahsas Cab']} rows={TRUST} stickyFirstColumn />
                    <div className="space-y-5">
                        <Card>
                            <SubHeading>Meet Our Drivers</SubHeading>
                            <p className={prose}>
                                {DRIVERS.slice(0, -1).join(', ')} and {DRIVERS[DRIVERS.length - 1]} drive the Makkah, Madinah and Jeddah
                                routes every week. They speak Urdu, Arabic and English, know which hotel entrances in Ajyad and the Central
                                Area are open at each prayer time, and help with bags at every stop. Read more{' '}
                                <Link href="/about" className={link}>about Ahsas Cab</Link>.
                            </p>
                        </Card>
                        <Card>
                            <SubHeading>Safety and Vehicle Standards</SubHeading>
                            <p className={prose}>
                                Our cars are kept clean and air conditioned, and they are checked before long highway trips. Drivers follow the
                                speed limits on the Hijrah highway and stop for prayer and rest on long trips. You always know who is driving
                                before the car arrives.
                            </p>
                        </Card>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>What Pilgrims Say</SubHeading>
                    <p className={`mb-4 ${prose}`}>
                        Rated {GOOGLE_RATING.score} out of 5 from {GOOGLE_RATING.count} Google reviews. Guests most often mention punctual and
                        polite drivers, English speaking drivers, comfortable trips and clean, new cars.
                    </p>
                    <ReviewCards />
                </div>
                <div className="mt-6 max-w-3xl">
                    <QA q="Where can I complain about bad Umrah transport?">
                        Call the Ministry of Hajj and Umrah Pilgrim Care Center on 1966 inside Saudi Arabia, or +966 920002814 from abroad.
                        It answers around the clock in 11 languages and handles transport complaints. Keep your booking message and the
                        driver&apos;s number as proof.
                    </QA>
                </div>
            </Section>

            {/* Tips */}
            <Section>
                <SectionHeading
                    title="Umrah Taxi in Saudi Arabia: Tips From Our Team"
                    intro="Small things that make the first day easier, from drivers who meet pilgrims every night."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <CheckList items={TIPS} />
                    <div>
                        <DataTable
                            caption="Arabic words for your Umrah journey"
                            headers={['Say this', 'Arabic', 'Meaning']}
                            rows={ARABIC.map(([say, ar, mean]) => [say, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, mean])}
                            stickyFirstColumn
                        />
                        <p className={`mt-3 ${prose}`}>With our drivers you can simply speak Urdu or English.</p>
                    </div>
                </div>
            </Section>

            {/* Plan each leg */}
            <Section tone="muted">
                <SectionHeading
                    title="Plan Each Leg in Detail"
                    intro="Each route has its own guide with meeting points, drop zones and local tips:"
                />
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            ...LEG_GUIDES.map((g) => <Link key={g.href} href={g.href} className="hover:text-amber-700 hover:underline underline-offset-4">{g.label}</Link>),
                            <span key="home">All our <Link href="/" className={link}>taxi services in Makkah</Link></span>,
                        ]}
                    />
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions About Umrah Taxi and Saudi Arabia" />
                <FaqList items={UMRAH_FAQS} />
            </Section>

            {/* Final CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Book Your Umrah Taxi Now"
                    intro={`Send your flight number, hotel and group size on WhatsApp or call ${BUSINESS_PHONE.display}. You get one fixed fare in under 5 minutes, a named driver before you land, and you pay only after the ride. May Allah accept your Umrah.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
