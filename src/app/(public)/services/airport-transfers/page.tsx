import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Star } from 'lucide-react';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_ADDRESS_LINE, BUSINESS_MAP_URL, BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Hero from '@/components/common/Hero';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CallButton, CtaBox, FaqList, NumberedList, PageToc, WhatsAppButton, faqPageSchema } from '@/components/services/ContentBlocks';
import { DRIVERS, GOOGLE_RATING, REVIEWS } from '@/data/home-content';
import {
    AIRPORT_FAQS, AIRPORT_WORDS, COMPARISON, INCLUDED, JEDDAH_AREAS, LUGGAGE_ROWS, MAKKAH_AREAS, ON_YOUR_TERMS, OUR_SERVICES,
    PRICE_FROM_JEDDAH, PRICE_HIGH, PRICE_ROWS, PRICE_VEHICLES, QUICK_FACTS, STEPS, TERMINALS, UMRAH_TIPS,
    VEHICLE_CARDS, WHY_US, priceColumn,
} from '@/data/airport-transfers-content';

const PATH = '/services/airport-transfers';
const TITLE = 'Airport Transfers Jeddah: Fixed Price, T1, T4 and Hajj';
const DESCRIPTION = 'Airport transfers Jeddah with your driver waiting at Terminal 1, Terminal 4 or the Hajj Terminal. Fixed SAR price to Makkah, Madinah and Jeddah hotels.';
const HERO_IMAGE = '/images/routes/jeddah-airport-hero-professional.png';
const WHATSAPP = getWhatsAppLink('Salam Ahsas Cab, I need a Jeddah airport transfer. Flight number: , Date: , Hotel: , People: ');

