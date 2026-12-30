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
import { DRIVERS, GOOGLE_RATING } from '@/data/home-content';
import {
    ARABIC_WORDS, AT_A_GLANCE, FARES, MIQAT_STEPS, MM_FAQS, MODES, OTHER_ROUTES, PICKUP_DROP, QUICK_FACTS, ROAD_TIPS, SCAM_TIPS,
    SHARED_VS_PRIVATE, STANDS, TRAIN_VS_CAR, VEHICLES, VEHICLE_CARDS, WHY_US,
} from '@/data/makkah-madinah-content';

const PATH = '/services/makkah-madinah-taxi';
const TITLE = 'Makkah to Madinah Taxi | Hotel to Hotel, Fixed Price';
const DESCRIPTION = 'Book a Makkah to Madinah taxi with Ahsas Cab. One fixed price per car, hotel to hotel pickup, Abyar Ali ihram stop, pay after the ride. Reply in 5 min.';
const HERO_IMAGE = '/images/routes/makkah-madinah-route-hero.png';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Makkah to Madinah, date ___, Makkah hotel ___, Madinah hotel ___, ___ passengers, ___ bags.');

const TOC = [
    { id: 'distance', label: 'Distance and cost' },
    { id: 'vehicles', label: 'Vehicles' },
    { id: 'fares', label: 'Fares' },
    { id: 'hotel-to-hotel', label: 'Hotel to hotel' },
    { id: 'abyar-ali', label: 'Abyar Ali stop' },
    { id: 'options', label: 'Badr and airports' },
    { id: 'compare', label: 'Taxi vs train vs bus' },
    { id: 'why-us', label: 'Why us' },
    { id: 'booking', label: 'How to book' },
    { id: 'safety', label: 'Safety' },
    { id: 'faq', label: 'FAQ' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Makkah to Madinah taxi', 'taxi service from Makkah to Madinah', 'Madinah to Makkah taxi', 'Abyar Ali miqat stop', 'تاكسي مكة المدينة'],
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
                name: 'Makkah to Madinah Taxi',
                serviceType: 'Intercity taxi, hotel to hotel',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: ['Makkah', 'Madinah'].map((name) => ({ '@type': 'City', name })),
                hoursAvailable: 'Mo-Su 00:00-23:59',
            },
            faqPageSchema(MM_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function MakkahMadinahTaxiPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="Makkah to Madinah Taxi: Hotel to Hotel in One Car, Fixed Price, Abyar Ali Stop Included"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle="Makkah to Madinah taxi picks you up from your hotel lobby in Makkah and drops you at your hotel door in Madinah. You get one fixed price for the whole car, a driver who calls you the day before, and no waiting for strangers to fill the seats."
                bgImage={HERO_IMAGE}
                ctaText="Get my fixed price on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs />}
                alt="Expressway between Makkah and Madinah"
            />

            <PageToc items={TOC} />

            {/* Intro + quick facts */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                        <p className={`text-base md:text-lg ${prose}`}>
                            The drive covers about 450 km and takes 4 to 5 hours with one rest stop. Coming back, the driver stops at
                            Abyar Ali so you can put on ihram before Makkah. Ahsas Cab has run Umrah transport out of Al Jamiah, Makkah
                            since 2015, and our team speaks Arabic, Urdu and English.
                        </p>
                        <CtaBox href={WHATSAPP} button="Get my fixed price">
                            Book in one message: WhatsApp us your hotels and date and get your fixed price in under 5 minutes.
                        </CtaBox>
                        <p className="mt-4 text-sm text-slate-500">
                            Prepared by the Ahsas Cab operations team in Al Jamiah, Makkah. Fares, train times and visa rules checked on
                            3 December 2026.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Quick Facts" />
                        <DataTable caption="Quick facts for the hotel to hotel ride" headers={['Quick facts', 'Details']} rows={QUICK_FACTS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Distance and cost */}
            <Section id="distance" tone="muted">
                <SectionHeading
                    title="Taxi Service From Makkah to Madinah: Distance, Travel Time and Cost"
                    intro="A private taxi service from Makkah to Madinah covers about 450 km of expressway in 4 to 5 hours. Pilgrims on Reddit and Quora report paying SAR 400 to 600 for a private car on normal days. The rail line between the two cities runs 449 km on its main track, which gives you a fair idea of the road distance too (Pilgrim Experience Program)."
                />
                <div className="grid gap-4 md:grid-cols-2">
                    <QA q="How far is Makkah from Madinah by road?">
                        About 450 km from the Haram area to the Central Area around the Prophet&apos;s Mosque. Most of it is a wide,
                        lit expressway with petrol stations, mosques and small restaurants every hour or so. Your driver knows which
                        stations have clean washrooms and a proper prayer hall.
                    </QA>
                    <QA q="How long does the drive take?">
                        Plan on 4 hours of driving plus 20 to 40 minutes for one stop. Pilgrims who filmed the trip arrived in about 4
                        hours 20 minutes. Leave after Fajr and you reach Madinah before Dhuhr, In sha Allah, with time to rest and shower
                        before Asr.
                    </QA>
                    <QA q="Is the fare per person or per car?">
                        Per car. A family of five in a Staria pays one price, not five. Only the shared taxis at the stands charge per
                        seat, which pilgrims put at SAR 40 to 60 on normal days. The catch is the wait, which we explain further down.
                    </QA>
                    <QA q="Which way does the driver go?">
                        The car leaves Makkah heading north through Al Taneem, past Masjid Aisha, and joins the Makkah Madinah
                        expressway. After the midway rest stop, you enter Madinah from the south and reach the Central Area around
                        Masjid an Nabawi. Coming back, the same road takes you past Abyar Ali on your way out of Madinah.
                    </QA>
                </div>
            </Section>

            {/* Vehicles */}
            <Section id="vehicles">
                <SectionHeading
                    title="Choose Your Vehicle for Makkah Madina Taxi Service"
                    intro="Pick the car by people and bags, not by price alone. A tight car for 450 km is a long four hours, and children count as passengers."
                />
                <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
                    <DataTable caption="Vehicles for the drive between the two Holy Cities" headers={['Vehicle', 'Passengers', 'Large suitcases', 'Best for']} rows={VEHICLES} stickyFirstColumn />
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] bg-white shadow-lg">
                        <Image src="/images/fleet/staria.png" alt="Hyundai Staria for the Makkah to Madinah trip" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-contain p-6" />
                    </div>
                </div>
                <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {VEHICLE_CARDS.map((c) => (
                        <Card key={c.title}>
                            <SubHeading>{c.title}</SubHeading>
                            <p className={prose}>{c.text}</p>
                            <Link href={c.href} className={`mt-3 inline-block ${link}`}>See this vehicle</Link>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Fixed Fares and What Changes the Price"
                    intro="Your fare is fixed per car before you travel and sent to you in writing on WhatsApp. The table shows what the market charges on this route, so you can compare any quote you get."
                />
                <DataTable caption="Makkah to Madinah market fares and our fixed fare" headers={['Vehicle', 'Market range, one way (SAR)', 'Our fixed fare']} rows={FARES} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Market ranges come from five competitor price pages and pilgrim reports checked in December 2026.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="What is included in the fare?">
                        Fuel, the driver, waiting time at your hotel, one rest stop for prayer and tea, and loading your bags. Going to
                        Makkah, the Abyar Ali stop for ihram is included too. There is no prepayment and no charge if you cancel.
                    </QA>
                    <QA q="Why do prices rise in Ramadan, December and Hajj season?">
                        Demand jumps and street drivers raise prices. Vloggers at the Makkah stands report shared seats going from about
                        SAR 50 to 60 or 70 in the first ten days of Ramadan, around 80 in the middle ten, and up to 100 in the last ten
                        nights. Ramadan 1448 is expected to run from about 8 February to 8 March 2027, so book your Madinah trip early if
                        you plan to be there for the last ten nights; see our{' '}
                        <Link href="/services/ramadan-transport" className={link}>Ramadan transport</Link> plan. Your written price stays as agreed.
                    </QA>
                    <QA q="Are there hidden surcharges?">
                        Not with us. Before you sit in any car, ask the driver to confirm the total, the stop and the drop point. Quora
                        answers about this route warn of extras added at the end, such as waiting fees or a charge for a second drop.
                    </QA>
                    <QA q="Does a round trip cost less?">
                        Pilgrims report SAR 600 to 800 for Makkah to Madinah and back. If you also need Madinah to Makkah or a ride to
                        Jeddah airport later, book both trips together and we plan the driver and car for both.
                    </QA>
                </div>
                <div className="mt-10">
                    <SubHeading>Taxi or Train: What Does Each Group Really Pay?</SubHeading>
                    <p className={`mb-4 ${prose}`}>
                        The train is priced per seat, so the bigger your group, the better a single car looks. The table uses economy
                        train seats at about SAR 145 to 190, depending on the date, and the market car ranges above.
                    </p>
                    <DataTable caption="Train versus private car cost by group size" headers={['Group size', 'Train seats only (SAR)', 'Plus on the train', 'One private car (SAR)']} rows={TRAIN_VS_CAR} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        Children get 50% off economy train seats (KSA Expats), which narrows the gap for families with young kids. From 4
                        people up, one car usually costs less than the train once station rides are added.
                    </p>
                </div>
                <CtaBox href={WHATSAPP} button="Get your fixed price on WhatsApp">
                    One price for the whole car, in writing, before you travel.
                </CtaBox>
            </Section>

            {/* Hotel to hotel */}
            <Section id="hotel-to-hotel">
                <SectionHeading
                    title="From Your Makkah Hotel Lobby to Your Madinah Hotel Door"
                    intro="A booked car starts at your lobby and ends at your hotel entrance in Madinah. A shared taxi starts at a street stand and ends at another stand, so you still drag bags and look for a second ride."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Where Do Shared Taxis Wait in Makkah?</SubHeading>
                        <p className={`mb-4 ${prose}`}>Pilgrims who filmed the stands list these spots:</p>
                        <CheckList items={STANDS} />
                        <p className={`mt-4 ${prose}`}>The cars stop in Madinah at the stand beside Masjid Bilal, not at your hotel.</p>
                    </div>
                    <div>
                        <SubHeading>Shared Taxi or Private Car?</SubHeading>
                        <DataTable caption="Shared taxi versus private car" headers={['Point', 'Shared taxi at the stand', 'Private car from Ahsas Cab']} rows={SHARED_VS_PRIVATE} stickyFirstColumn />
                    </div>
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="What does the drive look like?">
                        The driver calls you before reaching your hotel, loads the bags and leaves after Fajr while the roads are quiet.
                        Around Dhuhr time you stop at a highway petrol station with a mosque, a restaurant serving biryani and karak style
                        tea, and clean washrooms. After the stop it is about two more hours to Madinah. As you enter Madinah, the driver
                        heads to your hotel in the Central Area, on King Fahd Road, near Quba or wherever you stay. You reach your room in
                        time for Asr and your first salam at the Rawdah, In sha Allah.
                    </QA>
                    <QA q="Do I need to book ahead, or will my hotel arrange a car?">
                        Book ahead. Few Makkah hotels run a shuttle to Madinah, and hotel desk cars often cost more. Booking a day early
                        means you get the driver&apos;s name, car and number the evening before. For rides inside one city, see our{' '}
                        <Link href="/services/hotel-transfers" className={link}>Makkah &amp; Madinah hotel transfer</Link> page.
                    </QA>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Where Do We Pick Up and Drop Off?</SubHeading>
                        <DataTable caption="Makkah pickup areas and Madinah drop areas" headers={['Makkah pickup areas', 'Madinah drop areas']} rows={PICKUP_DROP} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            If your hotel sits in a lane cars cannot enter, the driver meets you at the nearest gate and helps carry your
                            bags.
                        </p>
                    </div>
                    <div>
                        <SubHeading>A Few Arabic Words for the Road</SubHeading>
                        <DataTable
                            caption="Arabic words for the road"
                            headers={['Say this', 'Arabic', 'Meaning']}
                            rows={ARABIC_WORDS.map(([say, ar, mean]) => [say, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, mean])}
                            stickyFirstColumn
                        />
                        <p className={`mt-4 ${prose}`}>With our drivers you can also just speak Urdu or English.</p>
                    </div>
                </div>
            </Section>

            {/* Abyar Ali */}
            <Section id="abyar-ali" tone="muted">
                <SectionHeading
                    title="Taxi Service From Madinah to Makkah With an Ihram Stop at Abyar Ali"
                    intro="Our taxi service from Madinah to Makkah stops at Miqat Dhul Hulayfah, known locally as Abyar Ali, so you can enter ihram before the long drive south. The Pilgrim Experience Program places the Abyar Ali mosque about 14 km from the Prophet's Mosque, and Saudipedia notes it is the miqat for people coming from Madinah."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>How Does the Miqat Stop Work?</SubHeading>
                        <NumberedList items={MIQAT_STEPS} />
                        <p className={`mt-4 ${prose}`}>
                            You can also wear ihram at your Madinah hotel and make the intention at Abyar Ali. Either way, tell us when
                            you book so the driver plans the stop.
                        </p>
                    </div>
                    <QA q="How do I book a taxi from Madinah to Makkah?">
                        Send your Madinah hotel, pickup time, passenger count, bag count and Makkah hotel on WhatsApp. You get a fixed
                        price for the car with the Abyar Ali stop included. The driver details reach you the day before.
                    </QA>
                </div>
            </Section>

            {/* Options */}
            <Section id="options">
                <SectionHeading
                    title="Optional Routes: Badr, Airports and Same Day Trips"
                    intro="The car is yours for the day, so you can add a stop or change the end point when you book."
                />
                <div className="grid gap-4 md:grid-cols-2">
                    <QA q="Can I visit Badr on the way?">
                        Yes. Saudipedia places the Badr battle site about 150 km southwest of Madinah. Families stop at Masjid Al Areesh,
                        the battlefield and the cemetery of the 14 martyrs. The detour adds a few hours, so ask for it when you book and
                        leave Makkah early.
                    </QA>
                    <QA q="Can I go from Makkah straight to Madinah airport?">
                        Yes. The driver can drop you at Prince Mohammad bin Abdulaziz Airport instead of your hotel. Share your flight
                        time and we set a pickup that leaves room for traffic and check in.
                    </QA>
                    <QA q="Can I go from Madinah to Jeddah airport?">
                        Yes. If your flight home leaves from Jeddah, the car takes you from your Madinah hotel to King Abdulaziz
                        International Airport. Pilgrims who are not doing another Umrah often pick this over going back through Makkah.
                    </QA>
                    <QA q="Can I do Makkah to Madinah and back in one day?">
                        It is possible but tiring, with 8 to 10 hours in the car. Most pilgrims stay at least one night in Madinah. If you
                        must return the same day, book a car with a waiting time agreed in advance.
                    </QA>
                </div>
                <p className={`mt-6 ${prose}`}>
                    Going further, to Riyadh, Taif or AlUla? See our <Link href="/services/intercity-transfer" className={link}>intercity travel</Link> page.
                </p>
            </Section>

            {/* Compare */}
            <Section id="compare" tone="muted">
                <SectionHeading
                    title="Taxi vs Haramain Train vs Bus"
                    intro="The train is fastest on the rails, the bus is cheapest per seat, and a taxi is the only option that runs hotel to hotel. For families of three or more with luggage, the taxi often costs the same or less once you add station rides."
                />
                <DataTable caption="Private taxi, Haramain train and bus compared" headers={['Point', 'Private taxi', 'Haramain train', 'Bus']} rows={MODES} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Sources: PEP for train time, Gulf News for luggage rules and station locations, Rome2Rio for train and bus fares, December 2026.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="Is the train or a taxi better for a family?">
                        A family of five on the train pays five economy seats, plus a taxi to Al Rusaifah station in Makkah and another
                        from the Madinah station. One pilgrim on Reddit paid SAR 100 just for the Makkah station ride. One Staria from
                        hotel to hotel usually lands in the same range, without the platforms and bag checks.
                    </QA>
                    <QA q="What are the train luggage rules?">
                        Each passenger may take one large suitcase up to 25 kg and 65 by 55 by 35 cm, plus one hand bag. Pilgrims with
                        extra bags or Zamzam cartons often find a car easier.
                    </QA>
                    <QA q="What is the cheapest way to travel?">
                        The regular bus. It takes 6 hours or more and ends at the bus station, not your hotel. Shared taxis cost SAR 40
                        to 60 a seat but leave only when full. As one vlogger put it, choose by your budget and how long you can wait.
                    </QA>
                </div>
            </Section>

            {/* Why us */}
            <Section id="why-us">
                <SectionHeading
                    title="Why Pilgrims Choose Our Makkah to Madinah Taxi Services"
                    intro="Pilgrims pick us because they know the price, the car and the driver before they leave the hotel."
                />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <CheckList
                            items={[
                                ...WHY_US,
                                `Drivers who know both cities. ${DRIVERS.slice(0, -1).join(', ')} and ${DRIVERS[DRIVERS.length - 1]} speak Urdu and Arabic and know the hotel drop points around both Harams.`,
                            ]}
                        />
                        <div className="mt-6 space-y-4">
                            <QA q="Is Uber or Careem good for this trip?">
                                Both work well inside Makkah and Madinah. For a 450 km trip, pilgrims on Reddit report long waits,
                                cancelled bookings and quotes around SAR 600 to 700. A booked car with a confirmed driver is easier to
                                plan around.
                            </QA>
                            <QA q="How do I pick a reliable Umrah taxi company?">
                                Look for four things: a real office address, a Google listing with reviews, a fixed price in writing,
                                and the driver&apos;s details before pickup. Skip anyone who gives a price only once you are standing at
                                the car.
                            </QA>
                        </div>
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>Ahsas Cab at a Glance</SubHeading>
                            <DataTable
                                caption="Ahsas Cab at a glance"
                                headers={['Trust point', 'Details']}
                                rows={[...AT_A_GLANCE, ['Trip check', <Link key="t" href="/track-booking" className={link}>Booking reference in the guest portal</Link>]]}
                                stickyFirstColumn
                            />
                        </div>
                        <div>
                            <SubHeading>Tips From Our Team for the 450 km Drive</SubHeading>
                            <CheckList items={ROAD_TIPS} />
                        </div>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>What Pilgrims Say</SubHeading>
                    <p className={`mb-4 ${prose}`}>Rated {GOOGLE_RATING.score} out of 5 from {GOOGLE_RATING.count} Google reviews.</p>
                    <ReviewCards />
                </div>
            </Section>

            {/* Nusuk */}
            <Section tone="muted">
                <SectionHeading
                    title="Booked for Your Visa: Nusuk Ready"
                    intro="Saudi Arabia now links Umrah visas to confirmed hotel and ground transport bookings logged in Nusuk, a rule widely called “no booking, no visa” (Wego). Inter city travel such as Makkah to Madinah is part of that transport record."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>What This Means for You</SubHeading>
                        <CheckList
                            items={[
                                'Book your intercity car before you apply, and keep the confirmation with your hotel bookings.',
                                'Officials at Jeddah and Madinah airports may check that you have licensed transport (Business Today).',
                                'For the 1448 season, the last Umrah visa is due to be issued on 9 March 2027, with last entry on 23 March 2027 and departure by 7 April 2027.',
                            ]}
                        />
                    </div>
                    <QA q="Why is a taxi asking for my passport or visa copy?">
                        A licensed company may need your name and visa details to log the trip. Share ID only with a company you can
                        verify by its office address and licence. Never send passport scans to a random WhatsApp number from a Facebook
                        group.
                    </QA>
                </div>
            </Section>

            {/* Booking */}
            <Section id="booking">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="How to Book in 4 Steps" intro="Booking takes one WhatsApp chat, and most replies come within 5 minutes." />
                        <NumberedList
                            items={[
                                `Send your details. Message ${BUSINESS_PHONE.display} with your Makkah hotel, Madinah hotel, date, pickup time, passengers and bag count.`,
                                'Get your fixed price. We reply with the right car and one price for the whole trip.',
                                <span key="s3">
                                    Receive driver details. The evening before, you get the driver&apos;s name, car, plate and phone number. Your
                                    booking reference also works in our <Link href="/track-booking" className={link}>guest portal</Link> to check the trip.
                                </span>,
                                'Ride and pay. The driver calls from your lobby. Pay cash or card when you arrive in Madinah.',
                            ]}
                        />
                        <p className={`mt-4 ${prose}`}>Need to change the time or cancel? Message us on WhatsApp. There is no charge.</p>
                    </div>
                    <div className="flex flex-col justify-center gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                        <p className="font-playfair text-2xl font-bold text-white">Copy this into WhatsApp</p>
                        <p className="rounded-[15px] bg-white/10 p-4 text-sm leading-relaxed">
                            Assalamu alaikum, Makkah to Madinah, date ___, Makkah hotel ___, Madinah hotel ___, ___ passengers, ___ bags.
                        </p>
                        <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                        <CallButton />
                    </div>
                </div>
            </Section>

            {/* Families */}
            <Section tone="muted">
                <SectionHeading
                    title="Families, Elders and Groups"
                    intro="One car keeps the whole family together, which matters most for parents, grandparents and small children on a long road."
                />
                <div className="grid gap-4 md:grid-cols-2">
                    <QA q="Is a taxi comfortable for elderly parents or wheelchair users?">
                        Yes. The driver collects them at the lobby, folds the wheelchair into the boot and stops whenever they need a
                        break. Vloggers who use the street stands pick spots &quot;easy for older people&quot; because the walk to the cars
                        is hard. With a booked car there is no walk at all.
                    </QA>
                    <QA q="Can I travel with babies and young children?">
                        Yes. Tell us the ages when you book. Children count as passengers, so a family of 3 adults and 2 children goes in
                        a Staria, not a Camry. Bring your own car seat if your child uses one, and the driver will fit it.
                    </QA>
                    <QA q="What about Umrah groups?">
                        Group leaders book a Hiace for up to 11 people or a Coaster for 17 to 21. Everyone leaves the same hotel at the
                        same time and arrives together, with one fare to split.
                    </QA>
                    <QA q="Can women travel alone with your drivers?">
                        Yes. Sisters travelling alone or in small groups share their trip details with family through the driver
                        information we send the day before. You can also share your booking reference so family can check the trip
                        status.
                    </QA>
                </div>
            </Section>

            {/* Safety */}
            <Section id="safety">
                <SectionHeading
                    title="Trust and Safety"
                    intro="Use licensed transport only. In one week of March 2025, Transport General Authority teams logged 13,000 transport violations in Makkah and Madinah, mostly unlicensed vehicles and unauthorised drivers (Saudi Gazette). Unlicensed passenger transport carries a fine of SR5,000 (Saudi Gazette)."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>How Do I Avoid Taxi Scams in Makkah and Madinah?</SubHeading>
                        <CheckList items={SCAM_TIPS} />
                    </div>
                    <div className="space-y-4">
                        <QA q="Are WhatsApp group drivers safe?">
                            Private cars offered in Facebook and WhatsApp groups often carry no passenger licence. If anything goes wrong
                            on a 450 km road, you may have no receipt, no company and nobody to call.
                        </QA>
                        <QA q="How do I report a driver or get help?">
                            Call the Pilgrim Care line on 1966. It runs 24 hours a day in 11 languages. Keep the plate number and a photo
                            of the car. With us, you can also call our office directly using the number in your booking.
                        </QA>
                        <QA q="What if I leave something in the car?">
                            Message us with your booking reference. We contact your driver straight away and arrange the return to your
                            hotel. With a street taxi, pilgrims say WhatsApp groups and a photo of the car are often the only way back.
                        </QA>
                    </div>
                </div>
            </Section>

            {/* Other routes */}
            <Section tone="muted">
                <SectionHeading
                    title="Taxi Service in Makkah and Madina: Our Other Routes"
                    intro="The same drivers, cars and fixed price rules cover every leg of your Umrah."
                />
                <DataTable
                    caption="Other Ahsas Cab routes"
                    headers={['Route', 'What it covers']}
                    rows={OTHER_ROUTES.map((r) => [<Link key={r.href} href={r.href} className={link}>{r.label}</Link>, r.text])}
                    stickyFirstColumn
                />
                <p className={`mt-4 ${prose}`}>
                    Also see our <Link href="/services/airport-transfers" className={link}>airport transfers Jeddah</Link> guide,{' '}
                    <Link href="/services/vip-transport" className={link}>VIP transport</Link> and all our{' '}
                    <Link href="/" className={link}>taxi services in Makkah</Link>.
                </p>
            </Section>

            {/* FAQ */}
            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={MM_FAQS} />
            </Section>

            {/* Final CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Book Your Makkah to Madinah Taxi Today"
                    intro={`Send your hotels, date and passenger count on WhatsApp or call ${BUSINESS_PHONE.display}. You get one fixed price per car, driver details the day before, and payment after the ride. May Allah accept your Umrah and grant you a safe journey to the city of the Prophet.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">Message us on WhatsApp now</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
                <p className="mt-6 text-sm text-slate-300">
                    Ahsas Cab (<span lang="ar" dir="rtl">إحساس الرحلات</span>) · {BUSINESS_ADDRESS_LINE} · Office 9 am to 10 pm, WhatsApp
                    support 24/7 · {BUSINESS_EMAIL}
                </p>
            </Section>
        </main>
    );
}
