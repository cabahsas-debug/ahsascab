import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { rateFare } from '@/data/help-content';
import { FAQ_PATH } from '@/data/faq-hub';
import type { FareVehicleId } from '@/data/home-content';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.madinahOrMakkahFirst;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Madinah First or Makkah First? Umrah Route and Costs';
const DESCRIPTION = `Landing in Jeddah for Umrah? Compare Madinah first vs Makkah first: Ihram, route, time and taxi cost. Book on WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Umrah trip. Plan (Makkah first or Madinah first): , landing in Jeddah (date and time): , people: , bags: , Makkah hotel: , Madinah hotel: , flying home from: ');
const MESSAGE = 'Umrah trip, (Makkah first or Madinah first). Landing Jeddah (date and time), flight (number). (Number) people, (number) bags. Makkah hotel: (name). Madinah hotel: (name). Flying home from (Jeddah or Madinah) on (date).';

/** The three rides of each plan, as rate list route ids. */
const MADINAH_FIRST = ['jed-mad', 'mad-mak', 'mak-jed'];
const MAKKAH_FIRST = ['jed-mak', 'mak-mad', 'mad-jed'];
const FLY_FROM_MADINAH = ['jed-mak', 'mak-mad', 'mad-madair'];
const total = (rides: string[], v: FareVehicleId) => rides.reduce((sum, r) => sum + rateFare(r, v), 0);
const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;

const CAMRY_MADINAH = total(MADINAH_FIRST, 'camry');
const CAMRY_MAKKAH = total(MAKKAH_FIRST, 'camry');
const CAMRY_FLY_MAD = total(FLY_FROM_MADINAH, 'camry');
const SAME_FOR_CAMRY = CAMRY_MADINAH === CAMRY_MAKKAH;
const CAMRY_BOTH = SAME_FOR_CAMRY ? sar(CAMRY_MADINAH) : `${sar(CAMRY_MADINAH)} Madinah first and ${sar(CAMRY_MAKKAH)} Makkah first`;
const HIACE_SAVING = total(MAKKAH_FIRST, 'hiace') - total(FLY_FROM_MADINAH, 'hiace');

const CARS: [string, FareVehicleId][] = [
    ['Toyota Camry, up to 4', 'camry'],
    ['Hyundai Staria or H1 Starex, up to 7', 'staria'],
    ['Toyota Hiace, up to 11', 'hiace'],
    ['GMC Yukon, up to 7', 'gmc'],
    ['Toyota Coaster, 17 to 21', 'coaster'],
];
const TRIP_COST = CARS.map(([car, v]) => [car, sar(total(MADINAH_FIRST, v)), sar(total(MAKKAH_FIRST, v)), sar(total(FLY_FROM_MADINAH, v))]);

const TOC = [
    { id: 'glance', label: 'At a glance' },
    { id: 'madinah-first', label: 'Madinah first' },
    { id: 'makkah-first', label: 'Makkah first' },
    { id: 'cost', label: 'Cost and time' },
    { id: 'choose', label: 'Which to choose' },
    { id: 'sample', label: 'Sample 10 days' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Makkah first: wear Ihram and make the intention on the plane when the Miqat is announced.',
    'Madinah first: no Ihram on landing; enter Ihram at Abyar Ali (Dhul Hulayfah) when leaving Madinah for Makkah.',
    'Jeddah Airport to Makkah: about 1 to 1.5 hours by car. Jeddah Airport to Madinah: about 4 to 5 hours.',
    `Full Camry trip, Jeddah to Jeddah: ${CAMRY_BOTH}${SAME_FOR_CAMRY ? ' for both plans' : ''}.`,
    `Flying home from Madinah instead of Jeddah can cut the taxi cost to ${sar(CAMRY_FLY_MAD)}.`,
];

const GLANCE = [
    ['Route', 'Jeddah Airport, Madinah, Makkah, Jeddah Airport', 'Jeddah Airport, Makkah, Madinah, Jeddah Airport'],
    ['Ihram', 'At Abyar Ali, after your Madinah stay', 'On the plane, before the Miqat'],
    ['First ride after landing', 'About 4 to 5 hours', 'About 1 to 1.5 hours'],
    ['Umrah', 'After rest in Madinah', 'Soon after landing, often tired'],
    ['Last ride to the airport', 'Makkah to Jeddah Airport, about 1 to 1.5 hours', 'Madinah to Jeddah Airport, about 4 to 5 hours'],
    ['Camry, full trip', sar(CAMRY_MADINAH), sar(CAMRY_MAKKAH)],
    ['Best for', 'Families, elders, long haul flights', 'People eager to do Umrah first'],
];

const MADINAH_STEPS = [
    'Land at Jeddah Airport in normal clothes.',
    'Drive about 4 to 5 hours to your Madinah hotel, or take the Haramain train from the airport station.',
    'Stay in Madinah, pray at Masjid an Nabawi, and visit the Rawdah with a Nusuk permit.',
    'On the day you leave, enter Ihram at Abyar Ali, about 14 km from the mosque, and make the intention.',
    'Drive about 4.5 to 5 hours to Makkah and do Umrah.',
    'At the end of the trip, ride about 1 to 1.5 hours from Makkah to Jeddah Airport.',
];

const MADINAH_PROS = [
    ['No Ihram on the plane or at landing', 'The first ride after landing is the long one, about 4 to 5 hours'],
    ['Rest in Madinah before Umrah', 'Umrah waits until later in the trip'],
    ['Arrive in Makkah fresh, in Ihram from Abyar Ali', 'A long ride in Ihram from Madinah to Makkah'],
    ['Last ride home is short, Makkah to Jeddah Airport', 'Day one is long: flight, then about 4 to 5 hours by road'],
    ['Good for elders, children and long flights', ''],
];

const MADINAH_SUITS = [
    'Families with small children who need sleep after a long flight.',
    'Elders who would find Umrah hard on the day of landing.',
    'Travellers whose flight lands late at night.',
    'People who want to end the trip in Makkah, close to Jeddah Airport.',
];

const MAKKAH_STEPS = [
    'Before your flight, prepare Ihram clothes. On the plane, wear Ihram and make the intention when the crew announces the Miqat.',
    'Land at Jeddah Airport already in Ihram.',
    'Ride about 1 to 1.5 hours to your Makkah hotel and do Umrah when you are ready.',
    'Stay in Makkah, then ride about 4.5 to 5 hours to Madinah.',
    'Stay in Madinah and visit the Rawdah with a Nusuk permit.',
    'At the end, ride about 4 to 5 hours from Madinah to Jeddah Airport, or fly home from Madinah Airport if your ticket allows.',
];

const MAKKAH_PROS = [
    ['Umrah done early in the trip', 'Ihram on a long flight, which some find hard'],
    ['Short first ride, about 1 to 1.5 hours', 'Umrah while tired from travel'],
    ['The rest of the trip is calm', 'Last ride home is long, Madinah to Jeddah Airport'],
    ['Easy if your package starts in Makkah', 'Forgetting Ihram before the Miqat can mean a penalty (Dam)'],
];

const MAKKAH_SUITS = [
    'Pilgrims on a short trip who want Umrah done first.',
    'Young, fit travellers on a short flight.',
    'People flying home from Madinah Airport, so the long road ride is not needed at the end.',
    'Groups whose hotel booking starts in Makkah.',
];

const TIME_IN_IHRAM = [
    ['Total time on the road, three rides', 'About 10 to 11.5 hours', 'About 10 to 11.5 hours'],
    ['The long ride comes', 'Right after landing', 'At the end of the trip'],
    ['Time in Ihram before Umrah', 'About 5 hours by car from Abyar Ali', 'Part of your flight, plus about 1 to 1.5 hours by car'],
    ['Day you do Umrah', 'After your Madinah stay', 'Day of landing or the next day'],
];

const CHOOSE = [
    ['Long haul flight, landing tired', 'Madinah first'],
    ['Landing late at night', 'Madinah first, sleep in the car, Umrah later'],
    ['Travelling with elders or small children', 'Madinah first'],
    ['Short trip, Umrah is the priority', 'Makkah first'],
    ['Ticket home from Madinah Airport', 'Makkah first, cheapest taxi total'],
    ['Ticket home from Jeddah Airport', 'Madinah first, short last ride to the airport'],
    ['Visiting in Ramadan, last 10 nights in Makkah', 'Madinah first, end in Makkah'],
];

const SAMPLE = [
    ['1', 'Land in Jeddah, drive to Madinah, rest', 'Land in Jeddah in Ihram, ride to Makkah, Umrah'],
    ['2 to 4', 'Madinah: prayers, Rawdah with a Nusuk permit, ziyarat', 'Makkah: prayers at the Haram, rest'],
    ['5', 'Ihram at Abyar Ali, drive to Makkah, Umrah', 'Makkah'],
    ['6', 'Makkah: rest after Umrah', 'Drive to Madinah'],
    ['7 to 9', 'Makkah: prayers at the Haram', 'Madinah: prayers, Rawdah, ziyarat'],
    ['10', 'Ride to Jeddah Airport, about 1 to 1.5 hours', 'Ride to Jeddah Airport, about 4 to 5 hours, or fly home from Madinah'],
];

const KEY_POINTS = [
    ['Jeddah Airport, Terminal 1', 'North Jeddah; Haramain station inside the complex', 'Saudia and many international flights land here'],
    ['Jeddah Airport, Terminal 4', 'North Jeddah', 'Wizz Air, AJet, SalamAir, Pegasus and Akasa'],
    ['Abyar Ali Miqat', 'About 14 km from Masjid an Nabawi, open 24 hours', 'Where you enter Ihram in the Madinah first plan'],
    ['Madinah Airport', 'About 15 to 20 km from the mosque, 20 to 30 minutes', 'Your way home if you fly out of Madinah'],
    ['Madinah station', 'Al Hadra, about 9 to 13 km from the mosque', 'If you use the train for one leg'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the right car for each ride and the fixed fares.',
    'We confirm every ride on WhatsApp: airport pickup, the city to city ride, any Abyar Ali stop and the ride home.',
    'On each day, the driver calls you, meets you and helps with your luggage.',
    'You pay after each ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'Is it better to go to Makkah or Madinah first for Umrah?', answer: 'Both are allowed. Makkah first gets Umrah done early; Madinah first lets you rest and travel without Ihram on landing. Families, elders and people on long flights often find Madinah first easier.' },
    { question: 'Do I need Ihram if I land in Jeddah and go to Madinah first?', answer: 'No. Madinah is outside the Miqat boundary. You enter Ihram at Abyar Ali (Dhul Hulayfah) when you leave Madinah for Makkah.' },
    { question: 'Can I put on Ihram at Jeddah Airport?', answer: 'If you are going straight to Makkah for Umrah, the Ministry of Hajj and Umrah says to wear Ihram on the plane when the Miqat is announced. For your own case, ask a scholar you trust.' },
    { question: 'Which plan is cheaper by taxi?', answer: `For a Camry, ${SAME_FOR_CAMRY ? `both cost ${sar(CAMRY_MADINAH)}` : CAMRY_BOTH}. Flying home from Madinah Airport instead of Jeddah brings it down to ${sar(CAMRY_FLY_MAD)}.` },
    { question: 'How long is the drive from Jeddah Airport to Madinah?', answer: 'About 4 to 5 hours door to door.' },
    { question: 'Can the taxi stop at Abyar Ali on the way to Makkah?', answer: 'Yes, a stop at Abyar Ali can be arranged. Mention it when you book.' },
    { question: 'Do I need Nusuk permits for both plans?', answer: 'Yes. Use the Nusuk app for your Umrah permit and Makkah entry, and for a Rawdah reservation in Madinah. Book them for the dates in your plan.' },
    { question: 'What if my flight lands late at night?', answer: 'Madinah first is often easier. You can sleep in the car on the 4 to 5 hour drive and do Umrah later, after rest.' },
    { question: 'Can I change my plan after I land?', answer: 'Yes. Message us on WhatsApp with the new order. There is no cancellation charge, and we will send the new fares for each ride.' },
];

const RELATED = [
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Ihram at Abyar Ali', href: BLOG_PATHS.abyarAliMiqat },
    { label: 'Jeddah Airport to Madinah: train, car, bus or flight?', href: BLOG_PATHS.jeddahMadinahOptions },
    { label: 'How many days in Makkah and Madinah', href: BLOG_PATHS.daysItinerary },
    { label: 'Where to stay in Madinah', href: BLOG_PATHS.whereToStayMadinah },
    { label: 'Landing at Madinah Airport', href: BLOG_PATHS.landingMadinah },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Madinah first or Makkah first', 'Umrah Madinah first Ihram', 'Jeddah to Madinah first Umrah', 'Makkah or Madinah first for Umrah', 'Umrah route plan from Jeddah'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function MadinahOrMakkahFirstPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Madinah First or Makkah First" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Your flight lands in Jeddah, but which city should come first: Makkah or Madinah? The choice changes when you wear Ihram,
                    how tired you are when you do Umrah, how many times you move your bags, and what you pay for transport. This guide lays
                    out both plans side by side, with real fares, so you can pick the one that fits your group; for the first ride, see{' '}
                    <Link href="/routes/jeddah-airport-to-madinah" className={link}>Jeddah Airport to Madinah hotel</Link>.
                </p>
                <ShortAnswer>
                    Both plans are allowed. Go to Makkah first if you want to do Umrah soon after landing; you must wear Ihram on the plane
                    before it passes the Miqat. Go to Madinah first if you want to rest after the flight and travel without Ihram; you enter
                    Ihram later at Abyar Ali on the way to Makkah. For a Camry, the full taxi trip costs {CAMRY_BOTH}
                    {SAME_FOR_CAMRY ? ' either way' : ''}.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims between Jeddah, Makkah and Madinah since 2015. Ihram
                    guidance checked against the Ministry of Hajj and Umrah visit guide in December 2026; fares from the Ahsas Cab rate list.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="glance">
                <SectionHeading title="The Two Plans at a Glance" />
                <DataTable caption="Madinah first and Makkah first compared" headers={['', 'Madinah first', 'Makkah first']} rows={GLANCE} stickyFirstColumn />
            </Section>

            {/* Madinah first */}
            <Section id="madinah-first" tone="muted">
                <SectionHeading title="Plan 1: Madinah First" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>How It Works</SubHeading>
                        <NumberedList items={MADINAH_STEPS} />
                        <p className={`mt-4 ${prose}`}>
                            Comparing the train and a car for the first ride? See{' '}
                            <Link href={BLOG_PATHS.jeddahMadinahOptions} className={link}>Jeddah Airport to Madinah: train, car, bus or
                            flight</Link>, and for the drive itself,{' '}
                            <Link href={BLOG_PATHS.jeddahMadinahRoad} className={link}>Jeddah Airport to Madinah by road</Link>.
                        </p>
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
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Ihram in This Plan</SubHeading>
                    <p className={prose}>
                        Madinah is outside the Miqat boundary, so you do not need Ihram when you land in Jeddah if you are going to Madinah
                        first. When you leave Madinah for Makkah, you enter Ihram at Dhul Hulayfah, known today as Abyar Ali. Scholars such as
                        those at IslamWeb say there is no harm in starting with Madinah and entering Ihram from its Miqat. If you have a
                        personal question about your intention, ask a scholar you trust before you travel.
                    </p>
                    <p className={`mt-3 ${prose}`}>
                        A stop at Abyar Ali on the way from Madinah to Makkah can be arranged; mention it when you book. For the full guide,
                        see <Link href={BLOG_PATHS.abyarAliMiqat} className={link}>Ihram at Abyar Ali</Link>.
                    </p>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Pros and Cons</SubHeading>
                        <DataTable caption="Madinah first pros and cons" headers={['Pros', 'Cons']} rows={MADINAH_PROS} />
                    </div>
                    <div>
                        <SubHeading>Who It Suits</SubHeading>
                        <CheckList items={MADINAH_SUITS} />
                    </div>
                </div>
            </Section>

            {/* Makkah first */}
            <Section id="makkah-first">
                <SectionHeading title="Plan 2: Makkah First" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>How It Works</SubHeading>
                        <NumberedList items={MAKKAH_STEPS} />
                    </div>
                    <div>
                        <SubHeading>Ihram in This Plan</SubHeading>
                        <p className={prose}>
                            The Ministry of Hajj and Umrah guide says that if you arrive in Jeddah first, you must make the intention and wear
                            Ihram on the aircraft when it is announced that the plane is passing the Miqat. Buying Ihram in the Jeddah arrivals
                            hall is too late, because the plane has already crossed the Miqat. Pack your Ihram in your hand luggage, not in a
                            checked suitcase.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            If you land in Ihram, we drop you near the Haram, not just at the hotel door, and help with your luggage. See{' '}
                            <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah</Link> and{' '}
                            <Link href={BLOG_PATHS.landingJeddah} className={link}>landing at Jeddah Airport for Umrah</Link>.
                        </p>
                    </div>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Pros and Cons</SubHeading>
                        <DataTable caption="Makkah first pros and cons" headers={['Pros', 'Cons']} rows={MAKKAH_PROS} />
                    </div>
                    <div>
                        <SubHeading>Who It Suits</SubHeading>
                        <CheckList items={MAKKAH_SUITS} />
                    </div>
                </div>
            </Section>

            {/* Cost and time */}
            <Section id="cost" tone="muted">
                <SectionHeading
                    title="What the Full Trip Costs by Taxi"
                    intro="We added up our own fares for the three rides in each plan. All prices are for the whole car, paid after each ride."
                />
                <DataTable
                    caption="Full trip taxi cost by plan and car"
                    headers={['Car', 'Madinah first (Jeddah, Madinah, Makkah, Jeddah)', 'Makkah first (Jeddah, Makkah, Madinah, Jeddah)', 'Makkah first, fly home from Madinah Airport']}
                    rows={TRIP_COST}
                    stickyFirstColumn
                />
                <div className="mt-8 max-w-3xl">
                    <SubHeading>What the Numbers Show</SubHeading>
                    <CheckList
                        items={[
                            SAME_FOR_CAMRY
                                ? `For a Camry, both plans cost the same, ${sar(CAMRY_MADINAH)}. For most other cars the gap is only SAR 50.`
                                : `For a Camry, the plans cost ${CAMRY_BOTH}.`,
                            `The real saving comes from the airport you fly home from. Landing in Jeddah and flying home from Madinah saves ${sar(CAMRY_MAKKAH - CAMRY_FLY_MAD)} on a Camry and ${sar(HIACE_SAVING)} on a Hiace, before any change in airfare.`,
                            'So choose the order for comfort and worship, not for the taxi fare.',
                        ]}
                    />
                </div>
                <div className="mt-10">
                    <SubHeading>Time on the Road and Time in Ihram</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>This is our own working estimate for a car, not an official figure.</p>
                    <DataTable caption="Time on the road and in Ihram by plan" headers={['', 'Madinah first', 'Makkah first']} rows={TIME_IN_IHRAM} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        The total road time is about the same. What changes is when the long ride falls, and whether you spend your Ihram hours
                        in a plane seat or in a car with stops.
                    </p>
                </div>
            </Section>

            {/* Choose */}
            <Section id="choose">
                <SectionHeading title="Which Plan Should You Choose?" />
                <DataTable caption="Which plan suits your situation" headers={['Your situation', 'Our suggestion']} rows={CHOOSE} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Planning how long to stay in each city? See{' '}
                    <Link href={BLOG_PATHS.daysItinerary} className={link}>how many days in Makkah and Madinah</Link>. Choosing a Madinah
                    hotel? See <Link href={BLOG_PATHS.whereToStayMadinah} className={link}>where to stay in Madinah</Link>.
                </p>
            </Section>

            {/* Sample */}
            <Section id="sample" tone="muted">
                <SectionHeading title="Sample 10 Day Trip for Each Plan" />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    This is an example to help you picture the trip, not a fixed package. Change the days to fit your own dates and hotel
                    bookings.
                </p>
                <DataTable caption="Sample 10 day trip, Madinah first or Makkah first" headers={['Day', 'Madinah first', 'Makkah first']} rows={SAMPLE} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Notice the shape of each plan: Madinah first puts the long ride on day 1 and gives you a short, easy last day. Makkah first
                    puts Umrah on day 1 and the long ride on your last day, when you also need to reach the airport on time.
                </p>
                <div className="mt-10">
                    <SubHeading>Key Points on Each Route</SubHeading>
                    <DataTable caption="Key points on each route" headers={['Place', 'Where it is', 'Why it matters']} rows={KEY_POINTS} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        If you fly home from Madinah, see <Link href={BLOG_PATHS.leavingMadinah} className={link}>Madinah hotel to
                        airport</Link>. If you fly home from Jeddah, see{' '}
                        <Link href={BLOG_PATHS.leaveMakkahJeddah} className={link}>when to leave Makkah for Jeddah Airport</Link>. Arriving
                        in Madinah by air instead? See <Link href={BLOG_PATHS.landingMadinah} className={link}>landing at Madinah Airport</Link>.
                    </p>
                </div>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    For the city to city ride, see <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link>.
                    More questions are answered in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section tone="muted">
                <SectionHeading title="Book Your Rides for Either Plan" />
                <CtaBox href={WHATSAPP} button="Plan my Umrah rides">
                    Send your flight, plan (Makkah first or Madinah first) and hotels on WhatsApp or call {BUSINESS_PHONE.display}. We reply
                    in under 5 minutes, 24 hours a day on WhatsApp, with the cars and fixed fares for each ride. Pay after each ride, no
                    deposit, no cancellation charge.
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
                title="Makkah First or Madinah First, We Drive Every Ride"
                text={`Send your plan on WhatsApp or call ${BUSINESS_PHONE.display}. We confirm every ride with one fixed fare each.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
