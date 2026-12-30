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
import { FAQ_PATH } from '@/data/faq-hub';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.jeddahMadinahOptions;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Jeddah Airport to Madinah: Train, Car, Bus or Flight?';
const ROUTE = 'jed-mad';
const CAMRY = rateFare(ROUTE, 'camry');
const STARIA = rateFare(ROUTE, 'staria');
const HIACE = rateFare(ROUTE, 'hiace');
const COASTER = rateFare(ROUTE, 'coaster');
const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
const DESCRIPTION = `Jeddah Airport to Madinah by Haramain train, car, bus or flight: fares, time and luggage compared. Book a car on WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Jeddah Airport to Madinah hotel. Flight number and landing time: , terminal: , people: , bags: , hotel in Madinah: ');
const MESSAGE = 'Jeddah Airport to Madinah hotel. Flight (number), landing (date and time) at terminal (number). (Number) people, (number) bags. Hotel: (name) in Madinah.';

const TOC = [
    { id: 'glance', label: 'At a glance' },
    { id: 'train', label: 'Haramain train' },
    { id: 'bus-flight', label: 'Bus and flight' },
    { id: 'car', label: 'Car to your hotel' },
    { id: 'cost', label: 'Real cost and time' },
    { id: 'choose', label: 'Which to choose' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Train: the airport station is inside the main terminal; about 2 hours to Madinah; base fare SAR 130 economy before 15% VAT and fees.',
    'Train luggage: one bag up to 25 kg plus one hand item per passenger.',
    'Train station hours at the airport: daily from 6:30 am to 12:30 am.',
    'Bus: Northwest Bus boards at Jeddah train station, not the airport, from about SAR 68.',
    `Car: ${sar(CAMRY)} for a Camry, ${sar(STARIA)} for a Staria, door to door.`,
    'No Ihram needed if you go to Madinah first.',
];

const GLANCE = [
    ['Cost', 'About SAR 150 a seat, economy with VAT', 'From about SAR 68 a seat', 'Often SAR 250 or more, changes by date', `From ${sar(CAMRY)} for the whole car`],
    ['Time on the move', 'About 2 hours', 'About 5.5 hours or more', 'About 1 hour in the air', 'About 4 to 5 hours'],
    ['Door to door?', 'No, station to station', 'No, and starts in the city', 'No, airport to airport', 'Yes'],
    ['Luggage', 'One bag up to 25 kg plus a hand item', 'Under the bus', 'Airline allowance', 'The car is matched to your bags'],
    ['Best for', 'Solo travellers and couples with light bags', 'Lowest budget', 'Rarely the best choice after an international flight', 'Families, groups, elders, heavy bags'],
];

const TRAIN_FARES = [
    ['Economy', 'Base fare SAR 130, before 15% VAT and fees, so about SAR 150'],
    ['Business', 'Base fare SAR 365, before VAT and fees'],
    ['Children', '50% off the base fare in economy'],
];

const TRAIN_PROS = [
    ['Fastest time on the move', 'One bag up to 25 kg per person'],
    ['Starts inside the airport', 'Station closed from 12:30 am to 6:30 am'],
    ['Good value for one or two people', 'Fares are per person'],
    ['Comfortable, no traffic', 'Still need a ride from Madinah station'],
];

const BUS_PROS = [
    ['Lowest fare a seat', 'Does not start at the airport'],
    ['Space for bags under the bus', 'Slowest option'],
    ['', 'Drops at a bus station, not your hotel'],
];

const CAR_PROS = [
    ['Door to door, no stations', 'Longer on the road than the train'],
    ['One price for the whole group', 'Highway traffic in peak seasons'],
    ['No luggage limit per person; the car fits your bags', ''],
    ['Works any time, including late at night', ''],
];

const cheaper = (train: number, car: number) => (train < car ? 'Train' : train >= car * 2 ? 'Car, by far' : 'Car');
const GROUP_COST = [
    ['1 adult', 150, `Camry ${sar(CAMRY)}`, CAMRY],
    ['2 adults', 300, `Camry ${sar(CAMRY)}`, CAMRY],
    ['3 adults', 450, `Camry ${sar(CAMRY)}`, CAMRY],
    ['4 adults', 600, `Camry ${sar(CAMRY)}`, CAMRY],
    ['4 adults and 2 children', 750, `Staria ${sar(STARIA)}`, STARIA],
    ['10 people', 1500, `Hiace ${sar(HIACE)}`, HIACE],
    ['20 people', 3000, `Coaster ${sar(COASTER)}`, COASTER],
].map(([group, train, car, carFare]) => [group as string, `About ${sar(train as number)}`, car as string, cheaper(train as number, carFare as number)]);

const DOOR_TO_DOOR = [
    ['Reach the train or the driver', '10 to 15 min walk to the station', '10 to 15 min to meet and load bags'],
    ['Wait', '0 to 60 min for the next train; no trains from 12:30 am to 6:30 am', 'None'],
    ['On the move', 'About 2 hours', 'About 4 to 5 hours'],
    ['Madinah station to your hotel', '20 to 40 min by bus or taxi', 'None'],
    ['Total', 'About 2.5 to 4 hours', 'About 4 to 5.25 hours'],
];

const BAGS = [
    ['1 adult', '2', '1', '1 bag'],
    ['2 adults', '4', '2', '2 bags'],
    ['4 adults', '6', '4', '2 bags'],
    ['4 adults and 2 children', '10', '6', '4 bags'],
];

const TERMINALS = [
    ['Terminal 1', 'Saudia and many international airlines', 'Walk to the station in the same complex', 'Driver calls you after landing and meets you'],
    ['Terminal 4', 'Wizz Air, AJet, SalamAir, Pegasus, Akasa', 'First get to Terminal 1', 'Driver meets you at your terminal'],
    ['Hajj and Umrah Terminal', 'Seasonal Umrah and Hajj flights', 'First get to Terminal 1', 'Tell us this terminal when you book'],
];

const HOTEL_AREAS = [
    ['Markaziyah north side, near women’s gates 25 to 29', '9 to 13 km; Bus 300 to the central bus station, then walk, or a taxi', 'Drop at your hotel door'],
    ['Markaziyah south side, near Bab al Salam', '9 to 13 km; Bus 300, then walk, or a taxi', 'Drop at your hotel door'],
    ['Outer districts, 15 to 25 minutes from the mosque', 'A taxi is usually needed', 'Drop at your hotel door'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the right car for your group and bags, and the fixed fare.',
    'We confirm your booking on WhatsApp with your flight, terminal and Madinah hotel.',
    'After you land, the driver calls you, meets you and helps with your luggage.',
    'You ride straight to your hotel in Madinah and pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'What is the cheapest way from Jeddah Airport to Madinah?', answer: `For one person, the bus from Jeddah train station, from about SAR 68, or the Haramain train at about SAR 150. For three or more people, a car is cheapest: a Camry is ${sar(CAMRY)} for the whole car.` },
    { question: 'How long is the train from Jeddah Airport to Madinah?', answer: 'About 2 hours from the airport station to Madinah station, plus the walk to the platform and a ride from Madinah station to your hotel.' },
    { question: 'Is there a train station at Jeddah Airport?', answer: 'Yes. It is built into the main terminal building and open daily from 6:30 am to 12:30 am.' },
    { question: 'How much luggage can I take on the Haramain train?', answer: 'One bag up to 25 kg and about 65 by 55 by 35 cm, plus one hand item per passenger.' },
    { question: 'How long is the drive from Jeddah Airport to Madinah?', answer: 'About 4 to 5 hours, from arrivals to your hotel near Masjid an Nabawi.' },
    { question: 'Do I need Ihram if I go from Jeddah Airport to Madinah?', answer: 'No. You enter Ihram later at Abyar Ali when you travel from Madinah to Makkah.' },
    { question: 'Can I take the train if I land at Terminal 4?', answer: 'Yes, but the airport station is at Terminal 1, so you first need to get from Terminal 4 to Terminal 1. A car can meet you at Terminal 4 instead.' },
    { question: 'Can the car stop on the way to Madinah?', answer: 'Short stops for the toilet or prayer can be discussed when you book. Tell us on WhatsApp what you need.' },
    { question: 'Is it better to go to Madinah first or Makkah first?', answer: 'Both work. Going to Madinah first means you do not need Ihram on landing, and you enter Ihram at Abyar Ali when you later travel to Makkah.' },
];

const RELATED = [
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Jeddah Airport to Madinah by road', href: BLOG_PATHS.jeddahMadinahRoad },
    { label: 'Landing at Jeddah Airport for Umrah', href: BLOG_PATHS.landingJeddah },
    { label: 'Where to stay in Madinah', href: BLOG_PATHS.whereToStayMadinah },
    { label: 'How many days in Makkah and Madinah', href: BLOG_PATHS.daysItinerary },
    { label: 'Too much luggage for your Umrah taxi?', href: HELP_PATHS.luggage },
    { label: 'Makkah to Madinah: train, taxi or bus?', href: BLOG_PATHS.makkahMadinahTrain },
    { label: 'Landing at Madinah Airport', href: BLOG_PATHS.landingMadinah },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Jeddah Airport to Madinah train or taxi', 'Haramain train Jeddah Airport to Madinah price', 'Jeddah to Madinah bus', 'Jeddah Airport to Madinah by car', 'Haramain train luggage limit'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function JeddahMadinahOptionsPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Jeddah Airport to Madinah Options" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Many pilgrims land in Jeddah but want to start their trip in Madinah, around 400 km to the north. You can take the
                    Haramain train from inside the airport, a bus from Jeddah, a short domestic flight, or a car from arrivals straight to your
                    hotel near Masjid an Nabawi. Each suits a different group. This guide compares them on real cost, time, luggage and effort;
                    for the ride itself, see <Link href="/routes/jeddah-airport-to-madinah" className={link}>Jeddah Airport to Madinah hotel</Link>.
                </p>
                <ShortAnswer>
                    For one or two people with one bag each, the Haramain train from the airport station is the fastest, at about 2 hours and
                    around SAR 150 a seat in economy with VAT, plus a ride from Madinah station to your hotel. For three or more people, or
                    anyone with more than one large bag each, a car is usually cheaper and easier: a Camry from Jeddah Airport to your Madinah
                    hotel is {sar(CAMRY)} for the whole car, about 4 to 5 hours door to door.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims from Jeddah Airport to Madinah hotels since 2015.
                    Fares checked in December 2026: train fares against the published Haramain base fares, car fares from the Ahsas Cab rate
                    list.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="glance">
                <SectionHeading title="All Options at a Glance" />
                <DataTable
                    caption="Jeddah Airport to Madinah options compared"
                    headers={['', 'Haramain train', 'Bus', 'Domestic flight', 'Car, airport to hotel']}
                    rows={GLANCE}
                    stickyFirstColumn
                />
            </Section>

            {/* Train */}
            <Section id="train" tone="muted">
                <SectionHeading title="Option 1: The Haramain Train From the Airport" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div className="space-y-8">
                        <div>
                            <SubHeading>The Airport Station</SubHeading>
                            <p className={prose}>
                                The King Abdulaziz International Airport station is built into the main terminal building, so if you land at
                                Terminal 1 you can walk from arrivals to the platforms. It is one of the world’s largest airport railway
                                stations, with six platforms over more than 105,000 square metres. The station is open daily from 6:30 am to
                                12:30 am, so very late arrivals may find no train until the morning.
                            </p>
                        </div>
                        <div>
                            <SubHeading>Time and Fares</SubHeading>
                            <DataTable caption="Haramain train fares, Jeddah Airport to Madinah, one way" headers={['Class', 'Jeddah Airport to Madinah, one way']} rows={TRAIN_FARES} stickyFirstColumn />
                            <p className={`mt-4 ${prose}`}>
                                The ride takes about 2 hours. Fares change with the date and demand; check the official Haramain site or app for
                                your train.
                            </p>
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
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>The Luggage Limit Most Pilgrims Miss</SubHeading>
                        <p className={prose}>
                            Each passenger may take one bag up to 25 kg and about 65 by 55 by 35 cm, plus one hand item. Some Umrah travellers
                            carry two large suitcases each. If you have more than one big bag per person, the train is harder, and you may need
                            to send the extra bags another way.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Madinah Station to Your Hotel</SubHeading>
                        <p className={prose}>
                            Madinah station is in Al Hadra, about 9 to 13 km from Masjid an Nabawi. Since 1 October 2026, Madinah Bus express
                            route 300 links the station with the central bus station near the Prophet’s Mosque, and the station lists shuttle
                            buses to the Haram. You can also take a taxi.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>If You Land at Another Terminal</SubHeading>
                        <p className={prose}>
                            The airport station is at Terminal 1. If you land at Terminal 4 or the Hajj and Umrah Terminal, you first need to get
                            to Terminal 1.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <DataTable caption="Haramain train pros and cons" headers={['Pros', 'Cons']} rows={TRAIN_PROS} />
                </div>
            </Section>

            {/* Bus and flight */}
            <Section id="bus-flight">
                <SectionHeading title="Option 2 and 3: The Bus or a Domestic Flight" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>The Bus</SubHeading>
                        <p className={`mb-6 ${prose}`}>
                            Northwest Bus lists Jeddah train station, not the airport, as the boarding point for its Jeddah to Madinah services,
                            with normal fares from about SAR 68. So from the airport you first need a ride into Jeddah. The trip to Madinah takes
                            around 5.5 hours or more. It is the cheapest choice a seat, but the slowest, and you move your bags several times.
                        </p>
                        <DataTable caption="Bus pros and cons" headers={['Pros', 'Cons']} rows={BUS_PROS} />
                    </div>
                    <div>
                        <SubHeading>A Domestic Flight</SubHeading>
                        <p className={prose}>
                            Direct flights from Jeddah to Madinah take about 1 hour. One way fares listed by booking sites are often around SAR
                            250 to 340, and can be higher on busy dates. After a long international flight, though, you would check in again,
                            wait at the gate, fly, collect your bags and still need a ride from Madinah Airport to your hotel. Door to door, it is
                            often no faster than the train or a car. It can make sense if you already booked a through ticket to Madinah; see{' '}
                            <Link href={BLOG_PATHS.landingMadinah} className={link}>landing at Madinah Airport for Umrah</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Car */}
            <Section id="car" tone="muted">
                <SectionHeading title="Option 4: A Car From Arrivals to Your Hotel" />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    A car meets you at Jeddah Airport arrivals and drives you straight to your hotel near Masjid an Nabawi. With Ahsas Cab,
                    the driver calls you after you land, helps with your bags, and you pay after the ride, in cash or by card. There is no
                    cancellation charge.
                </p>
                <FareTable caption="Fixed fares per car, Jeddah Airport to a Madinah hotel" headers={['Car', 'Passengers', 'Jeddah Airport to Madinah hotel']} rows={fareRows([ROUTE])} />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The drive is about 4 to 5 hours on the highway north. Short stops for the toilet or prayer can be discussed when you book;
                    the route, stops and arrival times are in <Link href={BLOG_PATHS.jeddahMadinahRoad} className={link}>Jeddah Airport to
                    Madinah by road</Link>. See the full route page:{' '}
                    <Link href="/routes/jeddah-airport-to-madinah" className={link}>Jeddah Airport to Madinah hotel</Link>.
                </p>
                <div className="mt-8">
                    <DataTable caption="Private car pros and cons" headers={['Pros', 'Cons']} rows={CAR_PROS} />
                </div>
            </Section>

            {/* Cost and time */}
            <Section id="cost">
                <SectionHeading title="The Real Cost by Group Size" />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    Train fares are per person; a car is one price for the group. The train column uses about SAR 150 per adult in economy
                    with VAT, and half the base fare for children, and leaves out the ride from Madinah station to your hotel.
                </p>
                <DataTable caption="Train or car cost by group size" headers={['Group', 'Train, economy', 'Car, airport to hotel', 'Cheaper option']} rows={GROUP_COST} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The tipping point is three people. From three up, a car costs less than the train, before you count the station ride in
                    Madinah or extra bags.
                </p>
                <div className="mt-10">
                    <SubHeading>Door to Door Time</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>These are our working estimates after you clear immigration and collect your bags.</p>
                    <DataTable caption="Door to door time, train or car" headers={['Step', 'Train', 'Car']} rows={DOOR_TO_DOOR} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        The train is faster by about 1 to 2 hours when the timing works. A car wins when you land at night, have many bags, or
                        travel as a family or group.
                    </p>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Bag Math: The Hidden Problem With the Train</SubHeading>
                        <p className={`mb-6 ${prose}`}>
                            The train allows one bag up to 25 kg plus one hand item per passenger. Umrah travellers often carry more, plus Zamzam
                            and gifts on the way home. These are our own worked examples, not a rule from the railway.
                        </p>
                        <DataTable caption="Large bags against the train allowance" headers={['Group', 'Large bags', 'Large bags the train allows', 'Over the limit']} rows={BAGS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            With a car, there is no per person limit. Tell us your bag count and we match the car to it, for example a Staria or
                            Hiace for a family with many suitcases. See{' '}
                            <Link href={HELP_PATHS.luggage} className={link}>too much luggage for your Umrah taxi?</Link>
                        </p>
                    </div>
                    <div>
                        <SubHeading>The 6 Hour Night Gap</SubHeading>
                        <p className={prose}>
                            The airport station closes from 12:30 am to 6:30 am. Some Umrah flights land in that window. If yours does, your
                            choices are to wait in the terminal for the first train or take a car straight to Madinah, arriving in time for Fajr
                            or soon after, depending on your landing time.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Terminals and hotel areas */}
            <Section tone="muted">
                <SectionHeading title="From Your Jeddah Terminal to Your Madinah Hotel Area" />
                <SubHeading>Which Jeddah Terminal You Land At</SubHeading>
                <DataTable
                    caption="Jeddah Airport arrival terminals, train or car"
                    headers={['Arrival terminal', 'Airlines (examples)', 'Train', 'Car with Ahsas Cab']}
                    rows={TERMINALS}
                    stickyFirstColumn
                />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Airlines can change terminals, so check your ticket or the airline app before you fly. For a full walk through of landing,
                    see <Link href={BLOG_PATHS.landingJeddah} className={link}>landing at Jeddah Airport for Umrah</Link>.
                </p>
                <div className="mt-10">
                    <SubHeading>Which Madinah Hotel Area You Are Going To</SubHeading>
                    <DataTable caption="Madinah hotel areas, train or car" headers={['Hotel area in Madinah', 'From Madinah station (train)', 'By car from Jeddah Airport']} rows={HOTEL_AREAS} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        Not sure which area to book? See <Link href={BLOG_PATHS.whereToStayMadinah} className={link}>where to stay in
                        Madinah</Link>.
                    </p>
                </div>
            </Section>

            {/* Choose */}
            <Section id="choose">
                <SectionHeading title="Which Option Should You Choose?" />
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            'Solo or a couple, one bag each, landing at Terminal 1 in the day: the train.',
                            'Three or more people: a car, which is also cheaper.',
                            'More than one large bag per person: a car, because of the train’s 25 kg, one bag limit.',
                            'Landing after midnight: a car, since the airport station is closed until 6:30 am.',
                            <>
                                Elders or wheelchair users: a car, with no station walks. See{' '}
                                <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>Umrah with elderly parents</Link>.
                            </>,
                            'Lowest budget, plenty of time: the bus from Jeddah train station.',
                        ]}
                    />
                    <p className={`mt-6 ${prose}`}>
                        Going to Makkah first instead? See{' '}
                        <Link href={BLOG_PATHS.trainBusTaxi} className={link}>Jeddah Airport to Makkah: train, bus or taxi?</Link> No Ihram is
                        needed for Madinah first; you enter Ihram later at{' '}
                        <Link href={BLOG_PATHS.abyarAliMiqat} className={link}>Abyar Ali</Link>. To plan your split, see{' '}
                        <Link href={BLOG_PATHS.daysItinerary} className={link}>how many days in Makkah and Madinah</Link>.
                    </p>
                </div>
            </Section>

            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    More questions are answered in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section>
                <SectionHeading title="Book Your Jeddah Airport to Madinah Ride" />
                <CtaBox href={WHATSAPP} button="Book my Madinah ride">
                    Send your flight number and Madinah hotel on WhatsApp or call {BUSINESS_PHONE.display}. We confirm the car and the fixed
                    fare in under 5 minutes, 24 hours a day on WhatsApp. Pay after the ride, no deposit, no cancellation charge.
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
                title="Land in Jeddah, Wake Up in Madinah"
                text={`Send your flight on WhatsApp or call ${BUSINESS_PHONE.display}. Your driver meets you at arrivals and drives you to your hotel.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
