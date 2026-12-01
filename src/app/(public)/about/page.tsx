import Link from 'next/link';
import Image from 'next/image';
import { getBaseUrl } from '@/lib/url-utils';
import { constructMetadata } from '@/lib/metadata';
import { businessSchemaId } from '@/lib/schema-server';
import { getSectionContent, getSectionImage } from '@/lib/content-service';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Hero from '@/components/common/Hero';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { Card, CheckList, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { BusinessDetails, CallButton, ReviewCards, WhatsAppButton } from '@/components/services/ContentBlocks';
import { DRIVERS, FARE_VEHICLES, GOOGLE_RATING } from '@/data/home-content';
import { FOUNDED_YEAR, PROMISES, SERVICES, VALUES } from '@/data/about-content';

const FLEET_LINKS: Record<string, string> = {
    camry: '/fleet/toyota-camry',
    staria: '/fleet/hyundai-staria',
    starex: '/fleet/hyundai-starex',
    gmc: '/services/vip-transport',
    hiace: '/fleet/toyota-hiace',
    coaster: '/fleet/toyota-coaster',
};

const WHATSAPP = getWhatsAppLink('Salam Ahsas Cab, I would like to plan my Umrah transport.');

export async function generateMetadata() {
    return constructMetadata({
        title: "About Ahsas Cab | Trusted Makkah Taxi Since 2015",
        description: "Learn about Ahsas Cab, the leading Umrah transport provider in Saudi Arabia. We offer safe, reliable, and comfortable journeys for pilgrims.",
        keywords: [
            // Brand & Identity (25)
            "About Ahsas Umrah Cab", "Ahsas Cab transport company", "Umrah transport agency Saudi Arabia", "pilgrim travel partners", "Makkah taxi company", "reliable Umrah transport provider", "trusted Umrah cab service", "best Umrah taxi in Jeddah", "licensed transport company Saudi Arabia", "professional Umrah drivers", "Umrah transport specialists", "Saudi Arabia premium car rental", "safe pilgrim transport", "experienced Umrah drivers Makkah", "Ahsas Cab reviews", "Ahsas Cab fleet", "Ahsas Cab history", "Umrah transport experts", "top rated Umrah taxi company", "certified Umrah transport", "Ahsas Cab mission", "Ahsas Cab vision", "pilgrim focused transport", "VIP Umrah services company", "Ahsas Cab contact info",
            // Core Services Offered (25)
            "Jeddah airport transfer services", "Makkah to Madinah transport services", "Madinah airport taxi services", "Ziyarat tour services Makkah", "Ziyarat tour services Madinah", "Umrah family transport services", "VIP vehicle rental Saudi Arabia", "GMC Yukon rental service", "Hyundai Staria rental service", "Toyota Hiace bus rental Makkah", "Umrah group transport services", "private car hire Makkah", "chauffeur driver service Jeddah", "wheelchair accessible Umrah transport", "luxury SUV rental Jeddah airport", "affordable Umrah taxi packages", "Umrah cab booking online", "24/7 Umrah taxi service", "instant Umrah cab booking", "WhatsApp Umrah taxi booking", "female pilgrim safe transport", "elderly pilgrim transport care", "Umrah transport corporate accounts", "Hajj and Umrah transport solutions", "Saudi railways train station transfer",
            // Trust & Reliability (25)
            "safe Umrah journey", "secure pilgrim transport", "transparent Umrah taxi pricing", "no hidden fees Umrah cab", "English speaking Umrah drivers", "Urdu speaking drivers Makkah", "Arabic speaking taxi drivers", "clean Umrah vehicles", "sanitized Umrah cabs", "punctual Umrah transport", "on time airport transfers Jeddah", "GPS tracked Umrah taxi", "insured Umrah transport", "comfortable ride to Makkah", "hassle free Umrah travel", "peace of mind Umrah transport", "family friendly Umrah taxi", "child seat available Umrah cab", "VIP treatment Umrah transport", "luxury travel experience Saudi Arabia", "excellent customer service Umrah cab", "5 star Umrah taxi", "trusted by thousands of pilgrims", "satisfaction guaranteed Umrah transport", "premium quality Umrah vehicles",
            // Target Market Locations (25)
            "Umrah transport UK pilgrims", "Umrah taxi for USA pilgrims", "Pakistan pilgrims Umrah cab", "Indian pilgrims Makkah transport", "Malaysia Umrah group bus", "Indonesia Umrah family van", "South Africa Umrah premium transport", "UAE residents Umrah taxi", "Dubai to Makkah transport", "Umrah transport for international travelers", "global Umrah packages transport", "Oman to Saudi Umrah cab", "Qatar to Makkah taxi", "Bahrain Umrah road transport guide", "Makkah hotels transfer", "Madinah hotels taxi", "Jeddah Islamic port passenger transfer", "Yanbu port to Makkah transport", "King Abdulaziz Airport taxi", "Prince Mohammad Bin Abdulaziz Airport cab", "Haramain High Speed Railway station taxi", "Makkah train station transfer", "Madinah train station to hotel cab", "Jeddah train station taxi", "Taif airport to Makkah cab"
        ],
        canonicalUrl: '/about',
    });
}

export default async function AboutPage() {
    const section = await getSectionContent('about-hero');
    const title = section?.title || "About Ahsas Cab";
    const subtitle = section?.subtitle || "Serving Guests of Allah with VIP Transport & Reliable Airport Transfers";
    const bgImage = getSectionImage(section, 'desktop') || "/images/blog/makkah-haram-view-new.png";

    const baseUrl = getBaseUrl();
    const years = new Date().getFullYear() - FOUNDED_YEAR;
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "@id": `${baseUrl}/about#webpage`,
        "url": `${baseUrl}/about`,
        "name": "About Ahsas Cab",
        "description": "Ahsas Cab is a Makkah taxi and Umrah transport company serving pilgrims since 2015.",
        "about": { "@id": businessSchemaId(baseUrl) },
        "mainEntity": { "@id": businessSchemaId(baseUrl) }
    };

    const facts = [
        { label: 'Founded', value: String(FOUNDED_YEAR), note: `${years} years of Umrah transport` },
        { label: 'Based in', value: 'Makkah', note: 'Office in Al Jamiah' },
        { label: 'Google rating', value: `${GOOGLE_RATING.score} / 5`, note: `${GOOGLE_RATING.count} reviews` },
        { label: 'Languages', value: 'Urdu, English, Arabic' },
        { label: 'Bookings', value: '24/7', note: 'On WhatsApp and phone' },
    ];

    return (
        <main className="overflow-x-hidden font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <Hero
                title={title}
                subtitle={subtitle}
                bgImage={bgImage}
                ctaText="Talk to us on WhatsApp"
                ctaLink={WHATSAPP}
                breadcrumbs={<Breadcrumbs />}
                alt="Masjid al Haram in Makkah"
            />

            {/* Who we are */}
            <Section>
                <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
                    <div>
                        <SectionHeading eyebrow="Who we are" title="A Makkah Transport Company Built for Pilgrims" />
                        <div className="space-y-4 text-base md:text-lg leading-relaxed text-slate-700">
                            <p>
                                Ahsas Cab (<span lang="ar" dir="rtl">احساس الرحلات</span>) is a taxi and Umrah transport company
                                based in Makkah. Since {FOUNDED_YEAR} we have driven pilgrims between Jeddah airport, Makkah, Madinah,
                                Taif and the ziyarat sites, in vehicles from a 4 seat Camry to a 21 seat Coaster.
                            </p>
                            <p>
                                Most of our passengers are families: parents on their first Umrah, children, heavy suitcases and
                                Zamzam cartons. Everything we do is built around them. You get one fixed price for the whole car
                                before you travel, a driver who speaks your language, and help from the airport door to the hotel
                                lobby.
                            </p>
                            <p>
                                We are a small, local team, not an overseas booking site. When you message us on WhatsApp, you talk
                                to the people who plan the drive.
                            </p>
                        </div>
                    </div>
                    <Card className="bg-slate-50">
                        <SubHeading>Ahsas Cab at a glance</SubHeading>
                        <dl className="divide-y divide-slate-200">
                            {facts.map((f) => (
                                <div key={f.label} className="flex items-start justify-between gap-4 py-3">
                                    <dt className="text-sm text-slate-500">{f.label}</dt>
                                    <dd className="text-right">
                                        <span className="font-bold text-secondary">{f.value}</span>
                                        {f.note && <span className="block text-xs text-slate-500">{f.note}</span>}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </Card>
                </div>
            </Section>

            {/* What we do */}
            <Section tone="muted">
                <SectionHeading eyebrow="What we do" title="Umrah Transport Services We Offer" />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {SERVICES.map((s) => (
                        <Link key={s.href} href={s.href} className="group rounded-[15px] border border-slate-200 bg-white p-6 md:p-7 shadow-sm transition hover:border-primary">
                            <SubHeading>{s.title}</SubHeading>
                            <p className="leading-relaxed text-slate-700">{s.text}</p>
                            <span className="mt-3 inline-block font-semibold text-amber-700 group-hover:underline underline-offset-4">Learn more</span>
                        </Link>
                    ))}
                </div>
            </Section>

            {/* How we work */}
            <Section>
                <div className="grid items-center gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading eyebrow="How we work" title="Our Promise to Every Passenger" />
                        <CheckList items={PROMISES} />
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] shadow-lg">
                        <Image
                            src="/images/blog/jeddah-airport-terminal.png"
                            alt="Ahsas Cab GMC Yukon and driver waiting outside Jeddah airport"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </Section>

            {/* Drivers */}
            <Section tone="muted">
                <SectionHeading
                    eyebrow="Our team"
                    title="Meet Our Drivers"
                    intro="Our drivers know the hotel streets of Ajyad, Misfalah and Aziziyah, the drop points near the Haram and every terminal at Jeddah airport. Between them they speak Urdu, English and Arabic."
                />
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {DRIVERS.map((name) => (
                        <li key={name} className="rounded-[15px] border border-slate-200 bg-white p-5 text-center shadow-sm">
                            <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-lg font-bold text-primary" aria-hidden>
                                {name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
                            </span>
                            <p className="font-semibold text-secondary">{name}</p>
                            <p className="text-sm text-slate-500">Driver, Makkah</p>
                        </li>
                    ))}
                </ul>
            </Section>

            {/* Fleet */}
            <Section>
                <SectionHeading
                    eyebrow="Our fleet"
                    title="Vehicles for Every Group Size"
                    intro="We pick the car by the number of passengers and suitcases, so nobody travels with bags on their lap."
                />
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                    {FARE_VEHICLES.map((v) => (
                        <Link key={v.id} href={FLEET_LINKS[v.id]} className="rounded-[15px] border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:border-primary">
                            <span className="block font-bold text-secondary">{v.name}</span>
                            <span className="mt-1 block text-sm text-slate-600">{v.seats}</span>
                            <span className="block text-sm text-slate-500">{v.maxBags} large bags</span>
                        </Link>
                    ))}
                </div>
            </Section>

            {/* Mission and values */}
            <Section tone="muted">
                <SectionHeading
                    eyebrow="Mission and values"
                    title="Serving the Guests of Allah"
                    intro="Our mission is simple: safe, punctual and honestly priced transport, so pilgrims can keep their mind on worship and not on the road."
                />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {VALUES.map((v) => (
                        <Card key={v.title}>
                            <SubHeading>{v.title}</SubHeading>
                            <p className="leading-relaxed text-slate-700">{v.text}</p>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Reviews */}
            <Section>
                <SectionHeading
                    eyebrow="Reviews"
                    title="What Pilgrims Say About Us"
                    intro={`Rated ${GOOGLE_RATING.score} out of 5 from ${GOOGLE_RATING.count} Google reviews.`}
                />
                <ReviewCards />
            </Section>

            {/* Business details */}
            <Section tone="muted">
                <SectionHeading eyebrow="Business details" title="Find and Contact Ahsas Cab" />
                <div className="max-w-3xl">
                    <BusinessDetails />
                </div>
            </Section>

            {/* CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Plan Your Umrah Transport With Us"
                    intro="Send your flight, hotel and number of people on WhatsApp. We reply with one fixed price and your driver's details."
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton href={WHATSAPP} className="px-8 py-4 text-lg">WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                    <CallButton className="px-8 py-4 text-lg" />
                </div>
            </Section>
        </main>
    );
}
