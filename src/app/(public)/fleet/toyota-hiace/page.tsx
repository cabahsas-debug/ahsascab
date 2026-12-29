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
    ARABIC, COMPARE, DRIVER_TIPS, FARE_MAX, FARE_MIN, FARE_TABLE, FIT_CHECK, GROUP_HEADERS, GROUP_SIZES, H, HIACE_FAQS, LEADER_CHECKLIST,
    NUMBERS_MATTER, PICKUP_POINTS, QUICK_FACTS, RELATED, RIDE_TIMES, ROUTE_FARES, SAMPLE_MESSAGE, SPECS, TRAIN_VS_VAN, TRIP_TABLE, TRIP_TOTAL, TRUST,
} from '@/data/hiace-content';

const PATH = '/fleet/toyota-hiace';
const TITLE = 'Toyota Hiace 2026/2027 | Group Umrah Transport';
const DESCRIPTION = `Toyota Hiace for group Umrah: up to 11 pilgrims, 10 suitcases, Jeddah Airport to Makkah SAR ${H.jedMak} per van, pay after the ride. WhatsApp ${BUSINESS_PHONE.display}.`;
const HERO_IMAGE = '/images/real/hiace-side.webp';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I want to book a Toyota Hiace. Route: , date: , flight or hotel: , head count: , suitcases: ');
const GALLERY = [
    { src: '/images/real/hiace-front.webp', alt: 'White Ahsas Cab Toyota Hiace, front view', caption: 'Front view: high roof commuter van' },
    { src: '/images/real/hiace-hotel-street.webp', alt: 'Ahsas Cab Toyota Hiace parked outside hotels', caption: 'Outside the hotel, ready for the group' },
    { src: '/images/fleet/hiace.png', alt: 'Toyota Hiace commuter van, full length studio image', caption: 'Full length: seats for eleven and a luggage area', contain: true },
];

