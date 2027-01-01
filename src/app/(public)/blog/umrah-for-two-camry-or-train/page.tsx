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
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.umrahForTwo;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Umrah for Two: Camry or Haramain Train, Leg by Leg';
const DESCRIPTION = `Umrah as a couple? See when a Camry beats the Haramain train, leg by leg, with four sample plans and totals. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Camry for 2 people. Rides and dates: , flight number if airport: , large suitcases: , in Ihram on arrival: ');
const MESSAGE = 'Camry for 2 people. Rides: (Jeddah Airport to Makkah / Makkah to Madinah / Madinah Ziyarat / to the airport) on (dates). Flight (number) if airport. (Number) large suitcases. In Ihram on arrival: (yes or no).';

const C = (route: string) => rateFare(route, 'camry');
const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
const range = (lo: number, hi: number) => (lo === hi ? sar(lo) : `SAR ${lo.toLocaleString('en-US')} to ${hi.toLocaleString('en-US')}`);

/** Published economy train fares per seat, as used across the site. */
const TRAIN = {
    jedMak: [40, 70],
    makMad: [145, 190],
    jedMad: [150, 150],
} as const;
const two = ([lo, hi]: readonly [number, number]) => [lo * 2, hi * 2] as const;
/** Our Camry fares between a hotel and the Haramain station in each city. */
const MAK_STATION = C('mak-train');
const MAD_STATION = C('mad-train');

/** Train for two plus our Camry for every station ride, so both sides are door to door. */
const LEGS = [
    { label: 'Jeddah Airport to Makkah', train: two(TRAIN.jedMak), station: MAK_STATION, camry: C('jed-mak'), stationText: 'a ride from Makkah station' },
    { label: 'Makkah to Madinah', train: two(TRAIN.makMad), station: MAK_STATION + MAD_STATION, camry: C('mak-mad'), stationText: 'rides to and from both stations' },
    { label: 'Jeddah Airport to Madinah', train: two(TRAIN.jedMad), station: MAD_STATION, camry: C('jed-mad'), stationText: 'a ride from Madinah station' },
    { label: 'Madinah to Jeddah Airport', train: two(TRAIN.jedMad), station: MAD_STATION, camry: C('mad-jed'), stationText: 'a ride to Madinah station' },
    { label: 'Makkah to Jeddah Airport', train: two(TRAIN.jedMak), station: MAK_STATION, camry: C('mak-jed'), stationText: 'a ride to Makkah station' },
];
const winner = (lo: number, hi: number, camry: number) => (camry < lo ? 'Camry' : camry > hi ? 'Train' : 'About even; Camry for ease');
const VERDICT = LEGS.map((l) => {
    const lo = l.train[0] + l.station;
    const hi = l.train[1] + l.station;
    return [l.label, `${range(l.train[0], l.train[1])} plus ${l.stationText}`, range(lo, hi), sar(l.camry), winner(lo, hi, l.camry)];
});

const [JM_LO, JM_HI] = two(TRAIN.jedMak);
const [MM_LO, MM_HI] = two(TRAIN.makMad);
const JD = two(TRAIN.jedMad)[0];

/** Four sample plans for a couple: Jeddah Airport, Makkah, Madinah with a ziyarat, then home. */
const PLAN_A = C('jed-mak') + C('mak-mad') + C('mad-ziyarat') + C('mad-jed');
const PLAN_B_LO = JM_LO + MAK_STATION + (MAK_STATION + MM_LO + MAD_STATION) + C('mad-ziyarat') + (MAD_STATION + JD);
const PLAN_B_HI = JM_HI + MAK_STATION + (MAK_STATION + MM_HI + MAD_STATION) + C('mad-ziyarat') + (MAD_STATION + JD);
const PLAN_C = C('jed-mak') + C('mak-mad') + C('mad-ziyarat') + C('mad-madair');
const PLAN_D = JD + MAD_STATION + C('mad-ziyarat') + C('mad-mak') + C('mak-jed');
const PLAN_D_CAMRY = C('jed-mad') + C('mad-ziyarat') + C('mad-mak') + C('mak-jed');
const PLANS = [
    ['A. All Camry, Makkah first, home from Jeddah', 'Camry for every ride', sar(PLAN_A)],
    ['B. Train wherever possible, Makkah first, home from Jeddah', 'Train for the three long legs, Camry for every station ride and the Madinah Ziyarat', `About ${range(PLAN_B_LO, PLAN_B_HI)}`],
    ['C. All Camry, Makkah first, home from Madinah Airport', `Camry for every ride, last ride only ${sar(C('mad-madair'))}`, sar(PLAN_C)],
    ['D. Madinah first, train to Madinah, then Camry', 'Train Jeddah Airport to Madinah, Camry from Madinah station, Madinah Ziyarat, Madinah to Makkah with an Abyar Ali stop, and Makkah to Jeddah Airport', `About ${sar(PLAN_D)}`],
];

const TOC = [
    { id: 'verdict', label: 'Verdict' },
    { id: 'legs', label: 'Leg by leg' },
    { id: 'hidden', label: 'Hidden costs' },
    { id: 'plans', label: 'Sample plans' },
    { id: 'time', label: 'Door to door time' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Train fares are per person; Camry fares are for the whole car.',
    'Makkah station is in Al Rusaifah, a few km from the Haram.',
    'Madinah station is in Al Hadra, about 9 to 13 km from Masjid an Nabawi.',
    'The train allows one bag up to 25 kg plus one hand item per passenger.',
    'Camry with Ahsas Cab: fixed fare, pay after the ride, no cancellation charge.',
];

const HIDDEN = [
    ['Door to door', 'No; station to station, a few km from the Haram and 9 to 13 km from Masjid an Nabawi', 'Yes'],
    ['Luggage', 'One bag up to 25 kg plus one hand item per person', 'The boot takes about 2 large suitcases and 2 cabin bags, from our trips'],
    ['Bag handling', 'Lift bags in and out of the station, the platform and the train, then a taxi', 'Driver helps load and unload at your hotel'],
    ['Timing', 'Fixed departures; airport station closed from 12:30 am to 6:30 am', 'Leaves when you are ready, any hour'],
    ['Booking', 'Per seat, online', 'One WhatsApp message'],
    ['Payment', 'Before you travel', 'After the ride, cash or card'],
];

const RULES = [
    `Take the train from Jeddah Airport to Madinah if you each have one bag, land between 6:30 am and 12:30 am, and take Madinah Bus route 300 from the station; with a taxi from the station, the Camry costs about the same.`,
    'Take a Camry on every ride that starts or ends in Makkah, because Makkah station is a few km from the Haram.',
    'Take a Camry on the last day, when you carry Zamzam and gifts and cannot miss your flight.',
    'Fly home from Madinah if you can, for the cheapest last ride.',
];

const TIME = [
    ['Jeddah Airport to Makkah hotel', 'About 1.5 to 2.5 hours', 'About 1 to 1.5 hours', 'Camry'],
    ['Makkah hotel to Madinah hotel', 'About 3.5 to 4 hours', 'About 4.5 to 5 hours', 'Train'],
    ['Jeddah Airport to Madinah hotel', 'About 2.5 to 4 hours', 'About 4 to 5 hours', 'Train'],
    ['Makkah hotel to Jeddah Airport', 'About 1.5 to 2 hours', 'About 1 to 1.5 hours', 'Camry'],
];

const STATIONS = [
    ['Jeddah Airport station', 'Inside the Terminal 1 complex', 'Walk from arrivals if you land at Terminal 1'],
    ['Makkah Haramain station', 'Al Rusaifah, a few km from the Haram', `Needs a taxi, bus or shuttle to your hotel; ${sar(MAK_STATION)} by Camry`],
    ['Madinah Haramain station', 'Al Hadra, about 9 to 13 km from Masjid an Nabawi', `Madinah Bus route 300 links it to the central bus station near the mosque; ${sar(MAD_STATION)} by Camry`],
    ['Jarwal bus station, Makkah', 'About 1.5 to 2 km from the Haram', 'Where Darb Alwatan buses to Madinah leave from'],
    ['Abyar Ali Miqat', 'About 14 km from Masjid an Nabawi', 'Ihram stop if you go from Madinah to Makkah by car'],
    ['Madinah Airport', 'About 15 to 20 km from the mosque', `${sar(C('mad-madair'))} by Camry from your hotel`],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the fixed Camry fare for each ride, and say if the train suits you better on any leg.',
    'We confirm the rides on WhatsApp.',
    'The driver calls you, meets you and helps with your luggage.',
    'You pay after each ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'Is the train cheaper than a taxi for two people on Umrah?', answer: `Only on some legs. On rides that start or end in Makkah, a Camry costs about the same or less once you add the ride from Makkah station. From Jeddah Airport to Madinah, two train seats are about ${sar(JD)}; with Madinah Bus route 300 from the station that is cheaper than a Camry at ${sar(C('jed-mad'))}, and with a taxi from the station it is about the same.` },
    { question: 'How far is Makkah train station from the Haram?', answer: 'A few km. It is in Al Rusaifah, so you need a taxi, bus or hotel shuttle for the last part.' },
    { question: 'Can a couple fit 4 suitcases in a Camry?', answer: 'Usually not. A Camry boot takes about 2 large suitcases and 2 cabin bags. With 4 large suitcases, book a Staria.' },
    { question: 'How much is a Camry from Makkah to Madinah for two?', answer: `${sar(C('mak-mad'))} for the whole car, from hotel to hotel. Two economy train seats are about ${range(MM_LO, MM_HI)}, before station rides.` },
    { question: 'Can we take the train late at night from Jeddah Airport?', answer: 'The airport station is open from 6:30 am to 12:30 am. If you land outside those hours, a Camry is the simplest way to Makkah or Madinah.' },
    { question: 'Is a Camry good for a couple in Ihram?', answer: 'Yes. We drop pilgrims in Ihram near the Haram and help with luggage, so you can go to Umrah when you are ready.' },
    { question: 'Is the bus an option for a couple?', answer: 'Yes, for a tight budget. Darb Alwatan buses run from Jarwal in Makkah to Madinah in about 5.5 hours, for about SAR 130 to 170 a seat, so about SAR 260 to 340 for two.' },
    { question: 'Can we mix the train and a Camry?', answer: `Yes. Some couples take the train on one leg and a Camry on the others. We can take you from your Makkah hotel to the Haramain station for ${sar(MAK_STATION)}.` },
    { question: 'Do children pay full fare on the train?', answer: 'No. Children get 50% off the base fare in economy. A Camry fare is the same for the whole car however many ride, up to 4.' },
];

const RELATED = [
    { label: 'Toyota Camry', href: '/fleet/toyota-camry' },
    { label: 'Toyota Camry for Umrah: how many people and bags fit?', href: BLOG_PATHS.camryPeopleBags },
    { label: 'Camry or Staria for Umrah?', href: BLOG_PATHS.camryOrStaria },
    { label: 'Jeddah Airport to Madinah: train, car, bus or flight?', href: BLOG_PATHS.jeddahMadinahOptions },
    { label: 'Madinah first or Makkah first', href: BLOG_PATHS.madinahOrMakkahFirst },
    { label: 'When to leave Makkah for Jeddah Airport', href: BLOG_PATHS.leaveMakkahJeddah },
    { label: 'Your complete Umrah transport plan', href: BLOG_PATHS.transportPlan },
    { label: 'Umrah taxi vs Uber, Careem and airport taxis', href: BLOG_PATHS.taxiVsApps },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Umrah for couples transport', 'Camry taxi for two', 'Haramain train vs taxi for couples', 'Umrah couple taxi cost'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function UmrahForTwoPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Umrah for Two" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    If you are doing Umrah as a couple, or with one friend, you will hear two pieces of advice: “take the Haramain train, it
                    is cheaper” and “take a taxi, it is easier”. Both are true, but only on some rides. The train is priced per seat and
                    stops at stations away from the mosques, while a <Link href="/fleet/toyota-camry" className={link}>Toyota Camry</Link>{' '}
                    is priced per car and goes door to door. This guide works out, leg by leg, which one wins for two people.
                </p>
                <ShortAnswer>
                    For two people, a Camry costs about the same as the train, or less, on every ride that starts or ends in Makkah, because
                    Makkah station is a few km from the Haram and you still need a ride to your hotel. From Jeddah Airport to Madinah, the
                    train is cheaper for two only if you take the bus from Madinah station; with a taxi from the station, the cost is about
                    the same. On every leg, the Camry wins on ease: door to door, no bag limit per person, and no station transfers.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims between Jeddah, Makkah and Madinah since 2015. Train
                    fares and station facts checked against published Haramain guides in January 2027; Camry fares from the Ahsas Cab rate
                    list. Train fares change by date and class.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="verdict">
                <SectionHeading
                    title="The Verdict, Leg by Leg, for Two People"
                    intro="Train fares are economy for two. To compare door to door, we add our Camry fare for each station ride; a bus or app from the station can cost less."
                />
                <DataTable
                    caption="Train or Camry for two people, leg by leg"
                    headers={['Leg', 'Train for two, economy', 'Train plus station rides', 'Camry', 'Winner for two']}
                    rows={VERDICT}
                    stickyFirstColumn
                />
            </Section>

            {/* Legs */}
            <Section id="legs" tone="muted">
                <SectionHeading title="Leg by Leg for a Couple" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Jeddah Airport to Makkah</SubHeading>
                        <p className={prose}>
                            The train leaves from the airport station in the Terminal 1 complex. Economy from Jeddah Airport to Makkah is about{' '}
                            {range(TRAIN.jedMak[0], TRAIN.jedMak[1])} a seat, so about {range(JM_LO, JM_HI)} for two. But Makkah station is a
                            few km from the Haram, so you need a second ride to your hotel; our Camry fare between the station and a Makkah hotel
                            is {sar(MAK_STATION)}. That puts the train at about {range(JM_LO + MAK_STATION, JM_HI + MAK_STATION)} in all, against{' '}
                            {sar(C('jed-mak'))} for a Camry from the airport door to your hotel.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Our view: about even on price. If you land in Ihram, tired, with two big suitcases, the Camry is simpler. If you
                            have only cabin bags and want to save, the train works well. See{' '}
                            <Link href={BLOG_PATHS.trainBusTaxi} className={link}>Jeddah Airport to Makkah: train, bus or taxi</Link>.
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
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Makkah to Madinah</SubHeading>
                        <p className={prose}>
                            Economy from Makkah to Madinah is about {range(TRAIN.makMad[0], TRAIN.makMad[1])} a seat, so about{' '}
                            {range(MM_LO, MM_HI)} for two. Add a ride from your Makkah hotel to the station, and a ride or bus from Madinah
                            station, about 9 to 13 km from the mosque, to your hotel. A Camry is {sar(C('mak-mad'))} from hotel to hotel.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Our view: the Camry usually wins for two on this leg, on price and on effort. See{' '}
                            <Link href={BLOG_PATHS.makkahMadinahTrain} className={link}>Makkah to Madinah: train, taxi or bus</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Jeddah Airport to Madinah</SubHeading>
                        <p className={prose}>
                            The train from the airport station to Madinah is about {sar(TRAIN.jedMad[0])} a seat in economy, about {sar(JD)}{' '}
                            for two, plus a bus or taxi from Madinah station. Madinah Bus route 300 links the station to the central bus
                            station near the mosque; our Camry from the station is {sar(MAD_STATION)}. A Camry is {sar(C('jed-mad'))} from
                            arrivals to your hotel.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Our view: the train is cheaper for two if each of you has only one bag and you take the bus from the station. With
                            a taxi from the station, it costs about the same as the Camry. With more bags, or landing after midnight when the
                            airport station is closed, the Camry is easier. See{' '}
                            <Link href={BLOG_PATHS.jeddahMadinahOptions} className={link}>Jeddah Airport to Madinah: train, car, bus or flight</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Rides Inside Madinah</SubHeading>
                        <p className={prose}>
                            There is no train for these. The Madinah Ziyarat by Camry is {sar(C('mad-ziyarat'))}, and Madinah hotel to Madinah
                            Airport is {sar(C('mad-madair'))}. For short hops, a ride app can also be cheap; see{' '}
                            <Link href={BLOG_PATHS.taxiVsApps} className={link}>Umrah taxi vs Uber, Careem and airport taxis</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>The Ride Home</SubHeading>
                        <p className={prose}>
                            From Makkah to Jeddah Airport, the train is about {range(JM_LO, JM_HI)} for two, plus a ride to Makkah station,
                            against {sar(C('mak-jed'))} for a Camry from your hotel. From Madinah to Jeddah Airport, it is about {sar(JD)} for
                            two plus a ride to Madinah station, against {sar(C('mad-jed'))} for a Camry. On the last day, with Zamzam and gifts,
                            many couples find the Camry easier. See{' '}
                            <Link href={BLOG_PATHS.leaveMakkahJeddah} className={link}>when to leave Makkah for Jeddah Airport</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Hidden */}
            <Section id="hidden">
                <SectionHeading title="The Costs and Effort the Fare Does Not Show" />
                <DataTable caption="Haramain train and Camry beyond the fare" headers={['', 'Haramain train', 'Camry']} rows={HIDDEN} stickyFirstColumn />
                <div className="mt-10 grid gap-10 lg:grid-cols-3">
                    <div>
                        <SubHeading>Luggage for Two</SubHeading>
                        <p className={prose}>
                            Two people on the train can take two bags of up to 25 kg, plus two hand items. If you fly with 2 checked bags each,
                            as some airlines allow, you have 4 large bags, which is more than the train takes. A Camry’s boot takes about 2
                            large suitcases plus cabin bags, so a couple with 4 big bags needs a larger car, such as a Hyundai Staria. See{' '}
                            <Link href={BLOG_PATHS.camryPeopleBags} className={link}>how many people and bags fit in a Camry</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>In Ihram</SubHeading>
                        <p className={prose}>
                            If you land in Jeddah in Ihram, the train takes you to Makkah station, and you still need a ride to the Haram. With
                            a Camry, we drop pilgrims in Ihram near the Haram and help with luggage.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Children’s Fares</SubHeading>
                        <p className={prose}>
                            On the train, children get 50% off the base fare in economy. A Camry fare stays the same whoever rides, so for a
                            couple with one child, the Camry looks even better next to three train seats.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Plans */}
            <Section id="plans" tone="muted">
                <SectionHeading
                    title="Four Sample Plans for a Couple"
                    intro="We priced four ways a couple could do a typical trip: Jeddah Airport, Makkah, Madinah with a ziyarat, then home. Train fares are economy for two; station rides use our Camry fares; Camry fares are for the whole car. This is our own calculation."
                />
                <DataTable caption="Four sample Umrah plans for a couple" headers={['Plan', 'Rides', 'Total for two']} rows={PLANS} stickyFirstColumn />
                <div className="mt-8 max-w-3xl">
                    <SubHeading>What the Numbers Show</SubHeading>
                    <CheckList
                        items={[
                            `For a couple, all Camry (Plan A, ${sar(PLAN_A)}) costs less than using the train everywhere (Plan B), because of the extra station rides.`,
                            `The biggest saving is not train vs taxi, but where you fly home from: Plan C is ${sar(PLAN_A - PLAN_C)} cheaper than Plan A.`,
                            `Going to Madinah first? Plan D costs about the same as doing that trip all by Camry (${sar(PLAN_D_CAMRY)}), so the train on that leg only saves money if you take the bus from Madinah station.`,
                        ]}
                    />
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Our Simple Rule for Two People</SubHeading>
                    <NumberedList items={RULES} />
                    <p className={`mt-4 ${prose}`}>
                        Planning where to go first? See <Link href={BLOG_PATHS.madinahOrMakkahFirst} className={link}>Madinah first or Makkah
                        first</Link>. For every ride of the trip, see{' '}
                        <Link href={BLOG_PATHS.transportPlan} className={link}>your complete Umrah transport plan</Link>.
                    </p>
                </div>
            </Section>

            {/* Time */}
            <Section id="time">
                <SectionHeading
                    title="Door to Door Time for Two"
                    intro="Price is only half of it. This is our own working estimate of the full time from your door to your hotel door, including walks, waits and station rides."
                />
                <DataTable caption="Door to door time by train or Camry" headers={['Leg', 'Train, door to door', 'Camry, door to door', 'Faster']} rows={TIME} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The trade: on the long legs to Madinah, the train saves about an hour; in and out of Makkah, the Camry is faster because
                    the station is away from the Haram. Pick by what matters more to you that day: time, money or ease.
                </p>
                <div className="mt-10">
                    <SubHeading>The Stations and Stops You Will Use</SubHeading>
                    <DataTable caption="Stations and stops for a couple" headers={['Place', 'Where it is', 'What it means for a couple']} rows={STATIONS} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        Going from Madinah to Makkah by car? A stop at Abyar Ali can be arranged; mention it when you book. See{' '}
                        <Link href={BLOG_PATHS.abyarAliMiqat} className={link}>Ihram at Abyar Ali</Link>.
                    </p>
                </div>
            </Section>

            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    Comparing cars? See <Link href={BLOG_PATHS.camryOrStaria} className={link}>Camry or Staria for Umrah</Link>. More answers
                    are in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section>
                <SectionHeading title="Book a Camry for Two" />
                <CtaBox href={WHATSAPP} button="Camry for two">
                    Send your route, date and bag count on WhatsApp or call {BUSINESS_PHONE.display}. We reply in under 5 minutes, 24 hours a
                    day on WhatsApp, and tell you honestly if the train suits you better on a leg. Pay after the ride, no deposit, no
                    cancellation charge.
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
                title="Two Pilgrims, One Camry, One Fixed Fare"
                text={`Send your rides on WhatsApp or call ${BUSINESS_PHONE.display}. We tell you honestly where the train suits you better.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
