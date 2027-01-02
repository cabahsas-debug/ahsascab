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
    COMMON_TRIPS, COMPARE, DRIVER_TIPS, FARE_MAX, FARE_MIN, FARE_TABLE, FIT_CHECK, GMC_MAK_MAD, QUICK_FACTS, RELATED, ROUTE_FARES, S, SIZE_POINTS,
    SPECS, STARIA_FAQS, SUITS, TRIP_TABLE, TRIP_THREE_LEGS, TRIP_TOTAL, TRUST,
} from '@/data/staria-content';

const PATH = '/fleet/hyundai-staria';
const TITLE = 'Hyundai Staria 2026 | Premium Umrah Transport';
const DESCRIPTION = `Hyundai Staria 2026 for Umrah: up to 7 pilgrims, 6 suitcases, Jeddah Airport to Makkah SAR ${S.jedMak} per car, pay after the ride. WhatsApp ${BUSINESS_PHONE.display}.`;
const HERO_IMAGE = '/images/real/staria-side.webp';
const GALLERY = [
    { src: '/images/real/staria-front.webp', alt: 'Black Hyundai Staria of Ahsas Cab, front view', caption: 'Front view: wide grille and full width light bar' },
    { src: '/images/real/staria-side.webp', alt: 'Black Hyundai Staria, side view with sliding doors and large windows', caption: 'Side view: sliding doors and big windows' },
    { src: '/images/fleet/staria.png', alt: 'Hyundai Staria in black, full length studio image', caption: 'Full length: room for 7 and their bags', contain: true },
];
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I want to book a Hyundai Staria. Route: , date: , flight or hotel: , passengers: , bags: ');