const TOC = [
    { id: 'what-are', label: 'What are airport transfers' },
    { id: 'why-us', label: 'Why us' },
    { id: 'how-it-works', label: 'How it works' },
    { id: 'terminals', label: 'Terminal guide' },
    { id: 'prices', label: 'Prices 2026' },
    { id: 'vehicles', label: 'Vehicles' },
    { id: 'hotels', label: 'Hotels' },
    { id: 'umrah-tips', label: 'Umrah tips' },
    { id: 'compare', label: 'Taxi vs train' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'faq', label: 'FAQs' },
];

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: [
            'Jeddah airport transfer', 'Jeddah airport to Makkah taxi', 'Jeddah airport Terminal 1 pickup', 'Jeddah airport Terminal 4',
            'Hajj Terminal pickup', 'King Abdulaziz International Airport taxi', 'توصيل مطار جدة', 'صالة الحج والعمرة',
        ],
        canonicalUrl: PATH,
        image: HERO_IMAGE,
    });
    // The SEO title is used as given, without the site-name suffix (keeps it under 60 characters).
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
                name: 'Jeddah Airport Transfers',
                serviceType: 'Airport transfer',
                description: DESCRIPTION,
                url: `${baseUrl}${PATH}`,
                image: `${baseUrl}${HERO_IMAGE}`,
                provider: { '@id': businessSchemaId(baseUrl) },
                areaServed: ['Jeddah', 'Makkah', 'Madinah', 'Taif'].map((name) => ({ '@type': 'City', name })),
                availableChannel: { '@type': 'ServiceChannel', servicePhone: BUSINESS_PHONE.e164 },
                hoursAvailable: 'Mo-Su 00:00-23:59',
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'SAR',
                    lowPrice: PRICE_FROM_JEDDAH,
                    highPrice: PRICE_HIGH,
                    availability: 'https://schema.org/InStock',
                },
            },
            faqPageSchema(AIRPORT_FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function AirportTransfersPage() {
    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            <Hero
                title="Airport Transfers Jeddah: Your Driver Waits at the Right Terminal"
                titleClassName="text-3xl md:text-5xl lg:text-6xl"
                subtitle="Land at Terminal 1, Terminal 4 or the Hajj Terminal and find your driver holding your name. One fixed SAR price to Makkah, Madinah or any Jeddah hotel, with flight tracking included. A licensed Saudi company with a local WhatsApp number. Book in 2 minutes."
                bgImage={HERO_IMAGE}
                ctaText={`Book on WhatsApp: ${BUSINESS_PHONE.display}`}
                ctaLink={WHATSAPP}
                secondaryCtaText="Call now"
                secondaryCtaLink={BUSINESS_PHONE.href}
                layout="center"
                breadcrumbs={<Breadcrumbs />}
                alt="Private car waiting for pilgrims at Jeddah airport"
            />

            <PageToc items={TOC} />

            {/* What are airport transfers */}
            <Section id="what-are">
                <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
                    <div>
                        <SectionHeading title="What Are Airport Transfers in Jeddah?" />
                        <div className="space-y-4 text-base md:text-lg leading-relaxed text-slate-700">
                            <p>
                                Airport transfers in Jeddah are private cars or vans, booked in advance, that meet you at King
                                Abdulaziz International Airport (JED). They take you straight to your hotel in Jeddah, Makkah or
                                Madinah. You agree the price before you fly, so there is no meter and no haggling at the curb.
                            </p>
                            <p>
                                Jeddah airport is busy. It handled 53.4 million passengers in 2025, the most ever at a Saudi airport,
                                and on its record day in January 2026 more than 195,300 travellers passed through. That is why a driver
                                who already knows your flight, your terminal and your hotel saves you time and stress the moment you
                                land.
                            </p>
                        </div>
                    </div>
                    <Card className="bg-slate-50">
                        <SubHeading>Quick facts</SubHeading>
                        <dl className="divide-y divide-slate-200">
                            {QUICK_FACTS.map((f) => (
                                <div key={f.label} className="flex items-start justify-between gap-4 py-3">
                                    <dt className="text-sm text-slate-500">{f.label}</dt>
                                    <dd className="text-right">
                                        <span className="font-bold text-secondary">{f.value}</span>
                                        <span className="block text-xs text-slate-500">{f.note}</span>
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </Card>
                </div>
            </Section>

            {/* Why us */}
            <Section id="why-us" tone="muted">
                <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_1fr]">
                    <SectionHeading
                        title="Why Choose Our Airport Transfers Jeddah to Makkah"
                        intro="Most pilgrims land tired, often at night, with parents and heavy bags. Our airport transfers Jeddah to Makkah are built around that moment."
                    />
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] shadow-lg">
                        <Image
                            src="/images/blog/jeddah-airport-terminal.png"
                            alt="GMC Yukon with its driver waiting outside a Jeddah airport terminal"
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover"
                        />
                    </div>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    {WHY_US.map((w) => (
                        <Card key={w.title}>
                            <SubHeading>{w.title}</SubHeading>
                            <p className="leading-relaxed text-slate-700">{w.text}</p>
                        </Card>
                    ))}
                    <Card>
                        <SubHeading>Travel on Your Terms: Stops, Child Seats and Meet and Greet</SubHeading>
                        <CheckList items={ON_YOUR_TERMS} />
                    </Card>
                </div>
            </Section>

            {/* How it works */}
            <Section id="how-it-works">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="How Your Jeddah Airport to Makkah Transfer Works" />
                        <NumberedList items={STEPS.map((s) => <span key={s.title}><strong className="text-secondary">{s.title}</strong> {s.text}</span>)} />
                        <p className="mt-6 rounded-[15px] bg-slate-50 p-4 text-slate-700">
                            You pay in cash or by card at the end of the trip. Nothing is paid to strangers in the arrivals hall.
                        </p>
                    </div>
                    <div className="flex flex-col justify-center gap-3 rounded-[15px] bg-secondary p-6 md:p-8">
                        <p className="font-playfair text-2xl font-bold text-white">Send your flight number, hotel and group size</p>
                        <p className="text-slate-300">We reply with one fixed price for the whole car and your driver&apos;s details.</p>
                        <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                        <CallButton />
                    </div>
                </div>
            </Section>

            {/* Terminal guide */}
            <Section id="terminals" tone="muted">
                <SectionHeading
                    title="Jeddah Airport Terminal Guide: Where Your Driver Meets You"
                    intro="Check your ticket for your terminal before you fly. Jeddah airport changed in late 2026, and many older guides still send pilgrims to the wrong building."
                />
                <div className="grid gap-5 lg:grid-cols-3">
                    {TERMINALS.map((t) => (
                        <Card key={t.title}>
                            <SubHeading>{t.title}</SubHeading>
                            {t.arabic && <p lang="ar" dir="rtl" className="-mt-1 mb-3 text-lg text-slate-500">{t.arabic}</p>}
                            <p className="leading-relaxed text-slate-700">{t.text}</p>
                            <p className="mt-4 rounded-[15px] bg-amber-50 p-4 leading-relaxed text-slate-700">
                                <span className="flex items-center gap-1.5 font-semibold text-secondary">
                                    <MapPin className="h-4 w-4 text-amber-700" aria-hidden /> Meeting point
                                </span>
                                {t.meet}
                            </p>
                        </Card>
                    ))}
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>What About the North Terminal?</SubHeading>
                        <p className="leading-relaxed text-slate-700">
                            All flights from the North Terminal moved to Terminal 4 and the Hajj and Umrah Terminal in October 2026.
                            If a guide or a driver tells you to go there, double check with your airline.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Moving Between Terminals</SubHeading>
                        <p className="leading-relaxed text-slate-700">
                            A shuttle bus links the terminals. Look for the desk marked &quot;Transfer between terminals&quot;.
                            Pilgrims report a ticket price of about SAR 23 per person.
                        </p>
                    </Card>
                </div>

                <div className="mt-10">
                    <SubHeading>Words to know at Jeddah airport</SubHeading>
                    <p className="mb-4 max-w-3xl leading-relaxed text-slate-700">
                        Signs are in Arabic and English. These are the words drivers and staff use most.
                    </p>
                    <DataTable
                        caption="Arabic and Urdu words used at Jeddah airport"
                        headers={['English', 'Arabic', 'Urdu or common use']}
                        rows={AIRPORT_WORDS.map(([en, ar, ur]) => [en, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, ur])}
                    />
                </div>

                <CtaBox href={WHATSAPP} button="Ask for my terminal">
                    Not sure which terminal you land at? Send your flight number on WhatsApp ({BUSINESS_PHONE.display}) and we
                    will tell you the terminal and the exact meeting point.
                </CtaBox>
            </Section>

            {/* Prices */}
            <Section id="prices">
                <SectionHeading
                    title="Fixed Prices and Routes from Jeddah Airport 2026"
                    intro="Our airport transfers Jeddah prices are per vehicle, not per person, and include the driver, fuel and airport parking. For comparison, airport taxis to Makkah usually charge SAR 150 to 250 on the meter."
                />
                <DataTable
                    caption="Fixed transfer prices from Jeddah airport by vehicle"
                    stickyFirstColumn
                    headers={['Route from Jeddah Airport', 'Distance', 'Time', ...PRICE_VEHICLES.map(priceColumn)]}
                    rows={PRICE_ROWS.map((r) => [
                        r.route,
                        r.distance,
                        r.time,
                        ...r.prices.map((p, i) => <span key={i} className="whitespace-nowrap font-semibold text-secondary">{p}</span>),
                    ])}
                />
                <p className="mt-4 leading-relaxed text-slate-700">
                    Get your exact price in one message. Send your hotel name and group size on WhatsApp ({BUSINESS_PHONE.display}).
                    Route details:{' '}
                    <Link href="/routes/jeddah-airport-to-makkah" className={link}>Jeddah airport to Makkah taxi</Link>
                    {' · '}
                    <Link href="/routes/jeddah-airport-to-madinah" className={link}>Jeddah airport to Madinah transfer</Link>
                </p>

                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>What Is Included and What Costs Extra</SubHeading>
                        <CheckList items={INCLUDED} />
                    </Card>
                    <Card>
                        <SubHeading>Return Transfers: Makkah Hotel to Jeddah Airport</SubHeading>
                        <p className="leading-relaxed text-slate-700">
                            Book your return when you book your arrival. For an international flight, we pick you up from your
                            Makkah hotel about 5 hours before departure. That covers the drive, Haram area traffic and the 3 hour
                            check in time airlines ask for. If you are carrying Zamzam home, keep your passport and boarding pass
                            handy, because airport shops ask for both.
                        </p>
                        <Link href="/routes/makkah-to-jeddah-airport" className={`mt-4 inline-block ${link}`}>
                            Read more: Makkah hotel to Jeddah airport transfer
                        </Link>
                    </Card>
                </div>
            </Section>

            {/* Vehicles */}
            <Section id="vehicles" tone="muted">
                <SectionHeading
                    title="Vehicles for Your Jeddah to Makkah or Madinah Transfer"
                    intro="Every car is clean and air conditioned. In Jeddah's summer heat of 40 to 45°C, that matters from the first minute."
                />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {VEHICLE_CARDS.map((v) => (
                        <Card key={v.title} className="flex flex-col p-0 md:p-0 overflow-hidden">
                            <div className="relative aspect-[16/10] bg-white">
                                <Image src={v.image} alt={v.title.split(': ').pop()!} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain p-4" />
                            </div>
                            <div className="p-6">
                                <SubHeading>{v.title}</SubHeading>
                                <p className="leading-relaxed text-slate-700">{v.text}</p>
                                <Link href={v.href} className={`mt-3 inline-block ${link}`}>See this vehicle</Link>
                            </div>
                        </Card>
                    ))}
                </div>
                <div className="mt-10">
                    <SubHeading>Luggage guide</SubHeading>
                    <DataTable
                        caption="How many passengers and bags each vehicle carries"
                        stickyFirstColumn
                        headers={['Vehicle', 'Passengers', 'Large suitcases', 'Cabin bags', 'Zamzam cartons (5 L)', 'Wheelchair']}
                        rows={LUGGAGE_ROWS}
                    />
                    <p className="mt-4 text-slate-700">Not sure which car fits? Send us a photo of your bags on WhatsApp and we will pick the right one.</p>
                </div>
            </Section>

            {/* Hotels */}
            <Section id="hotels">
                <SectionHeading
                    title="Hotel Pickups and Drop Offs in Jeddah, Makkah and Madinah"
                    intro="We reach any hotel in Jeddah, Makkah or Madinah. Give us the hotel name and we plan the closest legal drop point."
                />
                <div className="grid gap-5 lg:grid-cols-3">
                    <Card>
                        <SubHeading>Jeddah Airport Hotel Transfers Across the City</SubHeading>
                        <CheckList items={JEDDAH_AREAS} />
                    </Card>
                    <Card>
                        <SubHeading>Makkah Hotels We Drive to Every Day</SubHeading>
                        <CheckList items={MAKKAH_AREAS} />
                    </Card>
                    <Card>
                        <SubHeading>Hotel Inside Terminal 1</SubHeading>
                        <p className="leading-relaxed text-slate-700">
                            If you land late and fly out again early, Terminal 1 has a transit hotel inside the departures area. Our
                            Jeddah airport hotel transfers can pick you up from there the next morning.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Umrah tips */}
            <Section id="umrah-tips" tone="muted">
                <SectionHeading
                    title="Arriving for Umrah: Miqat, Ihram and Nusuk Tips"
                    intro="Most of our passengers are Umrah pilgrims. These are the points they ask us about most."
                />
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {UMRAH_TIPS.map((t) => (
                        <Card key={t.label}>
                            <p className="mb-2 font-bold text-secondary">{t.label}</p>
                            <p className="leading-relaxed text-slate-700">{t.text}</p>
                        </Card>
                    ))}
                </div>
                <p className="mt-8 max-w-3xl leading-relaxed text-slate-700">
                    After Umrah, many families add a tour of the historical sites. See our{' '}
                    <Link href="/services/ziyarat-tours" className={link}>ziyarat places in Makkah guide</Link> and the{' '}
                    <Link href="/routes/makkah-to-madinah-taxi" className={link}>Makkah to Madinah taxi</Link> page for the next part
                    of your trip.
                </p>
            </Section>

            {/* Comparison */}
            <Section id="compare">
                <SectionHeading
                    title="Taxi, Careem, Haramain Train or Private Transfer: Which Is Best?"
                    intro="Each option suits a different traveller. Here is an honest comparison for the trip from Jeddah airport to a Makkah hotel."
                />
                <DataTable
                    caption="Ways to travel from Jeddah airport to a Makkah hotel"
                    stickyFirstColumn
                    headers={['Option', 'Typical cost', 'Door to door', 'Waits for delays', 'Best for']}
                    rows={COMPARISON}
                />
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Know your rights in an airport taxi</SubHeading>
                        <p className="leading-relaxed text-slate-700">
                            The Transport General Authority (TGA) requires every taxi driver to switch on the meter at the start of
                            the trip. If he does not, the ride is free, and the driver faces a SAR 3,000 fine. You can complain on
                            the TGA call centre number 19929.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>About the Haramain train</SubHeading>
                        <p className="leading-relaxed text-slate-700">
                            The station is linked directly to Terminal 1, and the ride to Makkah takes about 45 minutes. But Makkah
                            station is in Al Rusaifah, about 3.5 km from the Haram, so you still need a taxi for the last part with
                            all your bags.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Trust */}
            <Section tone="muted">
                <SectionHeading title="Professional Airport Transfers in Jeddah You Can Trust" />
                <div className="grid gap-5 lg:grid-cols-2">
                    <Card>
                        <SubHeading>Our Services</SubHeading>
                        <CheckList
                            items={OUR_SERVICES.map((s) =>
                                s.href ? <Link key={s.text} href={s.href} className="hover:text-amber-700 hover:underline underline-offset-4">{s.text}</Link> : s.text
                            )}
                        />
                    </Card>
                    <Card>
                        <SubHeading>Meet Our Drivers</SubHeading>
                        <p className="leading-relaxed text-slate-700">
                            {DRIVERS.slice(0, -1).join(', ')} and {DRIVERS[DRIVERS.length - 1]} drive the Jeddah to Makkah road
                            every day. Customers name our drivers in Google reviews for punctual pickups, careful driving and help
                            with heavy bags.
                        </p>
                        <p className="mt-4 text-sm text-slate-500">
                            Last updated: November 2026. Terminal changes, fares and TGA rules are checked against Jeddah Airports
                            Company, Saudi Gazette and Gulf News reports.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Reviews */}
            <Section id="reviews">
                <SectionHeading
                    title="What Our Passengers Say"
                    intro={`Rated ${GOOGLE_RATING.score} out of 5 from ${GOOGLE_RATING.count} Google reviews.`}
                />
                <div className="grid gap-5 md:grid-cols-3">
                    {REVIEWS.map((r) => (
                        <Card key={r.author}>
                            <div className="mb-3 flex gap-0.5 text-amber-500" aria-label="5 stars">
                                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" aria-hidden />)}
                            </div>
                            <blockquote className="leading-relaxed text-slate-700">&ldquo;{r.quote}&rdquo;</blockquote>
                            <p className="mt-3 text-sm font-semibold text-secondary">{r.author}, {r.year}</p>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* FAQ */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions About Jeddah Airport Pickups" />
                <FaqList items={AIRPORT_FAQS} />
            </Section>

            {/* Final CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Book Your Airport Transfer in Jeddah"
                    intro="Booking airport transfers Jeddah takes one message. Send three things on WhatsApp: your flight number, your hotel and how many people are travelling. We reply with one fixed price and your driver's details. Open 24 hours, every day."
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
                <a href={BUSINESS_MAP_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-slate-300 hover:text-primary">
                    <MapPin className="h-4 w-4" aria-hidden /> Office: {BUSINESS_ADDRESS_LINE}
                </a>
            </Section>
        </main>
    );
}
