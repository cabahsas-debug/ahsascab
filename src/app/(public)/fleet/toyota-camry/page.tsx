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
import { BLOG_PATHS } from '@/data/blog-guides';
import {
    ARABIC, C, CAMRY_FAQS, COMPARE, DRIVER_TIPS, FARE_MAX, FARE_MIN, FARE_TABLE, GROUP_HEADERS, GROUP_SIZES, HOURLY_PLACES, NUMBERS_MATTER,
    PICKUP_POINTS, QUICK_FACTS, RELATED, RELIABLE, RIDE_TIMES, ROUTE_FARES, SAMPLE_MESSAGE, SPECS, SUITS, TRAIN_VS_CAR, TRIP_TABLE, TRIP_TOTAL, TRUST,
} from '@/data/camry-content';

const PATH = '/fleet/toyota-camry';
const TITLE = 'Toyota Camry 2026/2027 | Reliable Umrah Taxi Makkah';
const DESCRIPTION = `Toyota Camry Umrah taxi in Makkah: up to 4 pilgrims, Jeddah Airport to Makkah SAR ${C.jedMak} per car, pay after the ride. WhatsApp ${BUSINESS_PHONE.display}.`;
const HERO_IMAGE = '/images/real/camry-hotel-wide.webp';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I want to book a Toyota Camry. Route: , date: , flight or hotel: , passengers: , bags: ');
const GALLERY = [
    { src: '/images/real/camry-makkah.webp', alt: 'Black Ahsas Cab Toyota Camry on a road in Makkah at sunset', caption: 'On the road in Makkah' },
    { src: '/images/real/camry-hotel-entrance-night.webp', alt: 'Ahsas Cab Toyota Camry waiting at a hotel entrance at night', caption: 'Hotel pickup at night' },
    { src: '/images/fleet/camry.png', alt: 'Toyota Camry sedan, studio image', caption: 'Four seats for passengers and a full size boot', contain: true },
];

