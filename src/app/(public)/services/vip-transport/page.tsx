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
import { CallButton, CtaBox, FaqList, NumberedList, PageToc, ReviewCards, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import { GOOGLE_RATING } from '@/data/home-content';
import {
    ARRIVAL_DAY, AT_A_GLANCE, CHECK_ANY_COMPANY, CONVOY_STEPS, FLEET, FLEET_CARDS, HOURLY_FROM, LEVELS, PICKUP_AREAS, PRICES,
    PRICE_VEHICLES, QUOTE_TIME, SERVICES, STEPS, TERMS, TRIP_TYPES, VIP_FAQS, WORDS, priceHeader,
} from '@/data/vip-transport-content';

const PATH = '/services/vip-transport';
const TITLE = 'VIP Transport Saudi Arabia | Licensed Chauffeurs';
const DESCRIPTION = 'Book VIP transport in Saudi Arabia with licensed chauffeurs. Airport meet and greet, Umrah and corporate cars, fixed SAR quotes in 15 minutes.';
const HERO_IMAGE = '/images/fleet/gmc-yukon-hero.png';
const WHATSAPP = getWhatsAppLink('Salam Ahsas Cab, I need a VIP car. Date: , Pickup: , Drop off: , Passengers: , Bags: , Preferred car: ');

const TOC = [
    { id: 'offer', label: 'What we offer' },
    { id: 'business', label: 'Business' },
    { id: 'fleet', label: 'Fleet' },
    { id: 'airports', label: 'Airports' },
    { id: 'umrah', label: 'Umrah' },
    { id: 'tourism', label: 'Tourism' },
    { id: 'events', label: 'Events' },
    { id: 'trust', label: 'Privacy and safety' },
    { id: 'prices', label: 'Prices 2026' },
    { id: 'booking', label: 'How to book' },
    { id: 'faq', label: 'FAQs' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: [
            'VIP transport Saudi Arabia', 'chauffeur service Saudi Arabia', 'VIP Umrah transport', 'GMC Yukon with driver',
            'executive car Riyadh', 'delegation transport', 'سيارة VIP', 'سائق خاص',
        ],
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
                name: 'VIP Transport in Saudi Arabia',
                serviceType: 'Chauffeur driven VIP car',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
                hoursAvailable: 'Mo-Su 00:00-23:59',
            },
            faqPageSchema(VIP_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function VipTransportPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="VIP Transport in Saudi Arabia: Licensed Chauffeurs for Executives, Delegations and Families"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle="Your car is there before you are, in the exact model you booked, with a vetted driver who knows Riyadh, Jeddah and the roads between them. One quote, one contact. We drive company leaders, official guests, Umrah families and visitors to AlUla, and we keep every trip private."
                bgImage={HERO_IMAGE}
                ctaText="Request a VIP Car Quote on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs overrideLastItem="VIP Chauffeurs" />}
                alt="Black GMC Yukon for VIP transport in Saudi Arabia"
            />

            <PageToc items={TOC} />

            {/* Quick answer */}
            <Section>
                <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
                    <div className="rounded-[15px] border-l-4 border-primary bg-amber-50 p-6">
                        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-amber-800">Quick answer</p>
                        <p className={prose}>
                            Ahsas Cab runs VIP transport across Saudi Arabia with licensed chauffeurs, named car models and a fixed
                            price agreed before pickup. We cover airport meet and greet, hourly hire, delegations, Umrah trips and
                            city to city rides. Send your programme on WhatsApp and get a quote within {QUOTE_TIME}.
                        </p>
                        <WhatsAppButton href={WHATSAPP} className="mt-5">Request a VIP Car Quote</WhatsAppButton>
                    </div>
                    <DataTable caption="VIP car service at a glance" headers={['What you need to know', 'Short answer']} rows={AT_A_GLANCE} stickyFirstColumn />
                </div>
                <div className="mt-10">
                    <SectionHeading title="Which Trip Are You Planning?" />
                    <DataTable
                        caption="Pick the section for your trip"
                        stickyFirstColumn
                        headers={['You are', 'Go to', 'What you get']}
                        rows={TRIP_TYPES.map(([who, label, href, what]) => [who, <a key={href} href={href} className={link}>{label}</a>, what])}
                    />
                </div>
            </Section>

            {/* What we offer */}
            <Section id="offer" tone="muted">
                <SectionHeading
                    title="What We Offer: Chauffeured VIP Cars Across Saudi Arabia"
                    intro="A VIP car with us means three things: the car is booked only for you, the driver is licensed and vetted, and the time is yours. No shared seats, no waiting for other passengers, and no second taxi at the end."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Executive Sedans and SUVs, Named by Model</SubHeading>
                        <p className={prose}>
                            You book a model, not a vague class. If you ask for a black GMC Yukon, that is the car that arrives. We
                            send photos of the actual car on request, so a PA can show the guest before the day.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Delegations, Diplomats and Official Guests</SubHeading>
                        <p className={prose}>
                            Ministries, embassies and company boards book matching cars for visiting teams. We plan the route,
                            assign one lead driver, keep a standby car nearby and brief every driver on names, titles and seating
                            order. Drivers follow the guest&apos;s protocol officer, not the other way around.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Planned Around Your Programme, Minute by Minute</SubHeading>
                        <p className={prose}>
                            Send us your agenda: flights, meetings, prayer breaks and dinners. We return a driving plan with pickup
                            times for each stop. If a meeting at KAFD runs long, the car waits. If the agenda changes, one WhatsApp
                            message to your coordinator updates every driver.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Chauffeurs for Tourism and Leisure</SubHeading>
                        <p className={prose}>
                            Visitors on a tourist eVisa often want one driver for the whole stay: Diriyah in the morning, the Kingdom
                            Centre Sky Bridge at sunset, then a flight to AlUla. We arrange the full plan, with English speaking
                            drivers and cars that suit long desert roads. Full details are in the{' '}
                            <a href="#tourism" className={link}>tourism section</a> below.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Business */}
            <Section id="business">
                <SectionHeading
                    title="VIP Transport for Business: Corporate Accounts in Riyadh, Jeddah and the Eastern Province"
                    intro="Most of our business trips are booked by a PA, a travel manager or an event coordinator, not the person in the back seat. So we built our VIP transport for business around the booker: fast answers, one contact and clear plans."
                />
                <p className={`max-w-3xl ${prose}`}>
                    Demand is rising fast. Business travel spending in Saudi Arabia grew more than 55% in 2025, according to WTTC
                    data via Hospitality Net, and STR expects Riyadh hotel revenue per room to rise 18.6% in 2027 as corporate demand
                    outpaces new rooms, per Fast Company Middle East. Busy weeks book out early, so corporate clients get priority on
                    our fleet.
                </p>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>One Contact for Every Trip</SubHeading>
                        <p className={prose}>
                            Each company account gets one contact who knows your regular guests and their preferences. No chasing
                            five drivers for updates.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Hourly and Monthly Chauffeur Hire</SubHeading>
                        <p className={prose}>
                            Hourly hire puts the driver at your disposal, from SAR {HOURLY_FROM} per hour in a Camry. Monthly hire
                            gives you the same driver and car every working day, which suits executives on long postings or
                            companies hosting a visiting team. Send your dates for a fixed quote.
                        </p>
                    </Card>
                </div>
                <div className="mt-8">
                    <SubHeading>Standard Executive Transport vs Full VIP Service</SubHeading>
                    <p className={`mb-4 ${prose}`}>Not every trip needs the top tier. Pick the level that fits the guest.</p>
                    <DataTable caption="Standard executive versus full VIP service" headers={['Feature', 'Standard executive', 'Full VIP']} rows={LEVELS} stickyFirstColumn />
                </div>
                <div className="mt-8">
                    <Card>
                        <SubHeading>Roadshows and Site Visits: KAFD, Dhahran, Jubail and NEOM</SubHeading>
                        <p className={prose}>
                            We plan multi city trips for investor roadshows and site inspections. A typical week might start at the
                            King Abdullah Financial District in Riyadh, move to Dhahran and the Aramco area, then end at the Jubail
                            industrial city. For NEOM and the Red Sea projects, some gates need advance approval, so tell us your
                            drop points when you book. Distances and drive times are on our{' '}
                            <Link href="/services/intercity-transfer" className={link}>intercity travel</Link> page.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Fleet */}
            <Section id="fleet" tone="muted">
                <SectionHeading
                    title="Our VIP Fleet: Models, Seats and Best Use"
                    intro="Every car is clean and checked before each trip. Pick by passengers and bags, then by the image the trip needs."
                />
                <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
                    <DataTable caption="VIP fleet models, seats and bags" headers={['Model', 'Passengers', 'Large bags', 'Best use']} rows={FLEET} stickyFirstColumn />
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] bg-white shadow-lg">
                        <Image src="/images/fleet/gmc.png" alt="GMC Yukon VIP SUV" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-contain p-6" />
                    </div>
                </div>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    {FLEET_CARDS.map((f) => (
                        <Card key={f.title}>
                            <SubHeading>{f.title}</SubHeading>
                            <p className={prose}>{f.text}</p>
                            {f.href && <Link href={f.href} className={`mt-3 inline-block ${link}`}>See this vehicle</Link>}
                        </Card>
                    ))}
                </div>
                <CtaBox href={WHATSAPP} button="Send my passenger count">
                    Not sure which car fits? Send your passenger and bag count on WhatsApp and we will suggest the right model in
                    minutes.
                </CtaBox>
            </Section>

            {/* Airports */}
            <Section id="airports">
                <SectionHeading
                    title="Airport Meet and Greet at Saudi Airports"
                    intro="The first ten minutes after landing set the tone for the whole visit. Your driver is inside arrivals with a name board before the doors open."
                />
                <div className="grid gap-5 lg:grid-cols-3">
                    <Card>
                        <SubHeading>King Khalid International Airport, Riyadh</SubHeading>
                        <p className={prose}>
                            King Khalid International Airport sits about 35 km north of central Riyadh, according to Wikipedia, so
                            the drive to Olaya or KAFD usually takes 30 to 45 minutes outside rush hour.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>King Abdulaziz International Airport, Jeddah: Terminal 1, Terminal 4 and Hajj Terminal</SubHeading>
                        <p className={prose}>
                            Jeddah now has several active terminals. Terminal 4 began phased operations on 27 September 2026 with
                            capacity for up to 15 million passengers a year, as reported by the Saudi Gazette. Airlines are still
                            moving between buildings, so send us your flight number and we confirm the right terminal on the day. Our{' '}
                            <Link href="/services/airport-transfers" className={link}>Jeddah airport transfers</Link> page has a
                            full terminal guide.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>King Fahd International Airport, Dammam</SubHeading>
                        <p className={prose}>
                            We meet guests for Dhahran, Al Khobar and Jubail. Most business visitors go straight to meetings, so we
                            plan the first drop off at the office, not the hotel.
                        </p>
                    </Card>
                </div>
                <div className="mt-8">
                    <Card>
                        <SubHeading>Flight Tracking, Waiting Time and Hotel Drop Off</SubHeading>
                        <p className={prose}>
                            We track every flight. If it lands late, the pickup moves with it at no extra cost, and your driver waits
                            while you clear immigration. Your driver helps with bags and walks you to the car, then drops you at the
                            hotel lobby, whether it is the Ritz-Carlton Riyadh, a tower on the Jeddah Corniche or a hotel facing the
                            Haram.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Pickup Areas and Landmarks We Know</SubHeading>
                    <DataTable
                        caption="Pickup areas and landmarks by city"
                        stickyFirstColumn
                        headers={['City', 'Arabic', 'Pickup areas', 'Landmarks drivers use']}
                        rows={PICKUP_AREAS.map(([c, ar, a, l]) => [c, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, a, l])}
                    />
                </div>
                <div className="mt-10">
                    <SubHeading>Words You Will Hear From Our Team</SubHeading>
                    <DataTable caption="Arabic words our team uses" headers={['Word', 'Meaning']} rows={WORDS} stickyFirstColumn />
                </div>
            </Section>

            {/* Umrah */}
            <Section id="umrah" tone="muted">
                <SectionHeading
                    title="Why Choose Our VIP Umrah Transport"
                    intro="A shared Umrah bus waits until every seat is full, then stops at hotel after hotel on Ibrahim Al Khalil Street, Hijrah Street and Ajyad before it reaches yours. Our VIP Umrah transport is your own car, from the airport or hotel door straight to your hotel door, at the time you choose."
                />
                <SubHeading>Shared Bus vs Private Car: Your Arrival Day</SubHeading>
                <p className={`mb-4 ${prose}`}>These are typical times pilgrims report for a flight landing in Jeddah. They are estimates, not timetables.</p>
                <DataTable caption="Shared bus versus private car on arrival day" headers={['Step', 'Shared bus', 'Private car']} rows={ARRIVAL_DAY} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The shared bus costs less per seat. For a family of four or five, one private car often costs close to the same
                    total, and you reach the Haram hours earlier.
                </p>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Jeddah Airport to Your Makkah Hotel in a GMC or Camry</SubHeading>
                        <p className={prose}>
                            We meet you at arrivals, load the bags and Zamzam, and drive to your hotel in Ajyad, Al Aziziyah or near
                            the Clock Tower. A GMC Yukon fits a family of six with luggage. Couples often choose a sedan. Terminal
                            guides and fixed prices are on our{' '}
                            <Link href="/services/airport-transfers" className={link}>airport transfers Jeddah</Link> page.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Your Driver Waits While You Perform Umrah</SubHeading>
                        <p className={prose}>
                            On a day trip or a hotel change, the driver can wait while you perform Tawaf and Sa&apos;i, then take
                            you to your next stop. You don&apos;t need to find a shop to store bags before Umrah.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Private Ziyarah in Makkah and Madinah</SubHeading>
                        <p className={prose}>
                            Go when you want: after Fajr, after Dhuhr or in the cool evening. Visit Jabal al Nour, Jabal Thawr, Mina,
                            Muzdalifah and Arafat in Makkah, or Masjid Quba, Uhud and the Seven Mosques area in Madinah, at your own
                            pace. Your driver can share the history of each site on the way. See the full site list on our{' '}
                            <Link href="/services/ziyarat-tours" className={link}>ziyarat places in Makkah</Link> guide.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Makkah to Madinah With a Stop at Abyar Ali</SubHeading>
                        <p className={prose}>
                            The drive between the two Harams takes about 4.5 to 5 hours with a prayer stop. Leave after Dhuhr and
                            arrive in Madinah before Isha. Going from Madinah to Makkah, we stop at Dhul Hulayfah, known as Abyar Ali,
                            the miqat for people coming from Madinah, as listed by Saudipedia. From Riyadh or Taif, we stop at Qarn al
                            Manazil, called Al Sail by drivers, about 55 km north of Taif, per the Saudi Gazette. Prices are on our{' '}
                            <Link href="/routes/makkah-to-madinah-taxi" className={link}>Makkah to Madinah car service</Link> page.
                        </p>
                    </Card>
                </div>
                <div className="mt-8">
                    <Card>
                        <SubHeading>Families, Babies and Elderly Parents</SubHeading>
                        <p className={prose}>
                            A private car keeps the whole family together, whatever package each person booked. We fit a child seat
                            for small children on request, stop whenever the baby needs a break, and help elderly parents in and out
                            at the hotel entrance. The Staria van fits a folding wheelchair.
                        </p>
                        <WhatsAppButton href={WHATSAPP} className="mt-5">Book a Private Umrah Car</WhatsAppButton>
                    </Card>
                </div>
            </Section>

            {/* Tourism */}
            <Section id="tourism">
                <SectionHeading
                    title="VIP Transport Tourism: AlUla, Diriyah, the Red Sea and Beyond"
                    intro="Saudi Arabia opened tourist visas in 2019, and many visitors now want one trusted driver for the whole trip. We plan the route, the timing and the stops, so you only think about where to look."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>AlUla: Hegra, Maraya and the Old Town</SubHeading>
                        <p className={prose}>
                            Hegra is Saudi Arabia&apos;s first UNESCO World Heritage Site, with more than 130 Nabataean tombs, as
                            described by Trip.com. We collect you from AlUla airport or your resort, take you to Elephant Rock at
                            sunset, and plan a stop at Maraya, the mirrored concert hall. Hegra entry needs a booked tour slot, so
                            share your times and we plan the car around them.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Riyadh City Tours: Diriyah, Masmak Fortress and the Kingdom Centre Sky Bridge</SubHeading>
                        <p className={prose}>
                            Start in Diriyah, where At Turaif is a UNESCO World Heritage Site, then have lunch at Bujairi Terrace.
                            Visit Masmak Fortress and Souq Al Zal in old Riyadh. End at the Kingdom Centre, where high speed lifts
                            take you to the 99th floor Sky Bridge, per Lonely Planet. Tip: Friday evenings at Kingdom Mall are
                            crowded, so a Sunday or Monday visit is quicker.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Jeddah&apos;s Al Balad and the Corniche</SubHeading>
                        <p className={prose}>
                            In Jeddah, walk the old coral houses of Al Balad, see the King Fahd Fountain from the Corniche, and finish
                            at a seafront restaurant in Obhur.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Multi Day Hire With the Same Driver</SubHeading>
                        <p className={prose}>
                            Book one driver for three, five or seven days. The same person learns your pace, your coffee stop and
                            your favourite seat. Travelling between cities on the way? See distances and drive times on our{' '}
                            <Link href="/services/intercity-transfer" className={link}>intercity travel</Link> page.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Events */}
            <Section id="events" tone="muted">
                <SectionHeading
                    title="Events, Weddings and Private Occasions"
                    intro="Big days run on timing. We plan arrivals so guests step out at the right door at the right minute."
                />
                <div className="grid gap-5 lg:grid-cols-3">
                    <Card>
                        <SubHeading>Conference, Forum and Sports Event Transport</SubHeading>
                        <p className={prose}>
                            For forums, exhibitions and match days, we run a shuttle plan for speakers and sponsors. Each VIP gets a
                            named driver, and a coordinator watches the drop off lane so cars don&apos;t queue. Many event dates in
                            the Kingdom moved in 2026, so we confirm timings with your organiser one week before.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Wedding Cars and Family Convoys <span lang="ar" dir="rtl">(سيارات زفاف)</span></SubHeading>
                        <p className={prose}>
                            We supply the bride&apos;s car, matching cars for the family and a van for the elders. Tell us the hall,
                            such as a wedding venue on Prince Sultan Road in Jeddah or a hall in north Riyadh, and we time the
                            convoy to the zaffa.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>VIP Car Service for Special Nights</SubHeading>
                        <p className={prose}>
                            Anniversaries, graduations and dinners at Bujairi Terrace or the Jeddah Corniche get a GMC Yukon with a
                            driver who waits outside until you are ready.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>How We Plan a Delegation or Convoy</SubHeading>
                    <p className={`mb-4 ${prose}`}>Delegations need more than nice cars. This is how we plan every convoy:</p>
                    <NumberedList items={CONVOY_STEPS} />
                </div>
            </Section>

            {/* Trust */}
            <Section id="trust">
                <SectionHeading
                    title="Privacy, Safety and Licensing: Why VIPs Trust Us"
                    intro="Many chauffeur pages say “trusted by royalty” and show nothing. We would rather show you what you can check before you book."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>How We Choose and Brief Our Chauffeurs</SubHeading>
                        <p className={prose}>
                            Our drivers know the main highways, Highway 40, Highway 15 and Highway 65, and the hotel entrances that
                            are easiest for elderly guests. Every driver is briefed on the guest, the route and the plan before the
                            trip, and speaks Urdu, English and Arabic.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Our Discretion Policy: NDA, No Photos, No Calls While Driving</SubHeading>
                        <p className={prose}>
                            Drivers sign a confidentiality agreement, and a guest specific NDA is available on request. They
                            don&apos;t take photos of guests, don&apos;t post about trips, don&apos;t discuss passengers with anyone,
                            and don&apos;t take personal calls while driving. Rear windows carry legal tint for privacy.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Licensed Drivers Only</SubHeading>
                        <p className={prose}>
                            Carrying paying passengers without a licence is illegal in Saudi Arabia. The Transport General Authority
                            fines unlicensed operators up to SR20,000 and can impound the vehicle, as reported by the Saudi Gazette.
                            Every Ahsas Cab driver is licensed.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Child Safety on Board</SubHeading>
                        <p className={prose}>
                            Saudi traffic rules require child restraints and keep children under 10 in the back seat, as reported by
                            Gulf News. Tell us your children&apos;s ages and we fit the right seats before pickup.
                        </p>
                    </Card>
                </div>
                <div className="mt-8">
                    <Card className="bg-slate-50">
                        <SubHeading>How to Check Any Chauffeur Company Before You Book</SubHeading>
                        <NumberedList items={CHECK_ANY_COMPANY} />
                    </Card>
                </div>
            </Section>

            {/* Prices */}
            <Section id="prices" tone="muted">
                <SectionHeading
                    title="VIP Car Prices in Saudi Arabia (2026)"
                    intro="Prices are for the whole car, not per person, and are fixed once you confirm."
                />
                <DataTable
                    caption="VIP car prices by service and vehicle"
                    stickyFirstColumn
                    headers={['Service', ...PRICE_VEHICLES.map(priceHeader)]}
                    rows={PRICES.map(([service, ...p]) => [service, ...p.map((x, i) => <span key={i} className="whitespace-nowrap font-semibold text-secondary">{x}</span>)])}
                />
                <p className={`mt-4 ${prose}`}>
                    Included: driver and fuel. Extra: very long waits and routes outside the agreed plan. The price on WhatsApp is
                    the price you pay.
                </p>
                <p className={`mt-3 ${prose}`}>
                    <strong className="text-secondary">How do I get VIP service at a fair price?</strong> Book a few days early,
                    travel on weekdays where possible, and compare the total for your group, not the price per seat.
                </p>
            </Section>

            {/* Booking */}
            <Section id="booking">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="How to Book in 4 Steps" />
                        <NumberedList items={STEPS} />
                        <p className={`mt-6 rounded-[15px] bg-slate-50 p-4 ${prose}`}>
                            For the fastest quote, copy this into WhatsApp: Date and time · Pickup point · Drop off point · Flight
                            number · Passengers · Large bags · Preferred car · Any stops (miqat, meetings, meals) · Name of the person
                            to meet.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Booking Terms: Lead Time, Payment and Cancellation" />
                        <DataTable caption="VIP booking terms" headers={['Term', 'What it means']} rows={TERMS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Reviews */}
            <Section tone="muted">
                <SectionHeading
                    title="What Our Riders Say"
                    intro={`Rated ${GOOGLE_RATING.score} out of 5 from ${GOOGLE_RATING.count} Google reviews.`}
                />
                <ReviewCards />
                <p className="mt-6 text-sm text-slate-500">
                    Last updated: December 2026. Airport, licensing and miqat details are checked against official or published
                    sources.
                </p>
            </Section>

            {/* Services */}
            <Section>
                <SectionHeading title="Our Services" />
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            <span key="home">
                                All our <Link href="/" className="hover:text-amber-700 hover:underline underline-offset-4">taxi services in Makkah</Link> and across Saudi Arabia
                            </span>,
                            ...SERVICES.map((s) => (
                                <Link key={s.href} href={s.href} className="hover:text-amber-700 hover:underline underline-offset-4">{s.text}</Link>
                            )),
                        ]}
                    />
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions About VIP Cars in Saudi Arabia" />
                <FaqList items={VIP_FAQS} />
            </Section>

            {/* Final CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Request a VIP Car Quote"
                    intro={`Send your programme on WhatsApp or call ${BUSINESS_PHONE.display}. We reply within ${QUOTE_TIME}, day or night.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">Get My Quote on WhatsApp</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
                <p className="mt-6 text-slate-300">
                    Office: {BUSINESS_ADDRESS_LINE}, open daily 9 AM to 10 PM · Email:{' '}
                    <a href={`mailto:${BUSINESS_EMAIL}`} className="underline underline-offset-4 hover:text-primary">{BUSINESS_EMAIL}</a>
                </p>
            </Section>
        </main>
    );
}
