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
import {
    ARABIC, ARRIVAL_TIPS, BEST_OPTION, BUS_NOTES, CARS, COMPARE, DROP_AREAS, FARE_TABLE, JM_FAQS, NIGHT_ARRIVAL, OTHER_ROUTES, P,
    QUICK_FACTS, RETURN, T1_WALK, TERMINALS, TRAIN_VS_CAR, TRUST_TABLE,
} from '@/data/jeddah-makkah-content';

const PATH = '/services/jeddah-airport-transfer';
const TITLE = 'Jeddah Airport to Makkah Taxi | Fixed Fare SAR 200';
const DESCRIPTION = 'Jeddah Airport to Makkah taxi from SAR 200 per car. Your driver meets you at any terminal, tracks your flight and drops you at your Haram hotel. Pay after.';
const HERO_IMAGE = '/images/routes/jeddah-airport-hero-professional.png';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Jeddah airport to Makkah. Flight number: , terminal: , date: , passengers: , bags: , Makkah hotel: ');

const TOC = [
    { id: 'glance', label: 'At a glance' },
    { id: 'fares', label: 'Fixed prices' },
    { id: 'cars', label: 'Cars' },
    { id: 'terminals', label: 'Terminal guide' },
    { id: 'to-hotel', label: 'To your hotel' },
    { id: 'train', label: 'Train' },
    { id: 'bus', label: 'Bus' },
    { id: 'compare', label: 'Compare' },
    { id: 'return', label: 'Makkah to airport' },
    { id: 'booking', label: 'How to book' },
    { id: 'faq', label: 'FAQ' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Jeddah airport to Makkah taxi', 'taxi from Jeddah airport to Makkah', 'Jeddah airport to Makkah train', 'bus from Jeddah airport to Makkah', 'تاكسي مطار جدة مكة'],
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
                name: 'Jeddah Airport to Makkah Taxi',
                serviceType: 'Airport transfer',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: ['Jeddah', 'Makkah'].map((name) => ({ '@type': 'City', name })),
                hoursAvailable: 'Mo-Su 00:00-23:59',
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: P.camry,
                    highPrice: P.coaster,
                    description: 'Jeddah airport to Makkah hotel, per car',
                },
            },
            faqPageSchema(JM_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function JeddahAirportTransferPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title={`Jeddah Airport to Makkah: Fixed Price Taxi From Arrivals to Your Haram Hotel, From SAR ${P.camry}`}
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle="When you land at King Abdulaziz International Airport, your driver is already waiting. He calls you after landing, meets you at arrivals and drives you about 90 km to your hotel near Masjid al Haram for one fixed price per car. No haggling with touts, no prepayment and no cancellation charge."
                bgImage={HERO_IMAGE}
                ctaText="Get my fixed price on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs />}
                alt="Private car waiting for pilgrims at Jeddah airport"
            />

            <PageToc items={TOC} />

            {/* Intro + quick facts */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                        <p className={`text-base md:text-lg ${prose}`}>
                            Ahsas Cab has run Umrah transport from Al Jamiah, Makkah since 2015. Our drivers speak Urdu, Arabic and
                            English, and our WhatsApp line answers 24 hours a day, so a 3 am landing is normal for us.
                        </p>
                        <CtaBox href={WHATSAPP} button="Get my fixed price">
                            Book in one message: WhatsApp us your flight number and hotel and get your fixed price in under 5 minutes.
                        </CtaBox>
                        <p className="mt-4 text-sm text-slate-500">
                            Prepared by the Ahsas Cab operations team in Makkah. Fares, train and bus details checked on 3 December 2026.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Quick Facts" />
                        <DataTable caption="Quick facts for the Jeddah to Makkah transfer" headers={['Quick facts', 'Details']} rows={QUICK_FACTS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* At a glance */}
            <Section id="glance" tone="muted">
                <SectionHeading
                    title="Jeddah to Makkah at a Glance: Distance, Time and Your 4 Ways to Travel"
                    intro="You have four ways to reach Makkah from the airport: a private car, the Haramain train, the bus and ride apps like Uber or Careem. Only a private car takes you from arrivals straight to your hotel door."
                />
                <div className="grid gap-4 md:grid-cols-2">
                    <QA q="How far is Makkah Haram from Jeddah Airport?">
                        About 85 to 100 km, depending on your terminal and where your hotel sits. The road is Highway 40, the Jeddah
                        Makkah expressway, a wide lit road that runs through rocky hills and enters Makkah from the west near Al Shumaisi.
                    </QA>
                    <QA q="How long does the drive take?">
                        Usually 1 to 1.5 hours. Late at night it can be under an hour. Around prayer times, on Fridays and in Ramadan,
                        traffic near the Haram can push it to 2 hours. Vloggers who filmed the trip by bus took about 1 hour 15 minutes.
                    </QA>
                </div>
                <div className="mt-10">
                    <SubHeading>Best Way From the Airport to Makkah for Your Group</SubHeading>
                    <DataTable caption="Best option by group size" headers={['You are', 'Best option', 'Why']} rows={BEST_OPTION} stickyFirstColumn />
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading
                    title="Book Taxi From Jeddah Airport to Makkah: Fixed Prices Per Car"
                    intro="Our fares are fixed per car and the same day or night. You know the price before you fly, and you pay only after you reach your hotel."
                />
                <DataTable caption="Fixed fares from KAIA to Makkah hotels per car" headers={['Vehicle', 'Passengers', 'Fixed fare (SAR)', 'About (USD)']} rows={FARE_TABLE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">USD shown at the fixed rate of 3.75 riyals to the dollar.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="How do our fares compare?">
                        Rome2Rio lists a taxi on this route at about USD 85 to 110. Green metered taxis at the airport start at SAR 20 and
                        pilgrims report SAR 100 to 200 to the Haram, but you only learn the total at the end. A booked Camry at SAR{' '}
                        {P.camry} fixes the cost before you land.
                    </QA>
                    <QA q="What is included in the fare?">
                        Flight tracking, waiting while you clear immigration, help with your bags, fuel and drop at your hotel or the
                        nearest point cars can reach. There is no deposit, no booking fee and no charge if you cancel.
                    </QA>
                    <QA q="What changes in Ramadan and Hajj season?">
                        Street prices rise sharply in peak weeks. Reddit users report airport rates two to three times higher during busy
                        seasons. Ramadan 1448 is expected around 8 February to 8 March 2027, so book early and keep your written price on
                        WhatsApp; our <Link href="/services/ramadan-transport" className={link}>Ramadan transport</Link> page has the full plan.
                    </QA>
                </div>
            </Section>

            {/* Cars */}
            <Section id="cars" tone="muted">
                <SectionHeading
                    title="Choose Your Car for the Airport Transfer to Makkah"
                    intro="Pick your car by passengers and bags. Children count as passengers, and Umrah luggage grows on the way home with Zamzam and dates."
                />
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {CARS.map((c) => (
                        <Card key={c.title}>
                            <SubHeading>{c.title}</SubHeading>
                            <p className={prose}>{c.text}</p>
                            <Link href={c.href} className={`mt-3 inline-block ${link}`}>See this vehicle</Link>
                        </Card>
                    ))}
                    <div className="relative min-h-[220px] overflow-hidden rounded-[15px] bg-white shadow-sm ring-1 ring-slate-200">
                        <Image src="/images/fleet/staria.png" alt="Hyundai Staria for families arriving at Jeddah airport" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-contain p-6" />
                    </div>
                </div>
            </Section>

            {/* Terminals */}
            <Section id="terminals">
                <SectionHeading
                    title="Where Your Driver Meets You: Terminal by Terminal Arrival Guide"
                    intro="King Abdulaziz International Airport has three arrival buildings that pilgrims use: Terminal 1, the North Terminal and the Hajj and Umrah Terminal. Send us your flight number and we send the driver to the right one."
                />
                <DataTable caption="Jeddah airport terminals and driver meeting points" headers={['Terminal', 'Who usually lands here', 'Where you meet the driver']} rows={TERMINALS} stickyFirstColumn />
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Landed at Terminal 1? Your Walk to the Driver</SubHeading>
                        <NumberedList items={T1_WALK} />
                        <p className={`mt-4 ${prose}`}>Buy a SIM at the official Zain or STC kiosks if you need one, so the driver can reach you.</p>
                    </div>
                    <div className="space-y-4">
                        <Card>
                            <SubHeading>Hajj Terminal and North Terminal</SubHeading>
                            <p className={prose}>
                                At the Hajj and Umrah Terminal, Nusuk staff check your hotel booking, passport and flight number. Pilgrims
                                travelling with an agent&apos;s group are usually sent on that group&apos;s bus. If you are travelling on your
                                own booking, tell us your terminal and the driver meets you outside. There is also a shuttle between
                                terminals for SAR 23 if you land at one and need another. Some passengers collecting an Umrah visa at the
                                Hajj or North Terminal pay a Nusuk service charge of SAR 90, so keep a card handy. Our{' '}
                                <Link href="/services/airport-transfers" className={link}>airport transfers Jeddah</Link> guide covers every terminal.
                            </p>
                        </Card>
                        <QA q="Late flight or long immigration queue?">
                            We track your flight and the driver waits. Immigration can take an hour or more when several flights land
                            together. You pay nothing extra for waiting.
                        </QA>
                        <QA q="Arriving at night">
                            Many flights from Lahore, Karachi, Hyderabad and London land between midnight and 4 am. One family who filmed
                            their trip landed at 3 am, cleared the airport by 4:30, prayed Fajr and then drove to Makkah. With a booked car
                            you can do the same, or leave straight away. Women travelling alone get the driver&apos;s name, car and number
                            before landing.
                        </QA>
                    </div>
                </div>
            </Section>

            {/* To your hotel */}
            <Section id="to-hotel" tone="muted">
                <SectionHeading
                    title="Airport Transfers Jeddah to Makkah: From Arrivals Hall to Your Hotel Door"
                    intro="The transfer ends where your trip really starts: at your hotel entrance, close to the Haram, with your bags carried in."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>The Drive on the Jeddah Makkah Expressway</SubHeading>
                        <p className={prose}>
                            The car leaves the airport south on Highway 40, passes the eastern edge of Jeddah and climbs into dry, rocky
                            hills cut open for the road. At the Makkah entry checkpoint, police may check passports and permits, so keep
                            yours in your hand bag, not in the boot. Soon after, you pass under the Makkah Gate, the huge arch shaped like a
                            Quran stand, and the Clock Tower appears ahead as the driver takes you into the Haram area.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Arriving in Ihram: Dropped Near the Haram</SubHeading>
                        <p className={prose}>
                            Most pilgrims make their intention and wear ihram before the plane crosses the miqat, often on the flight
                            itself. Flights to Jeddah cross the miqat before landing, so most pilgrims are already in ihram when they walk
                            out of arrivals. The driver drops you at your hotel, or as close to the Haram as traffic allows, and helps carry
                            your bags so you can rest, then begin tawaf.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Where We Drop You in Makkah</SubHeading>
                        <DataTable caption="Makkah drop areas" headers={['Area', 'Notes']} rows={DROP_AREAS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            If your hotel sits in a lane where cars are blocked at prayer time, the driver stops at the nearest open point
                            and walks you to the entrance. For rides between hotels later in your stay, see our{' '}
                            <Link href="/services/hotel-transfers" className={link}>Makkah hotel transfers</Link>.
                        </p>
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>Your First Hour After Landing: A Typical Night Arrival</SubHeading>
                            <DataTable caption="A typical night arrival timeline" headers={['Time', 'What happens']} rows={NIGHT_ARRIVAL} stickyFirstColumn />
                        </div>
                        <div>
                            <SubHeading>A Few Arabic Words for Arrival Day</SubHeading>
                            <DataTable
                                caption="Arabic words for arrival day"
                                headers={['Say this', 'Arabic', 'Meaning']}
                                rows={ARABIC.map(([say, ar, mean]) => [say, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, mean])}
                                stickyFirstColumn
                            />
                            <p className={`mt-3 ${prose}`}>With our drivers you can simply speak Urdu or English.</p>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Train */}
            <Section id="train">
                <SectionHeading
                    title="Haramain Train From Jeddah Airport: Times, Fares and the Last Mile to Makkah"
                    intro="The Haramain High Speed Railway links the airport and Makkah in about 54 minutes. It is a great choice for solo travellers with light bags, but it ends about 6 km from the Haram, so you still need a ride."
                />
                <div className="grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Station, Fares and Journey Time</SubHeading>
                        <p className={prose}>
                            The airport station sits inside Terminal 1. Walk straight out of arrivals, past the aquarium, and the station is
                            ahead of you. Trains reach Makkah station in Al Rusaifah, which Gulf News places about 6 km from the Grand Mosque.
                            Economy fares are about SAR 40 to 70 a seat, depending on the date, and business costs more. Children get 50% off economy. The
                            train does not run from the Hajj Terminal or the North Terminal.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Luggage Rules on the Haramain Train</SubHeading>
                        <p className={prose}>
                            Each passenger may bring one large suitcase up to 25 kg, no bigger than 65 by 55 by 35 cm, plus one hand bag
                            (Gulf News). You push your own trolley through the station. Families with two big cases each, or Zamzam
                            cartons on the way home, often find this hard.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>From Makkah Station in Al Rusaifah to Your Hotel</SubHeading>
                        <p className={prose}>
                            When you walk out of Makkah station, the Clock Tower is visible about 4 to 5 km away. Taxis at the station ask
                            about SAR 40 to 60. A city bus costs about SAR 8 to the Jabal Omar stop, from where you walk to Ibrahim Al
                            Khalil Road with your bags.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Train or Taxi: Which Costs Less for Your Group?</SubHeading>
                    <DataTable caption="Train versus private car cost by group size" headers={['Group', 'Train seats at about SAR 40 to 70', 'Plus station taxi', 'Total by train', 'One private car']} rows={TRAIN_VS_CAR} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>From 3 people up, one car usually costs less than the train, and it starts at arrivals and ends at your door.</p>
                </div>
            </Section>

            {/* Bus */}
            <Section id="bus" tone="muted">
                <SectionHeading
                    title="Bus From KAIA to Makkah: Cheapest Option, Longest Wait"
                    intro="The bus is the lowest fare per person, but you wait for departures and it drops you at Jarwal bus station, not your hotel."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Operators, Fares and the Jarwal Stop</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            Northwest Bus runs from King Abdulaziz Airport to Jarwal Bus Station in about 1 hour 25 minutes, with fares
                            listed around SAR 40 to 60 (Rome2Rio). The ticket desk is on the Terminal 1 ground floor: take the lifts beside
                            the aquarium down to G. One vlogger paid SAR 44 and waited about an hour for the next bus. Another found SAPTCO
                            selling seats at SAR 40 per person to the Jarwal area near Safa and Marwa.
                        </p>
                        <CheckList items={BUS_NOTES} />
                    </div>
                    <Card>
                        <SubHeading>Bus From Makkah to Jeddah Airport</SubHeading>
                        <p className={prose}>
                            Buses back to the airport leave from the Jarwal area. With departures hours apart and airport check in queues,
                            leave very early or book a car from your hotel lobby instead.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Compare */}
            <Section id="compare">
                <SectionHeading title="Taxi vs Train vs Bus vs Uber: Airport to Makkah Compared" />
                <DataTable caption="Private car, train, bus and ride apps compared" headers={['Point', 'Ahsas Cab private car', 'Haramain train', 'Bus', 'Uber or Careem']} rows={COMPARE} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The short answer: one or two people with light bags can save with the train or bus. Families, elders, pilgrims in
                    ihram and anyone landing at night save time and stress with a booked car.
                </p>
            </Section>

            {/* Return */}
            <Section id="return" tone="muted">
                <SectionHeading
                    title="Makkah to Jeddah Airport: Get to Your Flight on Time"
                    intro="The return trip uses fixed fares too, with pickup from your hotel lobby in Makkah and drop at your departure terminal."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>When to Leave Your Makkah Hotel for Your Flight</SubHeading>
                        <p className={prose}>
                            For an international flight, leave Makkah about 5.5 to 6 hours before departure. That covers the 1 to 1.5 hour
                            drive, traffic around prayer times and the 4 hours Jeddah Airport asks you to arrive before your flight. On Fridays, roads near the Haram
                            fill up around Jumu&apos;ah, so leave after the crowds clear and add an hour.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Makkah Hotel Pickup: How It Works</SubHeading>
                        <NumberedList
                            items={[
                                'Send your hotel, flight number and departure time on WhatsApp.',
                                'We set the pickup time with you and confirm it the day before.',
                                'The driver calls from your lobby, loads your bags and Zamzam cartons, and drives you to the right terminal.',
                            ]}
                        />
                    </Card>
                    <Card>
                        <SubHeading>Buying Zamzam at Jeddah Airport</SubHeading>
                        <p className={prose}>
                            At Terminal 1, the Zamzam counter is near gate C2 in departures. A bottle costs about SAR 12.50 and you need
                            your passport and boarding pass. At the Hajj Terminal, it is sold outside near pillar H12.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Return Trip Booking, Makkah to Jeddah Airport</SubHeading>
                        <p className={prose}>
                            Book both legs together when you first contact us. The return fare is SAR {RETURN.camry} for a Camry, SAR{' '}
                            {RETURN.staria} for a Staria and SAR {RETURN.gmc} for a GMC Yukon. Details are on our{' '}
                            <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah to Jeddah airport</Link> page.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Nusuk */}
            <Section>
                <SectionHeading
                    title="Booked for Your Visa: Nusuk Ready Airport Transfers"
                    intro="Saudi Arabia now ties Umrah visas to confirmed hotel and ground transport bookings logged in Nusuk, a rule known as “no booking, no visa” (Wego). Airport officials in Jeddah also check that arriving pilgrims have licensed transport (Business Today)."
                />
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            'Book your airport transfer before you apply, and keep the confirmation with your hotel booking.',
                            'For the 1448 season, the last Umrah visa is due on 9 March 2027, last entry on 23 March 2027 and departure by 7 April 2027.',
                            'Share passport or visa copies only with a company you can verify by its office and licence.',
                        ]}
                    />
                </div>
            </Section>

            {/* Booking */}
            <Section id="booking" tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="How to Book in 4 Steps" />
                        <NumberedList
                            items={[
                                `Message us. WhatsApp ${BUSINESS_PHONE.display} with your flight number, terminal, date, passengers, bags and Makkah hotel.`,
                                'Get your fixed price. We reply within 5 minutes with the right car and one price.',
                                <span key="s3">
                                    Receive driver details. The day before, you get the driver&apos;s name, car, plate and phone number. Your
                                    booking reference also works in our <Link href="/track-booking" className={link}>guest portal</Link>.
                                </span>,
                                'Land, meet, ride, pay. The driver calls after landing, meets you at arrivals and you pay cash or card at your hotel.',
                            ]}
                        />
                        <p className={`mt-4 ${prose}`}>Need to change the time or cancel? Message us. There is no charge.</p>
                    </div>
                    <div className="flex flex-col justify-center gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                        <p className="font-playfair text-2xl font-bold text-white">Send your flight number and hotel</p>
                        <p className="text-slate-300">We reply with one fixed price for the whole car and your driver&apos;s details.</p>
                        <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                        <CallButton />
                    </div>
                </div>
            </Section>

            {/* Families */}
            <Section>
                <SectionHeading
                    title="Families, Elders, Wheelchairs and Groups"
                    intro="One car keeps everyone together after a long flight. That matters most when you travel with parents, small children or a whole group."
                />
                <div className="grid gap-4 md:grid-cols-2">
                    <QA q="Travelling with elderly parents or a wheelchair">
                        Ask your airline for wheelchair assistance through the airport. Our driver meets you outside arrivals, folds the
                        wheelchair into the boot and takes you to the hotel door. There are no train platforms, no bus steps and no walk
                        from Jarwal.
                    </QA>
                    <QA q="Booking for parents from home">
                        If you are in Lahore, Karachi, London or Houston and sending your parents for Umrah, you can book the car for them.
                        You get the driver&apos;s details and can follow the trip with the booking reference, so you know when they reach
                        the hotel.
                    </QA>
                    <QA q="Children and car seats">
                        Tell us the children&apos;s ages when you book. Children count as passengers, so 3 adults with 2 children ride in a
                        Staria, not a Camry.
                    </QA>
                    <QA q="Umrah groups">
                        Group leaders book a Hiace for up to 11 people or a Coaster for 17 to 21. One vehicle leaves arrivals with the whole
                        group and its luggage.
                    </QA>
                </div>
            </Section>

            {/* Why us */}
            <Section tone="muted">
                <SectionHeading title="Why Pilgrims Choose Ahsas Cab" />
                <div className="grid gap-8 lg:grid-cols-2">
                    <DataTable
                        caption="Ahsas Cab trust points"
                        headers={['Trust point', 'Details']}
                        rows={[...TRUST_TABLE, ['Trip check', <Link key="t" href="/track-booking" className={link}>Booking reference in the guest portal</Link>]]}
                        stickyFirstColumn
                    />
                    <CheckList
                        items={[
                            'Same price in any language. Vloggers warn that airport touts raise quotes when they hear English. Our price is written on WhatsApp before you fly and does not change.',
                            `Lower fixed fares. A Camry at SAR ${P.camry} and a Staria at SAR ${P.staria} sit at the low end of what pilgrims report paying on this route.`,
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
                <SectionHeading title="Trust and Safety at Jeddah Airport" />
                <div className="grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Avoiding Touts and Unlicensed Drivers at Arrivals</SubHeading>
                        <p className={prose}>
                            Use a booked company, the green licensed taxis or a platform app. Writers on Medium describe touts who quote a
                            high fare and then ask for more on the road. Transporting passengers without a licence carries a fine of
                            SR5,000, and the Transport General Authority seized over 1,200 vehicles at Saudi airports in one Ramadan
                            campaign (Saudi Gazette).
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Green Taxi Meters</SubHeading>
                        <p className={prose}>
                            Green airport taxis must switch on the meter at the start of every trip. If the driver does not, you are not
                            obliged to pay (Gulf News).
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Getting Help and Lost Items</SubHeading>
                        <p className={prose}>
                            Call the Pilgrim Care line on 1966, open 24 hours a day in 11 languages. With a booked car, message us your
                            booking reference if you leave something behind and we contact the driver straight away. Always note the plate
                            number of any taxi you take.
                        </p>
                    </Card>
                </div>
                <div className="mt-8">
                    <SubHeading>Tips From Our Team for Arrival Day</SubHeading>
                    <CheckList items={ARRIVAL_TIPS} />
                </div>
            </Section>

            {/* Other routes */}
            <Section tone="muted">
                <SectionHeading title="Our Other Routes From Jeddah and Makkah" />
                <DataTable
                    caption="Other Ahsas Cab routes from Jeddah and Makkah"
                    headers={['Route', 'What it covers']}
                    rows={OTHER_ROUTES.map((r) => [<Link key={r.label} href={r.href} className={link}>{r.label}</Link>, r.text])}
                    stickyFirstColumn
                />
                <p className={`mt-4 ${prose}`}>
                    See also our <Link href="/services/vip-transport" className={link}>VIP transport</Link> with GMC Yukons and all our{' '}
                    <Link href="/" className={link}>taxi services in Makkah</Link>.
                </p>
            </Section>

            {/* FAQ */}
            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={JM_FAQS} />
            </Section>

            {/* Final CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Book Your Jeddah Airport to Makkah Transfer"
                    intro={`Send your flight number, terminal, passengers and Makkah hotel on WhatsApp or call ${BUSINESS_PHONE.display}. You get one fixed price, driver details the day before and payment after the ride. May Allah accept your Umrah and make your journey easy.`}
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
