import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { getBaseUrl } from '@/lib/url-utils';
import { businessSchemaId } from '@/lib/schema-server';
import { BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CallButton, FaqList, NumberedList, WhatsAppButton, faqPageSchema, type FaqItem } from '@/components/services/ContentBlocks';
import TrackBookingPortal from '@/components/track/TrackBookingPortal';
import { DRIVERS } from '@/data/home-content';

const PATH = '/track-booking';
const TITLE = 'Track Booking | Track Your Journey in Our Guest Portal';
const DESCRIPTION = 'Track your Ahsas Cab booking in the guest portal. Enter your Booking Reference and email to see trip status, driver details and trip updates, 24/7.';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum. I need help with my booking. Booking Reference: ');

const link = 'font-semibold text-amber-700 underline-offset-4 hover:underline';
const prose = 'leading-relaxed text-slate-700';

const NEEDS = [
    ['Booking Reference', 'In your confirmation on WhatsApp or email'],
    ['Email address', 'The same email you used when you booked'],
    ['Help', `WhatsApp or call ${BUSINESS_PHONE.display}, 24/7`],
];

const PORTAL_SHOWS = [
    ['Booking status', 'Whether your ride is received, confirmed, has a driver assigned or is completed'],
    ['Trip details', 'Pickup point, drop point, date, time, car type, number of passengers and your fixed fare'],
    ['Trip updates', 'The status moves forward on the page as your booking progresses, such as when a driver is assigned'],
    ['Driver details', "Sent on WhatsApp the day before: your driver's name, photo, phone number and car plate"],
];

const MEETING_POINTS = [
    ['Jeddah airport (KAIA), Terminal 1', 'Arrivals hall exit, with your name on a sign'],
    ['Jeddah airport, North Terminal or Hajj Terminal', 'Arrivals exit; Umrah visa pickups here may carry a SAR 90 terminal charge, shown in your quote'],
    ['Madinah airport (Prince Mohammad bin Abdulaziz)', 'Arrivals exit, after the driver calls you'],
    ['Makkah hotels near the Haram', 'Hotel lobby, or Ibrahim Al Khalil Road or the nearest open point when police close the road'],
    ['Madinah central area hotels', 'Hotel entrance or King Faisal Road'],
    ['Haramain train stations (Rusaifah Makkah, Madinah, KAIA)', 'Station exit you name on WhatsApp'],
];

const TRIP_TIMELINE = [
    ['At booking', 'Fixed fare and car type confirmed, Booking Reference sent', 'WhatsApp or email, guest portal'],
    ['Day before', "Driver's name, photo, phone and car plate sent", 'WhatsApp'],
    ['Flight lands', 'Flight tracked; driver calls you', 'Your phone'],
    ['Pickup', 'Driver loads your bags and Zamzam', 'In person'],
    ['Drop off', 'You reach your hotel in Makkah or Madinah', 'Guest portal shows the journey as completed'],
];

const LOOKUP_FIXES = [
    ['Reference not recognised', 'Copy it straight from the WhatsApp or email confirmation, with no extra spaces'],
    ['Email not matching', 'Use the email given at booking, not a work or family email'],
    ['Booked by a relative or agent', 'Ask them for the reference and the email they used'],
    ['No confirmation received', `Message us on WhatsApp ${BUSINESS_PHONE.display} and we resend it`],
];

const ROUTES = [
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah', href: '/services/makkah-madinah-taxi' },
    { label: 'Madinah Airport to Hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Jeddah to Madinah', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Makkah to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Ziyarat tours to Masjid Quba, Mount Uhud, Cave Hira and Masjid al Qiblatain', href: '/services/ziyarat-tours' },
];

const FAQS: FaqItem[] = [
    { question: 'Do I need an account to use the guest portal?', answer: 'No. Your Booking Reference and the email you booked with are enough.' },
    { question: 'Where is my Booking Reference?', answer: 'In the confirmation message we send on WhatsApp or email, with your fare and car type.' },
    { question: "When will I see my driver's details?", answer: "The day before your trip, on WhatsApp. You get the driver's name, photo, phone number and car plate." },
    { question: 'My flight is delayed. Do I need to update anything?', answer: 'No. We track your flight number, and your driver calls you after you land.' },
    { question: 'Can my family at home track my journey?', answer: 'Yes. Share your reference and email with them, and they can open the same booking.' },
    { question: 'Can I change or cancel through tracking?', answer: 'Changes and cancellations are free. Send your reference on WhatsApp and we update it for you.' },
    { question: 'What if the portal will not open my booking?', answer: `Check the reference and email, then message us on WhatsApp ${BUSINESS_PHONE.display}. We reply 24/7.` },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['track booking', 'Ahsas Cab guest portal', 'track my Umrah taxi', 'booking reference', 'track your journey'],
        canonicalUrl: PATH,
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
                name: 'Track Booking',
                description: DESCRIPTION,
                about: { '@id': businessSchemaId(baseUrl) },
            },
            faqPageSchema(FAQS, `${baseUrl}${PATH}#faq`),
        ],
    };
}