const TOC = [
    { id: 'fares', label: 'Fares' },
    { id: 'inside', label: 'Inside the Staria' },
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
        keywords: ['Hyundai Staria Umrah', 'Hyundai Staria Makkah', 'Staria taxi Jeddah Airport', '7 seater taxi Makkah', 'family van Umrah', 'هيونداي ستاريا مكة'],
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
                '@type': 'Product',
                '@id': `${baseUrl}${PATH}#product`,
                name: 'Hyundai Staria with driver, Ahsas Cab',
                description: DESCRIPTION,
                image: `${baseUrl}${HERO_IMAGE}`,
                url: `${baseUrl}${PATH}`,
                brand: { '@type': 'Brand', name: 'Hyundai' },
                model: 'Staria',
                category: 'Private transfer with driver, 7 passengers',
                additionalProperty: [
                    { '@type': 'PropertyValue', name: 'Passengers', value: 7 },
                    { '@type': 'PropertyValue', name: 'Large suitcases', value: 6 },
                ],
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: FARE_MIN,
                    highPrice: FARE_MAX,
                    offerCount: ROUTE_FARES.length,
                    offers: ROUTE_FARES.map((r) => ({
                        '@type': 'Offer',
                        name: `${r.name}, Hyundai Staria`,
                        price: r.price,
                        priceCurrency: 'SAR',
                        availability: 'https://schema.org/InStock',
                        seller: { '@id': businessSchemaId(baseUrl) },
                    })),
                },
            },
            faqPageSchema(STARIA_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function HyundaiStariaPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="Hyundai Staria 2026: Premium Umrah Transport for Families"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle={`The Hyundai Staria 2026 is the car most families ask for by name. It seats up to seven pilgrims with their suitcases and Zamzam, has wide sliding doors that elders can step through easily, and rides smoothly on the long road between Makkah and Madinah. With Ahsas Cab, a Staria from Jeddah Airport to your Makkah hotel costs SAR ${S.jedMak} for the whole car, paid after the ride.`}
                bgImage={HERO_IMAGE}
                ctaText="Book a Staria on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs overrideLastItem="Hyundai Staria" />}
                alt="Black Hyundai Staria, side view"
            />

            <PageToc items={TOC} />

            {/* Intro + quick facts */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
                    <div>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] ring-1 ring-slate-200">
                            <Image src="/images/real/staria-hotel-entrance.webp" alt="Ahsas Cab Hyundai Staria parked at a hotel entrance" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                        </div>
                        <p className="mt-4 text-sm text-slate-500">
                            Written by the Ahsas Cab team in Al Jamiah, Makkah, serving pilgrims since 2015. Fares checked against our rate
                            list in December 2026.
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Quick Facts" />
                        <DataTable caption="Hyundai Staria 2026 with Ahsas Cab, quick facts" headers={['Hyundai Staria 2026 with Ahsas Cab', 'Details']} rows={QUICK_FACTS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Hyundai Staria Fares on Every Umrah Route"
                    intro="One fixed price for the whole Staria, one way, in Saudi riyals. Seven people share it, so the cost per person drops fast."
                />
                <DataTable caption="Hyundai Staria fares per car" headers={['Route', 'Staria fare (SAR)', 'About (USD)', 'Each person, 7 travelling']} rows={FARE_TABLE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. USD at the fixed rate of 3.75 riyals to the dollar. The{' '}
                    <Link href="/fleet/hyundai-starex" className={link}>H1 Starex</Link> costs the same on every route.
                </p>
                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                    <div className="space-y-4">
                        <QA q="How much is a Hyundai Staria from Jeddah Airport to Makkah?">
                            SAR {S.jedMak} for the whole car with Ahsas Cab, about USD {Math.round(S.jedMak / 3.75)}. For seven people that
                            is about SAR {Math.round(S.jedMak / 7)} each, paid after you reach your hotel.
                        </QA>
                        <CtaBox href={WHATSAPP} button="Get my Staria fare">
                            Want a Staria for your dates? Send your route and group size on WhatsApp and get your fixed fare in under 5
                            minutes.
                        </CtaBox>
                    </div>
                    <div>
                        <SubHeading>Your Whole Umrah in a Staria</SubHeading>
                        <DataTable caption="A whole Umrah trip in a Staria" headers={['Leg', 'Fare']} rows={TRIP_TABLE} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            That is about SAR {Math.round(TRIP_TOTAL / 7)} each for a family of seven, for every ride of the trip. Other
                            companies advertise a Staria from Jeddah Airport through Makkah and Madinah to Madinah Airport for about SAR 750
                            without Ziyarat. Ours is SAR {TRIP_THREE_LEGS} for those three legs, with Ziyarat added for SAR {S.madZiyarat}.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Inside */}
            <Section id="inside">
                <SectionHeading
                    title="Inside the Hyundai Staria 2026"
                    intro="The Staria is a large minivan built in South Korea and sold in Saudi Arabia in 7 and 9 seat versions. We run ours with up to seven passengers, so every pilgrim has a proper seat and the luggage still fits."
                />
                <ul className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {GALLERY.map((g) => (
                        <li key={g.src}>
                            <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] bg-slate-50 ring-1 ring-slate-200">
                                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className={g.contain ? 'object-contain p-4' : 'object-cover'} />
                            </div>
                            <p className="mt-2 text-sm text-slate-600">{g.caption}</p>
                        </li>
                    ))}
                </ul>
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <DataTable caption="Hyundai Staria 2026 specifications, Saudi model" headers={['Specification', 'Hyundai Staria 2026 (Saudi model)']} rows={SPECS} stickyFirstColumn />
                        <p className="mt-3 text-sm text-slate-500">Specifications from Saudi car listings for the 2026 model.</p>
                    </div>
                    <div>
                        <SubHeading>Why the Size Matters to Pilgrims</SubHeading>
                        <CheckList items={SIZE_POINTS} />
                    </div>
                </div>
            </Section>

            {/* Fit */}
            <Section id="fit" tone="muted">
                <SectionHeading
                    title="How Much Luggage Fits in a Staria?"
                    intro="About six large suitcases fit behind the last row, plus hand bags under the seats. Zamzam cartons fit too, but for seven people with seven suitcases and seven cartons on the way home, choose a Toyota Hiace instead."
                />
                <SubHeading>Will Your Group Fit? A Quick Check</SubHeading>
                <DataTable caption="Will your group fit in a Staria" headers={['Your group', 'Suitcases', 'Zamzam cartons', 'Staria?']} rows={FIT_CHECK} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>
                    Not sure? Send a photo of your bags on WhatsApp and we tell you which car fits. Bigger group? See the{' '}
                    <Link href="/fleet/toyota-hiace" className={link}>Toyota Hiace</Link>.
                </p>
                <div className="mt-10">
                    <SubHeading>Who the Staria Suits Best</SubHeading>
                    <CheckList items={SUITS} />
                </div>
            </Section>

            {/* Compare */}
            <Section id="compare">
                <SectionHeading title="Staria vs Our Other Cars" />
                <DataTable
                    caption="Staria compared with our other cars"
                    headers={['Car', 'Passengers', 'Suitcases (about)', 'Jeddah Airport to Makkah', 'Makkah to Madinah', 'Choose it when']}
                    rows={COMPARE.map((c) => [<Link key={c.name} href={c.href} className={link}>{c.name}</Link>, ...c.row])}
                    stickyFirstColumn
                />
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="Staria or GMC Yukon?">
                        Both seat seven. The <Link href="/services/vip-transport" className={link}>GMC Yukon</Link> is a big American SUV
                        with a more luxurious feel, and it costs twice as much from Makkah to Madinah, SAR {GMC_MAK_MAD} against SAR{' '}
                        {S.makMad}. The Staria gives more headroom, sliding doors and easier access for elders. Most families choose the
                        Staria and keep the difference for their trip.
                    </QA>
                    <QA q="Staria or H1 Starex?">
                        They cost the same and seat the same number of people. The Staria is the newer design, with bigger windows, a
                        quieter cabin and a smoother ride. When you book, ask for the Staria by name and we confirm it in writing.
                    </QA>
                </div>
                <p className={`mt-6 max-w-3xl ${prose}`}>
                    Not sure your family fits? See{' '}
                    <Link href={BLOG_PATHS.stariaPeopleBags} className={link}>Hyundai Staria for Umrah: how many people and bags fit</Link>.
                    For bigger groups, see <Link href={BLOG_PATHS.stariaOrHiace} className={link}>Staria or Hiace for Umrah</Link>, and for
                    the two Hyundai vans, <Link href={BLOG_PATHS.stariaOrStarex} className={link}>Staria or H1 Starex for Umrah</Link>.
                </p>
            </Section>

            {/* Common trips */}
            <Section tone="muted">
                <SectionHeading title="Common Trips Where Families Pick the Staria" />
                <DataTable caption="Common trips where families pick the Staria" headers={['Situation', 'Why the Staria works']} rows={COMMON_TRIPS} stickyFirstColumn />
                <div className="mt-10">
                    <SubHeading>Tips From Our Drivers for a Staria Trip</SubHeading>
                    <CheckList items={DRIVER_TIPS} />
                </div>
            </Section>

            {/* Step by step */}
            <Section id="trip">
                <SectionHeading title="A Staria Trip, Step by Step" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>At the Airport</SubHeading>
                        <p className={prose}>
                            At Jeddah, your driver meets you at the arrivals exit of Terminal 1, Terminal 4 or the Hajj and Umrah Terminal,
                            and at Madinah Airport outside arrivals. He loads the bags through the wide rear door while your family climbs in
                            through the sliding doors, out of the heat.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>At Your Hotel</SubHeading>
                        <p className={prose}>
                            Near the Clock Tower in Ajyad, on Ibrahim Al Khalil Road or in Misfalah, police close some roads at prayer times.
                            The Staria is long, so your driver uses the hotel&apos;s vehicle entrance or the nearest open street and sends you
                            the exact point on WhatsApp. In Aziziyah, Kudai, Al Shisha and the Madinah Central Area inside King Faisal Road,
                            he usually stops right at the door.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>On the Highway</SubHeading>
                        <p className={prose}>
                            On the drive between Makkah and Madinah, about 450 km, your driver stops at a service station for prayer,
                            washrooms and tea. If you are going from Madinah to Makkah for Umrah, he stops at Dhul Hulayfah, also called
                            Abyar Ali, so you can put on Ihram. See our <Link href="/services/makkah-madinah-taxi" className={link}>Makkah
                            Madinah taxi</Link> guide.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>On Ziyarat Days</SubHeading>
                        <p className={prose}>
                            In Makkah we visit Jabal al Nour, Jabal Thawr, Arafat, Muzdalifah and Mina, with a Staria booked by the hour
                            from SAR {S.hourly}. In Madinah, the Staria Ziyarat to Masjid Quba, Mount Uhud and Masjid al Qiblatain costs SAR{' '}
                            {S.madZiyarat}. Easy sliding doors make the many stops simple for elders. More on our{' '}
                            <Link href="/services/ziyarat-tours" className={link}>Ziyarat tours</Link> page.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Booking */}
            <Section id="booking" tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Booking a Staria With Ahsas Cab" />
                        <NumberedList
                            items={[
                                `Message us on WhatsApp at ${BUSINESS_PHONE.display} with your route, date, flight or hotel, and number of people and bags.`,
                                'Ask for the Staria by name. We confirm the car and the fixed fare in writing, usually in under 5 minutes.',
                                "Get your driver's name and number before the ride.",
                                'Pay after the ride, in cash or by card. No deposit, and free cancellation.',
                            ]}
                        />
                        <p className={`mt-4 ${prose}`}>On a dedicated Umrah visa, your rides must be linked in Nusuk. We do this for you.</p>
                    </div>
                    <div className="flex flex-col justify-center gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                        <p className="font-playfair text-2xl font-bold text-white">Ask for the Staria by name</p>
                        <p className="text-slate-300">Send your route, dates and group size. We reply with one fixed fare for the whole car.</p>
                        <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                        <CallButton />
                    </div>
                </div>
            </Section>

            {/* Trust */}
            <Section>
                <SectionHeading title="Why Families Trust Our Staria Rides" />
                <div className="grid gap-8 lg:grid-cols-2">
                    <DataTable caption="Ahsas Cab trust points" headers={['Ahsas Cab', 'Details']} rows={TRUST} stickyFirstColumn />
                    <p className={prose}>
                        Guests in our Google reviews most often mention punctual, polite drivers, comfortable trips and clean, new cars. Rated{' '}
                        {GOOGLE_RATING.score} out of 5 from {GOOGLE_RATING.count} Google reviews.
                    </p>
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={STARIA_FAQS} />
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
                    title="Book Your Hyundai Staria"
                    intro={`Send your route, dates and group size on WhatsApp or call ${BUSINESS_PHONE.display}. You get one fixed fare in under 5 minutes, a named driver before your ride, and you pay only when you arrive.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
