import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Hero from '@/components/common/Hero';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CallButton, CtaBox, FaqList, NumberedList, PageToc, QA, ReviewCards, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import { DRIVERS, GOOGLE_RATING } from '@/data/home-content';
import { BLOG_PATHS } from '@/data/blog-guides';
import {
    ARABIC, CAR_PHOTOS, CHECKLIST, COMPARE, DRIVER_PHOTOS, DEPARTURE_TIMES, F, FARE_TABLE, INBOUND_FROM, LUGGAGE, MJ_FAQS, OTHER_ROUTES, PICKUP_AREAS,
    QUICK_FACTS, ROUTE_STEPS, TERMINALS, TIMELINE_16, TIPS, TRUST,
} from '@/data/makkah-jeddah-airport-content';

const PATH = '/routes/makkah-to-jeddah-airport';
const TITLE = 'Makkah Hotel to Jeddah Airport Taxi | From SAR 150';
const DESCRIPTION = 'Makkah hotel to Jeddah Airport taxi from SAR 150 per car. Lobby pickup, drop at Terminal 1 or 4, Zamzam and bags loaded, pay after the ride.';
const HERO_IMAGE = '/images/routes/jeddah-airport-hero-professional.png';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Makkah hotel to Jeddah airport. Hotel: , flight number: , terminal: , date and time: , passengers: , bags: ');

