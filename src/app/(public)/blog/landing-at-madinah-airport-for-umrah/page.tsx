import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, FareTable, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';
import { EVENT_PATHS } from '@/data/events-content';
import { FAQ_PATH } from '@/data/faq-hub';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.landingMadinah;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Landing at Madinah Airport for Umrah: Step by Step';
const ARRIVAL = 'madair-mad';
const CAMRY = rateFare(ARRIVAL, 'camry');
const STARIA = rateFare(ARRIVAL, 'staria');
const DESCRIPTION = `Landing in Madinah for Umrah? Immigration, bags, SIM, taxi fares and the ride to Masjid an Nabawi, step by step. Camry SAR ${CAMRY}. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Madinah Airport pickup. Flight number and landing time: , people: , bags: , hotel near Masjid an Nabawi: ');
const MESSAGE = 'Madinah Airport pickup. Flight (number), landing (date and time). (Number) people, (number) bags. Hotel: (name) near Masjid an Nabawi.';

const TOC = [
    { id: 'timeline', label: 'Arrival timeline' },
    { id: 'before', label: 'Before you land' },
    { id: 'airport', label: 'Inside the airport' },
    { id: 'hotel', label: 'Getting to your hotel' },
    { id: 'first-day', label: 'Your first day' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Airport: Prince Mohammad bin Abdulaziz International Airport (MED), one main terminal for domestic and international flights, plus a seasonal Hajj terminal.',
    'Distance to Masjid an Nabawi: about 15 to 20 km, about 20 to 30 minutes by car.',
    'Ihram: not needed on arrival in Madinah.',
    'SIM cards: STC, Mobily and Zain counters after customs.',
    'Rides: official taxis, apps such as Careem and Uber, airport buses, and prebooked cars.',
];

const TIMELINE = [
    ['1. Immigration', 'Passport control', '20 to 60 minutes in busy times'],
    ['2. Bags', 'Baggage hall, ground level', '15 to 30 minutes'],
    ['3. SIM or WiFi, money', 'Arrivals hall', '10 to 20 minutes'],
    ['4. Meet your driver', 'Arrivals exit', '10 to 15 minutes'],
    ['5. Drive to your hotel', 'Airport to the central area', '20 to 30 minutes'],
];

const AIRPORTS = [
    ['Ihram on the plane', 'Not needed', 'Needed, before the Miqat'],
    ['Terminals', 'One main terminal, plus a seasonal Hajj terminal', 'Terminal 1, Terminal 4 and the Hajj and Umrah Terminal'],
    ['Distance to the mosque', 'About 15 to 20 km to Masjid an Nabawi', 'About 85 to 100 km to Masjid al Haram'],
    ['Drive to the hotel', 'About 20 to 30 minutes', 'About 1 to 1.5 hours'],
    ['Best for', 'A calm start in Madinah', 'Umrah straight after landing'],
];

const DOCUMENTS = [
    'Passport, valid for at least six months from your arrival date.',
    'Umrah visa or another visa that allows Umrah, printed and on your phone.',
    'Return or onward ticket.',
    'Hotel booking and your Nusuk booking reference.',
    'Your driver’s WhatsApp number and booking message, saved offline.',
];

const OPTIONS = [
    ['Official airport taxi', 'About SAR 75 for up to 5 people, SAR 90 for up to 7, by the airport’s published tariff', 'Queue outside arrivals; fares are charged in multiples of SAR 5'],
    ['Ride hailing apps', 'Changes with demand', 'The airport lists Uber, Careem, Jeeny and Rehla; prices rise at busy times'],
    ['Airport bus', 'Low fare a seat', 'Runs to the central area; check the fare and times at the terminal'],
    [
        'Prebooked car with Ahsas Cab',
        `Camry SAR ${CAMRY}, Staria or Starex SAR ${STARIA}, Hiace SAR ${rateFare(ARRIVAL, 'hiace')}, GMC SAR ${rateFare(ARRIVAL, 'gmc')}, Coaster SAR ${rateFare(ARRIVAL, 'coaster')}`,
        'Driver calls you after landing, meets you and helps with bags; pay after the ride',
    ],
];

const BEST_CHOICE = [
    ['One or two people, light bags, in the day', 'Official taxi or an app'],
    ['On a tight budget with time', 'Airport bus'],
    ['A family with many bags, a pram or a wheelchair', 'Prebooked car'],
    ['Landing late at night, or with elderly parents', 'Prebooked car'],
    ['A group of 8 to 21 who want to stay together', 'Prebooked Hiace or Coaster'],
];

const BY_LANDING_TIME = [
    ['Early morning', 'Check in or leave bags at the hotel, rest, then pray Dhuhr at Masjid an Nabawi'],
    ['Afternoon', 'Reach the hotel in time for Asr or Maghrib at the mosque'],
    ['Evening', 'Pray Isha at the mosque, then rest'],
    ['Late night or after midnight', 'Sleep a few hours, then pray Fajr at the mosque'],
];

const FIRST_DAY = [
    'Check in, rest and freshen up.',
    'Walk to Masjid an Nabawi for the next prayer.',
    'Send salam at the grave of the Prophet, peace be upon him.',
    'Pray in the Rawdah at your Nusuk time.',
    'Plan Madinah Ziyarat on a later morning: Quba, Uhud and Masjid al Qiblatain.',
];

const CHECKLIST = [
    ['☐', 'Passport, visa, return ticket and hotel booking in your hand bag'],
    ['☐', 'Rawdah slot booked on Nusuk'],
    ['☐', 'Flight number sent to your driver'],
    ['☐', 'Immigration cleared'],
    ['☐', 'All bags collected; any missing bag reported'],
    ['☐', 'SIM bought or airport WiFi connected'],
    ['☐', 'Driver met at arrivals'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the car and the fixed fare.',
    'The driver calls you after you land and agrees the meeting point.',
    'The driver loads your bags and drives you to your hotel.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'Do I need Ihram when I land in Madinah?', answer: 'No. You enter Ihram later at Abyar Ali, on the way from Madinah to Makkah.' },
    { question: 'How far is Madinah Airport from Masjid an Nabawi?', answer: 'About 15 to 20 km, around 20 to 30 minutes by car.' },
    { question: 'How much is a taxi from Madinah Airport?', answer: `The airport’s published taxi tariff is about SAR 75 for up to 5 people and SAR 90 for up to 7. With Ahsas Cab, a Camry is SAR ${CAMRY} and a Staria SAR ${STARIA}, booked before you land.` },
    { question: 'Can I buy a SIM at Madinah Airport?', answer: 'Yes. STC, Mobily and Zain booths are just after customs. You need your passport and a fingerprint.' },
    { question: 'Do Uber and Careem work at Madinah Airport?', answer: 'Yes. The airport lists Uber, Careem, Jeeny and Rehla. Prices change with demand.' },
    { question: 'Is there a train from Madinah Airport to the city?', answer: 'No. The Haramain train station in Madinah is in Al Hadra, not at the airport, so you need a car or bus to your hotel.' },
    { question: 'Can I go from Madinah Airport straight to Makkah?', answer: 'Yes, by car or by taxi to the Haramain station and then the train. Remember to enter Ihram at Abyar Ali or, on the train, when it passes the Miqat. Message us for the fare from the airport to your Makkah hotel.' },
    { question: 'How far is the Madinah train station from the airport?', answer: 'About 8 km. The station is in Al Hadra, about 9 to 13 km from Masjid an Nabawi.' },
    { question: 'Is Madinah open to visitors during Hajj season?', answer: 'Yes. Madinah stays open through Hajj and Eid al Adha, even when Makkah is closed to Umrah visitors.' },
];

const RELATED = [
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Leaving Madinah: hotel to airport departure guide', href: BLOG_PATHS.leavingMadinah },
    { label: 'Madinah Ziyarat', href: '/services/ziyarat-tours' },
    { label: 'Madinah to Makkah: Ihram at Abyar Ali', href: BLOG_PATHS.abyarAliMiqat },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'How many days in Makkah and Madinah', href: BLOG_PATHS.daysItinerary },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Madinah Airport arrival for Umrah', 'Madinah Airport to Masjid Nabawi', 'Madinah Airport taxi fare', 'SIM card Madinah Airport', 'Prince Mohammad bin Abdulaziz Airport guide'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function LandingMadinahPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Landing at Madinah Airport" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Starting your Umrah trip in Madinah is a calm way to begin. Madinah Airport is smaller than Jeddah, you do not need Ihram
                    on the plane, and your hotel near Masjid an Nabawi is usually less than half an hour away. This guide walks you through
                    every step, from landing at Prince Mohammad bin Abdulaziz Airport to your first prayer in the Prophet’s Mosque; for the
                    ride itself, see our <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to hotel</Link> page.
                </p>
                <ShortAnswer>
                    You do not need Ihram if you land in Madinah first; you enter Ihram later at Abyar Ali on the way to Makkah. After
                    landing, clear immigration with fingerprints and a photo, collect your bags, buy a SIM from the STC, Mobily or Zain
                    counters, then take a car to your hotel. The airport is about 15 to 20 km from Masjid an Nabawi, a 20 to 30 minute drive.
                    Official airport taxis charge about SAR 75 for up to 5 people; with Ahsas Cab, a Camry is SAR {CAMRY}, booked before you
                    land.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, meeting pilgrims at Madinah Airport since 2015. Facts checked in
                    December 2026. We review this guide when airport services or fares change.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            {/* Timeline */}
            <Section id="timeline">
                <SectionHeading title="Your Arrival Timeline" />
                <DataTable caption="Your Madinah Airport arrival timeline" headers={['Step', 'Where', 'Typical time']} rows={TIMELINE} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The times for steps 1 to 4 are our working estimates; they change with the season and the number of flights.
                </p>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Madinah Airport or Jeddah Airport?</SubHeading>
                    <DataTable caption="Madinah Airport compared with Jeddah Airport" headers={['', 'Madinah Airport', 'Jeddah Airport']} rows={AIRPORTS} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        Landing in Jeddah instead? See <Link href={BLOG_PATHS.landingJeddah} className={link}>landing at Jeddah Airport for
                        Umrah</Link>.
                    </p>
                </div>
            </Section>

            {/* Before you land */}
            <Section id="before" tone="muted">
                <SectionHeading title="Before You Land" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>No Ihram Needed</SubHeading>
                        <p className={prose}>
                            If Madinah is your first stop, you do not enter Ihram on the plane. You will enter Ihram later, at Masjid Dhul
                            Hulayfah in Abyar Ali, when you travel from Madinah to Makkah. See{' '}
                            <Link href={BLOG_PATHS.abyarAliMiqat} className={link}>Madinah to Makkah: Ihram at Abyar Ali</Link>.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            If your flight lands in Madinah but you plan to go straight to Makkah for Umrah without staying, you still enter Ihram
                            at Abyar Ali on the road out of the city.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Documents to Keep in Your Hand Bag</SubHeading>
                        <CheckList items={DOCUMENTS} />
                    </div>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Book the Rawdah Before You Fly</SubHeading>
                        <p className={prose}>
                            Praying in the Rawdah needs its own Nusuk permit, and slots can fill weeks ahead. Check the Nusuk app before you
                            travel and book a time a day or two after you land, so you are rested.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Tell Your Driver Your Flight</SubHeading>
                        <p className={prose}>
                            Send your flight number and landing time before you board, and the new time if it changes. If you need wheelchair
                            help, ask your airline at least 48 hours before the flight; Madinah Airport arranges this through airlines and travel
                            agents.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Inside the airport */}
            <Section id="airport">
                <SectionHeading title="Inside Madinah Airport" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Step 1: Immigration</SubHeading>
                        <p className={prose}>
                            Madinah Airport has one main terminal for domestic and international flights, plus a seasonal Hajj terminal. At
                            passport control, fingerprints and a facial photo are taken for international arrivals. The General Directorate of
                            Passports is also using e gates at Madinah and Jeddah airports to speed up Umrah entry. Keep your passport, visa and
                            hotel booking ready.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 2: Bags</SubHeading>
                        <p className={prose}>
                            Baggage claim is on the ground level, and luggage trolleys are free. If a bag is missing, report it at the lost
                            luggage desk before you leave the baggage hall, with your tag and boarding pass.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 3: SIM Card or WiFi</SubHeading>
                        <p className={prose}>
                            STC, Mobily and Zain booths are just after customs. You need your passport and a fingerprint to register a SIM. If you
                            prefer to wait, use the airport WiFi and message us on WhatsApp. WhatsApp messages and voice notes work in Saudi
                            Arabia, but WhatsApp calls are restricted. See{' '}
                            <Link href={HELP_PATHS.noSaudiSim} className={link}>no Saudi SIM? How to contact your driver</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 4: Money</SubHeading>
                        <p className={prose}>
                            Currency exchange counters and ATMs are in the arrivals hall. ATMs often give better rates than exchange counters.
                            With Ahsas Cab you pay after the ride, in cash or by card, so you do not need cash before you meet your driver.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 5: Accessible Services</SubHeading>
                        <p className={prose}>
                            Madinah Airport has drop off and pick up points with ramps for passengers with reduced mobility, priority seating and
                            accessible restrooms. Wheelchair help is arranged through your airline; ask at least 48 hours before you fly.
                            Travelling with elderly parents? See{' '}
                            <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>Umrah with elderly parents or a wheelchair</Link>; the car
                            and Haram tips apply in Madinah too.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Getting to the hotel */}
            <Section id="hotel" tone="muted">
                <SectionHeading title="Getting to Your Hotel" />
                <SubHeading>Your Four Options</SubHeading>
                <DataTable caption="Ways to get from Madinah Airport to your hotel" headers={['Option', 'Price', 'Good to know']} rows={OPTIONS} stickyFirstColumn />
                <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>An Honest Comparison</SubHeading>
                        <p className={prose}>
                            On price alone, the official airport taxi is cheaper than our fare for a small group, because Madinah Airport
                            publishes a low fixed tariff. What a prebooked car adds is a driver who is booked for your flight, calls you after you
                            land, helps with your bags, and stays in contact with you on WhatsApp in Urdu, Arabic or English. It also means one car
                            for the whole group, with room for many bags or a wheelchair.
                        </p>
                        <div className="mt-6">
                            <DataTable caption="Best way to your hotel by group" headers={['You are', 'Best choice']} rows={BEST_CHOICE} stickyFirstColumn />
                        </div>
                    </div>
                    <figure>
                        <Image
                            src={GUIDE.image}
                            alt={GUIDE.alt}
                            width={GUIDE.imageSize.width}
                            height={GUIDE.imageSize.height}
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="h-auto max-h-[520px] w-full rounded-[15px] object-cover"
                        />
                    </figure>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>The Drive</SubHeading>
                        <p className={prose}>
                            The drive from the airport to the central area is about 20 to 30 minutes on King Khalid Road. Most pilgrims stay in
                            the central area around Masjid an Nabawi, and the car drops you at your hotel entrance where traffic allows.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Where Your Hotel Is</SubHeading>
                        <p className={prose}>
                            Most hotels for pilgrims are in the central area, on the north and south sides of Masjid an Nabawi, within walking
                            distance of the mosque gates. Hotels a little further out are cheaper but need a ride for each prayer. Tell us your
                            hotel name when you book, so the driver knows the best drop point. Still choosing? See{' '}
                            <Link href={BLOG_PATHS.whereToStayMadinah} className={link}>where to stay in Madinah</Link>.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* First day */}
            <Section id="first-day">
                <SectionHeading title="Your First Hours in Madinah" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>What to Do, by Landing Time</SubHeading>
                        <DataTable caption="Plan for your first hours by landing time" headers={['You land', 'Plan for your first hours']} rows={BY_LANDING_TIME} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Check prayer times for your date in a prayer app, and add the 20 to 30 minute drive plus time at the airport.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Your First Day in Madinah</SubHeading>
                        <NumberedList items={FIRST_DAY} />
                        <p className={`mt-4 ${prose}`}>
                            Book the Ziyarat morning with our <Link href="/services/ziyarat-tours" className={link}>Madinah Ziyarat</Link> tour.
                            When you are ready to leave for Makkah, see{' '}
                            <Link href={BLOG_PATHS.daysItinerary} className={link}>how many days in Makkah and Madinah</Link> and{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link>. Flying home from
                            Madinah? See <Link href={BLOG_PATHS.leavingMadinah} className={link}>leaving Madinah: hotel to airport</Link>.
                        </p>
                    </div>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Arrival Checklist</SubHeading>
                    <DataTable caption="Madinah Airport arrival checklist" headers={['Done?', 'Task']} rows={CHECKLIST} />
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading title="Fixed Fares From Madinah Airport" intro="One price for the whole car, one way, from our published rate list." />
                <FareTable
                    caption="Fixed fares per car for Madinah Airport rides"
                    headers={['Car', 'Passengers', 'Madinah Airport to hotel', 'Madinah hotel to Madinah Airport']}
                    rows={fareRows([ARRIVAL, 'mad-madair'])}
                />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge. See the full
                    route page: <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to hotel</Link>.
                </p>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    Travelling in June? See <Link href={EVENT_PATHS.hajjSeason} className={link}>Hajj season and Umrah</Link> for what stays
                    open in Madinah. More questions are answered in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section>
                <SectionHeading title="Book Your Madinah Airport Pickup" />
                <CtaBox href={WHATSAPP} button="Confirm my pickup">
                    Send your flight number on WhatsApp or call {BUSINESS_PHONE.display}. We confirm the car and the fixed fare in under 5
                    minutes, 24 hours a day on WhatsApp.
                </CtaBox>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>What Happens After You Message Us</SubHeading>
                        <NumberedList items={AFTER_MESSAGE} />
                    </div>
                    <div>
                        <SubHeading>Copy This WhatsApp Message</SubHeading>
                        <MessageTemplate text={MESSAGE} href={getWhatsAppLink(MESSAGE)} />
                    </div>
                </div>
            </Section>

            <AboutAhsasCab />

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Land in Madinah, We Take You to Your Hotel"
                text={`Send your flight on WhatsApp or call ${BUSINESS_PHONE.display}. Your driver calls you after you land.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