const TOC = [
    { id: 'fares', label: 'Fares' },
    { id: 'per-person', label: 'Cost per person' },
    { id: 'inside', label: 'Inside the Hiace' },
    { id: 'fit', label: 'Will we fit?' },
    { id: 'compare', label: 'Compare vehicles' },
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
        keywords: ['Toyota Hiace Umrah', 'Hiace van Makkah', 'group taxi Jeddah Airport', '11 seater van Makkah', 'Umrah group transport', 'تويوتا هايس مكة'],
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
                name: 'Toyota Hiace with driver, Ahsas Cab',
                description: DESCRIPTION,
                image: `${baseUrl}${HERO_IMAGE}`,
                url: `${baseUrl}${PATH}`,
                brand: { '@type': 'Brand', name: 'Toyota' },
                model: 'Hiace Commuter',
                vehicleSeatingCapacity: 11,
                fuelType: 'Petrol',
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: FARE_MIN,
                    highPrice: FARE_MAX,
                    offerCount: ROUTE_FARES.length,
                    offers: ROUTE_FARES.map((r) => ({
                        '@type': 'Offer',
                        name: `${r.name}, Toyota Hiace`,
                        price: r.price,
                        priceCurrency: 'SAR',
                        availability: 'https://schema.org/InStock',
                        seller: { '@id': businessSchemaId(baseUrl) },
                    })),
                },
            },
            faqPageSchema(HIACE_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function ToyotaHiacePage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="Toyota Hiace 2026/2027: Group Umrah Transport"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle={`When eleven pilgrims land at Jeddah together, nobody wants to split the group across three taxis at 2 am. The Toyota Hiace keeps everyone in one van: parents, grandparents, children and every suitcase. With Ahsas Cab, a Hiace from Jeddah Airport to your Makkah hotel costs SAR ${H.jedMak} for the whole van, about SAR ${Math.round(H.jedMak / 11)} each for eleven people, paid after the ride.`}
                bgImage={HERO_IMAGE}
                ctaText="Book a Hiace on WhatsApp"
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs overrideLastItem="Toyota Hiace" />}
                alt="White Ahsas Cab Toyota Hiace high roof van, side view"
            />

            <PageToc items={TOC} />

            {/* Intro + quick facts */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
                    <div>
                        <div id="short-answer" className="rounded-[15px] bg-amber-50 p-5 ring-1 ring-amber-200">
                            <p className="font-semibold text-slate-900">Short answer</p>
                            <p className={`mt-1 ${prose}`}>
                                Book the Toyota Hiace if your group is 8 to 11 people, or 6 to 7 people with heavy luggage and Zamzam. It costs
                                less per person than any car in our fleet on long routes. For more than eleven, ask for our{' '}
                                <Link href="/fleet/toyota-coaster" className={link}>Toyota Coaster</Link>.
                            </p>
                        </div>
                        <p className="mt-4 text-sm text-slate-500">
                            Written by the Ahsas Cab team in Al Jamiah, Makkah, moving Umrah groups since 2015. Fares checked against our rate
                            list, specifications against Saudi Toyota listings, and other companies&apos; Hiace fares against their published
                            websites, in December 2026.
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
                        <DataTable caption="Toyota Hiace with Ahsas Cab, quick facts" headers={['Toyota Hiace with Ahsas Cab', 'Details']} rows={QUICK_FACTS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Toyota Hiace Fares on Every Umrah Route"
                    intro="One fixed price for the whole van, one way, in Saudi riyals. The more of you travel, the less each person pays."
                />
                <DataTable caption="Toyota Hiace fares per van" headers={['Route', 'Hiace fare (SAR)', 'About (USD)', 'Each person, 11 travelling']} rows={FARE_TABLE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. USD at the fixed rate of 3.75 riyals to the dollar.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="How much is a Toyota Hiace from Jeddah Airport to Makkah?">
                        SAR {H.jedMak} for the whole van with Ahsas Cab, about USD {Math.round(H.jedMak / 3.75)}. For eleven people that is
                        about SAR {Math.round(H.jedMak / 11)} each, paid after you reach your hotel.
                    </QA>
                    <QA q="What do other companies charge for a Hiace?">
                        We checked published Hiace fares in December 2026. One Umrah taxi company lists Jeddah Airport to a Makkah hotel at
                        SAR 500 and Makkah to Madinah at SAR 800. Another lists Makkah to Madinah at SAR 650 and a Madinah hotel to Jeddah
                        Airport at SAR 650. Our fixed fares for the same rides are SAR {H.jedMak}, SAR {H.makMad} and SAR {H.madJed}.
                    </QA>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Your Whole Umrah in a Hiace</SubHeading>
                    <DataTable caption="A whole Umrah trip in a Hiace" headers={['Leg', 'Fare']} rows={TRIP_TABLE} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>About SAR {Math.round(TRIP_TOTAL / 11)} each for a group of eleven, for every ride of the trip.</p>
                </div>
            </Section>

            {/* Per person + train */}
            <Section id="per-person">
                <SectionHeading title="What Each Person Pays, by Group Size" />
                <DataTable caption="Cost per person by group size" headers={GROUP_HEADERS} rows={GROUP_SIZES} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The van fare stays the same however many of you ride, so a full Hiace is the lowest cost per person in our fleet. Two
                    families can share one van and split the fare between them.
                </p>
                <div className="mt-10">
                    <SubHeading>Hiace or the Haramain Train for a Group of Eleven?</SubHeading>
                    <p className={`mb-4 ${prose}`}>Train tickets are priced per seat. The Hiace is priced per van.</p>
                    <DataTable caption="Haramain train versus Hiace for eleven people" headers={['Trip for 11 people', 'Haramain train, economy (about)', 'Hiace with Ahsas Cab']} rows={TRAIN_VS_VAN} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        The train reaches Madinah in about 2 hours, faster than the road. For a group, the Hiace costs far less and nobody
                        drags suitcases and Zamzam through two stations. Train fares change by date and class.
                    </p>
                </div>
                <CtaBox href={WHATSAPP} button="Get my group fare">
                    Travelling as a group? Send your route and head count on WhatsApp and get your fixed fare in under 5 minutes.
                </CtaBox>
            </Section>

            {/* Inside */}
            <Section id="inside" tone="muted">
                <SectionHeading
                    title="Inside the Toyota Hiace 2026/2027"
                    intro="The Hiace is the most common passenger van on Saudi roads, used by travel companies, hotels and large families across the Kingdom. Toyota sells it in Saudi Arabia through Abdul Latif Jameel Motors, so parts and service are available in Makkah, Jeddah and Madinah. The people carrier version is called the Hiace Commuter, with a high roof and 13 seats. We carry up to eleven passengers in ours, so every pilgrim has a seat and the luggage still fits."
                />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <DataTable caption="Toyota Hiace Commuter specifications, Saudi model" headers={['Specification', 'Toyota Hiace Commuter (Saudi model)']} rows={SPECS} stickyFirstColumn />
                        <p className="mt-3 text-sm text-slate-500">
                            Specifications from Saudi car listings for the 2026 Hiace Commuter. We update this table when Toyota publishes the
                            2027 Saudi specifications.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Why These Numbers Matter on Umrah</SubHeading>
                        <CheckList items={NUMBERS_MATTER} />
                        <div className="mt-6">
                            <Card>
                                <SubHeading>What the 2026/2027 Hiace Means for You</SubHeading>
                                <p className={prose}>
                                    The current Hiace is the long nose generation: the engine sits in front of the cabin, not under the front
                                    seats. In plain words, the cabin is quieter and there is more room in front of the driver to absorb a crash.
                                    If you remember older flat nose Hiace vans from past Umrah trips, this one rides very differently.
                                </p>
                            </Card>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Fit */}
            <Section id="fit">
                <SectionHeading title="Will Your Group Fit in a Hiace?" />
                <DataTable caption="Will your group fit in a Hiace" headers={['Your group', 'Suitcases', 'Zamzam bottles', 'Hiace?']} rows={FIT_CHECK} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>Not sure? Send a photo of your bags on WhatsApp and we tell you if one Hiace is enough.</p>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Zamzam and Suitcases on the Way Home</SubHeading>
                        <p className={prose}>
                            Most airlines let each pilgrim check one sealed 5 litre Zamzam bottle, separate from the suitcases. Some airlines
                            flying out of Jeddah allow it only for Umrah or Hajj visa holders, so check with yours before you buy. Jeddah
                            Airport does not accept bags tied with rope, wrapped in cloth or round in shape, so repack in normal suitcases
                            before your ride to the airport. A group of eleven going home often carries more than it came with, so tell us the
                            final bag count when you book the return.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Groups With Elders and Wheelchairs</SubHeading>
                        <p className={prose}>
                            The high roof and the wide sliding door make the Hiace the easiest van in our fleet for elders. Seat them in the
                            first passenger row, next to the door, so they do not climb past other seats. Folding wheelchairs travel behind the
                            last row. Tell us how many chairs and walkers you have so we keep that space free.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Compare */}
            <Section id="compare" tone="muted">
                <SectionHeading title="Hiace vs Our Other Vehicles" />
                <DataTable
                    caption="Hiace compared with our other vehicles"
                    headers={['Vehicle', 'Passengers', 'Suitcases (about)', 'Jeddah Airport to Makkah', 'Makkah to Madinah', 'Choose it when']}
                    rows={COMPARE.map((c) => [<Link key={c.name} href={c.href} className={link}>{c.name}</Link>, ...c.row])}
                    stickyFirstColumn
                />
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="One Hiace or two cars?">
                        For a group of ten from Jeddah Airport to Makkah, one Hiace costs SAR {H.jedMak}. Two Starex vans cost SAR{' '}
                        {H.starexJedMak * 2}, and three Camrys cost SAR {H.camryJedMak * 3}. One van also means one driver to call, one
                        pickup point and no family waiting for the second car at the hotel.
                    </QA>
                    <QA q="Hiace or Starex?">
                        Pick the <Link href="/fleet/hyundai-starex" className={link}>Starex</Link> when you are seven or fewer with normal
                        luggage. It saves SAR {H.jedMak - H.starexJedMak} from Jeddah Airport to Makkah. Pick the Hiace when you are eight or
                        more, or when seven people each carry a suitcase and Zamzam on the way home.
                    </QA>
                    <QA q="Hiace or Coaster?">
                        The Hiace is the bigger choice for one extended family. The Coaster is a small bus for a full Umrah group. For 12 to
                        14 people, a Hiace plus a Camry costs SAR {H.jedMak + H.camryJedMak} from Jeddah Airport to Makkah, less than the
                        Coaster at SAR {H.coasterJedMak}. From Makkah to Madinah the Coaster is cheaper, SAR {H.coasterMakMad} against SAR{' '}
                        {H.makMad + H.camryMakMad} for the pair. Ask us to compare both when you book.
                    </QA>
                    <QA q="Hiace or the hotel shuttle bus?">
                        Some Makkah hotels run free shuttles to the Haram, and some Umrah agents include shared buses from the airport. A
                        shared bus waits until it is full and stops at several hotels. A private Hiace leaves when your group is ready and
                        goes straight to your hotel.
                    </QA>
                </div>
            </Section>

            {/* Step by step */}
            <Section id="trip">
                <SectionHeading title="A Group Trip in the Hiace, Step by Step" />
                <SubHeading>How Long Each Ride Takes</SubHeading>
                <DataTable caption="Distance and driving time for each Hiace ride" headers={['Ride', 'Distance (about)', 'Driving time (about)']} rows={RIDE_TIMES} stickyFirstColumn />
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>At the Airport</SubHeading>
                        <p className={prose}>
                            At Jeddah, your driver meets the group at the arrivals exit of Terminal 1, Terminal 4 or the Hajj and Umrah
                            Terminal. Since 17 October 2026, flights that used the North Terminal moved to Terminal 4 and the Hajj and Umrah
                            Terminal, and low cost airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air use Terminal 4. Send your
                            flight number and we check the terminal for you.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            With eleven people, immigration and baggage claim take time. Share your flight number so your driver knows the
                            real landing time. Keep one group leader on WhatsApp with him so the whole group walks out to one meeting point.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>At Your Hotel</SubHeading>
                        <p className={prose}>
                            Near the Clock Tower in Ajyad, on Ibrahim Al Khalil Road and in Misfalah, police close some roads at prayer times,
                            and a tall van cannot always reach the hotel door. Your driver uses the hotel&apos;s vehicle entrance or the nearest
                            open street and sends the point on WhatsApp. In Aziziyah, Kudai, Al Shisha and Madinah&apos;s Central Area inside
                            King Faisal Road, he usually stops at the door.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Going home, leave your Makkah hotel about 5.5 to 6 hours before an international flight. Loading eleven people&apos;s
                            suitcases and Zamzam takes 15 to 20 minutes on its own.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Where Your Hiace Picks You Up</SubHeading>
                    <DataTable caption="Where your Hiace picks you up" headers={['Area', 'Where the van stops']} rows={PICKUP_POINTS} stickyFirstColumn />
                </div>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>On the Highway</SubHeading>
                        <p className={prose}>
                            Between Makkah and Madinah, your driver stops at a service station for prayer, washrooms and tea. Going from
                            Madinah to Makkah for Umrah, he stops at Dhul Hulayfah, also called Abyar Ali, so the whole group can put on Ihram.
                            See our <Link href="/services/makkah-madinah-taxi" className={link}>Makkah Madinah taxi</Link> guide.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>On Ziyarat Days</SubHeading>
                        <p className={prose}>
                            In Makkah the Hiace visits Jabal al Nour, Jabal Thawr, Arafat, Muzdalifah and Mina, booked by the hour from SAR{' '}
                            {H.hourly}. In Madinah, Ziyarat to Masjid Quba, Mount Uhud and Masjid al Qiblatain costs SAR {H.madZiyarat} for the
                            whole van, about SAR {Math.round(H.madZiyarat / 11)} each for eleven. More on our{' '}
                            <Link href="/services/ziyarat-tours" className={link}>Ziyarat tours</Link> page.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Tips From Our Drivers for a Group Trip</SubHeading>
                        <CheckList items={DRIVER_TIPS} />
                    </div>
                    <div>
                        <SubHeading>A Few Arabic Words for the Group</SubHeading>
                        <DataTable
                            caption="Arabic words for the group"
                            headers={['Say this', 'Arabic', 'Meaning']}
                            rows={ARABIC.map(([say, ar, mean]) => [say, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, mean])}
                            stickyFirstColumn
                        />
                        <p className={`mt-3 ${prose}`}>With our drivers your group can simply speak Urdu or English.</p>
                    </div>
                </div>
            </Section>

            {/* Booking */}
            <Section id="booking" tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Booking a Toyota Hiace With Ahsas Cab" />
                        <NumberedList
                            items={[
                                `Message us on WhatsApp at ${BUSINESS_PHONE.display} with your route, date, flight or hotel, head count and number of suitcases.`,
                                'Ask for the Hiace. We confirm the van and the fixed fare in writing, usually in under 5 minutes.',
                                "Get your driver's name and number before the ride.",
                                'Pay after the ride, in cash or by card. No deposit, and free cancellation.',
                            ]}
                        />
                        <div className="mt-8">
                            <SubHeading>Checklist for the Group Leader</SubHeading>
                            <CheckList items={LEADER_CHECKLIST} />
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="flex flex-col justify-center gap-4 rounded-[15px] bg-secondary p-6 md:p-8 text-slate-200">
                            <p className="font-playfair text-2xl font-bold text-white">Ask for the Hiace</p>
                            <p className="text-slate-300">Send your route, dates and head count. We reply with one fixed fare for the whole van.</p>
                            <WhatsAppButton href={getWhatsAppLink(SAMPLE_MESSAGE)}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                            <CallButton />
                        </div>
                        <div>
                            <SubHeading>Copy This WhatsApp Message</SubHeading>
                            <blockquote className="rounded-[15px] bg-white p-4 text-slate-800 ring-1 ring-slate-200">{SAMPLE_MESSAGE}</blockquote>
                            <p className={`mt-3 ${prose}`}>
                                With these details we confirm your fixed fare in one reply. After booking, follow your ride on our{' '}
                                <Link href="/track-booking" className={link}>track your booking</Link> page.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <QA q="On a dedicated Umrah visa?">
                        Your rides must be linked in Nusuk. We do this for the whole group. If you face a problem with a Nusuk booking, the
                        Ministry of Hajj and Umrah helpline is <a href="tel:1966" className={link}>1966</a> inside Saudi Arabia, or{' '}
                        <a href="tel:+966920002814" className={link}>+966 920002814</a> from abroad.
                    </QA>
                    <QA q="Ramadan and school holidays">
                        More groups ask for Hiace vans at the same time. Message us as soon as your flights are fixed, and read our{' '}
                        <Link href="/terms" className={link}>terms of use</Link> for cancellation and waiting rules.
                    </QA>
                </div>
            </Section>

            {/* Trust */}
            <Section>
                <SectionHeading title="Why Groups Trust Ahsas Cab" />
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
                <FaqList items={HIACE_FAQS} />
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
                    title="Book Your Group Van"
                    intro={`Send your route, dates and head count on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare in under 5 minutes, a named driver before your ride, and payment only when you arrive.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
