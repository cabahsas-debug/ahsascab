import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Hero from '@/components/common/Hero';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CallButton, CtaBox, FaqList, NumberedList, PageToc, ReviewCards, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import { DRIVERS, GOOGLE_RATING } from '@/data/home-content';
import {
    AIRPORT_FROM, AT_A_GLANCE, BOOK_STEPS, FAMILY_BUDGET, FAMILY_POINTS, FLEET, HOURLY_FROM, KEY_DATES, KEY_FACTS, MADINAH_DROPS,
    MAKKAH_DROPS, MODE_COMPARE, NIGHT_27_PLAN, ODD_NIGHT_STEPS, PRAYER_PLANNER, PROMISES, RAMADAN_FAQS, ROUTES, ROUTE_HEADERS,
    SERVICES, STARIA_AIRPORT, TRIP_PICKER, TRUST_QA, WORDS,
} from '@/data/ramadan-content';

const PATH = '/services/ramadan-transport';
const TITLE = 'Ramadan Transport Makkah & Madinah | Fixed Price Cars';
const DESCRIPTION = 'Book Ramadan transport in Makkah, Madinah and Jeddah. Fixed price per car from SAR 200, iftar timed pickups, Umrah drop offs and no prepayment.';
const HERO_IMAGE = '/images/hero/ramadan-transport-hero.png';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum. Ramadan booking: people: , bags: . Arriving KAIA date: , flight: . Hotel in Makkah: . Makkah to Madinah on: . Please send price.');