const TOC = [
    { id: 'fares', label: 'Fares' },
    { id: 'per-person', label: 'Cost per person' },
    { id: 'inside', label: 'Inside the Camry' },
    { id: 'suits', label: 'Will we fit?' },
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
        keywords: ['Toyota Camry taxi Makkah', 'Camry Umrah taxi', 'Jeddah Airport to Makkah Camry', 'sedan taxi Makkah', 'Makkah taxi by the hour', 'تاكسي كامري مكة'],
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
                '@type': 'WebPage',
                '@id': `${baseUrl}${PATH}#webpage`,
                url: `${baseUrl}${PATH}`,
                name: TITLE,
                speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#short-answer', '#faq details'] },
            },
            {
                '@type': 'Vehicle',
                '@id': `${baseUrl}${PATH}#vehicle`,
                name: 'Toyota Camry with driver, Ahsas Cab',
                description: DESCRIPTION,
                image: `${baseUrl}${HERO_IMAGE}`,
                url: `${baseUrl}${PATH}`,
                brand: { '@type': 'Brand', name: 'Toyota' },
                model: 'Camry',
                vehicleSeatingCapacity: 4,
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: FARE_MIN,
                    highPrice: FARE_MAX,
                    offerCount: ROUTE_FARES.length,
                    offers: ROUTE_FARES.map((r) => ({
                        '@type': 'Offer',
                        name: `${r.name}, Toyota Camry`,
                        price: r.price,
                        priceCurrency: 'SAR',
                        availability: 'https://schema.org/InStock',
                        seller: { '@id': businessSchemaId(baseUrl) },
                    })),
                },
            },
            faqPageSchema(CAMRY_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function ToyotaCamryPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="Toyota Camry 2026/2027: Reliable Umrah Taxi in Makkah"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle={`The Toyota Camry is the default large sedan in Saudi Arabia, the car that fleets, private hire drivers and families keep buying. Its name for reliability is why it does so much of the taxi work between Jeddah, Makkah and Madinah. For a couple, a small family or a pilgrim travelling alone, it is also the lowest fare in our fleet: SAR ${C.jedMak} from Jeddah Airport to your Makkah hotel, paid after the ride.`}
                bgImage={HERO_IMAGE}
                ctaText="Book a Camry on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs overrideLastItem="Toyota Camry" />}
                alt="Black Ahsas Cab Toyota Camry at a hotel entrance in Makkah at night"
            />

            <PageToc items={TOC} />

            {/* Intro + quick facts */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
                    <div>
                        <div id="short-answer" className="rounded-[15px] bg-amber-50 p-5 ring-1 ring-amber-200">
                            <p className="font-semibold text-slate-900">Short answer</p>
                            <p className={`mt-1 ${prose}`}>
                                Book the Toyota Camry if you are 1 to 4 people with 2 or 3 suitcases. It is our lowest fare on every route, from
                                SAR {C.madMadair} for a Madinah hotel to the airport up to SAR {C.jedMad} for Jeddah Airport to Madinah. If you
                                are 5 or more, or carry more bags, choose the <Link href="/fleet/hyundai-staria" className={link}>Hyundai
                                Staria</Link> or <Link href="/fleet/hyundai-starex" className={link}>H1 Starex</Link>.
                            </p>
                        </div>
                        <p className="mt-4 text-sm text-slate-500">
                            Written by the Ahsas Cab team in Al Jamiah, Makkah, serving pilgrims since 2015. Fares checked against our rate
                            list, specifications against Saudi Toyota listings, and other companies&apos; Camry fares against their websites, in
                            December 2026.
                        </p>
                        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                            {GALLERY.map((g) => (
                                <li key={g.src}>
                                    <div className="relative aspect-[3/4] overflow-hidden rounded-[15px] bg-slate-50 ring-1 ring-slate-200">
                                        <Image src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 100vw, 20vw" className={g.contain ? 'object-contain p-3' : 'object-cover'} />
                                    </div>
                                    <p className="mt-2 text-sm text-slate-600">{g.caption}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <SectionHeading title="Quick Facts" />
                        <DataTable caption="Toyota Camry with Ahsas Cab, quick facts" headers={['Toyota Camry with Ahsas Cab', 'Details']} rows={QUICK_FACTS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading title="Toyota Camry Fares on Every Umrah Route" intro="One fixed price for the whole car, one way, in Saudi riyals." />
                <DataTable caption="Toyota Camry fares per car" headers={['Route', 'Camry fare (SAR)', 'About (USD)', 'Each person, 4 travelling']} rows={FARE_TABLE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. USD at the fixed rate of 3.75 riyals to the dollar.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="How much is a Camry taxi from Jeddah Airport to Makkah?">
                        SAR {C.jedMak} for the whole car with Ahsas Cab, about USD {Math.round(C.jedMak / 3.75)}. For four people that is
                        SAR {C.jedMak / 4} each, paid after you reach your hotel.
                    </QA>
                    <QA q="What do other companies charge for a Camry?">
                        We checked published Camry fares in December 2026. One Umrah taxi company lists Jeddah Airport to Makkah at SAR 280
                        and Makkah to Madinah at SAR 550. Another lists Makkah to Madinah at SAR 450, and a third quotes a fixed SAR 300 from
                        Jeddah Airport to Makkah. Our fixed fares for the same rides are SAR {C.jedMak} and SAR {C.makMad}.
                    </QA>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Your Whole Umrah in a Camry</SubHeading>
                    <DataTable caption="A whole Umrah trip in a Camry" headers={['Leg', 'Fare']} rows={TRIP_TABLE} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        About SAR {Math.round(TRIP_TOTAL / 4)} each for four people, or SAR {TRIP_TOTAL / 2} each for a couple, for every
                        ride of the trip.
                    </p>
                </div>
            </Section>

            {/* Per person + train */}
            <Section id="per-person">
                <SectionHeading title="What Each Person Pays, by Group Size" />
                <DataTable caption="Cost per person by group size" headers={GROUP_HEADERS} rows={GROUP_SIZES} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>The fare is for the car, not per seat, so the Camry is best value when three or four of you share it.</p>
                <div className="mt-10">
                    <SubHeading>Camry or the Haramain Train?</SubHeading>
                    <p className={`mb-4 ${prose}`}>The honest answer depends on how many of you travel.</p>
                    <DataTable caption="Haramain train versus Camry" headers={['Trip', 'Haramain train, economy (about)', 'Camry with Ahsas Cab']} rows={TRAIN_VS_CAR} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        For one or two people with light bags, the train is cheaper and reaches Madinah in about 2 hours. For four people,
                        or anyone with heavy suitcases and Zamzam, the Camry costs less or about the same and stops at your hotel door. Train
                        fares change by date and class.
                    </p>
                </div>
                <CtaBox href={WHATSAPP} button="Get my Camry fare">
                    Need a car now? Send your route and pickup time on WhatsApp and get your fixed fare in under 5 minutes.
                </CtaBox>
            </Section>

            {/* Inside */}
            <Section id="inside" tone="muted">
                <SectionHeading
                    title="Inside the Toyota Camry 2026/2027"
                    intro="The 2026 Camry is sold in Saudi Arabia through Abdul Latif Jameel Motors in trims from the base E to the top Lumiere hybrid. About half of the Saudi range is now hybrid. Toyota's 2027 Camry is planned as a hybrid in every trim."
                />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <DataTable caption="Toyota Camry 2026 specifications, Saudi model" headers={['Specification', 'Camry petrol', 'Camry hybrid']} rows={SPECS} stickyFirstColumn />
                        <p className="mt-3 text-sm text-slate-500">
                            Specifications from Saudi car listings for the 2026 Camry. We update this table as the 2027 Saudi specifications are
                            published.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Why These Numbers Matter on Umrah</SubHeading>
                        <CheckList items={NUMBERS_MATTER} />
                    </div>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <Card>
                        <SubHeading>Camry or a Cheap Street Taxi in Makkah?</SubHeading>
                        <p className={prose}>
                            Street taxis and ride hailing apps work for short hops inside Makkah. For the airport, Madinah or a group with bags,
                            a booked Camry gives a fixed price agreed in writing, a named driver before the ride, and no searching for a car
                            outside a crowded hotel at prayer time.
                        </p>
                    </Card>
                    <div>
                        <SubHeading>What Makes Our Camry a Reliable Umrah Taxi in Makkah</SubHeading>
                        <CheckList items={RELIABLE} />
                    </div>
                </div>
            </Section>

            {/* Suits */}
            <Section id="suits">
                <SectionHeading title="Who the Camry Suits Best" />
                <DataTable caption="Who the Camry suits best" headers={['Your group', 'Suitcases', 'Camry?']} rows={SUITS} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>Not sure? Send a photo of your bags on WhatsApp and we tell you if a Camry is enough.</p>
                <div className="mt-8 max-w-3xl">
                    <Card>
                        <SubHeading>Zamzam in a Camry</SubHeading>
                        <p className={prose}>
                            Most airlines let each pilgrim check one sealed 5 litre Zamzam bottle, separate from the suitcases. Some airlines
                            flying out of Jeddah allow it only for Umrah or Hajj visa holders, so check with yours before you buy. In a Camry,
                            two or three Zamzam bottles fit beside the suitcases; four people with four bottles and four cases usually need a
                            bigger car on the way to the airport.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Compare */}
            <Section id="compare" tone="muted">
                <SectionHeading title="Camry vs Our Other Cars" />
                <DataTable
                    caption="Camry compared with our other cars"
                    headers={['Car', 'Passengers', 'Suitcases (about)', 'Jeddah Airport to Makkah', 'Makkah to Madinah', 'Choose it when']}
                    rows={COMPARE.map((c) => [<Link key={c.name} href={c.href} className={link}>{c.name}</Link>, ...c.row])}
                    stickyFirstColumn
                />
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="Camry or Staria for a family of four?">
                        The Staria costs SAR {C.stariaJedMak - C.jedMak} more on the airport route and SAR {C.stariaMakMad - C.makMad} more on
                        the Madinah route. Pay that extra only if the four of you carry more than three large suitcases, or if an elder needs
                        the wide sliding door. Otherwise the Camry does the same trip for less.
                    </QA>
                    <QA q="Camry or GMC Yukon?">
                        Both are comfortable, but the <Link href="/services/vip-transport" className={link}>GMC Yukon</Link> is a large luxury
                        SUV and costs SAR {C.gmcJedMak - C.jedMak} more from Jeddah Airport to Makkah and SAR {C.gmcMakMad - C.makMad} more
                        to Madinah. Book the Yukon for VIP guests or when you want the most space; book the Camry when you want a reliable ride
                        at the lowest fare.
                    </QA>
                </div>
                <p className={`mt-6 max-w-3xl ${prose}`}>
                    Not sure your group fits? See{' '}
                    <Link href={BLOG_PATHS.camryPeopleBags} className={link}>Toyota Camry for Umrah: how many people and bags fit</Link>, or
                    compare the two cars in <Link href={BLOG_PATHS.camryOrStaria} className={link}>Camry or Staria for Umrah</Link>.
                    Travelling as a couple? See <Link href={BLOG_PATHS.umrahForTwo} className={link}>Umrah for two: Camry or Haramain
                    train</Link>.
                </p>
            </Section>

            {/* Step by step */}
            <Section id="trip">
                <SectionHeading title="Your Camry in Makkah, Step by Step" />
                <SubHeading>How Long Each Ride Takes</SubHeading>
                <DataTable caption="Distance and driving time for each Camry ride" headers={['Ride', 'Distance (about)', 'Driving time (about)']} rows={RIDE_TIMES} stickyFirstColumn />
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>At Jeddah Airport</SubHeading>
                        <p className={prose}>
                            Your driver meets you at the arrivals exit of Terminal 1, Terminal 4 or the Hajj and Umrah Terminal. Since 17
                            October 2026, flights that used the North Terminal moved to Terminal 4 and the Hajj and Umrah Terminal, and low cost
                            airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air use Terminal 4. Send your flight number and we check
                            the terminal for you.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>At Your Makkah Hotel</SubHeading>
                        <p className={prose}>
                            Near the Clock Tower in Ajyad, on Ibrahim Al Khalil Road and in Misfalah, police close some roads at prayer times. A
                            Camry can often get closer than a van, but your driver still uses the hotel&apos;s vehicle entrance or the nearest
                            open street and sends the point on WhatsApp. In Aziziyah, Kudai and Al Shisha, he usually stops at the door.
                        </p>
                        <p className={`mt-3 ${prose}`}>Going home, leave your Makkah hotel about 5.5 to 6 hours before an international flight.</p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Where Your Camry Picks You Up in Makkah</SubHeading>
                    <DataTable caption="Where your Camry picks you up" headers={['Area', 'Where the car stops']} rows={PICKUP_POINTS} stickyFirstColumn />
                </div>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Inside Makkah by the Hour</SubHeading>
                        <p className={`mb-3 ${prose}`}>From SAR {C.hourly} an hour, a Camry and driver wait for you while you visit:</p>
                        <CheckList items={HOURLY_PLACES} />
                    </Card>
                    <Card>
                        <SubHeading>On the Highway to Madinah</SubHeading>
                        <p className={prose}>
                            Your driver stops at a service station for prayer, washrooms and tea. Going from Madinah to Makkah for Umrah, he
                            stops at Dhul Hulayfah, also called Abyar Ali, so you can put on Ihram. See our{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Makkah Madinah taxi</Link> guide.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Tips From Our Drivers for a Camry Trip</SubHeading>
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
                        <SectionHeading title="Booking a Toyota Camry With Ahsas Cab" />
                        <NumberedList
                            items={[
                                `Message us on WhatsApp at ${BUSINESS_PHONE.display} with your route, date, flight or hotel, and number of people and bags.`,
                                'Ask for the Camry. We confirm the car and the fixed fare in writing, usually in under 5 minutes.',
                                "Get your driver's name and number before the ride.",
                                'Pay after the ride, in cash or by card. No deposit, and free cancellation.',
                            ]}
                        />
                        <div className="mt-8">
                            <SubHeading>Copy This WhatsApp Message</SubHeading>
                            <blockquote className="rounded-[15px] bg-white p-4 text-slate-800 ring-1 ring-slate-200">{SAMPLE_MESSAGE}</blockquote>
                            <p className={`mt-3 ${prose}`}>
                                With these details we confirm your fixed fare in one reply. After booking, follow your ride on our{' '}
                                <Link href="/track-booking" className={link}>track your booking</Link> page.
                            </p>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="flex flex-col justify-center gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                            <p className="font-playfair text-2xl font-bold text-white">Ask for the Camry</p>
                            <p className="text-slate-300">Send your route, date and pickup time. We reply with one fixed fare for the whole car.</p>
                            <WhatsAppButton href={getWhatsAppLink(SAMPLE_MESSAGE)}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                            <CallButton />
                        </div>
                        <QA q="On a dedicated Umrah visa?">
                            Your rides must be linked in Nusuk. We do this for you. If you face a problem with a Nusuk booking, the Ministry of
                            Hajj and Umrah helpline is <a href="tel:1966" className={link}>1966</a> inside Saudi Arabia, or{' '}
                            <a href="tel:+966920002814" className={link}>+966 920002814</a> from abroad.
                        </QA>
                        <QA q="Landing late at night?">
                            WhatsApp us your flight before you fly, since our office is closed after 10 pm but WhatsApp is answered 24/7. In
                            Ramadan and school holidays, book as soon as your flights are fixed. Read our{' '}
                            <Link href="/terms" className={link}>terms of use</Link> for cancellation and waiting rules.
                        </QA>
                    </div>
                </div>
            </Section>

            {/* Trust */}
            <Section>
                <SectionHeading title="Why Pilgrims Trust Ahsas Cab" />
                <div className="grid gap-8 lg:grid-cols-2">
                    <DataTable caption="Ahsas Cab trust points" headers={['Ahsas Cab', 'Details']} rows={TRUST} stickyFirstColumn />
                    <p className={prose}>
                        Guests in our Google reviews most often mention punctual, polite drivers, comfortable trips and clean cars. Rated{' '}
                        {GOOGLE_RATING.score} out of 5 from {GOOGLE_RATING.count} Google reviews. Read more on our{' '}
                        <Link href="/feedback" className={link}>feedback page</Link>.
                    </p>
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={CAMRY_FAQS} />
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
                    title="Book Your Camry"
                    intro={`Send your route, date and pickup time on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare in under 5 minutes, a named driver before your ride, and payment only when you arrive.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
