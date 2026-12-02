import type { Metadata } from 'next';
import Link from 'next/link';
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
import {
    AIRPORT_FROM, ARRIVAL_DAY, CAR_VS_TRAIN, FAMILY_COST, FARES, FARE_HEADERS, FLEET, HOTEL_FAQS, INCLUDES, KEY_FACTS,
    MADINAH_HOTELS, MAKKAH_HOTELS, PRICE, ROUTE_CARDS, RULES, SERVICES, SHUTTLE_VS_CAR, STEPS, TRANSFER_PICKER, TRANSFER_TYPES,
    TRUST, VISA_DATES, WHY_US, WORDS,
} from '@/data/hotel-transfers-content';

const PATH = '/services/hotel-transfers';
const TITLE = 'Makkah & Madinah Hotel Transfer | From SAR 200 Per Car';
const DESCRIPTION = 'Makkah & Madinah hotel transfer with Ahsas Cab: fixed price per car from SAR 200, driver waiting at arrivals, real Haram drop points, no prepayment.';
const HERO_IMAGE = '/images/services/hotel-transfers-v2.png';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum. Hotel transfer. People: , bags: . From: . To: . Date: , flight or train: . Please send price.');

const TOC = [
    { id: 'why-us', label: 'Why us' },
    { id: 'makkah-hotels', label: 'Makkah hotels' },
    { id: 'madinah-hotels', label: 'Madinah hotels' },
    { id: 'fares', label: 'Fares' },
    { id: 'types', label: 'Transfer types' },
    { id: 'makkah-madinah', label: 'Makkah to Madinah' },
    { id: 'nusuk', label: 'Nusuk and visa' },
    { id: 'how-it-works', label: 'How it works' },
    { id: 'fleet', label: 'Fleet' },
    { id: 'rules', label: 'Booking rules' },
    { id: 'faq', label: 'FAQ' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: [
            'Makkah hotel transfer', 'Madinah hotel transfer', 'Makkah hotel to Madinah hotel', 'Jeddah airport to Makkah hotel',
            'hotel to Haram drop off', 'توصيل فنادق مكة', 'توصيل فنادق المدينة',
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
                name: 'Makkah & Madinah Hotel Transfer',
                serviceType: 'Hotel transfer',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: ['Makkah', 'Madinah', 'Jeddah', 'Taif'].map((name) => ({ '@type': 'City', name })),
                hoursAvailable: 'Mo-Su 00:00-23:59',
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: PRICE.camry,
                    highPrice: PRICE.coaster,
                    description: 'Jeddah airport to Makkah hotel, per car',
                },
            },
            faqPageSchema(HOTEL_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function HotelTransfersPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="Makkah & Madinah Hotel Transfer: Fixed Price Cars From the Airport to Your Hotel Door"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle="Your driver meets you at Jeddah or Madinah airport with your name on a sign, loads your bags and Zamzam, and drives you to your hotel near the Haram or Masjid an Nabawi. You pay one fixed price per car, agreed in writing before you fly, with no meter and no haggling at the door."
                bgImage={HERO_IMAGE}
                ctaText="Get my fixed price on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs />}
                alt="Private car outside a hotel in Makkah"
            />

            <PageToc items={TOC} />

            {/* Quick answer + key facts */}
            <Section>
                <div className="mb-10 rounded-[15px] border-l-4 border-primary bg-amber-50 p-6">
                    <p className="mb-2 text-sm font-bold uppercase tracking-widest text-amber-800">Quick answer</p>
                    <p className={prose}>
                        A Makkah &amp; Madinah hotel transfer is a private car, booked ahead, with a licensed driver. It takes you
                        from the airport, the Haramain train station or one hotel to another, door to door, as close as the roads
                        allow. It costs one fixed price per car, not per person, and since 2026 it is also part of your visa file,
                        because Umrah visas need transport booked in Nusuk before they are issued.
                    </p>
                </div>
                <SectionHeading title="Key Facts" />
                <DataTable caption="Ahsas Cab hotel transfer key facts" headers={['Key facts', 'Details']} rows={KEY_FACTS} stickyFirstColumn />
            </Section>

            {/* Why us */}
            <Section id="why-us" tone="muted">
                <SectionHeading
                    title="Why Choose Our Makkah & Madinah Hotel Transfer Service"
                    intro="Pilgrims choose us because the price, the driver and the drop point are all clear before the trip starts. That matters in Makkah, where street taxis often claim the meter is broken and quote on the spot, and police close the roads near the Haram at prayer times."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    {WHY_US.map((w) => (
                        <Card key={w.title}>
                            <SubHeading>{w.title}</SubHeading>
                            <p className={prose}>{w.text}</p>
                        </Card>
                    ))}
                </div>
                <div className="mt-10">
                    <SubHeading>Which Transfer Do You Need?</SubHeading>
                    <DataTable
                        caption="Pick the hotel transfer you need"
                        stickyFirstColumn
                        headers={['If you are...', 'Book this']}
                        rows={TRANSFER_PICKER.map(([who, what, href]) => [who, href.startsWith('#') ? <a key={href} href={href} className={link}>{what}</a> : <Link key={href} href={href} className={link}>{what}</Link>])}
                    />
                </div>
                <div className="mt-6 max-w-3xl">
                    <QA q="How do I find a reliable Umrah taxi service in Saudi Arabia?">
                        Check four things: a TGA licence number, a CR number, a fixed price in writing, and recent reviews that name
                        real hotels and routes. Avoid anyone who approaches you inside the arrivals hall.
                    </QA>
                </div>
            </Section>

            {/* Makkah hotels */}
            <Section id="makkah-hotels">
                <SectionHeading
                    title="Makkah Hotel Taxi Transfers: Drop Points and Walking Times"
                    intro="In Makkah, where the car can stop depends on your hotel and the time of day. Locals use a simple rule: hotels within about 1,200 m of the Haram are walking distance hotels, and anything further is a shuttle hotel. On Ibrahim Al Khalil Road, the long bridge marks that line. Hotels before the bridge are walking distance, and hotels after it usually rely on buses."
                />
                <DataTable caption="Makkah hotel areas, drop points and walking times" headers={['Hotel area', 'Example hotels', 'Where our car stops', 'Honest walk to the Haram']} rows={MAKKAH_HOTELS} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Walking times are our drivers&apos; estimates at a normal pace. Crowds on Fridays and in Ramadan can double them.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="Can the taxi drop me right at my hotel near the Haram?">
                        Not always. Police close the central area to cars around prayer times and for official convoys, often on
                        Friday mornings. When that happens, your driver uses the nearest open point, helps you with the bags, and
                        tells you the real walk before you get out.
                    </QA>
                    <QA q="Why was my taxi stopped from reaching my hotel?">
                        Traffic police divert cars around the Haram at peak times, and pedestrian routes take priority over vehicles
                        in the central area. It is not the driver&apos;s choice. A driver who knows the side roads and the other drop
                        points saves you a long walk with suitcases.
                    </QA>
                    <QA q="Is a shuttle hotel or a walking distance hotel better?">
                        Shuttle hotels are cheaper and often have bigger rooms, but pilgrims report waiting 20 to 30 minutes for a bus
                        that leaves only when full, and some routes need two buses. If you are travelling with parents, book a private
                        car for prayer times or choose a hotel before the Ibrahim Al Khalil bridge.
                    </QA>
                </div>
                <div className="mt-10">
                    <SubHeading>Hotel Shuttle vs Private Transfer for Prayer Times</SubHeading>
                    <DataTable caption="Hotel shuttle bus versus private car for prayer times" headers={['', 'Hotel shuttle bus', 'Private car']} rows={SHUTTLE_VS_CAR} stickyFirstColumn />
                </div>
            </Section>

            {/* Madinah hotels */}
            <Section id="madinah-hotels" tone="muted">
                <SectionHeading
                    title="Madinah Hotel Taxi Transfers: Central Area and Beyond"
                    intro="Madinah is calmer than Makkah, but the central area around Masjid an Nabawi (al Markaziyah) still closes to cars at prayer times. Most hotels sit inside King Faisal Road, the first ring road, and that is where our car stops."
                />
                <DataTable caption="Madinah hotel areas, drop points and walking times" headers={['Hotel area', 'Example hotels', 'Where our car stops', 'Walk to the mosque']} rows={MADINAH_HOTELS} stickyFirstColumn />
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="How much is a transfer from Madinah airport to a hotel near the Prophet's Mosque?">
                        Prince Mohammad bin Abdulaziz Airport is about 20 km from the central area, roughly 25 minutes by car.
                        Families in forums report paying SAR 150 to 200 for a 7 seat van. We send our fixed price per car on WhatsApp
                        in under 5 minutes, with meet and greet included.
                    </QA>
                    <QA q="How much is a taxi from Madinah train station to my hotel?">
                        Pilgrims report drivers at the Haramain station quoting a flat SAR 100 for any hotel while ride apps show
                        about SAR 30. Book your station pickup ahead and the price is fixed before the train arrives.
                    </QA>
                    <QA q="Is there a bus from my Madinah hotel to Quba Mosque?">
                        Yes. The Madinah Bus runs shuttle routes to the Prophet&apos;s Mosque and Quba from several stations. For a
                        family Ziyarah with Quba, Masjid al Qiblatain and Mount Uhud in one trip, a car is quicker.
                    </QA>
                </div>
                <p className={`mt-6 ${prose}`}>
                    Arriving by air? See our <Link href="/services/madinah-airport-transfer" className={link}>Madinah airport transfer</Link>{' '}
                    page for terminal pickup points and waiting rules.
                </p>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading
                    title="Local Hotel Transfer Fares and Prices for Every Route"
                    intro="Every price is per car, fixed in writing, and includes fuel, tolls, parking, luggage help and waiting time. The market range column shows what pilgrims report paying in 2026 forums, so you can compare."
                />
                <DataTable caption="Hotel transfer fares per car by route" headers={FARE_HEADERS} rows={FARES} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>
                    Ask for our full rate list on WhatsApp {BUSINESS_PHONE.display} and you get every route and car in one message,
                    in under 5 minutes. For route details, see the{' '}
                    <Link href="/routes/jeddah-airport-to-makkah" className={link}>Jeddah airport to Makkah</Link> and{' '}
                    <Link href="/routes/makkah-to-madinah-taxi" className={link}>Makkah to Madinah taxi</Link> pages.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="What is the cost of a taxi from Makkah to Madinah?">
                        A private 7 seat Staria or H1 usually costs SAR 400 to 500 for the whole car, hotel door to hotel door. A
                        sedan for up to 4 people costs less. Shared cars charge about SAR 50 to 100 per person, but you wait until
                        every seat is sold.
                    </QA>
                    <QA q="How much is a transfer from Jeddah airport to a Makkah hotel?">
                        Pilgrims pay about SAR 180 to 450 per car, depending on the car and season. A family van is usually around
                        SAR {PRICE.staria}. Ours is fixed per car: SAR {PRICE.camry} in a Camry, SAR {PRICE.staria} in a Staria or
                        Starex, SAR {PRICE.hiace} in a Hiace and SAR {PRICE.gmc} in a GMC Yukon.
                    </QA>
                    <QA q="Is 2,200 riyals enough for 5 days of transport for 3 people?">
                        Yes, for transport alone. One airport pickup, a Ziyarah tour and a few hotel to Haram rides for three people
                        usually stay well under SAR 1,000. The rest covers food and shopping.
                    </QA>
                    <QA q="Why do some drivers charge SAR 90 extra at Jeddah airport?">
                        Pickups of Umrah visa holders at the Hajj Terminal and North Terminal carry a SAR 90 Nusuk parking and
                        Tafweej charge. Some companies add it after you land. Ours is shown in the quote from the start.
                    </QA>
                </div>
                <CtaBox href={WHATSAPP} button="Get my fixed price on WhatsApp">
                    Reply in under 5 minutes · No prepayment.
                </CtaBox>
            </Section>

            {/* Types */}
            <Section id="types" tone="muted">
                <SectionHeading
                    title="Types of Hotel Transfers We Offer"
                    intro="Every transfer is private: your group only, no shared stops, and the car leaves when you are ready."
                />
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {TRANSFER_TYPES.map((t) => (
                        <Card key={t.title}>
                            <SubHeading>{t.title}</SubHeading>
                            <p className={prose}>{t.text}</p>
                            {t.href && <Link href={t.href} className={`mt-3 inline-block ${link}`}>{t.link}</Link>}
                        </Card>
                    ))}
                </div>
                <div className="mt-6 max-w-3xl">
                    <QA q="Can I book a car from my hotel to Masjid Aisha or Ji'ranah for another Umrah?">
                        Yes. Masjid Aisha at Taneem is the closest miqat point for a second Umrah from inside Makkah, and Ji&apos;ranah
                        is further out. The driver waits while you enter ihram and brings you back to your hotel.
                    </QA>
                </div>
            </Section>

            {/* Makkah to Madinah */}
            <Section id="makkah-madinah">
                <SectionHeading
                    title="Makkah Hotel to Madina Hotel Transfer: The Full Journey"
                    intro="The road between the two holy cities is about 450 km of motorway, and a private car covers it door to door in 4 to 5 hours with one or two stops. The driver collects you from your hotel lobby, not a station, and drops you at your hotel in the other city with all your bags."
                />
                <div className="grid gap-5 lg:grid-cols-3">
                    <Card>
                        <SubHeading>Route, Distance and Travel Time</SubHeading>
                        <p className={prose}>
                            Most drivers leave Makkah by the northern exit near Taneem and join the Makkah to Madinah expressway. We
                            stop once at a highway rest area with a mosque, clean toilets and food, and a second time if you ask.
                            Leaving after Fajr or after Isha avoids the midday heat and the evening traffic into Madinah.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Madinah to Makkah: Ihram Stop at Abyar Ali</SubHeading>
                        <p className={prose}>
                            If you are going from Madinah to Makkah for Umrah, you must enter ihram at the miqat. For Madinah that is
                            Dhul Hulayfah, known locally as Abyar Ali, about 14 km from the Prophet&apos;s Mosque. Wear your ihram at
                            the hotel if you like, and the driver stops at the Abyar Ali mosque for the two rakah and your niyyah.
                            Allow 20 to 30 minutes.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Optional Stop at Badr on the Way</SubHeading>
                        <p className={prose}>
                            Badr, where the first great battle of Islam took place, sits west of the main road. Taking the Badr route
                            adds about 1 to 2 hours. We quote it as a fixed extra and the driver waits at the Martyrs of Badr cemetery
                            while you visit.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Car vs Haramain Train for Hotel to Hotel Travel</SubHeading>
                    <DataTable caption="Private car, Haramain train and bus between Makkah and Madinah hotels" headers={['', 'Private car', 'Haramain train', 'Public bus']} rows={CAR_VS_TRAIN} stickyFirstColumn />
                </div>
                <div className="mt-10">
                    <SubHeading>Real Cost for a Family of 5, Makkah Hotel to Madinah Hotel</SubHeading>
                    <DataTable caption="Train versus private car cost for a family of five" headers={['', 'Haramain train', 'Private car']} rows={FAMILY_COST} stickyFirstColumn />
                    <p className="mt-3 text-sm text-slate-500">Train and taxi figures are those reported by pilgrims in 2026 forums; train fares vary by class and date.</p>
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="How far is Makkah from Madinah, and how long does the drive take?">
                        About 450 km. A private car takes 4 to 5 hours door to door. The bus takes 6.5 to 7 hours, and the Haramain
                        train about 2 hours 20 minutes from station to station.
                    </QA>
                    <QA q="Is the Haramain train or a taxi better from a Makkah hotel to a Madinah hotel?">
                        The train is faster on the rails, but you need a taxi to the station, the train itself, then another taxi to
                        your hotel. For families with elders and heavy bags, one car from door to door is often cheaper in total and
                        much easier.
                    </QA>
                    <QA q="Do we have to go to Makkah first, then Madinah?">
                        No. You can start in either city. If you start in Madinah, your driver stops at Abyar Ali so you can enter
                        ihram on the way to Makkah.
                    </QA>
                </div>
            </Section>

            {/* Airport and intercity routes */}
            <Section tone="muted">
                <SectionHeading
                    title="Airport and Intercity Hotel Routes"
                    intro="We cover every airport, station and city a pilgrim usually passes through on an Umrah trip, so one driver team handles the whole itinerary."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    {ROUTE_CARDS.map((r) => (
                        <Card key={r.title}>
                            <SubHeading>{r.title}</SubHeading>
                            <p className={prose}>{r.text}</p>
                        </Card>
                    ))}
                </div>
                <p className={`mt-6 ${prose}`}>
                    Going further, to Riyadh, Dammam or AlUla? See our{' '}
                    <Link href="/services/intercity-transfer" className={link}>intercity travel</Link> page, and the{' '}
                    <Link href="/services/airport-transfers" className={link}>airport transfers Jeddah</Link> guide for terminal maps.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="What is the best way to travel from Jeddah airport to Makkah for Umrah?">
                        It depends on your group. Solo pilgrims with light bags can take the Haramain train from the airport station.
                        Families with suitcases do best with a car that meets them at arrivals and drives straight to the hotel.
                    </QA>
                    <QA q="Do I need to book a taxi in advance, or can I find one at the airport?">
                        Book ahead. The taxi queue at Jeddah airport can be very long at peak times, and touts overcharge new
                        arrivals. A booked driver waits at arrivals with your name and a fixed price.
                    </QA>
                </div>
            </Section>

            {/* Nusuk */}
            <Section id="nusuk">
                <SectionHeading
                    title="Book Before Your Visa: Nusuk Ready Hotel Transfers"
                    intro="For the 1448 AH season, an Umrah visa is not issued until your hotel and ground transport are booked and linked in Nusuk. Travel guides call it the “no booking, no visa” rule: the transport must cover airport transfers and intercity travel, with a Booking Reference Number attached to your file. Officials at Jeddah and Madinah airports now check that pilgrims arrive with confirmed hotels and licensed transport."
                />
                <DataTable caption="1448 AH Umrah season dates" headers={['1448 AH season date', 'What it means']} rows={VISA_DATES} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Source: Wego, Umrah season calendar, based on the Ministry of Hajj and Umrah announcement.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="Do I need to book hotel and transport before my Umrah visa?">
                        Yes. A confirmed hotel and a transport booking must be logged in Nusuk before the visa is issued. Book your
                        airport pickup and your Makkah to Madinah car early, so your visa is not held up.
                    </QA>
                    <QA q="Does each traveller need a separate airport transfer?">
                        Families sometimes hold different visas, for example one Umrah visa and one tourist eVisa, and the Nusuk rule
                        applies to the Umrah visa holders. Tell us everyone&apos;s visa type, and we check what each person needs
                        before you book.
                    </QA>
                    <QA q="Do I still need a Nusuk permit after the visa?">
                        Yes. The visa lets you into the country, but entry to the Masjid al Haram for Umrah needs a time slot permit
                        on the Nusuk app. We plan your hotel to Haram drop off around that slot.
                    </QA>
                </div>
                <CtaBox href={WHATSAPP} button="Send my booking for Nusuk">
                    We share the booking details your agent needs for the visa file.
                </CtaBox>
            </Section>

            {/* How it works */}
            <Section id="how-it-works" tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading
                            title="How Your Hotel Pickup Works in 7 Steps"
                            intro="Booking takes about five minutes on WhatsApp, and you get your fixed price before you pay anything."
                        />
                        <NumberedList items={STEPS} />
                    </div>
                    <div className="space-y-6">
                        <div className="flex flex-col gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                            <p className="font-playfair text-2xl font-bold text-white">Copy this into WhatsApp {BUSINESS_PHONE.display}</p>
                            <p className="rounded-[15px] bg-white/10 p-4 text-sm leading-relaxed">
                                Assalamu alaikum. Hotel transfer for 5 people, 6 bags. From: (hotel or terminal). To: (hotel). Date:
                                (date), flight or train: (number). Need a child seat. Please send price.
                            </p>
                            <WhatsAppButton href={WHATSAPP}>Open WhatsApp</WhatsAppButton>
                        </div>
                        <div>
                            <SubHeading>A Real Arrival Day: Family of 5, Jeddah North Terminal to Swissotel Makkah</SubHeading>
                            <DataTable caption="Arrival day timeline for a family of five" headers={['Time', 'What happens']} rows={ARRIVAL_DAY} stickyFirstColumn />
                        </div>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>Words You Will Hear From Your Driver</SubHeading>
                    <DataTable caption="Words you will hear from your driver" headers={['Word', 'Meaning']} rows={WORDS} stickyFirstColumn />
                </div>
            </Section>

            {/* Includes */}
            <Section>
                <SectionHeading
                    title="What Every Hotel Transfer Includes"
                    intro="Every booking comes with the same seven things, whatever the route or car."
                />
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {INCLUDES.map((i) => (
                        <Card key={i.title}>
                            <SubHeading>{i.title}</SubHeading>
                            <p className={prose}>{i.text}</p>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Fleet */}
            <Section id="fleet" tone="muted">
                <SectionHeading title="Our Fleet for Hotel Transfers" />
                <DataTable
                    caption="Hotel transfer fleet with seats and Jeddah airport to Makkah price"
                    stickyFirstColumn
                    headers={['Car', 'Seats', 'Best for', 'Jeddah airport to Makkah hotel']}
                    rows={FLEET.map(([car, seats, best, price, href]) => [<Link key={href} href={href} className="hover:text-amber-700 hover:underline underline-offset-4">{car}</Link>, seats, best, price])}
                />
                <p className={`mt-4 ${prose}`}>
                    Luggage space is matched to what you bring. Tell us your suitcases and Zamzam cans and we send the right car.
                    Every car is air conditioned and cleaned between trips, with water on board and child seats on request.
                </p>
            </Section>

            {/* Families */}
            <Section>
                <SectionHeading
                    title="Hotel Transfers for Families, Elders and Groups"
                    intro="The main goal of most families is simple: pray the five prayers in the Haram without tiring out the elders. Every family booking is planned around that."
                />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Child Seats and Safe Seating Rules</SubHeading>
                        <p className={prose}>
                            Saudi traffic rules require child seats for young children, and children under 10 must sit in the back.
                            Child seats are free on request; tell us each child&apos;s age when you book.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Wheelchair Help and Elderly Pilgrims</SubHeading>
                        <p className={prose}>
                            We carry a folding wheelchair in the boot and drop you at the flattest, shortest route to the gate. Inside
                            the Haram, the authority for the Two Holy Mosques offers wheelchairs and electric carts for tawaf and
                            sa&apos;i.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Women Travelling in Groups</SubHeading>
                        <p className={prose}>
                            Women&apos;s groups get the driver&apos;s name, photo and plate number before pickup, and our office
                            follows every trip by phone until you reach the hotel.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Group and Agency Transfers With Hiace and Coaster</SubHeading>
                        <p className={prose}>
                            A Toyota Hiace takes up to 11 people with their suitcases in one trip, from SAR {PRICE.hiace} from Jeddah
                            airport. A Coaster carries mosque groups of 17 to 21, from SAR {PRICE.coaster}. Group leaders get one
                            contact for every leg.
                        </p>
                    </Card>
                </div>
                <div className="mt-6 max-w-3xl">
                    <QA q="Which hotels have reliable shuttles if we stay 2 to 3 km from the Haram?">
                        Some hotels run 24 hour shuttles every 15 to 30 minutes, but others wait until the bus is full. With elders,
                        book a private car for the prayers that matter most to you, like Fajr and Jumuah.
                    </QA>
                </div>
            </Section>

            {/* Umrah and Hajj */}
            <Section tone="muted">
                <SectionHeading title="Private Hotel Transfers for Umrah & Hajj Pilgrims" />
                <div className="grid gap-5 lg:grid-cols-3">
                    <Card>
                        <SubHeading>Umrah Season Transfers</SubHeading>
                        <p className={prose}>
                            The 1448 AH Umrah season runs until April 2027. The busiest weeks are the winter holidays in December and
                            January and the whole of Ramadan.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Ramadan and the Last Ten Nights</SubHeading>
                        <p className={prose}>
                            Ramadan 1448 is expected to start around 8 February 2027. Roads near the Haram are busiest in the hour
                            before Maghrib and after Taraweeh. Book cars for the last ten nights 4 to 6 weeks ahead; our{' '}
                            <Link href="/services/ramadan-transport" className={link}>Ramadan transport</Link> page has the full plan.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Hajj Season: Tafweej and Restricted Zones</SubHeading>
                        <p className={prose}>
                            Around Hajj, entry to Makkah is limited to permit holders, and transport providers who help people enter
                            without a permit face fines of up to SAR 100,000. We only carry passengers with valid permits, and our Hajj
                            season transfers follow the Tafweej schedule.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Rules */}
            <Section id="rules">
                <SectionHeading title="Booking Rules: Waiting, Cancellation, Luggage and Road Closures" />
                <DataTable caption="Hotel transfer booking rules" headers={['Rule', 'What happens']} rows={RULES} stickyFirstColumn />
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="What if my flight is delayed or our plans change?">
                        We track your flight and wait at no extra charge. If your dates change, message us on WhatsApp and we move the
                        booking.
                    </QA>
                    <QA q="What should I do if a taxi driver overcharges me?">
                        Pay only the agreed fare. Police stand at busy points around the Haram, and you can call the Ministry of Hajj
                        and Umrah Pilgrim Care Center on 1966, open 24 hours in 11 languages.
                    </QA>
                </div>
            </Section>

            {/* Trust */}
            <Section tone="muted">
                <SectionHeading
                    title="Why Pilgrims Trust Us"
                    intro="Ask any transfer company these questions before you pay, and ask us first."
                />
                <DataTable caption="Questions to ask a hotel transfer company" headers={['Question', 'Our answer']} rows={TRUST} stickyFirstColumn />
                <p className={`mt-8 max-w-3xl ${prose}`}>
                    <strong className="text-secondary">Meet the drivers:</strong> {DRIVERS.slice(0, -1).join(', ')} and{' '}
                    {DRIVERS[DRIVERS.length - 1]} drive our hotel transfers between Jeddah, Makkah and Madinah. They know which Clock
                    Tower and Jabal Omar entrances open at which prayer, where the Abyar Ali stop is quickest, and they speak Arabic,
                    Urdu and English. Read more <Link href="/about" className={link}>about Ahsas Cab</Link>.
                </p>
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    <strong className="text-secondary">How we measured walking times:</strong> our drivers timed the walk from each
                    drop point to the nearest Haram gate at a normal pace in 2026. We update the tables every season.
                </p>
                <div className="mt-10">
                    <SubHeading>What Pilgrims Say</SubHeading>
                    <p className={`mb-4 ${prose}`}>Rated {GOOGLE_RATING.score} out of 5 from {GOOGLE_RATING.count} Google reviews.</p>
                    <ReviewCards />
                </div>
                <p className="mt-6 text-sm text-slate-500">
                    Page checked by the Ahsas Cab operations team in Makkah, driving pilgrims since 2015. Last updated 2 December 2026.
                </p>
                <div className="mt-6 max-w-3xl">
                    <QA q="What should I check before booking a hotel transfer?">
                        A TGA licence, a CR number, a Saudi phone number, a fixed price in writing and recent reviews that mention real
                        hotels. Licensed companies answer to the Transport General Authority if something goes wrong.
                    </QA>
                </div>
            </Section>

            {/* Services */}
            <Section>
                <SectionHeading title="Our Services" />
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            ...SERVICES.map((s) => (
                                <span key={s.href}>
                                    <Link href={s.href} className={link}>{s.label}</Link>: {s.text}
                                </span>
                            )),
                            <span key="vip">
                                <Link href="/services/vip-transport" className={link}>VIP transport</Link>: GMC Yukon with a senior chauffeur.
                            </span>,
                            <span key="home">
                                All our <Link href="/" className={link}>taxi services in Makkah</Link>, from the first airport pickup to the last ride home.
                            </span>,
                        ]}
                    />
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={HOTEL_FAQS} />
            </Section>

            {/* Final CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Book Your Makkah & Madinah Hotel Transfer"
                    intro={`Send your hotel names and dates on WhatsApp or call ${BUSINESS_PHONE.display}, and get a fixed price per car in under 5 minutes, from SAR ${AIRPORT_FROM}. In sha Allah, your driver will be waiting.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">Get my fixed price on WhatsApp</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
