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
import { CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CallButton, CtaBox, FaqList, NumberedList, PageToc, QA, ReviewCards, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import { GOOGLE_RATING } from '@/data/home-content';
import { BLOG_PATHS } from '@/data/blog-guides';
import {
    ARABIC, BACK, CAR_VS_TRAIN, CARS, COMPARE, DROP_AREAS, F, FAMILY_NOTES, FARE_TABLE, JMD_FAQS, NIGHT_TIMELINE, OTHER_ROUTES,
    QUICK_FACTS, TERMINALS, TIPS, TRIP_PLAN, TRIP_TOTAL, TRUST, USD,
} from '@/data/jeddah-madinah-content';

const PATH = '/routes/jeddah-airport-to-madinah';
const TITLE = 'Jeddah Airport to Madinah Hotel Taxi | From SAR 400';
const DESCRIPTION = 'Jeddah Airport to Madinah hotel taxi from SAR 400 per car. Driver meets you at arrivals, pay after the ride. WhatsApp +966 53 286 6430.';
const HERO_IMAGE = '/images/routes/jeddah-airport-hero-professional.png';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Jeddah airport to Madinah hotel. Flight number: , terminal: , date: , passengers: , bags: , Madinah hotel: ');

const TOC = [
    { id: 'fares', label: 'Fares' },
    { id: 'arriving', label: 'Arriving at Jeddah' },
    { id: 'road', label: 'The road' },
    { id: 'drop', label: 'Hotel drop' },
    { id: 'trip', label: 'Whole trip' },
    { id: 'cars', label: 'Cars' },
    { id: 'compare', label: 'Car vs train' },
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
        keywords: ['Jeddah Airport to Madinah taxi', 'Jeddah Airport to Madinah hotel', 'taxi from Jeddah to Madinah', 'Jeddah to Madinah car fare', 'تاكسي مطار جدة إلى المدينة'],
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
                name: 'Jeddah Airport to Madinah Hotel Taxi',
                serviceType: 'Airport transfer',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: ['Jeddah', 'Madinah'].map((name) => ({ '@type': 'City', name })),
                hoursAvailable: 'Mo-Su 00:00-23:59',
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: F.camry,
                    highPrice: F.gmc,
                    description: 'Jeddah Airport to Madinah hotel, per car',
                },
            },
            faqPageSchema(JMD_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function JeddahAirportToMadinahPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title={`Jeddah Airport to Madinah Hotel Taxi: Fixed Fare From SAR ${F.camry}`}
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle={`Landing in Jeddah but starting your Umrah in Madinah? Ahsas Cab meets you at Jeddah arrivals and drives you straight to your hotel near Masjid an Nabawi, about 400 to 420 km, for one fixed price per car. A Camry costs SAR ${F.camry}, about USD ${USD.camry}, paid after the ride.`}
                bgImage={HERO_IMAGE}
                ctaText="Get my fixed fare on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs overrideLastItem="Jeddah Airport to Madinah" />}
                alt="Ahsas Cab car waiting for pilgrims at Jeddah Airport"
            />

            <PageToc items={TOC} />

            {/* Intro + quick facts */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                        <p className={`text-base md:text-lg ${prose}`}>
                            Many families from Pakistan, India and the UK choose to visit the Prophet&apos;s city first and do Umrah later
                            from Madinah. It is a calm way to begin, but it starts with a long road after a long flight. You need a driver
                            who is already waiting, a car big enough for your bags, and a price agreed before you land, not at the taxi rank.
                        </p>
                        <CtaBox href={WHATSAPP} button="Get my fixed fare">
                            Landing soon? Send your flight number and hotel name on WhatsApp and get your fixed fare in under 5 minutes.
                        </CtaBox>
                        <p className="mt-4 text-sm text-slate-500">
                            Written by the Ahsas Cab team in Al Jamiah, Makkah, serving pilgrims since 2015. Fares checked against our rate
                            list in December 2026.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Quick Facts" />
                        <DataTable caption="Quick facts: Jeddah Airport to Madinah hotel" headers={['Jeddah Airport to Madinah hotel', 'Details']} rows={QUICK_FACTS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Jeddah Airport to Madinah Hotel Fare: Every Car"
                    intro="One price for the whole car, one way, in Saudi riyals, from your arrivals exit to your hotel door. Waiting for a delayed flight and the rest stop on the highway are included."
                />
                <DataTable
                    caption="Jeddah Airport to Madinah hotel fares per car"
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
                    <QA q="How much is a taxi from Jeddah Airport to a Madinah hotel?">
                        With Ahsas Cab it is SAR {F.camry} for a Camry, SAR {F.staria} for a Staria or Starex, SAR {F.hiace} for a Hiace
                        and SAR {F.gmc} for a GMC Yukon or Coaster. That is per car, not per person, paid when you reach your hotel.
                    </QA>
                    <QA q="How do these fares compare with booking sites?">
                        International booking sites list the same Jeddah Airport to Madinah hotel transfer from about USD 230 for a sedan,
                        USD 321 for a Hiace and USD 415 for a GMC. Our Camry at about USD {USD.camry} and Hiace at about USD {USD.hiace}{' '}
                        cost less than half, because you book the local company directly with no agency margin.
                    </QA>
                    <QA q="And the trip back?">
                        Your Madinah hotel to Jeddah Airport costs SAR {BACK.camry} in a Camry, SAR {BACK.staria} in a Staria and SAR{' '}
                        {BACK.hiace} in a Hiace. Book both legs in one message.
                    </QA>
                </div>
            </Section>

            {/* Arriving */}
            <Section id="arriving">
                <SectionHeading
                    title="Arriving at Jeddah Airport: Terminals and Meeting Point"
                    intro="King Abdulaziz International Airport now has three arrival buildings for international pilgrims. Terminal 4, the old South Terminal, opened on 27 September 2026, and from 17 October 2026 flights from the old North Terminal moved to Terminal 4 and the Hajj and Umrah Terminal. Send us your flight number and we confirm your terminal before you fly."
                />
                <DataTable caption="Jeddah Airport arrival terminals and driver meeting points" headers={['Terminal', 'Who lands here', 'Where your driver waits']} rows={TERMINALS} stickyFirstColumn />
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="How do I find my driver?">
                        Switch on your phone after passport control. You will find a WhatsApp message with your driver&apos;s name, number
                        and a live location at the arrivals exit. If your phone has no data, use the free airport WiFi or buy an STC or
                        Mobily SIM at the counters in the arrivals hall.
                    </QA>
                    <QA q="Do I need Ihram if I go to Madinah first?">
                        If your plan is Madinah first, you can make your Ihram later at Dhul Hulayfah, also called Abyar Ali, when you leave
                        Madinah for Makkah, because Madinah is outside the Miqat boundary. If you intend to go to Makkah for Umrah straight
                        from Jeddah, you must put on Ihram on the plane before the Miqat. Follow your airline&apos;s announcement, Nusuk
                        guidance and your own scholar.
                    </QA>
                    <QA q="What if my flight is delayed?">
                        Your driver tracks your flight number, so he knows when you really land. A late landing does not cost you the
                        booking, and you do not need to call.
                    </QA>
                </div>
            </Section>

            {/* Road */}
            <Section id="road" tone="muted">
                <SectionHeading
                    title="The Road From Jeddah Airport to Madinah"
                    intro="The drive is about 400 to 420 km of wide desert highway north from Jeddah, and most of it has light traffic. In a car it takes about 4 to 5 hours, including one rest stop. Your driver keeps to the speed limits and takes a break whenever you ask."
                />
                <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
                    <div className="space-y-8">
                        <div>
                            <SubHeading>Rest, Prayer and Food Stops</SubHeading>
                            <p className={prose}>
                                The highway has large service stations with fuel, clean washrooms, small masjids, tea and fast food. Your
                                driver stops at one about halfway, or sooner if children or elders need a break. If a prayer time comes on
                                the road, he stops so you can pray on time.
                            </p>
                        </div>
                        <div>
                            <SubHeading>Your Night: A 02:00 Landing, Step by Step</SubHeading>
                            <DataTable caption="A 02:00 landing, step by step" headers={['Time', 'What happens']} rows={NIGHT_TIMELINE} stickyFirstColumn />
                            <p className={`mt-4 ${prose}`}>
                                Immigration time changes with how many flights land together, but your driver tracks your flight, so you
                                never rush.
                            </p>
                        </div>
                    </div>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-[15px] ring-1 ring-slate-200 lg:aspect-auto">
                        <Image src="/images/real/gmc-yukon-highway-petrol-stop.webp" alt="Ahsas Cab GMC Yukon at a highway service station stop" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                    </div>
                </div>
            </Section>

            {/* Drop */}
            <Section id="drop">
                <SectionHeading
                    title="Drop at Your Madinah Hotel"
                    intro="Most pilgrims stay in the Central Area, the Markaziyah, which surrounds Masjid an Nabawi inside King Faisal Road. Your driver takes you to the hotel entrance, not to a bus stand near Masjid Bilal where shared buses leave passengers."
                />
                <DataTable caption="Madinah hotel drop points" headers={['Where you stay', 'Drop point', 'Walk to Masjid an Nabawi']} rows={DROP_AREAS} stickyFirstColumn />
                <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
                    <div className="space-y-4">
                        <QA q="Can the car reach my hotel at prayer time?">
                            Roads closest to the Haram get very busy just before and after each prayer. If the hotel street is closed, your
                            driver stops at the nearest open point and helps carry your bags. Arriving between prayers is the easiest time.
                        </QA>
                        <QA q="Can we stop at Masjid Quba on the way in?">
                            Yes, on request. Many families like to pray two rakat at Masjid Quba before checking in. Tell us when you book,
                            and we add the stop. Later in your stay, our{' '}
                            <Link href="/services/ziyarat-tours" className={link}>Ziyarat tours</Link> cover Quba, Uhud and Qiblatain.
                        </QA>
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] ring-1 ring-slate-200">
                        <Image src="/images/real/staria-hotel-entrance.webp" alt="Ahsas Cab Hyundai Staria parked at a hotel entrance" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                    </div>
                </div>
            </Section>

            {/* Whole trip */}
            <Section id="trip" tone="muted">
                <SectionHeading
                    title="Planning Madinah First? Your Whole Trip in Fixed Fares"
                    intro="Starting in Madinah means four car journeys in total. Here is the full plan, priced from our rate list, so you know the total before you fly."
                />
                <DataTable caption="Madinah first trip plan in fixed fares" headers={['Leg', 'Camry', 'Staria', 'Hiace']} rows={TRIP_PLAN} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>
                    For a family of four in a Camry, that is about SAR {Math.round(TRIP_TOTAL.camry / 4)} each for every ride of the
                    trip. Book all four legs in one WhatsApp message and keep one driver contact for the whole journey. The road from
                    Madinah to Makkah is covered on our{' '}
                    <Link href="/services/makkah-madinah-taxi" className={link}>Makkah Madinah taxi</Link> page.
                </p>
            </Section>

            {/* Cars */}
            <Section id="cars">
                <SectionHeading
                    title="Which Car for a 4 Hour Drive?"
                    intro="On a short city ride you can squeeze in. On a 400 km highway trip after a long flight, comfort matters. Choose a car with room to stretch, not only enough seats."
                />
                <DataTable
                    caption="Cars for the Jeddah Airport to Madinah drive"
                    headers={['Car', 'Passengers', 'Large suitcases (about)', 'Best for', 'Fare']}
                    rows={CARS.map(([car, pax, bags, best, price, href]) => [<Link key={car} href={href} className={link}>{car}</Link>, pax, bags, best, price])}
                    stickyFirstColumn
                />
                <p className={`mt-4 ${prose}`}>
                    Our tip: for four adults with four large suitcases, book a Staria, not a Camry. It costs SAR {F.staria - F.camry}{' '}
                    more, about SAR {Math.round((F.staria - F.camry) / 4)} each, and gives everyone room to sleep on the way.
                </p>
            </Section>

            {/* Compare */}
            <Section id="compare" tone="muted">
                <SectionHeading title="Car vs Haramain Train vs Bus vs Flight" />
                <DataTable caption="Private car, train, bus and flight compared" headers={['Point', 'Ahsas Cab private car', 'Haramain train', 'Northwest bus', 'Domestic flight']} rows={COMPARE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Train and bus fares change by date and class. Check sar.hhr.sa and the bus company&apos;s site before you travel.</p>
                <p className={`mt-4 ${prose}`}>
                    Full comparison by group size and bags:{' '}
                    <Link href={BLOG_PATHS.jeddahMadinahOptions} className={link}>Jeddah Airport to Madinah: train, car, bus or flight</Link>. For the
                    drive itself, stops and a landing time planner, see{' '}
                    <Link href={BLOG_PATHS.jeddahMadinahRoad} className={link}>Jeddah Airport to Madinah by road</Link>. Not sure which city should come first? See{' '}
                    <Link href={BLOG_PATHS.madinahOrMakkahFirst} className={link}>Madinah first or Makkah first</Link>.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="Is the Haramain train cheaper than a taxi to Madinah?">
                        For one person, yes. For a family of four, four economy tickets cost about SAR 560 to 600, plus a taxi from Madinah
                        station to the hotel. One Camry at SAR {F.camry} costs less, carries your bags and goes from the arrivals exit to
                        your hotel door. The train is faster on the rails, but you wait for the next departure and still need a taxi at the
                        other end.
                    </QA>
                    <QA q="Is the train good after a night flight?">
                        It can be, if your bags are light and a train leaves soon after you clear immigration. If you land at 2 am with
                        suitcases, children or elders, the car is the simpler choice because it leaves the moment you sit down.
                    </QA>
                </div>
                <div className="mt-10">
                    <SubHeading>What Your Group Really Pays: Car vs Train</SubHeading>
                    <DataTable caption="Car versus train cost by group size" headers={['Group', 'Ahsas Cab car', 'Train tickets, economy (about)', 'Cheaper choice']} rows={CAR_VS_TRAIN} stickyFirstColumn />
                    <p className="mt-3 text-sm text-slate-500">Train figures are estimates from published economy fares. Check sar.hhr.sa for your date.</p>
                </div>
                <CtaBox href={WHATSAPP} button="Suggest my car">
                    Travelling as a family? Send your group size on WhatsApp and we suggest the right car and fare in under 5 minutes.
                </CtaBox>
            </Section>

            {/* Families */}
            <Section id="families">
                <SectionHeading
                    title="Families, Elders and Night Arrivals"
                    intro="A four hour drive feels very different with a sleeping child or a parent with bad knees. Here is how we plan for them."
                />
                <CheckList items={FAMILY_NOTES} />
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Tips From Our Team for the Jeddah to Madinah Drive</SubHeading>
                        <CheckList items={TIPS} />
                    </div>
                    <div>
                        <SubHeading>A Few Arabic Words for the Road</SubHeading>
                        <DataTable
                            caption="Arabic words for the road to Madinah"
                            headers={['Say this', 'Arabic', 'Meaning']}
                            rows={ARABIC.map(([say, ar, mean]) => [say, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, mean])}
                            stickyFirstColumn
                        />
                        <p className={`mt-3 ${prose}`}>With our drivers you can simply speak Urdu or English.</p>
                    </div>
                </div>
            </Section>

            {/* Booking */}
            <Section id="booking" tone="muted">
                <SectionHeading title="Nusuk, Booking and Why Pilgrims Trust Ahsas Cab" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <QA q="On an Umrah visa?">
                            On a dedicated Umrah visa, your arrival ride is part of the transport you link in Nusuk before the visa is
                            issued. Book with a Nusuk registered company so this ride matches your visa. On a tourist, visit or residence
                            visa, you can book any licensed car.
                        </QA>
                        <div className="mt-8">
                            <SubHeading>How to Book in Four Steps</SubHeading>
                            <NumberedList
                                items={[
                                    `Send on WhatsApp to ${BUSINESS_PHONE.display}: flight number, terminal, Madinah hotel name, and how many people and bags.`,
                                    'Get one fixed fare in writing, usually in under 5 minutes.',
                                    <span key="s3">
                                        Receive your driver&apos;s name and number before you fly. You can also check your booking in our{' '}
                                        <Link href="/track-booking" className={link}>guest portal</Link>.
                                    </span>,
                                    'Pay at your hotel after the ride, in cash or by card.',
                                ]}
                            />
                            <p className={`mt-4 ${prose}`}>No deposit, nothing charged online, and no cancellation charge.</p>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                        <p className="font-playfair text-2xl font-bold text-white">Send your flight number and Madinah hotel</p>
                        <p className="text-slate-300">We reply with one fixed fare for the whole car and your driver&apos;s details.</p>
                        <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                        <CallButton />
                    </div>
                </div>
            </Section>

            {/* Trust */}
            <Section>
                <SectionHeading title="Why Pilgrims Trust Us With the Long Drive" />
                <div className="grid gap-8 lg:grid-cols-2">
                    <DataTable caption="Ahsas Cab trust points" headers={['Ahsas Cab', 'Details']} rows={TRUST} stickyFirstColumn />
                    <p className={prose}>
                        Guests in our Google reviews most often mention punctual, polite drivers, comfortable trips and clean cars. On a
                        400 km drive, that comfort is what you will remember.
                    </p>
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
                <FaqList items={JMD_FAQS} />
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
                    title="Book Your Ride to Madinah"
                    intro={`Send your flight number, terminal and Madinah hotel on WhatsApp or call ${BUSINESS_PHONE.display}. You get one fixed fare in under 5 minutes and a named driver before you fly, and you pay only when you reach your hotel. May Allah make your visit to the city of the Prophet easy and blessed.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