const TOC = [
    { id: 'fares', label: 'Fares' },
    { id: 'when', label: 'When to leave' },
    { id: 'pickup', label: 'Hotel pickup' },
    { id: 'route', label: 'Route' },
    { id: 'terminals', label: 'Terminals' },
    { id: 'luggage', label: 'Cars and luggage' },
    { id: 'compare', label: 'Compare' },
    { id: 'checklist', label: 'Checklist' },
    { id: 'booking', label: 'How to book' },
    { id: 'faq', label: 'FAQ' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Makkah hotel to Jeddah Airport taxi', 'Makkah to Jeddah Airport taxi fare', 'taxi from Makkah to Jeddah airport', 'Jeddah Airport Terminal 4', 'تاكسي مكة إلى مطار جدة'],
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
                name: 'Makkah Hotel to Jeddah Airport Taxi',
                serviceType: 'Airport transfer',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: ['Makkah', 'Jeddah'].map((name) => ({ '@type': 'City', name })),
                hoursAvailable: 'Mo-Su 00:00-23:59',
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: F.camry,
                    highPrice: F.coaster,
                    description: 'Makkah hotel to Jeddah Airport, per car',
                },
            },
            faqPageSchema(MJ_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function MakkahToJeddahAirportPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title={`Makkah Hotel to Jeddah Airport Taxi: Fixed Fare From SAR ${F.camry}`}
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle={`Umrah is done, your bags are packed, and your flight leaves Jeddah in a few hours. Ahsas Cab picks you up at your Makkah hotel lobby and drops you at your terminal door for one fixed price per car, from SAR ${F.camry} in a Camry. You pay after the ride.`}
                bgImage={HERO_IMAGE}
                ctaText="Get my pickup time on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs overrideLastItem="Makkah to Jeddah Airport" />}
                alt="Drop at Terminal 1 departures, King Abdulaziz International Airport"
            />

            <PageToc items={TOC} />

            {/* Intro + quick facts */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                        <p className={`text-base md:text-lg ${prose}`}>
                            The last day is often the hardest. You want time for Tawaf al Wada, a final prayer in the Haram, and a calm
                            drive with Zamzam and suitcases, not a taxi driver arguing over the fare outside your hotel. Our drivers have
                            done this route for pilgrims since 2015, and they know how Friday traffic, prayer closures and the new
                            Terminal 4 change the timing.
                        </p>
                        <CtaBox href={WHATSAPP} button="Get my fixed fare">
                            Know your flight time? Send it with your hotel name on WhatsApp and we confirm your pickup time and fare in
                            under 5 minutes.
                        </CtaBox>
                        <p className="mt-4 text-sm text-slate-500">
                            Written by the Ahsas Cab team in Al Jamiah, Makkah. Fares checked against our rate list in December 2026.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Quick Facts" />
                        <DataTable caption="Quick facts: Makkah hotel to Jeddah Airport" headers={['Makkah hotel to Jeddah Airport', 'Details']} rows={QUICK_FACTS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Makkah Hotel to Jeddah Airport Taxi Fare: Every Car"
                    intro="One price for the whole car, one way, in Saudi riyals. It does not change on the road, at night or because of traffic."
                />
                <DataTable
                    caption="Makkah hotel to Jeddah Airport fares per car"
                    headers={['Car', 'Passengers', 'Fare (SAR)', 'About (USD)', 'Each person pays when full']}
                    rows={FARE_TABLE}
                    stickyFirstColumn
                />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. USD at the fixed rate of 3.75 riyals to the dollar.</p>
                <details className="mt-4 rounded-[15px] bg-white p-4 ring-1 ring-slate-200">
                    <summary className="cursor-pointer font-semibold text-slate-800">See our full rate list for every route</summary>
                    <div className="mt-4">
                        <Image src="/images/real/ahsas-cab-rate-list.webp" alt="Ahsas Cab rate list with fixed fares per car for every route" width={1100} height={924} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full max-w-3xl rounded-[15px]" />
                    </div>
                </details>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="How much is a taxi from a Makkah hotel to Jeddah Airport?">
                        With Ahsas Cab it is SAR {F.camry} for a Camry, SAR {F.staria} for a Staria or Starex, SAR {F.hiace} for a
                        Hiace, SAR {F.gmc} for a GMC Yukon and SAR {F.coaster} for a Coaster. That is per car, not per person, paid
                        when you reach the airport.
                    </QA>
                    <QA q="Why is the trip to the airport cheaper than the trip from it?">
                        Our <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah</Link> fare starts
                        at SAR {INBOUND_FROM}, but the return starts at SAR {F.camry}. On the way in, a driver waits at arrivals for
                        delayed flights and long immigration lines. On the way out, you are ready in the lobby at a fixed time, so we
                        pass that saving to you.
                    </QA>
                    <QA q="What does the market charge?">
                        Pilgrims on Reddit report SAR 200 to 250 for a hotel taxi from Makkah to the airport, and street taxis near the
                        Haram often start higher when they see suitcases. Some international booking sites list a similar transfer at up
                        to about USD 200. Our Camry at about USD {Math.round(F.camry / 3.75)} sits well below that, with the price fixed
                        in writing before pickup.
                    </QA>
                </div>
            </Section>

            {/* When to leave */}
            <Section id="when">
                <SectionHeading
                    title="When Should I Leave My Makkah Hotel for Jeddah Airport?"
                    intro="For an international flight, leave your hotel about 5.5 to 6 hours before departure. That gives you about 1.5 to 2 hours from your room to the terminal, including Haram area traffic, and the 4 hours Jeddah Airport asks you to arrive before your flight for check in, Zamzam and passport control."
                />
                <DataTable caption="When to leave your Makkah hotel by flight time" headers={['Your flight leaves at', 'Leave your Makkah hotel by', 'Why']} rows={DEPARTURE_TIMES} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>For a domestic flight to Riyadh or Dammam, 3 hours 30 minutes before departure is usually enough.</p>
                <p className={`mt-4 ${prose}`}>
                    Step by step guides: <Link href={BLOG_PATHS.leaveMakkahJeddah} className={link}>when to leave Makkah for Jeddah Airport</Link>{' '}
                    by flight, terminal and season, and <Link href={BLOG_PATHS.jeddahZamzamLuggage} className={link}>Jeddah Airport Zamzam and luggage
                    rules</Link> for packing and check in. Evening flight? See{' '}
                    <Link href={BLOG_PATHS.jeddahStopover} className={link}>a few hours in Jeddah before your flight</Link>.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="Friday, Ramadan and peak season timing">
                        On Friday, police close several roads around the Haram from late morning until after Jumuah prayer. If your
                        flight is on Friday afternoon, plan to leave before 10:00. In the last ten nights of Ramadan and in the weeks
                        after Hajj, add one extra hour, because Makkah traffic and airport lines are at their longest.
                    </QA>
                    <QA q="Can I do Tawaf al Wada before I leave?">
                        Yes, and most pilgrims do. Finish your farewell Tawaf, collect your bags from the hotel, and send us a message.
                        We plan the pickup so you are not rushing out of the Haram with your bags.
                    </QA>
                </div>
            </Section>

            {/* Pickup points */}
            <Section id="pickup" tone="muted">
                <SectionHeading
                    title="Hotel Pickup Points Across Makkah"
                    intro="Where your hotel sits decides where the car can stop and how long the drive takes. Send us your hotel name and we tell you the exact meeting point."
                />
                <DataTable caption="Makkah hotel pickup areas" headers={['Area', 'Typical pickup', 'Drive to Jeddah Airport', 'Good to know']} rows={PICKUP_AREAS} stickyFirstColumn />
                <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
                    <QA q="What if my hotel is inside a closed zone?">
                        Some hotels next to the Haram are inside zones where cars cannot stop at busy times. Your driver sends a live
                        location to the nearest open point, and hotel porters can bring your bags there on a trolley. Ask reception
                        about porter service the night before. For moves between hotels during your stay, see our{' '}
                        <Link href="/services/hotel-transfers" className={link}>Makkah hotel transfers</Link>.
                    </QA>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] ring-1 ring-slate-200">
                        <Image src="/images/real/camry-hotel-entrance-night.webp" alt="Ahsas Cab Toyota Camry waiting at a hotel entrance at night" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                    </div>
                </div>
            </Section>

            {/* Route */}
            <Section id="route">
                <SectionHeading title="The Route From Makkah to Jeddah Airport" intro="The drive is about 100 km, and almost all of it is fast highway." />
                <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                        <NumberedList items={ROUTE_STEPS} />
                        <p className={`mt-4 ${prose}`}>
                            In light traffic the trip takes about 1 hour 15 minutes. At rush hour in Jeddah, on Thursday evenings and in
                            peak seasons, allow up to 1 hour 45 minutes. Your driver stops at a petrol station on the way if anyone needs
                            the washroom.
                        </p>
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] ring-1 ring-slate-200">
                        <Image src="/images/real/gmc-yukon-highway-petrol-stop.webp" alt="Ahsas Cab GMC Yukon at a petrol station stop on the highway" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>Departure Day Timeline: A 16:00 International Flight</SubHeading>
                    <DataTable caption="Departure day timeline for a 16:00 flight" headers={['Time', 'What happens']} rows={TIMELINE_16} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>On a Friday, move every step one hour earlier so you leave before the roads close for Jumuah.</p>
                </div>
            </Section>

            {/* Terminals */}
            <Section id="terminals" tone="muted">
                <SectionHeading
                    title="Which Jeddah Airport Terminal Is My Flight?"
                    intro="King Abdulaziz International Airport changed a lot in autumn 2026. Terminal 4 opened on 27 September 2026, and from 17 October 2026 all flights from the old North Terminal moved to Terminal 4 and the Hajj and Umrah Terminal. Check your terminal on your airline app the night before, then send it to us."
                />
                <DataTable caption="Jeddah Airport departure terminals" headers={['Terminal', 'Who flies from here', 'Drop point']} rows={TERMINALS} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>
                    Airlines keep moving between terminals while the change settles. If you are not sure, tell us your flight number and
                    we check it before pickup.
                </p>
                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                    <QA q="What if I go to the wrong terminal?">
                        The terminals are far apart and walking is not possible. Ask your driver to wait a few minutes while you find
                        your check in counter. If the airline has moved, you can switch buildings in the same car instead of looking for
                        a new taxi.
                    </QA>
                    <div>
                        <SubHeading>Airport Arabic Words Worth Knowing</SubHeading>
                        <DataTable
                            caption="Arabic words for the airport"
                            headers={['Say this', 'Arabic', 'Meaning']}
                            rows={ARABIC.map(([say, ar, mean]) => [say, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, mean])}
                            stickyFirstColumn
                        />
                        <p className={`mt-3 ${prose}`}>Your Ahsas Cab driver speaks Urdu and English too, so you will not need them in the car.</p>
                    </div>
                </div>
                <CtaBox href={WHATSAPP} button="Check my terminal">
                    Not sure of your terminal? Send your flight number on WhatsApp and we check it for you before pickup.
                </CtaBox>
            </Section>

            {/* Luggage */}
            <Section id="luggage">
                <SectionHeading
                    title="Cars and Luggage: Zamzam, Suitcases and Gifts"
                    intro="Pilgrims leave Makkah with more than they brought: a Zamzam carton for each person, prayer mats, dates and gifts from the markets near the Clock Tower. Book a car for your bags, not only your seats."
                />
                <DataTable
                    caption="Cars, luggage space and fares to Jeddah Airport"
                    headers={['Car', 'Passengers', 'Large suitcases plus Zamzam (about)', 'Fare to Jeddah Airport']}
                    rows={LUGGAGE.map(([car, pax, bags, price, href]) => [<Link key={car} href={href} className={link}>{car}</Link>, pax, bags, price])}
                    stickyFirstColumn
                />
                <p className={`mt-4 ${prose}`}>
                    A family of four with five suitcases and four Zamzam cartons will not fit a Camry. A Staria at SAR {F.staria} is
                    only SAR {F.staria - F.camry} more and saves a stressful repack at the hotel door.
                </p>
                <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {CAR_PHOTOS.map((c) => (
                        <li key={c.src}>
                            <div className="relative aspect-[3/4] overflow-hidden rounded-[15px] ring-1 ring-slate-200">
                                <Image src={c.src} alt={c.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
                            </div>
                            <p className="mt-2 text-sm text-slate-600">{c.caption}</p>
                        </li>
                    ))}
                </ul>
                <div className="mt-8">
                    <SubHeading>Tips From Our Team for the Airport Run</SubHeading>
                    <CheckList items={TIPS} />
                </div>
            </Section>

            {/* Compare */}
            <Section id="compare" tone="muted">
                <SectionHeading title="Taxi vs Haramain Train vs Uber vs Bus: Makkah to Jeddah Airport" />
                <DataTable caption="Private car, train, ride apps and bus compared" headers={['Point', 'Ahsas Cab', 'Haramain train', 'Uber or Careem', 'Bus']} rows={COMPARE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Train fares change by date and class. Check sar.hhr.sa before you travel.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="Is the Haramain train cheaper than a taxi to Jeddah Airport?">
                        For one person with a backpack, yes. For a family of four, train tickets plus a car to Makkah station in Al
                        Rusayfah plus the walk with Zamzam inside the airport usually cost the same as or more than one Camry at SAR{' '}
                        {F.camry}, which takes you from your lobby to your terminal door.
                    </QA>
                    <QA q="Can I book Uber from my hotel near the Haram?">
                        You can try, but near the Clock Tower and Ajyad the app often struggles to place you, and prices jump after
                        Jumuah and at the end of Ramadan. A pre booked car already knows your hotel and meeting point.
                    </QA>
                </div>
            </Section>

            {/* Checklist */}
            <Section id="checklist">
                <SectionHeading
                    title="Before You Leave: Tawaf al Wada, Zamzam and Checkout"
                    intro="A short checklist from drivers who see the same last day mistakes every week."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Zamzam Water Rules at Jeddah Airport</SubHeading>
                        <p className={prose}>
                            Most airlines allow each pilgrim one factory sealed 5 litre Zamzam bottle from the King Abdullah Zamzam
                            project. It goes through a separate counter and is not packed inside your suitcase. From Jeddah, some airlines
                            allow it only for passengers on an Umrah or Hajj visa or permit. The airport also sells sealed bottles at its
                            own points of sale, so you do not have to carry heavy cartons from Makkah if your airline allows the airport
                            purchase. Check your airline&apos;s rule before you buy.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Bags the Airport May Refuse</SubHeading>
                        <p className={prose}>
                            Jeddah Airport has asked passengers not to bring bags tied with rope, bags wrapped in cloth, or round and odd
                            shaped bags. Repack gifts into a proper suitcase the night before.
                        </p>
                    </Card>
                </div>
                <div className="mt-8">
                    <SubHeading>Your Last Day Checklist</SubHeading>
                    <CheckList items={CHECKLIST} />
                </div>
            </Section>

            {/* Booking */}
            <Section id="booking" tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="How to Book Your Makkah Hotel to Jeddah Airport Taxi" />
                        <NumberedList
                            items={[
                                `Message us on WhatsApp at ${BUSINESS_PHONE.display} with your hotel name, flight number, terminal, and number of people and bags.`,
                                'Get your fixed fare and pickup time in under 5 minutes, worked out from your flight time.',
                                <span key="s3">
                                    Receive your driver&apos;s name and number the night before. You can also check your booking in our{' '}
                                    <Link href="/track-booking" className={link}>guest portal</Link>.
                                </span>,
                                'Meet the driver at your lobby or the open point he sends you, and pay at the airport, in cash or by card.',
                            ]}
                        />
                        <p className={`mt-4 ${prose}`}>No deposit, nothing charged online and no cancellation charge.</p>
                        <div className="mt-6">
                            <QA q="On an Umrah visa?">
                                On a dedicated Umrah visa, your airport departure ride is part of the transport you link in Nusuk. Book it
                                with a Nusuk registered company so the ride matches your visa.
                            </QA>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                        <p className="font-playfair text-2xl font-bold text-white">Send your hotel and flight number</p>
                        <p className="text-slate-300">We reply with one fixed fare for the whole car and your pickup time.</p>
                        <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                        <CallButton />
                    </div>
                </div>
            </Section>

            {/* Trust */}
            <Section>
                <SectionHeading title="Why Pilgrims Trust Ahsas Cab for the Airport Run" />
                <div className="grid gap-8 lg:grid-cols-2">
                    <DataTable caption="Ahsas Cab trust points" headers={['Ahsas Cab', 'Details']} rows={TRUST} stickyFirstColumn />
                    <p className={prose}>
                        Guests in our Google reviews most often mention punctual, polite drivers, comfortable trips and clean cars. On a
                        day when missing a flight is not an option, punctuality is the point.
                    </p>
                </div>
                <div className="mt-10">
                    <SubHeading>Some of Our Drivers</SubHeading>
                    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                        {DRIVER_PHOTOS.map((src) => (
                            <li key={src} className="relative aspect-square overflow-hidden rounded-[15px] ring-1 ring-slate-200">
                                <Image src={src} alt="Ahsas Cab driver" fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover" />
                            </li>
                        ))}
                    </ul>
                    <p className={`mt-4 ${prose}`}>Our drivers: {DRIVERS.join(', ')}.</p>
                </div>
                <div className="mt-10">
                    <SubHeading>What Pilgrims Say</SubHeading>
                    <p className={`mb-4 ${prose}`}>Rated {GOOGLE_RATING.score} out of 5 from {GOOGLE_RATING.count} Google reviews.</p>
                    <ReviewCards />
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={MJ_FAQS} />
            </Section>

            {/* Other routes */}
            <Section>
                <SectionHeading title="Other Routes You May Need" />
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {OTHER_ROUTES.map((r) => (
                        <li key={r.href}>
                            <Link href={r.href} className={`block rounded-[15px] bg-white p-4 shadow-sm ring-1 ring-slate-200 ${link}`}>{r.label}</Link>
                        </li>
                    ))}
                </ul>
            </Section>

            {/* Final CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Book Your Ride to Jeddah Airport"
                    intro={`Send your hotel, flight number and terminal on WhatsApp or call ${BUSINESS_PHONE.display}. You get one fixed fare in under 5 minutes, a named driver the night before, and you pay only at the airport. May Allah accept your Umrah and bring you back to His House.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
