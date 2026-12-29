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
import { CallButton, CtaBox, FaqList, NumberedList, PageToc, QA, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import { GOOGLE_RATING } from '@/data/home-content';
import {
    ARABIC, COMPARE, DRIVER_TIPS, FARE_MAX, FARE_MIN, FARE_TABLE, FIT_CHECK, NUMBERS_MATTER, QUICK_FACTS, RELATED, RIDE_TIMES, ROUTE_FARES,
    SAMPLE_MESSAGE, SPECS, STAREX_FAQS, TRAIN_VS_VAN, TRIP_TABLE, TRIP_TOTAL, TRUST, WHY, X,
} from '@/data/starex-content';

const PATH = '/fleet/hyundai-starex';
const TITLE = 'Hyundai H1 Starex | Best Family Van for Umrah';
const DESCRIPTION = `Hyundai H1 Starex for Umrah: up to 7 pilgrims, 6 suitcases, Jeddah Airport to Makkah SAR ${X.jedMak} per van, pay after the ride. WhatsApp ${BUSINESS_PHONE.display}.`;
const IMAGE = '/images/fleet/starex.png';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I want to book a Hyundai H1 Starex. Route: , date: , flight or hotel: , passengers: , bags: ');

const TOC = [
    { id: 'fares', label: 'Fares' },
    { id: 'train', label: 'Van vs train' },
    { id: 'inside', label: 'Inside the H1' },
    { id: 'fit', label: 'Will we fit?' },
    { id: 'compare', label: 'Compare cars' },
    { id: 'trip', label: 'Step by step' },
    { id: 'booking', label: 'How to book' },
    { id: 'faq', label: 'FAQ' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Hyundai H1 Starex Umrah', 'H1 van Makkah', 'Starex taxi Jeddah Airport', 'family van Umrah', '7 seater van Makkah', 'هيونداي H1 مكة'],
        canonicalUrl: PATH,
        image: IMAGE,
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
                '@type': 'WebPage',
                '@id': `${baseUrl}${PATH}#webpage`,
                url: `${baseUrl}${PATH}`,
                name: TITLE,
                speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#short-answer', '#faq details'] },
            },
            {
                '@type': 'Vehicle',
                '@id': `${baseUrl}${PATH}#vehicle`,
                name: 'Hyundai H1 Starex with driver, Ahsas Cab',
                description: DESCRIPTION,
                image: `${baseUrl}${IMAGE}`,
                url: `${baseUrl}${PATH}`,
                brand: { '@type': 'Brand', name: 'Hyundai' },
                model: 'H1 Starex',
                vehicleSeatingCapacity: 7,
                fuelType: 'Petrol',
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: FARE_MIN,
                    highPrice: FARE_MAX,
                    offerCount: ROUTE_FARES.length,
                    offers: ROUTE_FARES.map((r) => ({
                        '@type': 'Offer',
                        name: `${r.name}, Hyundai H1 Starex`,
                        price: r.price,
                        priceCurrency: 'SAR',
                        availability: 'https://schema.org/InStock',
                        seller: { '@id': businessSchemaId(baseUrl) },
                    })),
                },
            },
            faqPageSchema(STAREX_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function HyundaiStarexPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="Hyundai H1 Starex: The Classic Family Van for Umrah"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle={`For years, the Hyundai H1 Starex has been the van you see outside hotels in Ajyad and Aziziyah, loading families and their suitcases for Jeddah, Madinah and Ziyarat. Seven pilgrims fit with their bags, the sliding door makes boarding easy, and the price stays low. With Ahsas Cab, a Starex from Jeddah Airport to your Makkah hotel costs SAR ${X.jedMak} for the whole van, paid after the ride.`}
                bgImage={IMAGE}
                ctaText="Book a Starex on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs overrideLastItem="Hyundai H1 Starex" />}
                alt="White Hyundai H1 Starex family van"
            />

            <PageToc items={TOC} />

            {/* Intro + quick facts */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
                    <div>
                        <div className="relative aspect-[2/1] overflow-hidden rounded-[15px] bg-slate-50 ring-1 ring-slate-200">
                            <Image src={IMAGE} alt="White Hyundai H1 Starex with a wide sliding side door" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-4" />
                        </div>
                        <div id="short-answer" className="mt-6 rounded-[15px] bg-amber-50 p-5 ring-1 ring-amber-200">
                            <p className="font-semibold text-slate-900">Short answer</p>
                            <p className={`mt-1 ${prose}`}>
                                Book the Hyundai H1 Starex if you are a family of 5 to 7 with up to 6 large suitcases. It costs the same as the{' '}
                                <Link href="/fleet/hyundai-staria" className={link}>Staria</Link>, less than a GMC Yukon, and carries one family
                                with all its Umrah bags in one trip. If you are 8 or more, or every person carries a suitcase and Zamzam, choose
                                the <Link href="/fleet/toyota-hiace" className={link}>Toyota Hiace</Link>.
                            </p>
                        </div>
                        <p className="mt-4 text-sm text-slate-500">
                            Written by the Ahsas Cab team in Al Jamiah, Makkah, serving pilgrims since 2015. Fares checked against our rate
                            list, specifications against Saudi car listings, and train fares against published Haramain fares in December 2026.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Quick Facts" />
                        <DataTable caption="Hyundai H1 Starex with Ahsas Cab, quick facts" headers={['Hyundai H1 Starex with Ahsas Cab', 'Details']} rows={QUICK_FACTS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Hyundai H1 Starex Fares on Every Umrah Route"
                    intro="One fixed price for the whole van, one way, in Saudi riyals. Split between seven, the H1 Starex is one of the lowest cost ways for a family to travel together."
                />
                <DataTable caption="Hyundai H1 Starex fares per van" headers={['Route', 'Starex fare (SAR)', 'About (USD)', 'Each person, 7 travelling']} rows={FARE_TABLE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. USD at the fixed rate of 3.75 riyals to the dollar.</p>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>How Long Each Starex Ride Takes</SubHeading>
                        <DataTable caption="Distance and driving time for each Starex ride" headers={['Ride', 'Distance (about)', 'Driving time (about)']} rows={RIDE_TIMES} stickyFirstColumn />
                        <p className="mt-3 text-sm text-slate-500">Times change with prayer times, road closures around the Haram and late night arrivals at Jeddah.</p>
                    </div>
                    <div>
                        <SubHeading>Your Whole Umrah in a Starex</SubHeading>
                        <DataTable caption="A whole Umrah trip in a Starex" headers={['Leg', 'Fare']} rows={TRIP_TABLE} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>About SAR {Math.round(TRIP_TOTAL / 7)} each for a family of seven, for every ride of the trip.</p>
                    </div>
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="How much is a Hyundai H1 Starex from Jeddah Airport to Makkah?">
                        SAR {X.jedMak} for the whole van with Ahsas Cab, about USD {Math.round(X.jedMak / 3.75)}. For seven people that is
                        about SAR {Math.round(X.jedMak / 7)} each, paid after you reach your hotel.
                    </QA>
                    <QA q="What does the market charge for an H1?">
                        Some Makkah companies list an H1 or Starex from a Makkah hotel to a Madinah hotel at about SAR 550. Our fixed fare
                        for the same ride is SAR {X.makMad}. International booking sites list a 7 seat H1 from Jeddah Airport to a Madinah
                        hotel from about USD 300, while ours costs SAR {X.jedMad}, about USD {Math.round(X.jedMad / 3.75)}.
                    </QA>
                </div>
            </Section>

            {/* Train */}
            <Section id="train">
                <SectionHeading
                    title="Starex or the Haramain Train for a Family of Seven?"
                    intro="Train tickets are priced per seat. The Starex is priced per van. For a family, that changes the maths."
                />
                <DataTable caption="Haramain train versus Starex for seven people" headers={['Trip for 7 people', 'Haramain train, economy (about)', 'Starex with Ahsas Cab']} rows={TRAIN_VS_VAN} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The train is faster on the long run to Madinah, about 2 hours. The Starex wins on total cost and on bags: nobody
                    carries suitcases through a station, and the driver stops at your hotel. Train fares change by date and class, so check
                    the Haramain site before you compare.
                </p>
                <CtaBox href={WHATSAPP} button="Get my van fare">
                    Need a family van? Send your route and group size on WhatsApp and get your fixed fare in under 5 minutes.
                </CtaBox>
            </Section>

            {/* Inside */}
            <Section id="inside" tone="muted">
                <SectionHeading
                    title="Inside the Hyundai H1 Starex"
                    intro="The H1, called the Grand Starex in some countries, is Hyundai's long serving family van. In Saudi Arabia it was sold as a 9 seat wagon and in larger bus versions. We carry up to seven passengers in ours, so every pilgrim has a proper seat and the bags still fit."
                />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <DataTable caption="Hyundai H1 specifications, Saudi model" headers={['Specification', 'Hyundai H1 (Saudi model)']} rows={SPECS} stickyFirstColumn />
                        <p className="mt-3 text-sm text-slate-500">Specifications from Saudi car listings for the H1 9 seat wagon.</p>
                    </div>
                    <div>
                        <SubHeading>Why These Numbers Matter on Umrah</SubHeading>
                        <CheckList items={NUMBERS_MATTER} />
                    </div>
                </div>
            </Section>

            {/* Fit */}
            <Section id="fit">
                <SectionHeading title="Will Your Group Fit in a Starex?" />
                <DataTable caption="Will your group fit in a Starex" headers={['Your group', 'Suitcases', 'Zamzam cartons', 'Starex?']} rows={FIT_CHECK} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>Not sure? Send a photo of your bags on WhatsApp and we tell you which van fits.</p>
                <div className="mt-8 max-w-3xl">
                    <Card>
                        <SubHeading>Zamzam and Suitcases on the Way Home</SubHeading>
                        <p className={prose}>
                            Most airlines let each pilgrim check one sealed 5 litre Zamzam bottle, separate from the suitcases. Some airlines
                            flying out of Jeddah allow it only for Umrah or Hajj visa holders, so check with yours before you buy. Jeddah
                            Airport does not accept bags tied with rope, wrapped in cloth or round in shape, so pack everything in normal
                            suitcases before your <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah
                            Airport</Link> ride.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Why the H1 Starex Is a Great Family Van for Umrah</SubHeading>
                    <NumberedList items={WHY} />
                </div>
            </Section>

            {/* Compare */}
            <Section id="compare" tone="muted">
                <SectionHeading title="Starex vs Our Other Cars" />
                <DataTable
                    caption="Starex compared with our other cars"
                    headers={['Car', 'Passengers', 'Suitcases (about)', 'Jeddah Airport to Makkah', 'Makkah to Madinah', 'Choose it when']}
                    rows={COMPARE.map((c) => [<Link key={c.name} href={c.href} className={link}>{c.name}</Link>, ...c.row])}
                    stickyFirstColumn
                />
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="Starex or Staria?">
                        Both cost the same and seat seven. The Hyundai Staria is the newer model that followed the H1, with a quieter cabin,
                        bigger windows and more headroom. The Starex is the proven classic. If you want the Staria, ask for it by name when you
                        book. Otherwise, either van gives your family the same seats, bags and fare.
                    </QA>
                    <QA q="Starex or Hiace?">
                        Pick the Hiace when you are more than seven, or when seven people each carry a suitcase and Zamzam on the way home. It
                        costs SAR {X.hiaceJedMak - X.jedMak} more from Jeddah Airport to Makkah and seats up to eleven.
                    </QA>
                </div>
            </Section>

            {/* Step by step */}
            <Section id="trip">
                <SectionHeading title="A Starex Trip, Step by Step" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>At the Airport</SubHeading>
                        <p className={prose}>
                            At Jeddah, your driver meets you at the arrivals exit of Terminal 1, Terminal 4 or the Hajj and Umrah Terminal. At
                            Madinah Airport he waits just outside arrivals. He loads the suitcases through the rear door while your family
                            climbs in through the sliding door.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Since 17 October 2026, flights that used the North Terminal at Jeddah moved to Terminal 4 and the Hajj and Umrah
                            Terminal. Low cost airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air now use Terminal 4. Send us your
                            flight number and we check the terminal for you.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>At Your Hotel</SubHeading>
                        <p className={prose}>
                            Near the Clock Tower in Ajyad, on Ibrahim Al Khalil Road and in Misfalah, police close some roads at prayer times.
                            Your driver uses the hotel&apos;s vehicle entrance or the nearest open street and sends the point on WhatsApp. In
                            Aziziyah, Kudai, Al Shisha and Madinah&apos;s Central Area inside King Faisal Road, he usually stops at the door.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Going home, leave your Makkah hotel about 5.5 to 6 hours before an international flight, to reach the airport about 4 hours ahead. The drive takes about 1 hour
                            15 minutes, and check in and security at Jeddah take time with a family and Zamzam.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>On the Highway</SubHeading>
                        <p className={prose}>
                            Between Makkah and Madinah, about 450 km, your driver stops at a service station for prayer, washrooms and tea.
                            Going from Madinah to Makkah for Umrah, he stops at Dhul Hulayfah, also called Abyar Ali, so you can put on Ihram.
                            See our <Link href="/services/makkah-madinah-taxi" className={link}>Makkah Madinah taxi</Link> guide.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>On Ziyarat Days</SubHeading>
                        <p className={prose}>
                            In Makkah the Starex visits Jabal al Nour, Jabal Thawr, Arafat, Muzdalifah and Mina, booked by the hour from SAR{' '}
                            {X.hourly}. In Madinah, Ziyarat to Masjid Quba, Mount Uhud and Masjid al Qiblatain costs SAR {X.madZiyarat} for the
                            whole van. More on our <Link href="/services/ziyarat-tours" className={link}>Ziyarat tours</Link> page.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Tips From Our Drivers for a Starex Trip</SubHeading>
                        <CheckList items={DRIVER_TIPS} />
                    </div>
                    <div>
                        <SubHeading>A Few Arabic Words for the Ride</SubHeading>
                        <DataTable
                            caption="Arabic words for the ride"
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
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Booking an H1 Starex With Ahsas Cab" />
                        <NumberedList
                            items={[
                                `Message us on WhatsApp at ${BUSINESS_PHONE.display} with your route, date, flight or hotel, and number of people and bags.`,
                                'Ask for the Starex. We confirm the van and the fixed fare in writing, usually in under 5 minutes.',
                                "Get your driver's name and number before the ride.",
                                'Pay after the ride, in cash or by card. No deposit, and free cancellation.',
                            ]}
                        />
                        <div className="mt-6">
                            <SubHeading>Copy This WhatsApp Message</SubHeading>
                            <blockquote className="rounded-[15px] bg-white p-4 text-slate-800 ring-1 ring-slate-200">{SAMPLE_MESSAGE}</blockquote>
                            <p className={`mt-3 ${prose}`}>
                                With these details we confirm your fixed fare in one reply. After booking, follow your ride on our{' '}
                                <Link href="/track-booking" className={link}>track your booking</Link> page.
                            </p>
                        </div>
                        <p className={`mt-4 ${prose}`}>
                            On a dedicated Umrah visa, your rides must be linked in Nusuk. We do this for you. If you face a problem with a
                            Nusuk booking, the Ministry of Hajj and Umrah helpline is <a href="tel:1966" className={link}>1966</a> inside Saudi
                            Arabia, or <a href="tel:+966920002814" className={link}>+966 920002814</a> from abroad.
                        </p>
                    </div>
                    <div className="flex flex-col justify-center gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                        <p className="font-playfair text-2xl font-bold text-white">Ask for the Starex</p>
                        <p className="text-slate-300">Send your route, dates and group size. We reply with one fixed fare for the whole van.</p>
                        <WhatsAppButton href={getWhatsAppLink(SAMPLE_MESSAGE)}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                        <CallButton />
                    </div>
                </div>
            </Section>

            {/* Trust */}
            <Section>
                <SectionHeading title="Why Families Trust Our Starex Rides" />
                <div className="grid gap-8 lg:grid-cols-2">
                    <DataTable caption="Ahsas Cab trust points" headers={['Ahsas Cab', 'Details']} rows={TRUST} stickyFirstColumn />
                    <p className={prose}>
                        Guests in our Google reviews most often mention punctual, polite drivers, comfortable trips and clean cars. Rated{' '}
                        {GOOGLE_RATING.score} out of 5 from {GOOGLE_RATING.count} Google reviews.
                    </p>
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={STAREX_FAQS} />
            </Section>

            {/* Related */}
            <Section>
                <SectionHeading title="See the Rest of Our Fleet and Routes" />
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {RELATED.map((r) => (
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
                    title="Book Your Family Van"
                    intro={`Send your route, dates and group size on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare in under 5 minutes, a named driver before your ride, and payment only when you arrive.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
