import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_ADDRESS_LINE, BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Hero from '@/components/common/Hero';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CallButton, CtaBox, FaqList, PageToc, ReviewCards, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import { FARE_ROUTES, FARE_VEHICLES, GOOGLE_RATING } from '@/data/home-content';
import {
    BOOKING_RULES, FAMILY_EXAMPLE, FLEET_CARDS, FLEET_TABLE, HERO_FACTS, INTERCITY_FAQS, KEY_FACTS, MAKKAH_MADINAH_FROM, MODES,
    PICKUP_TABLE, PRICE_VEHICLES, REGIONS, RIDERS, ROAD_WORDS, ROUTES, SERVICES, STEPS, WHY_US, priceHeader,
} from '@/data/intercity-content';

const PATH = '/services/intercity-transfer';
const TITLE = 'Intercity Travel Saudi Arabia | Private Car, Fixed SAR Price';
const DESCRIPTION = 'Book intercity travel in Saudi Arabia with a licensed driver. Fixed SAR price, door to door pickup, miqat stops and room for family bags.';
const HERO_IMAGE = '/images/routes/makkah-madinah-route-hero.png';
const WHATSAPP = getWhatsAppLink('Salam Ahsas Cab, I need an intercity car. From: , To: , Date: , People: , Bags: ');

const TOC = [
    { id: 'key-facts', label: 'Key facts' },
    { id: 'why-us', label: 'Why us' },
    { id: 'how-it-works', label: 'How booking works' },
    { id: 'routes', label: 'Routes and prices' },
    { id: 'pickup', label: 'Pickup areas' },
    { id: 'pilgrims', label: 'Pilgrim trips' },
    { id: 'compare', label: 'Car vs train' },
    { id: 'fleet', label: 'Fleet' },
    { id: 'safety', label: 'Safety' },
    { id: 'rules', label: 'Booking rules' },
    { id: 'faq', label: 'FAQs' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: [
            'intercity travel Saudi Arabia', 'intercity transfer', 'private car between Saudi cities', 'Makkah to Madinah car',
            'Riyadh to Dammam car', 'Jeddah to Taif car', 'نقل بين المدن', 'توصيل بين المدن السعودية',
        ],
        canonicalUrl: PATH,
        image: HERO_IMAGE,
    });
    // The SEO title is used as given, without the site-name suffix.
    return {
        ...meta,
        title: { absolute: TITLE },
        openGraph: { ...meta.openGraph, title: TITLE },
        twitter: { ...meta.twitter, title: TITLE },
    };
}

