import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Hero from '@/components/common/Hero';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CallButton, CtaBox, FaqList, NumberedList, PageToc, QA, ReviewCards, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import { GOOGLE_RATING } from '@/data/home-content';
import { BLOG_PATHS } from '@/data/blog-guides';
import {
    A, ARABIC, ARRIVAL_WALK, CARS, COMPARE, D, DRIVE_TIMES, DROP_ZONES, FARES, FIRST_HOUR, GROUP_COST, MED_FAQS, NEXT_JOURNEY,
    QUICK_FACTS, TIPS, TRUST,
} from '@/data/madinah-airport-content';

const PATH = '/services/madinah-airport-transfer';
const TITLE = 'Madinah Airport to Hotel Taxi Fare | From SAR 150';
const DESCRIPTION = 'Madinah airport to hotel taxi fare from SAR 150 per car. Your driver meets you at arrivals and reaches Masjid an Nabawi in 25 minutes. Pay after the ride.';
const HERO_IMAGE = '/images/routes/madinah-airport-hero.png';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Madinah airport to hotel. Flight number: , date: , passengers: , bags: , hotel: ');

const TOC = [
    { id: 'fares', label: 'Fares' },
    { id: 'route', label: 'Distance and time' },
    { id: 'cars', label: 'Cars' },
    { id: 'arrivals', label: 'Arrivals' },
    { id: 'drop-zones', label: 'Drop zones' },
    { id: 'compare', label: 'Bus, taxi, Uber' },
    { id: 'departures', label: 'To the airport' },
    { id: 'families', label: 'Families' },
    { id: 'booking', label: 'How to book' },
    { id: 'faq', label: 'FAQ' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Madinah airport to hotel taxi fare', 'Madinah airport taxi', 'Madinah airport to Masjid an Nabawi', 'Route 400 bus Madinah airport', 'تاكسي مطار المدينة'],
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
                name: 'Madinah Airport to Hotel Taxi',
                serviceType: 'Airport transfer',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: { '@type': 'City', name: 'Madinah' },
                hoursAvailable: 'Mo-Su 00:00-23:59',
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: A.camry,
                    highPrice: A.coaster,
                    description: 'Madinah airport to hotel, per car',
                },
            },
            faqPageSchema(MED_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function MadinahAirportTransferPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title={`Madinah Airport to Hotel Taxi Fare: Fixed Price From SAR ${A.camry} Per Car, From Arrivals to Your Hotel Near Masjid an Nabawi`}
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle="Welcome to the city of the Prophet ﷺ. When you land at Prince Mohammad bin Abdulaziz International Airport, your driver calls you, meets you outside arrivals and drives you about 22 km to your hotel near Masjid an Nabawi in roughly 25 to 30 minutes. One fixed price for the whole car, no prepayment and no cancellation charge."
                bgImage={HERO_IMAGE}
                ctaText="Get my fixed fare on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs />}
                alt="Prince Mohammad bin Abdulaziz International Airport in Madinah"
            />

            <PageToc items={TOC} />

            {/* Intro + quick facts */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                        <p className={`text-base md:text-lg ${prose}`}>
                            Ahsas Cab has run Umrah transport since 2015. Our drivers speak Urdu, Arabic and English, and our WhatsApp
                            line answers 24 hours a day, so a 2 am landing is routine.
                        </p>
                        <CtaBox href={WHATSAPP} button="Get my fixed fare">
                            Book in one message: WhatsApp us your flight number and hotel and get your fixed fare in under 5 minutes.
                            Camry SAR {A.camry}, Staria SAR {A.staria}, GMC SAR {A.gmc}.
                        </CtaBox>
                        <p className="mt-4 text-sm text-slate-500">
                            Prepared by the Ahsas Cab operations team. Bus, distance and visa details checked on 4 December 2026.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Quick Facts" />
                        <DataTable caption="Madinah airport to hotel quick facts" headers={['Quick facts', 'Details']} rows={QUICK_FACTS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Madinah Airport to Hotel Taxi Fare: Fixed Prices Per Car"
                    intro="You pay one fixed fare for the whole car, not per person, and only after you reach your hotel. The table shows our fixed fares next to what the market charges, so you can judge any quote."
                />
                <DataTable caption="Madinah airport to hotel fares per car" headers={['Vehicle', 'Passengers', 'Market range (SAR)', 'Ahsas Cab fixed fare']} rows={FARES} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">
                    Our fares come from the Ahsas Cab rate list, updated November 2026, with USD at the fixed rate of 3.75 riyals to the
                    dollar. Market ranges come from competitor price pages and pilgrim reports checked in December 2026. Booking.com
                    listings for the same ride start between USD 70 and 121, so our Camry at about USD 40 costs roughly half.
                </p>
                <div className="mt-10">
                    <SubHeading>What Each Group Really Pays</SubHeading>
                    <DataTable caption="Private car versus Route 400 bus by group size" headers={['Group', 'Best car', 'Fare per car (SAR)', 'Each person pays (SAR)', 'Route 400 bus for the group (SAR)']} rows={GROUP_COST} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        The bus is always cheaper per seat. A car costs a little more per person, and in return you skip the wait, the
                        card only fare and the walk from the Masjid stop with suitcases in the heat.
                    </p>
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="What the fixed fare includes">
                        Waiting while you clear immigration and collect bags, help loading suitcases, fuel and drop at your hotel
                        entrance or the nearest point cars can reach. No deposit, no booking fee, no charge if you cancel.
                    </QA>
                    <QA q="How much should a sedan cost?">
                        Pilgrims report SAR 70 to 130 for a sedan to the Central Area, depending on how they booked. One paid SAR 90 at
                        the authorised airport taxi desk to a hotel on the Aqeeq side. Another was charged SAR 250 by a street driver,
                        and his hotel manager said the fair price was about SAR 70. Agree the full price before any car moves.
                    </QA>
                    <QA q="Night, Ramadan and peak season">
                        Street prices rise in busy weeks. Ramadan 1448 is expected around 8 February to 8 March 2027, and Madinah fills
                        up for the last ten nights; see our <Link href="/services/ramadan-transport" className={link}>Ramadan transport</Link>{' '}
                        plan. A fare fixed in writing on WhatsApp stays the same at 2 am and in peak season.
                    </QA>
                    <QA q="Why package agents charge more">
                        Some Pakistani pilgrims report agents charging around 30,000 PKR for the same airport to hotel ride. Agents often
                        bundle transport with a margin. Compare their price with a direct fixed fare per car before you pay.
                    </QA>
                </div>
            </Section>

            {/* Route */}
            <Section id="route">
                <SectionHeading
                    title="From Madinah Airport to Hotel: Distance, Drive Time and Route"
                    intro="The airport sits on the northeast edge of Madinah, about 22 km from Masjid an Nabawi, and the average drive takes about 28 minutes (Transfeero)."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <div className="space-y-4">
                        <QA q="How far is Madinah Airport from Masjid an Nabawi?">
                            About 20 to 22 km by road, depending on where your hotel stands. Hotels on Quba Road or King Abdullah Road add
                            a few minutes.
                        </QA>
                        <Card>
                            <SubHeading>The Route Into the Central Area</SubHeading>
                            <p className={prose}>
                                The car leaves the airport on the main road toward the city and gives you a clear view of Mount Uhud as you
                                reach the north of Madinah. Pilgrims often recall the hadith that Uhud is a mountain that loves us and we
                                love it. Closer in, Jabal Sala comes into view, and then the green dome and minarets of Masjid an Nabawi
                                appear between the hotel towers.
                            </p>
                        </Card>
                    </div>
                    <div>
                        <SubHeading>How Long Is the Drive at Prayer Times, at Night and in Ramadan?</SubHeading>
                        <DataTable caption="Madinah airport drive times" headers={['Time', 'Typical drive']} rows={DRIVE_TIMES} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Cars */}
            <Section id="cars" tone="muted">
                <SectionHeading
                    title="Madinah Airport To Madinah Hotel Taxi Service: Choose Your Car"
                    intro="Pick by passengers and bags. Children count as passengers, and Umrah bags are heavier than you expect."
                />
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {CARS.map((c) => (
                        <Card key={c.title}>
                            <SubHeading>{c.title}</SubHeading>
                            <p className={prose}>{c.text}</p>
                            <Link href={c.href} className={`mt-3 inline-block ${link}`}>See this vehicle</Link>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Arrivals */}
            <Section id="arrivals">
                <SectionHeading
                    title="Madinah Airport (MED) Transfers: Where Your Driver Meets You"
                    intro="Madinah airport is smaller and calmer than Jeddah. Pilgrims who filmed their arrival walked out of the terminal within 5 to 10 minutes of clearing immigration."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Walking From the Arrivals Hall to Your Driver</SubHeading>
                        <NumberedList items={ARRIVAL_WALK} />
                    </div>
                    <div className="space-y-4">
                        <QA q="Late flights, long queues and 2 am landings">
                            We follow your flight and the driver waits through immigration and baggage at no extra cost. Many flights from
                            Karachi, Lahore and Islamabad land at night, and our team answers WhatsApp around the clock.
                        </QA>
                        <QA q="SIM, Wi Fi and calling your driver">
                            Use the airport Wi Fi to message us, or share your home WhatsApp number before you fly. Zain SIM cards are sold
                            at the airport. One pilgrim paid SAR 35 for a 14 day package with 4 GB and 50 minutes of calls. Bring your
                            passport, as SIM sales need fingerprint registration.
                        </QA>
                    </div>
                </div>
            </Section>

            {/* Drop zones */}
            <Section id="drop-zones" tone="muted">
                <SectionHeading
                    title="Madinah Airport to Hotel Transfer: Drop Zones and Haram Gates"
                    intro="The Central Area, called Markaziya locally, is the ring of hotels around Masjid an Nabawi. Pilgrims describe it as roughly 400 metres from the Masjid in any direction. Many agents only confirm “Central Area” before you fly, so send us the exact hotel name when you get it."
                />
                <DataTable caption="Madinah drop zones and nearby gates" headers={['Drop zone', 'What is there', 'Nearby']} rows={DROP_ZONES} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>
                    If your hotel sits in a lane where cars stop at prayer time, the driver parks at the nearest open point and walks you
                    to the entrance. For rides between hotels later in your stay, see our{' '}
                    <Link href="/services/hotel-transfers" className={link}>Makkah &amp; Madinah hotel transfer</Link> page.
                </p>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Your First Hour in Madinah</SubHeading>
                        <CheckList items={FIRST_HOUR} />
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>A Few Arabic Words for Arrival Day</SubHeading>
                            <DataTable
                                caption="Arabic words for arrival day in Madinah"
                                headers={['Say this', 'Arabic', 'Meaning']}
                                rows={ARABIC.map(([say, ar, mean]) => [say, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, mean])}
                                stickyFirstColumn
                            />
                            <p className={`mt-3 ${prose}`}>With our drivers you can simply speak Urdu or English.</p>
                        </div>
                        <div>
                            <SubHeading>Tips From Our Team for Arrival Day</SubHeading>
                            <CheckList items={TIPS} />
                        </div>
                    </div>
                </div>
            </Section>

            {/* Compare */}
            <Section id="compare">
                <SectionHeading
                    title="Taxi From Madinah Airport to Hotel vs Other Options"
                    intro="The official airport guide lists five ways into the city: rental cars, taxis and limousines, Rehla, Careem and shuttle buses, but gives no prices or times (Madinah Airport). Here are the numbers."
                />
                <div className="grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Bus From Madinah Airport to Hotel: Route 400</SubHeading>
                        <p className={prose}>
                            Madinah Bus Route 400 runs 24 hours a day between the airport and the Prophet&apos;s Mosque (Saudi Gazette;
                            Zawya). The fare is listed at SAR 11.50 (Life in Saudi Arabia) and riders say the trip takes about 25
                            minutes. Pilgrims who filmed it found the stop outside door 5 at arrivals and paid by card only. The bus stops
                            at the Masjid area, not at your hotel.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Airport Taxi Rank</SubHeading>
                        <p className={prose}>
                            The green airport taxis wait outside arrivals with a TAXI sign on the roof. Pilgrims report SAR 50 to 90 to the
                            Central Area. Confirm the price or the meter before you leave.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Careem, Uber and Rehla</SubHeading>
                        <p className={prose}>
                            App prices change with demand. Uber says UberXL fits up to 6 riders and about 3 suitcases, so families with
                            more bags often need a van.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Compared Side by Side</SubHeading>
                    <DataTable caption="Private car, Route 400 bus, airport taxi and ride apps compared" headers={['Point', 'Ahsas Cab private car', 'Route 400 bus', 'Airport taxi', 'Uber or Careem']} rows={COMPARE} stickyFirstColumn />
                </div>
            </Section>

            {/* Departures */}
            <Section id="departures" tone="muted">
                <SectionHeading
                    title="Airport and Hotel Transfers in Al Madinah: Departures to the Airport"
                    intro={`The return ride runs from your hotel lobby to departures in the same 25 to 30 minutes, and it costs less: SAR ${D.camry} for a Camry, SAR ${D.staria} for a Staria or Starex, SAR ${D.hiace} for a Hiace, SAR ${D.gmc} for a GMC Yukon and SAR ${D.coaster} for a Coaster.`}
                />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>When to Leave Your Hotel for Your Flight</SubHeading>
                        <p className={prose}>
                            For an international flight, leave the Central Area about 3.5 to 4 hours before departure. That covers the
                            drive, check in queues, the Zamzam counter and bag wrapping. On Fridays, the roads around the Masjid stay busy
                            for an hour after Jumu&apos;ah.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Hotel Lobby Pickup: How It Works</SubHeading>
                        <NumberedList
                            items={[
                                'Send your hotel, flight number and departure time on WhatsApp.',
                                'We confirm the pickup time the day before.',
                                'The driver calls from your lobby and loads your bags and Zamzam.',
                            ]}
                        />
                    </Card>
                    <Card>
                        <SubHeading>Going to the Airport at 3 am</SubHeading>
                        <p className={prose}>
                            Route 400 runs all night from King Fahd Road outside gates 333 and 334 for about SAR 11.50. With suitcases and
                            Zamzam boxes, a booked car from your lobby is simpler and avoids the walk to the stop.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Zamzam and Bag Wrapping at Madinah Airport</SubHeading>
                        <p className={prose}>
                            Zamzam is sold near the check in area, one bottle per passport, for about SAR 11.50 to 12.50. Pay at the counter
                            first, then collect your bottle with the receipt. A bag wrapping service is close by, and a large airport mosque
                            stands outside the terminal for prayers before your flight.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Families */}
            <Section id="families">
                <SectionHeading title="Madinah Airport to Madinah Hotel Transport Services for Families, Elders and Groups" />
                <div className="grid gap-4 md:grid-cols-2">
                    <QA q="Elderly parents and wheelchair users">
                        Ask your airline for wheelchair help through the airport. Our driver meets you outside arrivals, folds the
                        wheelchair into the boot and stops at your hotel entrance. There is no bus step and no walk from the Masjid stop.
                    </QA>
                    <QA q="Booking for parents from home">
                        If you are in Lahore, Karachi, Birmingham or Houston and sending your parents for Umrah, book the car for them. You
                        get the driver&apos;s name and number and can check the trip with the booking reference in our guest portal.
                    </QA>
                    <QA q="Children and car seats">
                        Tell us the children&apos;s ages when you book so we send the right car. Bring your own car seat if your child uses
                        one.
                    </QA>
                    <QA q="Group bus or private car?">
                        Pilgrims on a group package usually ride their agent&apos;s bus. They hand in passports for scanning, get a QR
                        wristband and receive their Nusuk card and room key in the hotel lobby. If you travel on your own booking, you need
                        your own transport, and a private car is the simplest way.
                    </QA>
                </div>
                <p className={`mt-4 ${prose}`}>
                    Track any booking in our <Link href="/track-booking" className={link}>guest portal</Link> with your booking reference
                    and email.
                </p>
            </Section>

            {/* Nusuk */}
            <Section tone="muted">
                <SectionHeading
                    title="Booked for Your Visa: Nusuk Ready Airport Transfers"
                    intro="Saudi Arabia now ties Umrah visas to confirmed hotel and ground transport bookings in Nusuk, a rule known as “no booking, no visa” (Wego)."
                />
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            'Book your airport transfer before you apply and keep the confirmation with your hotel booking.',
                            'For the 1448 season, the last Umrah visa is due on 9 March 2027, last entry on 23 March 2027 and departure by 7 April 2027.',
                            'Share passport or visa copies only with a company you can verify.',
                        ]}
                    />
                </div>
            </Section>

            {/* Booking */}
            <Section id="booking">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="How to Book in 4 Steps" />
                        <NumberedList
                            items={[
                                `Message us. WhatsApp ${BUSINESS_PHONE.display} with your flight number, date, passengers, bags and hotel.`,
                                'Get your fixed fare. We reply within 5 minutes with the right car and one price.',
                                "Receive driver details. The day before, you get the driver's name, car, plate and phone number.",
                                'Land, meet, ride, pay. The driver calls after landing, meets you outside arrivals, and you pay cash or card at your hotel.',
                            ]}
                        />
                        <p className={`mt-4 ${prose}`}>Need to change the time or cancel? Message us. There is no charge.</p>
                    </div>
                    <div className="flex flex-col justify-center gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                        <p className="font-playfair text-2xl font-bold text-white">Send your flight number and hotel</p>
                        <p className="text-slate-300">We reply with one fixed fare for the whole car and your driver&apos;s details.</p>
                        <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                        <CallButton />
                    </div>
                </div>
            </Section>

            {/* Why us */}
            <Section tone="muted">
                <SectionHeading title="Why Pilgrims Choose Ahsas Cab" />
                <div className="grid gap-8 lg:grid-cols-2">
                    <DataTable caption="Ahsas Cab trust points" headers={['Trust point', 'Details']} rows={TRUST} stickyFirstColumn />
                    <CheckList
                        items={[
                            'One fare in writing. You know the price before you fly, so no haggling in a language you do not speak.',
                            <span key="team">
                                The whole trip with one team. Airport to hotel, Madinah to Makkah with the Abyar Ali stop, and{' '}
                                <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah airport</Link> home.
                            </span>,
                            'Driver details before you land. You know who is waiting for you.',
                        ]}
                    />
                </div>
                <div className="mt-10">
                    <SubHeading>What Pilgrims Say</SubHeading>
                    <p className={`mb-4 ${prose}`}>Rated {GOOGLE_RATING.score} out of 5 from {GOOGLE_RATING.count} Google reviews.</p>
                    <ReviewCards />
                </div>
            </Section>

            {/* Safety */}
            <Section>
                <SectionHeading title="Trust and Safety at Madinah Airport" />
                <div className="grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Use Licensed Transport</SubHeading>
                        <p className={prose}>
                            Use the green licensed airport taxis, a platform app or a booked company. Transporting passengers without a
                            licence carries a fine of SR5,000 under Transport General Authority rules (Saudi Gazette). Agree the full price
                            before the car moves and note the plate number.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Taxi Meters</SubHeading>
                        <p className={prose}>
                            Metered taxis must switch on the meter at the start of every trip. If the driver does not, you are not obliged
                            to pay (Gulf News).
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Getting Help and Lost Items</SubHeading>
                        <p className={prose}>
                            Call the Pilgrim Care line on 1966, open 24 hours a day in 11 languages. With a booked car, message us your
                            booking reference if you leave anything behind and we contact the driver straight away.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Next journey */}
            <Section tone="muted">
                <SectionHeading title="Your Next Journey After Madinah" />
                <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
                    <DataTable
                        caption="Next journeys after Madinah"
                        headers={['Route', 'What it covers']}
                        rows={NEXT_JOURNEY.map((r) => [<Link key={r.href} href={r.href} className={link}>{r.label}</Link>, r.text])}
                        stickyFirstColumn
                    />
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] bg-white shadow-sm ring-1 ring-slate-200">
                        <Image src="/images/fleet/staria.png" alt="Hyundai Staria for families travelling from Madinah airport" fill sizes="(max-width: 1024px) 100vw, 35vw" className="object-contain p-6" />
                    </div>
                </div>
                <p className={`mt-4 ${prose}`}>
                    See also our <Link href="/services/ziyarat-tours" className={link}>Makkah ziyarat tours</Link>,{' '}
                    <Link href="/services/vip-transport" className={link}>VIP transport</Link> and all our{' '}
                    <Link href="/" className={link}>taxi services in Makkah</Link>.
                </p>
                <p className={`mt-4 ${prose}`}>
                    Step by step guides: <Link href={BLOG_PATHS.landingMadinah} className={link}>landing at Madinah Airport for Umrah</Link>,{' '}
                    <Link href={BLOG_PATHS.whereToStayMadinah} className={link}>where to stay in Madinah</Link> and{' '}
                    <Link href={BLOG_PATHS.leavingMadinah} className={link}>leaving Madinah: hotel to airport departure guide</Link>.
                </p>
            </Section>

            {/* FAQ */}
            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={MED_FAQS} />
            </Section>

            {/* Final CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Book Your Madinah Airport to Hotel Taxi"
                    intro={`Send your flight number, passengers and hotel on WhatsApp or call ${BUSINESS_PHONE.display}. You get one fixed fare, driver details the day before and payment after the ride. May Allah accept your visit to the Prophet's city.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
                <p className="mt-6 text-sm text-slate-300">
                    Ahsas Cab (<span lang="ar" dir="rtl">إحساس الرحلات</span>), {BUSINESS_ADDRESS_LINE}. Office 9 am to 10 pm, WhatsApp 24/7.{' '}
                    {BUSINESS_EMAIL}
                </p>
            </Section>
        </main>
    );
}