export default function TrackBookingPage() {
    return (
        <main className="overflow-x-hidden font-sans bg-slate-50">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />

            {/* Header + portal */}
            <section className="bg-secondary pb-16 pt-28 md:pt-32 text-slate-200">
                <div className="container mx-auto max-w-4xl px-4">
                    <Breadcrumbs />
                    <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-primary">Guest Portal</p>
                    <h1 className="mt-2 font-playfair text-3xl font-bold leading-tight text-white md:text-5xl">
                        Track Booking: Track Your Journey in the Ahsas Cab Guest Portal
                    </h1>
                    <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
                        Booked a ride with Ahsas Cab? Enter your booking reference and email below to see your trip status, your
                        trip details and live updates, from the moment we confirm until you reach your hotel in Makkah or Madinah.
                    </p>
                </div>
            </section>

            <div className="container mx-auto -mt-8 max-w-4xl px-4" id="track">
                <TrackBookingPortal />
            </div>

            {/* Quick answer */}
            <Section tone="muted">
                <div className="rounded-[15px] border-l-4 border-primary bg-amber-50 p-6">
                    <p className="mb-2 text-sm font-bold uppercase tracking-widest text-amber-800">Quick answer</p>
                    <p className={prose}>
                        To track your booking, open the Ahsas Cab guest portal, type the Booking Reference from your confirmation
                        message and the email address you booked with, then tap Access Booking Portal. You will see your booking
                        status, trip details and updates. No account or password is needed.
                    </p>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Track My Booking" />
                        <DataTable caption="What you need to track your booking" headers={['What you need', 'Where to find it']} rows={NEEDS} stickyFirstColumn />
                    </div>
                    <div>
                        <SectionHeading title="What Do You Need Right Now?" />
                        <DataTable
                            caption="Quick help for your booking"
                            stickyFirstColumn
                            headers={['I want to...', 'Do this']}
                            rows={[
                                ['See my trip status', <a key="t" href="#track" className={link}>Open the guest portal with your reference and email</a>],
                                ['Change the date, time or pickup point', 'Send your reference on WhatsApp; changes are free'],
                                ['Find my lost reference', 'Search WhatsApp or email for "Ahsas Cab", or ask us to resend it'],
                                ['Find my driver at the airport or hotel', <a key="m" href="#meeting-points" className={link}>See the meeting points table below</a>],
                                ['Book another ride', <Link key="b" href="/booking" className={link}>Book a new ride</Link>],
                            ]}
                        />
                    </div>
                </div>
            </Section>

            {/* Steps */}
            <Section>
                <SectionHeading title="How to Track Your Booking in 3 Steps" />
                <NumberedList
                    items={[
                        'Find your Booking Reference. It is in the confirmation we send on WhatsApp or email, next to your fixed fare and car type.',
                        'Enter your reference and email. Use the same email address you gave when you booked, so the guest portal can match your trip.',
                        'Tap Access Booking Portal. Your booking opens with its current status, your trip details and the latest updates.',
                    ]}
                />
                <p className={`mt-6 rounded-[15px] bg-slate-50 p-4 ${prose}`}>
                    <strong className="text-secondary">Tip for families:</strong> send the reference and email to a relative at home.
                    They can follow the trip from Karachi, London or Jakarta while your parents travel from Jeddah airport to their
                    Makkah hotel.
                </p>
                <a href="#track" className="mt-6 inline-flex items-center justify-center rounded-[15px] bg-secondary px-6 py-3.5 font-bold text-white hover:bg-secondary/90">
                    Track my booking now
                </a>
                <span className="ml-3 text-sm text-slate-500">Booking Reference + email · No account needed</span>
            </Section>

            {/* What you see */}
            <Section tone="muted">
                <SectionHeading
                    title="What You See When You Track Your Journey"
                    intro="The guest portal shows everything about one trip on one screen."
                />
                <DataTable caption="What the guest portal shows" headers={['In the portal', 'What it tells you']} rows={PORTAL_SHOWS} stickyFirstColumn />
                <div className="mt-8">
                    <SubHeading>When Your Driver Details Arrive</SubHeading>
                    <div className="space-y-3">
                        <p className={prose}>
                            You do not have to wait until the last minute. The day before your trip, we send your driver&apos;s name,
                            photo, phone number and car plate on WhatsApp.
                        </p>
                        <p className={prose}>
                            <strong className="text-secondary">Airport pickups at Jeddah or Madinah:</strong> we track your flight
                            number, so a delay does not cost you anything. After you land, your driver calls you and meets you at
                            arrivals with your name on a sign. See our{' '}
                            <Link href="/services/airport-transfers" className={link}>airport transfers Jeddah</Link> guide for each
                            terminal.
                        </p>
                        <p className={prose}>
                            <strong className="text-secondary">Hotel pickups in Makkah or Madinah:</strong> the driver waits at your
                            hotel lobby or at the nearest point cars are allowed. Near the Haram, police close some roads at prayer
                            times, so check WhatsApp for the exact meeting point.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Meeting points */}
            <Section id="meeting-points">
                <SectionHeading
                    title="Where to Meet Your Driver"
                    intro="The guest portal shows your pickup point. These are the places our drivers usually meet guests."
                />
                <DataTable caption="Where our drivers meet guests" headers={['Pickup place', 'Where the driver waits']} rows={MEETING_POINTS} stickyFirstColumn />
                <div className="mt-6 max-w-3xl">
                    <div className="rounded-[15px] bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-6">
                        <p className="mb-4 font-bold text-secondary">Can&apos;t see your driver?</p>
                        <ul className="mb-5 flex flex-wrap gap-2" aria-label="Our drivers">
                            {DRIVERS.map((name) => (
                                <li key={name} className="rounded-full bg-slate-100 px-3.5 py-1.5 text-sm font-semibold text-secondary">{name}</li>
                            ))}
                        </ul>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <WhatsAppButton href={WHATSAPP}>WhatsApp {BUSINESS_PHONE.display}</WhatsAppButton>
                            <Link href="/booking" className="inline-flex items-center justify-center rounded-[15px] bg-secondary px-6 py-3.5 font-bold text-white hover:bg-secondary/90 transition-colors">
                                Book Now
                            </Link>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Typical trip */}
            <Section tone="muted">
                <SectionHeading title="A Typical Trip, Step by Step" />
                <DataTable caption="A typical Ahsas Cab trip" headers={['When', 'What happens', 'Where you see it']} rows={TRIP_TIMELINE} stickyFirstColumn />
            </Section>

            {/* Lookup problems */}
            <Section>
                <SectionHeading
                    title="Can't Find Your Booking?"
                    intro="Most lookup problems come from one of four small mistakes."
                />
                <DataTable caption="Fixes for booking lookup problems" headers={['Problem', 'Fix']} rows={LOOKUP_FIXES} stickyFirstColumn />
            </Section>

            {/* Change or cancel */}
            <Section tone="muted">
                <SectionHeading
                    title="Need to Change or Cancel Your Trip?"
                    intro="Changes and cancellations are free. Send your Booking Reference on WhatsApp with the new date, time or pickup point, and we update the booking. Earlier notice helps us keep the same driver and car for you, especially in Ramadan and the winter holidays."
                />
                <WhatsAppButton href={WHATSAPP}>Send my reference on WhatsApp</WhatsAppButton>
            </Section>

            {/* Routes */}
            <Section>
                <SectionHeading title="Track Booking on Every Route We Drive" intro="The guest portal works for every Ahsas Cab trip:" />
                <div className="max-w-3xl">
                    <CheckList items={ROUTES.map((r) => <Link key={r.href} href={r.href} className="hover:text-amber-700 hover:underline underline-offset-4">{r.label}</Link>)} />
                </div>
            </Section>

            {/* Trust */}
            <Section tone="muted">
                <SectionHeading title="Why Guests Trust Ahsas Cab" />
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            'Licensed: an officially licensed transport company, driving pilgrims in Makkah since 2015.',
                            'Fixed pricing: one fare per car in writing, with no hidden fees.',
                            '24/7 support: WhatsApp and phone in Arabic, Urdu and English.',
                            'Named drivers: you know who is coming, in which car, before the day of travel.',
                        ]}
                    />
                </div>
                <p className={`mt-6 max-w-3xl ${prose}`}>
                    <strong className="text-secondary">Meet the drivers:</strong> {DRIVERS.slice(0, -1).join(', ')} and{' '}
                    {DRIVERS[DRIVERS.length - 1]} drive our airport, hotel and intercity trips between Jeddah, Makkah and Madinah,
                    and speak Arabic, Urdu and English.
                </p>
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    <strong className="text-secondary">Keep your booking safe:</strong> share your reference and email only with family
                    or the person travelling. Our team will never ask for card numbers or passwords on WhatsApp.
                </p>
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Planning more trips? See our{' '}
                    <Link href="/services/hotel-transfers" className={link}>Makkah &amp; Madinah hotel transfer</Link>,{' '}
                    <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link> and{' '}
                    <Link href="/services/ramadan-transport" className={link}>Ramadan transport</Link> pages, or{' '}
                    <Link href="/contact" className={link}>contact us</Link>.
                </p>
            </Section>

            {/* FAQ */}
            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            {/* Help CTA */}
            <Section tone="navy" className="text-center">
                <SectionHeading
                    dark
                    center
                    title="Need Help With Your Booking?"
                    intro={`Our team in Al Jamiah, Makkah answers every message, day and night. Send your Booking Reference on WhatsApp ${BUSINESS_PHONE.display}, call us or email ${BUSINESS_EMAIL}.`}
                />
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <a href="#track" className="inline-flex items-center justify-center rounded-[15px] bg-primary px-8 py-4 text-lg font-bold text-secondary hover:brightness-110 transition">
                        Open the guest portal
                    </a>
                    <CallButton className="px-8 py-4 text-lg" />
                    <Link href="/booking" className="inline-flex items-center justify-center rounded-[15px] border border-white/30 px-8 py-4 text-lg font-bold text-white hover:bg-white/10 transition-colors">
                        Book a new ride
                    </Link>
                </div>
            </Section>
        </main>
    );
}