function schema() {
    const baseUrl = getBaseUrl();
    const priced = FARE_ROUTES.filter((r) => ['jed-mak', 'mak-mad', 'jed-mad'].includes(r.id))
        .flatMap((r) => PRICE_VEHICLES.map((v) => r.fares[v]))
        .filter((f): f is number => typeof f === 'number');
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                '@id': `${baseUrl}${PATH}#service`,
                name: 'Intercity Travel in Saudi Arabia',
                serviceType: 'Intercity private car with driver',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
                hoursAvailable: 'Mo-Su 00:00-23:59',
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: Math.min(...priced),
                    highPrice: Math.max(...priced),
                    availability: 'https://schema.org/InStock',
                },
            },
            faqPageSchema(INTERCITY_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function IntercityTransferPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="Trusted Intercity Travel Across Saudi Arabia, Door to Door"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle="Need to get from Riyadh to Dammam, Makkah to Madinah or Jeddah to Taif? We pick you up at your door and drive you to the door you need, in a licensed car with a driver who knows the road. Your price is fixed before you leave, and we stop for prayer, food and rest on the way."
                bgImage={HERO_IMAGE}
                ctaText="Get My Fixed Price on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs />}
                alt="Private car on the highway between Makkah and Madinah"
            />

            <PageToc items={TOC} />

            {/* Quick answer + key facts */}
            <Section id="key-facts">
                <div className="mb-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
                    <div className="rounded-[15px] border-l-4 border-primary bg-amber-50 p-6">
                        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-amber-800">Quick answer</p>
                        <p className={prose}>
                            Ahsas Cab offers private intercity travel in Saudi Arabia with a licensed driver, a fixed price in SAR
                            and pickup from your home, hotel or airport. Sedans carry up to {FARE_VEHICLES[0].maxPassengers} people,
                            family vans carry up to 7, and minibuses carry full groups. One WhatsApp message gets you a quote,
                            usually within 5 minutes, day or night.
                        </p>
                    </div>
                    <Card className="bg-slate-50">
                        <CheckList items={HERO_FACTS} />
                    </Card>
                </div>
                <SectionHeading title="Key Facts at a Glance" />
                <DataTable caption="Intercity travel in Saudi Arabia: key facts" headers={['Question', 'Short answer']} rows={KEY_FACTS} stickyFirstColumn />
            </Section>

            {/* Why us */}
            <Section id="why-us" tone="muted">
                <SectionHeading
                    title="Why Choose Our Intercity Transfer Service"
                    intro="Every intercity transfer we run starts at a door and ends at a door. You never wait for a bus to fill, never drag bags across a station, and never pay a second taxi at the other end."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    {WHY_US.map((w) => (
                        <Card key={w.title}>
                            <SubHeading>{w.title}</SubHeading>
                            <div className="space-y-3">{w.paras.map((p) => <p key={p} className={prose}>{p}</p>)}</div>
                        </Card>
                    ))}
                </div>
                <div className="mt-8">
                    <Card>
                        <SubHeading>Who Books Our Rides</SubHeading>
                        <p className={`mb-4 ${prose}`}>Our riders fall into six groups, and each one needs something different from the trip.</p>
                        <CheckList items={RIDERS} />
                    </Card>
                </div>
            </Section>

            {/* How booking works */}
            <Section id="how-it-works">
                <SectionHeading
                    title="How Booking Works in 4 Simple Steps"
                    intro="Booking takes one message and about five minutes. Here is what happens from your first text to your drop off."
                />
                <ol className="grid gap-5 md:grid-cols-2">
                    {STEPS.map((s, i) => (
                        <li key={s.title} className="rounded-[15px] border border-slate-200 bg-white p-6 md:p-7 shadow-sm">
                            <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white">{i + 1}</span>
                            <SubHeading>{s.title}</SubHeading>
                            <p className={prose}>{s.text}</p>
                        </li>
                    ))}
                </ol>
                <p className={`mt-6 rounded-[15px] bg-slate-50 p-4 ${prose}`}>
                    <strong className="text-secondary">How far ahead should I book?</strong> One day ahead is best, and two days
                    ahead on Thursdays, in Ramadan and on Eid. Same day rides are often possible, so send a message and we will
                    confirm within minutes.
                </p>
            </Section>

            {/* Routes and prices */}
            <Section id="routes" tone="muted">
                <SectionHeading
                    title="Popular Routes to Travel Intercity Across Saudi Arabia (2026 Prices)"
                    intro="These are our most booked city pairs, with one way prices for the whole car. Distances and times are approximate for the main highway and do not include rest stops."
                />
                <DataTable
                    caption="Intercity routes in Saudi Arabia with distance, time and price per car"
                    stickyFirstColumn
                    headers={['Route', 'Road distance (km)', 'Drive time', ...PRICE_VEHICLES.map(priceHeader)]}
                    rows={ROUTES.map((r) => [
                        r.name,
                        r.km,
                        r.time,
                        ...r.prices.map((p, i) => <span key={i} className="whitespace-nowrap font-semibold text-secondary">{p}</span>),
                    ])}
                />
                <CtaBox href={WHATSAPP} button="Send my route">
                    Not on the list? We cover any two cities in the Kingdom. Send your route on WhatsApp and get a fixed price in
                    minutes.
                </CtaBox>
            </Section>

            {/* Pickup areas */}
            <Section id="pickup">
                <SectionHeading title="Pickup Areas We Cover in Each City" />
                <DataTable
                    caption="Pickup areas and landmarks in each Saudi city"
                    stickyFirstColumn
                    headers={['City', 'Arabic', 'Common pickup areas', 'Landmarks drivers use']}
                    rows={PICKUP_TABLE.map(([c, ar, areas, marks]) => [c, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, areas, marks])}
                />
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    {REGIONS.map((r) => (
                        <Card key={r.title}>
                            <SubHeading>{r.title}</SubHeading>
                            <div className="space-y-3">{r.paras.map((p) => <p key={p} className={prose}>{p}</p>)}</div>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Pilgrim trips */}
            <Section id="pilgrims" tone="muted">
                <SectionHeading
                    title="Pilgrim Trips Between Makkah, Madinah and the Miqat"
                    intro="Most of our riders are Umrah guests, so we plan every pilgrim trip around Ihram, prayer times and hotel check in. The driver waits while you wash, change and pray two rakaat at the miqat."
                />
                <div className="grid gap-5 lg:grid-cols-3">
                    <Card>
                        <SubHeading>Makkah to Madinah With Optional Badr or Quba Stops</SubHeading>
                        <div className="space-y-3">
                            <p className={prose}>
                                The drive between the two Harams is about 450 km. From Madinah to Makkah we stop at Dhul Hulayfah,
                                known locally as Abyar Ali or Bir Ali, which is the miqat for people coming from Madinah, as listed by
                                Saudipedia. It has washrooms, places to change and a large mosque.
                            </p>
                            <p className={prose}>
                                Going the other way, from Makkah to Madinah, many families add a short stop at Badr, or ask to visit
                                Masjid Quba and the Uhud area on arrival with our{' '}
                                <Link href="/services/ziyarat-tours" className={link}>ziyarat tours</Link>. See full prices on our{' '}
                                <Link href="/routes/makkah-to-madinah-taxi" className={link}>Makkah to Madinah car service</Link> page.
                            </p>
                            <p className={prose}>
                                <strong className="text-secondary">Is the train faster?</strong> Yes, between stations. The Haramain
                                train covers the 453 km between Makkah and Madinah in about 2 hours 15 minutes, says Saudi Arabia
                                Railways via the Pilgrim Experience Program. Add the taxi to and from each station with your bags, and
                                a family with luggage often lands at the hotel door at a similar time by car.
                            </p>
                        </div>
                    </Card>
                    <Card>
                        <SubHeading>Riyadh and Taif Route With a Stop at Qarn al Manazil</SubHeading>
                        <p className={prose}>
                            Coming from Riyadh, the Eastern Province or the Gulf, you enter Ihram at Qarn al Manazil, called Al Sail
                            by most drivers. It sits about 55 km north of Taif on the Riyadh to Makkah highway, according to the
                            Saudi Gazette. If we take the Al Hada road through Taif, we stop at the upper miqat at Wadi Muharram
                            instead, about 15 km from central Taif, per Saudipedia.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Jeddah Airport to Makkah or Madinah Hotels</SubHeading>
                        <p className={prose}>
                            We meet you at the arrivals hall, load the Zamzam cartons and bags, and drive straight to your hotel.
                            Your bags go with you to the lobby, so you never need a shop or a storage room before Tawaf. Jeddah to
                            Makkah takes about one hour; Jeddah to Madinah takes 4 to 4.5 hours. Terminal guides and pickup points
                            are on our <Link href="/services/airport-transfers" className={link}>Jeddah airport transfers</Link> page.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Words You Will Hear on the Road</SubHeading>
                    <DataTable caption="Arabic words used on Saudi highways" headers={['Word', 'Meaning']} rows={ROAD_WORDS} stickyFirstColumn />
                </div>
            </Section>

            {/* Car vs train vs bus vs flight */}
            <Section id="compare">
                <SectionHeading
                    title="Car, Train, Bus or Flight: Which Is Best for Your Trip?"
                    intro="The best choice depends on your route, your group size and your bags. We will tell you honestly when the train or a flight suits you better."
                />
                <DataTable
                    caption="Private car, train, coach and flight compared"
                    stickyFirstColumn
                    headers={['Option', 'Cities served', 'Door to door', 'Bags', 'Best for']}
                    rows={MODES}
                />
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Where the Train Makes Sense</SubHeading>
                        <div className="space-y-3">
                            <p className={prose}>
                                Saudi Arabia Railways runs three passenger lines: Riyadh to Dammam, Riyadh north to Qassim, Hail and Al
                                Jouf, and the Haramain line between Makkah, Jeddah and Madinah, as mapped by Seat61. The Riyadh to
                                Dammam line is 449 km, and its express service takes about 3 hours 40 minutes, says Arab News. If you
                                travel alone and live near a station, the train is a good pick.
                            </p>
                            <p className={prose}>
                                Rail use is growing but still small next to the road. The Eastern Train carried 389,000 passengers in
                                the second quarter of 2026, the Transport General Authority reported via the Saudi Gazette. Most people
                                between Riyadh and the Eastern Province still go by road.
                            </p>
                        </div>
                    </Card>
                    <Card>
                        <SubHeading>Where a Private Car Wins</SubHeading>
                        <div className="space-y-3">
                            <p className={prose}>
                                Taif, Abha, Jizan, Yanbu, AlUla and Tabuk have no passenger train at all. That is why most families
                                choose a car for intercity travel off the rail map. A car also wins when you carry Zamzam cartons,
                                travel with grandparents or small children, or need to reach a hotel, villa or work site, not a
                                station.
                            </p>
                            <p className={prose}>
                                For a family of four or five, one car fare is often close to the total of four or five train or bus
                                tickets, plus the taxis at each end.
                            </p>
                        </div>
                    </Card>
                </div>

                <div className="mt-10">
                    <SubHeading>Door to Door Example: A Family of Five, Makkah to Madinah</SubHeading>
                    <p className={`mb-4 max-w-3xl ${prose}`}>
                        A family of five with six suitcases leaves a hotel in Ajyad for a hotel in Madinah&apos;s Markaziyah area.
                        Here is how the day compares. Times are typical estimates, not timetables.
                    </p>
                    <DataTable
                        caption="Haramain train versus private car for a family of five"
                        stickyFirstColumn
                        headers={['Step', 'Haramain train', 'Private car']}
                        rows={FAMILY_EXAMPLE}
                    />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        The train is faster. The car is simpler, keeps the family together and moves the bags once. Choose the one
                        that fits your group.
                    </p>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>The Real Time Cost of a Domestic Flight</SubHeading>
                        <p className={prose}>
                            A flight from Riyadh to Jeddah is short in the air. Add the drive to King Khalid International Airport,
                            check in, security, boarding, and the taxi from Jeddah airport, and door to door time grows to five or six
                            hours. On routes under five hours, such as Riyadh to Dammam or Jeddah to Madinah, a car is usually just as
                            quick and costs less for a group.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>What Are the Downsides of the Coach?</SubHeading>
                        <p className={prose}>
                            SAPTCO and its partner SAT run coaches between the main cities and are the cheapest seat on most routes,
                            according to SAPTCO. The trade off is time. Coaches leave at fixed hours, stop often, and drop you at the
                            terminal. Buses are also held to a lower highway speed than cars, so long trips take longer.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Fleet */}
            <Section id="fleet" tone="muted">
                <SectionHeading
                    title="Our Fleet: Seats, Bags and Best Use"
                    intro="Pick the car by people and bags, not by looks. Tell us your bag count when you book, and we will match the right vehicle."
                />
                <DataTable
                    caption="Intercity fleet: passengers, bags and best use"
                    stickyFirstColumn
                    headers={['Vehicle', 'Passengers', 'Large suitcases', 'Zamzam cartons (5 L)', 'Best for']}
                    rows={FLEET_TABLE}
                />
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    {FLEET_CARDS.map((f) => (
                        <Card key={f.title}>
                            <SubHeading>{f.title}</SubHeading>
                            <p className={prose}>{f.text}</p>
                            <Link href={f.href} className={`mt-3 inline-block ${link}`}>See this vehicle</Link>
                        </Card>
                    ))}
                </div>
                <p className={`mt-6 ${prose}`}>
                    Planning for a team or a school trip? See our{' '}
                    <Link href="/fleet/toyota-coaster" className={link}>group and staff transport</Link> with the Coaster.
                </p>
            </Section>

            {/* Onboard */}
            <Section>
                <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_1fr]">
                    <div>
                        <SectionHeading
                            title="Onboard Comforts and Family Extras"
                            intro="Long trips are easier when the small things are handled."
                        />
                        <div className="space-y-6">
                            <div>
                                <SubHeading>Cleaned and Checked Before Every Trip</SubHeading>
                                <p className={prose}>
                                    Each car is washed, cleaned inside and checked before it leaves: tyres, coolant, air conditioning
                                    and spare wheel. In summer, a failed AC on Highway 40 is more than an annoyance, so we check it
                                    every time.
                                </p>
                            </div>
                            <div>
                                <SubHeading>Child and Infant Car Seats on Request</SubHeading>
                                <p className={prose}>
                                    Saudi traffic rules require child restraints, and children under 10 must ride in the back seat, as
                                    reported by Gulf News. Fines run from SR300 to SR500, according to Zawya. Tell us your
                                    child&apos;s age when you book and we will fit the right seat.
                                </p>
                            </div>
                            <div>
                                <SubHeading>Pay in Cash or by Card</SubHeading>
                                <p className={prose}>
                                    There is no prepayment. You pay on the day, in cash or by card, and we never ask for card details
                                    on WhatsApp.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] bg-white shadow-lg">
                        <Image
                            src="/images/fleet/staria.png"
                            alt="Hyundai Staria family van for intercity trips"
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-contain p-6"
                        />
                    </div>
                </div>
            </Section>

            {/* Safety */}
            <Section id="safety" tone="muted">
                <SectionHeading
                    title="Safety on Long Saudi Highways"
                    intro="A safe trip comes from a rested driver, a checked car and a plan for the road. Here is how we handle each one."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Rest and Prayer Stops Every Few Hours</SubHeading>
                        <p className={prose}>
                            On trips over three hours, we stop at a highway station for prayer, the washroom, coffee and food. Need
                            the washroom early? Just say so; that is never a problem.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Driving Through Summer Heat, Dust and Night Roads</SubHeading>
                        <div className="space-y-3">
                            <p className={prose}>
                                In summer we plan long runs for early morning or after sunset. When a sandstorm (ghubar) cuts
                                visibility, the driver slows down or waits at the next station until it clears. At night on open desert
                                stretches, drivers watch for camels near the road and keep to the right lane.
                            </p>
                            <p className={prose}>
                                Saher speed cameras watch every major highway. If you feel the driver is going too fast, tell him or
                                call our office at {BUSINESS_PHONE.display}; we act on it the same day.
                            </p>
                            <p className={prose}>
                                <strong className="text-secondary">Isn&apos;t it easier to drive myself?</strong> Long desert roads are
                                tiring, most of all at night or straight after a flight. With a driver, you can sleep, work or look
                                after the children, and arrive ready for the day.
                            </p>
                        </div>
                    </Card>
                    <Card>
                        <SubHeading>ID at Highway Checkpoints</SubHeading>
                        <p className={prose}>
                            Police checkpoints sit on most city exits and long highways. Every passenger should carry a valid iqama,
                            or a passport with a valid visa. GCC citizens can use their national ID.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Can Women, Families or Mixed Groups Travel Together?</SubHeading>
                        <p className={prose}>
                            Yes. Families, women travelling with friends and mixed work teams ride with us every day. Each person just
                            needs their own valid ID.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Booking rules */}
            <Section id="rules">
                <SectionHeading
                    title="Booking Rules: Payment, Cancellation and Waiting Time"
                    intro="Clear rules up front mean no surprises on the day."
                />
                <DataTable caption="Intercity booking rules" headers={['Rule', 'What it means for you']} rows={BOOKING_RULES} stickyFirstColumn />
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <Card>
                        <p className="mb-2 font-bold text-secondary">What if I&apos;m late for pickup?</p>
                        <p className={prose}>Your driver waits. Unlike a coach, the car will never leave with your bags while you are still at the mosque or the shop.</p>
                    </Card>
                    <Card>
                        <p className="mb-2 font-bold text-secondary">What if my flight is delayed?</p>
                        <p className={prose}>Send your flight number when you book. We track it and move the pickup time at no extra cost.</p>
                    </Card>
                    <Card>
                        <p className="mb-2 font-bold text-secondary">Do prices go up in Ramadan and on Eid?</p>
                        <p className={prose}>
                            Many drivers raise fares in the last ten nights of Ramadan, on Eid and during the Hajj season. Going
                            intercity in travel peaks like these? Book two or more days ahead, because your price is locked the moment
                            you confirm.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Trust */}
            <Section tone="muted">
                <SectionHeading
                    title="Licensed, Reviewed and Local: Why Travellers Trust Us"
                    intro="Trust should be easy to check. Everything below can be verified before you book."
                />
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            `Office: ${BUSINESS_ADDRESS_LINE}, open daily 9 AM to 10 PM`,
                            'Experience: running Umrah and city to city trips since 2015',
                            `Reviews: rated ${GOOGLE_RATING.score} out of 5 from ${GOOGLE_RATING.count} Google reviews`,
                            'Drivers: licensed, and speak Urdu, English and Arabic',
                        ]}
                    />
                </div>
                <div className="mt-10">
                    <SubHeading>What Our Riders Say</SubHeading>
                    <ReviewCards />
                </div>
                <p className="mt-6 text-sm text-slate-500">
                    Last updated: November 2026. Route times, rules and rail and border details are checked against official or
                    published sources.
                </p>
                <p className={`mt-4 ${prose}`}>
                    <strong className="text-secondary">Is there an app?</strong> No download needed. Book on WhatsApp or through our{' '}
                    <Link href="/booking" className={link}>booking page</Link>.
                </p>
            </Section>

            {/* Services */}
            <Section>
                <SectionHeading
                    title="Our Services"
                    intro="City to city trips are one part of what we do. Each service has its own page with routes and prices."
                />
                <div className="max-w-3xl">
                    <CheckList
                        items={SERVICES.map((s) => (
                            <Link key={s.href} href={s.href} className="hover:text-amber-700 hover:underline underline-offset-4">{s.text}</Link>
                        ))}
                    />
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions About City to City Rides in Saudi Arabia" />
                <FaqList items={INTERCITY_FAQS} />
            </Section>

            {/* Final CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Book Your Ride Between Saudi Cities Today"
                    intro={`Send your route, date and number of passengers on WhatsApp ${BUSINESS_PHONE.display}. You will get a fixed price in SAR, usually within 5 minutes, and your driver's details before the day. Makkah to Madinah starts from SAR ${MAKKAH_MADINAH_FROM}.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">Get My Price on WhatsApp</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