const TOC = [
    { id: 'dates', label: 'Key dates' },
    { id: 'roads', label: 'Roads and drop points' },
    { id: 'prices', label: 'Routes and prices' },
    { id: 'timing', label: 'Prayer time planner' },
    { id: 'family', label: 'Families' },
    { id: 'compare', label: 'Car vs bus vs train' },
    { id: 'last-ten', label: 'Last ten nights' },
    { id: 'fleet', label: 'Fleet' },
    { id: 'cost', label: 'Cost' },
    { id: 'booking', label: 'How to book' },
    { id: 'faq', label: 'FAQ' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

/** A short question and answer shown inline under a section. */
function QA({ q, children }: { q: string; children: React.ReactNode }) {
    return (
        <div className="rounded-[15px] bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="mb-1 font-bold text-secondary">{q}</p>
            <p className={prose}>{children}</p>
        </div>
    );
}

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: [
            'Ramadan transport', 'Ramadan Umrah transport', 'Ramadan taxi Makkah', 'last ten nights transport Makkah',
            'Makkah to Madinah Ramadan', 'Ramadan 2027 Umrah', 'مواصلات رمضان مكة', 'نقل المعتمرين رمضان',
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
                name: 'Ramadan Transport in Makkah, Madinah and Jeddah',
                serviceType: 'Ramadan Umrah transport',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: ['Makkah', 'Madinah', 'Jeddah', 'Taif'].map((name) => ({ '@type': 'City', name })),
                hoursAvailable: 'Mo-Su 00:00-23:59',
                offers: { '@type': 'Offer', priceCurrency: 'SAR', price: AIRPORT_FROM, description: 'Jeddah airport to Makkah hotel, Toyota Camry, per car' },
            },
            faqPageSchema(RAMADAN_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function RamadanTransportPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="Ramadan Transport in Makkah, Madinah and Jeddah: Fixed Prices and Prayer Timed Pickups"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle={
                    <>
                        <span className="mb-3 block text-sm text-slate-300">1 December 2026 · By Mohammad Tofeeque</span>
                        Ramadan Kareem. We drive Umrah pilgrims and their families between Jeddah airport, Makkah and Madinah all
                        month, with the price fixed in writing before you land and pickups planned around iftar, Taraweeh and
                        suhoor. Our cars carry water and dates for iftar on the road, and the price you agree on the 1st of Ramadan
                        is the price you pay on the 27th night.
                    </>
                }
                bgImage={HERO_IMAGE}
                ctaText="Get my Ramadan quote on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs />}
                alt="Masjid al Haram in Makkah at night during Ramadan"
            />

            <PageToc items={TOC} />

            {/* Quick answer + key facts */}
            <Section>
                <div className="mb-10 rounded-[15px] border-l-4 border-primary bg-amber-50 p-6">
                    <p className="mb-2 text-sm font-bold uppercase tracking-widest text-amber-800">Quick answer</p>
                    <p className={prose}>
                        Ramadan transport is a private car or van with a licensed driver that takes you from the airport to your
                        hotel, from your hotel to the closest open drop point near the Haram, and between Makkah and Madinah. Book
                        at least 4 to 6 weeks ahead for the last ten nights. In Ramadan 2026, the Grand Mosque received a record
                        904,000 Umrah pilgrims in a single day, so cars sell out fast.
                    </p>
                </div>
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Key Facts" />
                        <DataTable caption="Ahsas Cab Ramadan key facts" headers={['Key facts', 'Details']} rows={KEY_FACTS} stickyFirstColumn />
                    </div>
                    <div>
                        <SectionHeading title="Which Ramadan Trip Do You Need?" />
                        <DataTable
                            caption="Pick the Ramadan trip you need"
                            stickyFirstColumn
                            headers={['If you are...', 'Book this', 'Go to']}
                            rows={TRIP_PICKER.map(([who, what, label, href]) => [who, what, <Link key={href} href={href} className={link}>{label}</Link>])}
                        />
                    </div>
                </div>
            </Section>

            {/* Key dates */}
            <Section id="dates" tone="muted">
                <SectionHeading
                    title="Ramadan 2026 & 2027 Umrah Transport: Key Dates"
                    intro="Ramadan 1448 is expected to start on Monday, 8 February 2027, with Eid al Fitr on Tuesday, 9 March, according to the Umm al Qura calendar. The Saudi moon sighting can move this by one day, and Taraweeh in the Haram, the last ten nights and Eid all follow the Saudi announcement, not your home mosque."
                />
                <DataTable caption="Expected Ramadan 2027 dates and what they mean for transport" headers={['Date (expected)', 'What happens', 'What it means for your car']} rows={KEY_DATES} stickyFirstColumn />
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <QA q="When does Ramadan 2027 start in Saudi Arabia?">
                        Around 8 February 2027, if the moon is seen on the evening of 7 February. If it shifts, tell us and we move
                        your pickup by a day at no charge.
                    </QA>
                    <QA q="When are the last ten nights in Ramadan 2027?">
                        They are expected from about 27 February to 8 March 2027. The odd nights are the 21st, 23rd, 25th, 27th and
                        29th. These are the nights families ask us for most, so we fill them first.
                    </QA>
                </div>
            </Section>

            {/* Roads */}
            <Section id="roads">
                <SectionHeading
                    title="What Changes on the Roads During Ramadan"
                    intro="In Ramadan, Makkah wakes up at night. Traffic builds from Asr, peaks in the last hour before Maghrib as everyone heads home or to the Haram for iftar, then rises again after Isha and Taraweeh until suhoor. In the first ten days of Ramadan 2025 alone, more than 3.7 million vehicles crossed the roads leading to Makkah."
                />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    The central area also works differently. Around prayer times, the streets near the Masjid al Haram become
                    pedestrian routes and cars are kept out for long periods. That is why no honest driver promises &quot;door to
                    the Haram&quot; in Ramadan. We drop you at the closest point the traffic police leave open, and we tell you the
                    real walking time before you travel.
                </p>
                <SubHeading>Drop Points in Makkah</SubHeading>
                <DataTable caption="Makkah drop points and walking times in Ramadan" headers={['Drop point in Makkah', 'How you reach the Haram', 'Honest time']} rows={MAKKAH_DROPS} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Times are our drivers&apos; estimates at a normal walking pace. Crowds on the 27th night can double them.</p>

                <div className="mt-10">
                    <SubHeading>Drop Points in Madinah</SubHeading>
                    <p className={`mb-4 ${prose}`}>
                        In Madinah, the roads around Masjid an Nabawi are calmer than Makkah, but the central area (al Markaziyah)
                        still closes to cars at prayer times.
                    </p>
                    <DataTable caption="Madinah drop points and walking times" headers={['Drop point in Madinah', 'Close to', 'Honest time to the mosque']} rows={MADINAH_DROPS} stickyFirstColumn />
                    <p className="mt-3 text-sm text-slate-500">Madinah times are our drivers&apos; estimates at a normal walking pace.</p>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="Why are Saudi streets quiet in the day and busy at night in Ramadan?">
                        Most people stay up for Taraweeh and suhoor, so mornings are calm and offices open late. The real rush is
                        the hour before iftar and the hours after Taraweeh. We plan every pickup around those two peaks.
                    </QA>
                    <QA q="Can cars drive right up to the Haram in Ramadan?">
                        Not at peak times. Saudi authorities ask visitors to use buses, taxis and the Haramain train because private
                        cars face limits in the central zone. Your driver drops you at the closest open point.
                    </QA>
                    <QA q="Do drivers stop working at prayer times?">
                        Ours don&apos;t leave you stranded. We time the trip so you reach the Haram before the prayer, and on the
                        highway the driver stops at a mosque for Maghrib and Isha.
                    </QA>
                </div>
            </Section>

            {/* Prices */}
            <Section id="prices" tone="muted">
                <SectionHeading
                    title="Ramadan Umrah Transport: Routes and Fixed Prices"
                    intro="Every price below is per car, fixed in writing on WhatsApp, and includes fuel, tolls, parking, airport waiting time and a stop for prayer or iftar. It does not go up for the last ten nights."
                />
                <DataTable caption="Ramadan routes and fixed prices per car" headers={ROUTE_HEADERS} rows={ROUTES} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>
                    If your route is not listed, such as Riyadh, Dammam or Yanbu to Makkah, send it on WhatsApp and we quote it in
                    under 5 minutes; distances are on our <Link href="/services/intercity-transfer" className={link}>intercity travel</Link> page.
                    Need the full route guide? See our <Link href="/routes/makkah-to-madinah-taxi" className={link}>Makkah to Madinah taxi</Link>{' '}
                    and <Link href="/routes/jeddah-airport-to-makkah" className={link}>Jeddah airport to Makkah</Link> pages for pickup
                    points and ihram stops, and our <Link href="/services/airport-transfers" className={link}>airport transfers Jeddah</Link>{' '}
                    guide for terminal maps.
                </p>
                <CtaBox href={WHATSAPP} button="Lock this price on WhatsApp">
                    Reply in under 5 minutes · No prepayment. Ask for our full rate list and you get every route and car in one
                    message.
                </CtaBox>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="How much is a taxi from Makkah to Madinah in Ramadan?">
                        Street taxi fares often double near the last ten nights. With us, a car from Makkah to Madinah is one fixed
                        price for the whole car, sent to you in writing before the trip, and that price stays the same on the 27th
                        night.
                    </QA>
                    <QA q="Is 2,200 SAR enough for 5 days of transport in Makkah for 3 people?">
                        For transport alone, usually yes. The Jeddah airport pickup in a Camry is SAR {AIRPORT_FROM}, and hourly hire
                        for Ziyarah and Haram drop offs starts at SAR {HOURLY_FROM}, so three people can cover five days with room to
                        spare. Hotel and food are extra.
                    </QA>
                    <QA q="How much does Ramadan transport cost per day?">
                        Hourly hire with a driver in Makkah starts from SAR {HOURLY_FROM}. Most families don&apos;t need a whole day,
                        so we price each trip on its own: airport, Haram, Ziyarah or intercity.
                    </QA>
                </div>
            </Section>

            {/* Prayer time planner */}
            <Section id="timing">
                <SectionHeading
                    title="Best Times to Travel in Ramadan: A Prayer Time Pickup Planner"
                    intro="The best time for a long trip in Ramadan is right after Fajr, and the worst is the last hour before Maghrib. We build your schedule around the five prayers, Taraweeh and suhoor, using the official Umm al Qura times for that day."
                />
                <DataTable caption="Ramadan prayer time pickup planner" headers={['Time of day', 'Roads', 'Best for', 'Our advice']} rows={PRAYER_PLANNER} stickyFirstColumn />
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="What is the best time to travel between cities in Ramadan?">
                        Leave after Fajr while the roads are empty and you still have energy, or after Taraweeh if you prefer night
                        travel. Avoid the last hour before Maghrib.
                    </QA>
                    <QA q="Can I break my fast while travelling between Makkah and Madinah?">
                        Most scholars allow a traveller to break the fast on a trip of about 80 km or more and make up the day later.
                        Makkah to Madinah is about 450 km, so it counts. Ask a scholar you trust if you are unsure.
                    </QA>
                    <QA q="Can I eat inside the car during the day in Ramadan?">
                        If you are a traveller who isn&apos;t fasting, you can eat quietly inside the car. Eating in public view
                        during fasting hours isn&apos;t allowed in Saudi Arabia, so stay discreet at petrol stations and rest stops.
                    </QA>
                    <QA q="When do I break my fast on a flight to Jeddah?">
                        At sunset where the plane is, not at your home time, so ask the cabin crew. If you land near iftar, your
                        driver meets you at arrivals with water and dates.
                    </QA>
                </div>
            </Section>

            {/* Family */}
            <Section id="family" tone="muted">
                <SectionHeading
                    title="Ramadan Umrah With Family: Cars, Seats and Care for Elders"
                    intro="Families need two things in Ramadan: enough space for everyone and their bags, and the shortest possible walk to the Haram. We match the car to your group and pick the drop point that is closest to your hotel and easiest for your elders."
                />
                <div className="max-w-3xl">
                    <CheckList items={FAMILY_POINTS} />
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <QA q="Car or van: what's best for a family in Ramadan?">
                        A sedan suits up to 4 people with medium bags. A family of 5 to 7, or anyone with large suitcases and Zamzam
                        cans, needs a Hyundai Staria, Starex or GMC Yukon. Groups of 8 to 11 take a Hiace, and 12 to 21 take a Coaster.
                    </QA>
                    <QA q="Is Umrah in Ramadan doable with elderly parents or small children?">
                        Yes, if you plan the walking. Pick a hotel close to an open drop point, travel outside peak hours, and bring
                        or book a wheelchair. Many families do tawaf after Fajr when the mataf is lighter.
                    </QA>
                    <QA q="What help is there for elderly pilgrims at the Grand Mosque?">
                        The General Authority for the Care of the Two Holy Mosques offers wheelchairs and electric carts for tawaf
                        and sa&apos;i. Book them through the official Haram channels on arrival. We drop you at the closest point the
                        police allow and help with the chair.
                    </QA>
                </div>
            </Section>

            {/* Compare */}
            <Section id="compare">
                <SectionHeading
                    title="Private Car vs Shared Bus vs Haramain Train"
                    intro="The train is fastest, the shuttle bus is cheapest, and a private car is the only one that goes door to door with your bags. In Ramadan 2026 the Haramain High Speed Railway ran more than 3,662 trips with 1.7 million seats, and its Makkah station is in Rusaifah, not at the Haram. In Makkah, shuttle buses moved more than 31 million people in the first third of the month alone."
                />
                <DataTable caption="Private car, shuttle bus and Haramain train in Ramadan" headers={['', 'Private car (us)', 'Haram shuttle or Makkah Bus', 'Haramain train']} rows={MODE_COMPARE} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Many of our guests combine them: the train between the cities, and our car from the airport to the hotel and
                    from the station to the Haram area with our{' '}
                    <Link href="/services/hotel-transfers" className={link}>hotel transfers</Link>.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="Is a taxi the best way to travel between Makkah and Madinah in Ramadan?">
                        For families with bags, yes. The train is faster, but you still need a car to and from Rusaifah and the
                        Madinah station, and seats sell out in the last ten nights.
                    </QA>
                    <QA q="Can I plan Umrah in Ramadan without a travel agency?">
                        Yes. Many pilgrims book the visa, the Nusuk permit, the hotel and transport on their own. The hardest part
                        is transport at peak hours, so book your airport and intercity car early with a licensed company.
                    </QA>
                </div>
            </Section>

            {/* Last ten nights */}
            <Section id="last-ten" tone="muted">
                <SectionHeading
                    title="The Last Ten Nights: Odd Night Pickups and the Eid Rush"
                    intro="The last ten nights are the hardest time of the year to find a car in Makkah, and the most important time not to be stuck in one. Between the 1st and 20th of Ramadan 2026, the Grand Mosque already received 15.6 million Umrah pilgrims, and the crowd grows after that. The Makkah municipality opened five parking sites for more than 42,000 vehicles to cope."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>How We Plan the Odd Nights (21, 23, 25, 27 and 29)</SubHeading>
                        <NumberedList items={ODD_NIGHT_STEPS} />
                    </div>
                    <div>
                        <SubHeading>A Real 27th Night Plan for a Family Staying in Al Aziziyah</SubHeading>
                        <DataTable caption="27th night plan for a family in Al Aziziyah" headers={['Time', 'What happens']} rows={NIGHT_27_PLAN} stickyFirstColumn />
                        <p className="mt-3 text-sm text-slate-500">
                            Prayer times are approximate for early March in Makkah. We confirm them from the Umm al Qura calendar the
                            day before.
                        </p>
                    </div>
                </div>
                <p className={`mt-6 max-w-3xl ${prose}`}>
                    Some families split the ten nights between Makkah and Madinah. If you do, travel on an even day after Fajr, and
                    we will have you at your Madinah hotel before Asr.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="Why is transport so hard to find in the last ten nights?">
                        Makkah gets its biggest crowds of the year, so cars, hotels and train seats run out. The Haramain train went
                        above 140 trips a day to keep up with demand. Book these nights 4 to 6 weeks ahead.
                    </QA>
                    <QA q="Is transport busy on Eid day?">
                        Very. Pilgrims leave Makkah and Madinah at the same time after Eid prayer. Book your Eid departure early, and
                        plan to leave after Dhuhr when the first wave has cleared.
                    </QA>
                </div>
                <CtaBox href={WHATSAPP} button="Reserve my last ten nights car">
                    Odd night slots are limited each year. Send your dates and lock your car now.
                </CtaBox>
            </Section>

            {/* Fleet */}
            <Section id="fleet">
                <SectionHeading
                    title="Our Ramadan Fleet"
                    intro="Every car is air conditioned, cleaned between trips and checked before each intercity run. You get the driver's name and phone on WhatsApp, and after you land the driver calls you and meets you at arrivals. Prices below are for Jeddah airport to a Makkah hotel, the route most Ramadan guests start with."
                />
                <DataTable
                    caption="Ramadan fleet with seats and Jeddah airport to Makkah price"
                    stickyFirstColumn
                    headers={['Car', 'Seats', 'Best for', 'Jeddah airport to Makkah']}
                    rows={FLEET.map(([car, seats, best, price, href]) => [<Link key={href} href={href} className="hover:text-amber-700 hover:underline underline-offset-4">{car}</Link>, seats, best, price])}
                />
                <p className={`mt-4 ${prose}`}>
                    Luggage space is matched to what you bring: tell us your number of suitcases and Zamzam cans, and we send the
                    right car. Each car carries water, dates for iftar, tissues and a phone charger. Our team speaks Arabic, Urdu
                    and English, so you can explain your plan in your own language. When you arrive in ihram, the driver drops you
                    near the Haram and helps carry your bags to the hotel.
                </p>
            </Section>

            {/* Promise */}
            <Section tone="muted">
                <SectionHeading
                    title="Our Ramadan Promise"
                    intro="We make five promises, and each one fixes a problem pilgrims tell us they faced with someone else."
                />
                <DataTable caption="Our Ramadan promises" headers={['What goes wrong elsewhere', 'What we do']} rows={PROMISES} stickyFirstColumn />
                <div className="mt-6 max-w-3xl">
                    <QA q="Will the driver change the price on the way?">
                        No. Your price is fixed for traffic, prayer stops and waiting time, including on the 27th night. The only
                        extra is a stop you add yourself, and we tell you its cost before you go.
                    </QA>
                </div>
            </Section>

            {/* Cost */}
            <Section id="cost">
                <SectionHeading
                    title="How Much Does Ramadan Transport Cost?"
                    intro={`For a family of five, a Ramadan trip by private car is priced per car, not per person, starting at SAR ${STARIA_AIRPORT} for the Jeddah airport pickup in a Staria. Prices rise across the Kingdom in Ramadan because demand jumps: more than 1.68 million pilgrims came from abroad during Ramadan 2026. Many hotels next to the Haram are also closed for rebuilding, so more families stay further out and need more rides.`}
                />
                <p className={`mb-6 ${prose}`}>We lock your rate when you book. If you book in December for the 27th night, you pay December&apos;s price.</p>
                <SubHeading>Example: Family of 5, 10 Days, Hyundai Staria</SubHeading>
                <DataTable caption="Example Ramadan transport budget for a family of five" headers={['Trip', 'Price']} rows={FAMILY_BUDGET} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>Send us this list with your dates, and we reply with one total for the whole trip in under 5 minutes.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="Why do transport prices go up in Ramadan?">
                        More pilgrims, more hotel moves and fewer free drivers near the Haram. Street fares can double in the last
                        ten nights. Our rates are fixed when you book, so the price you see is the price you pay.
                    </QA>
                    <QA q="How much of a Ramadan Umrah budget goes on transport?">
                        For most families it is a small part next to flights and hotels. A typical plan with an airport pickup,
                        Makkah to Madinah and one Ziyarah starts at SAR {AIRPORT_FROM} for the airport pickup, and we send the full
                        total on WhatsApp before you book.
                    </QA>
                </div>
            </Section>

            {/* Booking */}
            <Section id="booking" tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading
                            title="How to Book in 5 Steps"
                            intro="Booking takes about five minutes on WhatsApp, and you get your fixed price in under 5 minutes."
                        />
                        <NumberedList items={BOOK_STEPS} />
                    </div>
                    <div className="flex flex-col justify-center gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                        <p className="font-playfair text-2xl font-bold text-white">Copy this message to WhatsApp {BUSINESS_PHONE.display}</p>
                        <p className="rounded-[15px] bg-white/10 p-4 text-sm leading-relaxed">
                            Assalamu alaikum. Ramadan booking: 5 people, 6 bags. Arriving KAIA (date), flight (number). Hotel in
                            Makkah: (name). Makkah to Madinah on (date). Need a child seat. Please send price.
                        </p>
                        <WhatsAppButton href={WHATSAPP}>Open WhatsApp</WhatsAppButton>
                        <CallButton />
                    </div>
                </div>
                <div className="mt-8 max-w-3xl">
                    <QA q="How early should I book Ramadan transport?">
                        As soon as your flights are confirmed. For the last ten nights and Eid, 4 to 6 weeks ahead is safer. Early
                        bookings get the right car size and a locked price.
                    </QA>
                </div>
            </Section>

            {/* Tips */}
            <Section>
                <SectionHeading
                    title="Planning Umrah in Ramadan: Practical Tips for Families"
                    intro="The families who enjoy Ramadan most are the ones who keep travel short and plan it around worship, not the other way round. These tips come from what our drivers see every season."
                />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    The Prophet ﷺ said that an Umrah performed in Ramadan equals Hajj in reward, as narrated in Sahih al Bukhari 1782.
                    That reward is why so many families choose this month, and why planning the travel well matters.
                </p>
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            'Book your Nusuk permit first. Umrah and Rawdah visits need a permit on the Nusuk app, so fix those times, then book the car around them.',
                            'Know your miqat. Coming from Madinah, you enter ihram at Abyar Ali (Dhul Hulayfah). From Taif, it is Qarn al Manazil at Al Sail. Flying into Jeddah, enter ihram on the plane before you cross the miqat. Tell us and the driver stops at the right mosque.',
                            <span key="ziyarah">
                                Keep Ziyarah short while fasting. A Makkah tour of Jabal al Nour (Cave Hira), Jabal Thawr, Mina, Muzdalifah
                                and Arafat takes 2 to 3 hours after Fajr; see our{' '}
                                <Link href="/services/ziyarat-tours" className={link}>ziyarat places in Makkah</Link> guide. Taif and Badr are
                                long trips, so we offer them as optional extras, best done before or after Ramadan.
                            </span>,
                            "A second Umrah? Many pilgrims go to Masjid al Ji'ranah, about 25 km from the Haram, to enter ihram again. It is a short trip we run daily after Fajr and after Taraweeh.",
                            'In Madinah, the Madinah Bus runs Ramadan shuttles to the Prophet’s Mosque, and we cover Quba, Masjid al Qiblatain and Uhud by car.',
                        ]}
                    />
                </div>
                <div className="mt-10">
                    <SubHeading>Words You Will Hear From Your Driver</SubHeading>
                    <DataTable caption="Words you will hear from your driver in Ramadan" headers={['Word', 'Meaning']} rows={WORDS} stickyFirstColumn />
                </div>
                <div className="mt-6 max-w-3xl">
                    <QA q="Should I fly into Madinah or Jeddah for Ramadan Umrah?">
                        Flying into Madinah first saves one long road trip: you visit Madinah, then travel once to Makkah, entering
                        ihram at Abyar Ali. Fly into Jeddah if you are going straight to Makkah.
                    </QA>
                </div>
            </Section>

            {/* Trust */}
            <Section tone="muted">
                <SectionHeading
                    title="Why Families Trust Us With Their Ramadan Umrah"
                    intro="Ask any transport company the same questions before you pay, and ask us first. Under Saudi Arabia's Road Transport Law, unlicensed operators face fines of up to SR20,000 and 60 days of vehicle impoundment, and if one cancels on the 27th night you have no one to complain to."
                />
                <div className="grid gap-8 lg:grid-cols-2">
                    <DataTable caption="Questions to ask a Ramadan transport company" headers={['Question to ask', 'Our answer']} rows={TRUST_QA} stickyFirstColumn />
                    <div>
                        <SubHeading>Ahsas Cab at a Glance</SubHeading>
                        <DataTable caption="Ahsas Cab at a glance" headers={['Fact', 'Detail']} rows={AT_A_GLANCE} stickyFirstColumn />
                    </div>
                </div>
                <p className={`mt-8 max-w-3xl ${prose}`}>
                    <strong className="text-secondary">Meet the drivers:</strong> {DRIVERS.slice(0, -1).join(', ')} and{' '}
                    {DRIVERS[DRIVERS.length - 1]} drive our Ramadan routes between Jeddah, Makkah and Madinah. They know where the
                    police close the roads around Ajyad and Misfalah at Maghrib, and they speak Arabic, Urdu and English. Read more{' '}
                    <Link href="/about" className={link}>about Ahsas Cab</Link>.
                </p>
                <div className="mt-10">
                    <SubHeading>What Pilgrims Say</SubHeading>
                    <p className={`mb-4 ${prose}`}>Rated {GOOGLE_RATING.score} out of 5 from {GOOGLE_RATING.count} Google reviews.</p>
                    <ReviewCards />
                </div>
                <p className="mt-6 text-sm text-slate-500">
                    Page checked by the Ahsas Cab operations team in Makkah, driving pilgrims since 2015. Last updated 1 December 2026.
                </p>
                <div className="mt-6 max-w-3xl">
                    <QA q="What should I check before booking Ramadan transport?">
                        Check that the company has a TGA licence and a CR number, and that the name on your receipt matches. A
                        licensed company has to answer to the authority if something goes wrong.
                    </QA>
                </div>
            </Section>

            {/* Services */}
            <Section>
                <SectionHeading
                    title="Our Ramadan Services"
                    intro="One WhatsApp chat covers every ride of your Ramadan transport Umrah plan, from the airport on day one to the airport after Eid."
                />
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            ...SERVICES.map((s) => (
                                <span key={s.href}>
                                    <Link href={s.href} className={link}>{s.label}</Link>: {s.text}
                                </span>
                            )),
                            <span key="vip">
                                <Link href="/services/vip-transport" className={link}>VIP Umrah transport</Link>: GMC Yukon with a senior
                                chauffeur for families who want more comfort.
                            </span>,
                            <span key="home">
                                All our <Link href="/" className={link}>taxi services in Makkah</Link>, all year round.
                            </span>,
                        ]}
                    />
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Ramadan Transport FAQ" />
                <FaqList items={RAMADAN_FAQS} />
            </Section>

            {/* Final CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Book Your Ramadan Car Today"
                    intro={`Ramadan 1448 is about ten weeks away, and our cars for the last ten nights fill first. Send your dates on WhatsApp or call ${BUSINESS_PHONE.display}, and get a fixed price per car in under 5 minutes. May Allah accept your fasting and your Umrah, and invite every one of us to His House.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">Get my Ramadan quote on WhatsApp</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
