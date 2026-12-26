import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, FareTable, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_GUIDES_PUBLISHED as PUBLISHED, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.trainBusTaxi;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Jeddah Airport to Makkah: Train, Bus or Taxi? 2027';
const DESCRIPTION = `Haramain train, SAPTCO bus or taxi from Jeddah Airport to Makkah? Real costs by group size, times and tips. Camry SAR ${rateFare('jed-mak', 'camry')}. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Jeddah Airport to Makkah. Flight number and landing time: , terminal: , people: , bags: , hotel: ');
const MESSAGE = 'Jeddah Airport to Makkah. Flight (number), landing (date and time) at (terminal). (Number) people, (number) bags. Hotel: (name).';

const camry = rateFare('jed-mak', 'camry');
const staria = rateFare('jed-mak', 'staria');
const hiace = rateFare('jed-mak', 'hiace');
const station = rateFare('mak-train', 'camry');

const TOC = [
    { id: 'compare', label: 'All four options' },
    { id: 'train', label: 'Haramain train' },
    { id: 'bus', label: 'SAPTCO bus' },
    { id: 'taxi', label: 'Airport taxi or app' },
    { id: 'car', label: 'Prebooked car' },
    { id: 'cost', label: 'Real cost by group' },
    { id: 'choose', label: 'Which to choose' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Distance: about 85 to 90 km from the airport to Masjid al Haram.',
    'Train: about 45 to 55 minutes from the airport station to Makkah station; the station is in Al Rusaifah, a few km from the Haram.',
    'Bus: SAPTCO buses leave from Terminal 1; slower, at 90 minutes or more with stops.',
    'Prebooked car: about 1 to 1.5 hours, airport door to hotel door.',
    'Enter Ihram on the plane when the Miqat is announced; do not wait until after landing.',
];

const COMPARE = [
    ['Cost', 'About SAR 40 to 70 a seat, economy', 'Low fixed fare a seat', 'Meter or app price, changes with demand', `Fixed price per car, from SAR ${camry}`],
    ['Time', 'About 45 to 55 min, plus station transfers', '90 min or more', 'About 1 to 1.5 hours', 'About 1 to 1.5 hours'],
    ['Door to door?', 'No, station to station', 'No, to the bus station or drop areas', 'Yes', 'Yes'],
    ['Heavy luggage', 'Hard, you carry it through two stations', 'Hard', 'Depends on the car', 'Easy, the car is matched to your bags'],
    ['Late night arrival', 'Depends on train times', 'Depends on bus times', 'Usually available', 'Yes, the ride is booked for your flight time'],
    ['Best for', 'Solo travellers and couples with light bags', 'Tight budgets with time to spare', 'Last minute travellers', 'Families, groups, elders, heavy bags'],
];

const TRAIN_FARES = [
    ['Economy', 'Around SAR 40 to 70 a person'],
    ['Business', 'Around SAR 95 to 120 a person'],
    ['Children', 'About 50% off in economy'],
    ['Infants', 'About 90% off'],
];

const TERMINALS = [
    ['Terminal 1', 'Saudia and many international airlines', 'The Haramain station is inside the Terminal 1 complex'],
    ['Terminal 4', 'Low cost airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air (North Terminal flights moved here from 17 October 2026)', 'You first need to get to Terminal 1'],
    ['Hajj and Umrah Terminal', 'Many Umrah charter and package flights in season', 'You first need to get to Terminal 1'],
];

const TRAIN_PROS_CONS = [
    ['Fast once you are on the train', 'Station to station only'],
    ['Cheap for one or two people', 'You carry your own bags through two stations'],
    ['No traffic on the line', 'Fixed timetable; a late flight can mean a long wait'],
    ['Comfortable seats with power outlets', 'Fares are per person, so a family pays many times over'],
];

const BUS_PROS_CONS = [
    ['Lowest cost a seat', 'Slowest option'],
    ['Large luggage space under the bus', 'Waiting time at the airport'],
    ['Fixed fare', 'Drop at a bus terminal or drop area, not always your hotel door'],
];

const TAXI_PROS_CONS = [
    ['Door to door', 'Price changes with demand'],
    ['Available without booking', 'Car size is not always right for your bags'],
    ['Meter or app shows the price', 'Hard to book without a Saudi SIM or data'],
];

const GROUP_COST = [
    ['1 adult', `SAR 40 to 70 + ${station} = SAR ${40 + station} to ${70 + station}`, `Camry SAR ${camry}`, 'Train'],
    ['2 adults', `SAR 80 to 140 + ${station} = SAR ${80 + station} to ${140 + station}`, `Camry SAR ${camry}`, 'About the same'],
    ['4 adults', `SAR 160 to 280 + ${station} = SAR ${160 + station} to ${280 + station}`, `Camry SAR ${camry}`, 'Car'],
    ['4 adults and 2 children', 'SAR 200 to 350 + a bigger car from the station', `Staria SAR ${staria}`, 'Car'],
    ['10 people', 'SAR 400 to 700 + two cars from the station', `Hiace SAR ${hiace}`, 'Car, by far'],
];

const DOOR_TO_DOOR = [
    ['Reach the train or the driver', '10 to 15 min walk to the station', 'Driver calls you; 10 to 15 min to meet and load bags'],
    ['Wait', '0 to 60 min for the next train', 'None'],
    ['Ride', '45 to 55 min to Makkah station', '60 to 90 min to your hotel'],
    ['Last leg', '15 to 25 min to find a taxi and reach the hotel', 'None'],
    ['Total after immigration', 'About 1 hour 10 min to 2 hours 30 min', 'About 1 hour 10 min to 1 hour 45 min'],
];

const CHOOSE = [
    'Solo, light bag, landing at Terminal 1 in the day: take the train.',
    'Couple: either works; pick the car if you have heavy bags or land late.',
    'Family or group: a prebooked car, matched to your bags.',
    'Elderly parents or wheelchair users: a car, so nobody carries bags through stations.',
    'Arriving after midnight: a prebooked car, so you are not waiting for a train or bus.',
    'Lowest budget and no rush: the bus.',
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the car and the fixed fare.',
    'The driver calls you after you land and meets you at arrivals.',
    'The driver loads your bags and drives you to your Makkah hotel.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'What is the cheapest way from Jeddah Airport to Makkah?', answer: 'For one person, the SAPTCO bus or the Haramain train in economy. For three or more people, a prebooked car is usually cheaper per person, because one fixed price covers the whole group.' },
    { question: 'How long does the Haramain train take from Jeddah Airport to Makkah?', answer: 'About 45 to 55 minutes from the airport station to Makkah station, plus the time to reach the station and a ride from Makkah station to your hotel.' },
    { question: 'Is there a train station at Jeddah Airport?', answer: 'Yes. The KAIA station is part of the Terminal 1 complex. If you land at another terminal, you first need to get to Terminal 1.' },
    { question: 'How much is a taxi from Jeddah Airport to Makkah?', answer: `With Ahsas Cab, a Camry is SAR ${camry} for the whole car, a Staria SAR ${staria} and a Hiace SAR ${hiace}. Airport meter taxis and apps vary with time and demand.` },
    { question: 'Can I go to Makkah in Ihram by train?', answer: 'Yes, many pilgrims do. Enter Ihram on the plane when the Miqat is announced, as the Ministry of Hajj and Umrah advises, then take the train. Plan for carrying your own bags through the stations.' },
    { question: 'Which is better for a family, train or taxi?', answer: `A car, in most cases. A family of four pays about SAR ${160 + station} to ${280 + station} by train plus a station ride, against SAR ${camry} for a Camry from arrivals to the hotel.` },
    { question: 'Can I take Uber or Careem from Jeddah Airport to Makkah?', answer: 'Yes. Request the ride in the app, follow its pickup directions for your terminal, and check the live price before you confirm. Prices can rise when many flights land together.' },
    { question: 'Which option is best for a late night arrival?', answer: 'A prebooked car, because the ride is booked for your flight time. Train and bus times may not match a late landing, and app prices can be higher at busy hours.' },
    { question: 'How do I get from Makkah train station to the Haram?', answer: 'By taxi, app or Makkah public bus. The station is in Al Rusaifah, a few km from the Haram. Hotels in the pedestrian zone are reached on foot for the last few hundred metres.' },
];

const RELATED = [
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Landing at Jeddah Airport for Umrah: step by step', href: BLOG_PATHS.landingJeddah },
    { label: 'Jeddah Airport to Makkah with elderly parents', href: BLOG_PATHS.elderlyWheelchair },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Too much luggage for your taxi?', href: HELP_PATHS.luggage },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Jeddah Airport to Makkah train or taxi', 'Haramain train Jeddah Airport to Makkah price', 'SAPTCO bus Jeddah to Makkah', 'cheapest way Jeddah Airport to Makkah', 'Jeddah Airport to Makkah by taxi'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

function ProsCons({ caption, rows }: { caption: string; rows: string[][] }) {
    return <DataTable caption={caption} headers={['Pros', 'Cons']} rows={rows} />;
}

export default function TrainBusTaxiPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Train, bus or taxi" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={PUBLISHED.iso} label={PUBLISHED.label} />
                <p className={`text-base md:text-lg ${prose}`}>
                    You land at Jeddah Airport in Ihram, tired after the flight, with bags and maybe children or elderly parents. Makkah is
                    about 85 to 90 km away, and you have four ways to get there: the Haramain train, the bus, a taxi or app at the airport, or
                    a car you booked before you flew. This guide compares them on real cost, time and effort, so you can pick the right one
                    for your group. For the ride itself, see our <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport
                    to Makkah taxi</Link> page.
                </p>
                <ShortAnswer>
                    For one or two people with light bags who land at Terminal 1, the Haramain train is usually the cheapest and fastest, at
                    around SAR 40 to 70 a seat in economy plus a short ride from Makkah station to your hotel. For families of three or more,
                    pilgrims with heavy bags, elders or late night arrivals, a prebooked car is usually cheaper per person and far easier,
                    because it goes door to door from arrivals to your hotel. A Camry with Ahsas Cab costs SAR {camry} for the whole car.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Checked by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims from Jeddah Airport since 2015. Fares checked in
                    December 2026. Train fares change by date and season; we review this guide every few months.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="compare">
                <SectionHeading title="All Four Options at a Glance" />
                <DataTable
                    caption="Jeddah Airport to Makkah: train, bus, taxi and prebooked car compared"
                    headers={['', 'Haramain train', 'SAPTCO bus', 'Airport taxi or app', 'Prebooked car']}
                    rows={COMPARE}
                    stickyFirstColumn
                />
            </Section>

            {/* Train */}
            <Section id="train" tone="muted">
                <SectionHeading title="Option 1: The Haramain High Speed Train" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>How It Works</SubHeading>
                        <p className={prose}>
                            The Haramain High Speed Railway has five stations: Makkah, Jeddah Al Sulaymaniyah, King Abdulaziz International Airport
                            (KAIA), King Abdullah Economic City (KAEC) and Madinah. The airport station is part of the Terminal 1 complex. From
                            there, the ride to Makkah station takes about 45 to 55 minutes. Trains run through the day, roughly every hour, but check
                            the timetable for your date.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Train Fares, Jeddah Airport to Makkah</SubHeading>
                        <DataTable caption="Haramain train fares, Jeddah Airport to Makkah, one way" headers={['Class', 'One way']} rows={TRAIN_FARES} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Fares change with the date, demand and season, so check the live price on the official Haramain booking site before you
                            travel. Booking a few days ahead is often cheaper.
                        </p>
                    </div>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>The Part Most Guides Skip</SubHeading>
                    <p className={prose}>
                        The train goes from station to station, not to your hotel. Makkah station is in Al Rusaifah, a few km from the Haram, so
                        you still need a taxi or bus from the station to your hotel. If you land at Terminal 4 or the Hajj and Umrah Terminal, you
                        first need to get to Terminal 1. With Ihram, bags and children, that means two extra transfers and carrying your luggage
                        through security screening at the station.
                    </p>
                </div>
                <div className="mt-10">
                    <SubHeading>Which Terminal Are You Landing At?</SubHeading>
                    <DataTable caption="Jeddah Airport terminals and train access" headers={['Terminal', 'Who lands there', 'Train access']} rows={TERMINALS} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        Check your terminal on your ticket or the airline app before you choose the train. Our{' '}
                        <Link href={BLOG_PATHS.landingJeddah} className={link}>step by step guide to landing at Jeddah Airport</Link> covers
                        immigration, bags and SIM cards in each terminal.
                    </p>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>From Makkah Station to the Haram</SubHeading>
                        <p className={prose}>
                            Makkah’s public buses run around the clock and connect several districts with the central area, so a bus is one option
                            from the station. With Ihram, bags and children, most pilgrims take a taxi instead. Hotels inside the pedestrian zone
                            near the Haram cannot be reached by car, so the last few hundred metres are on foot; see{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Train Pros and Cons</SubHeading>
                        <ProsCons caption="Haramain train pros and cons" rows={TRAIN_PROS_CONS} />
                    </div>
                </div>
            </Section>

            {/* Bus */}
            <Section id="bus">
                <SectionHeading title="Option 2: The SAPTCO Bus" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div className="space-y-4">
                        <p className={prose}>
                            SAPTCO, the Saudi Public Transport Company, is the largest bus operator in Saudi Arabia. Its buses leave from the Ground
                            Transportation area at Terminal 1 and run to the Makkah bus terminal and hotel drop areas. The fare is low, but the trip
                            takes 90 minutes or more with stops, and you may wait at the airport for the next departure.
                        </p>
                        <p className={prose}>
                            Many pilgrims on group packages also travel by coach. If your package includes a coach, you usually wait for the whole
                            group to clear immigration before it leaves.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Bus Pros and Cons</SubHeading>
                        <ProsCons caption="SAPTCO bus pros and cons" rows={BUS_PROS_CONS} />
                    </div>
                </div>
            </Section>

            {/* Taxi or app */}
            <Section id="taxi" tone="muted">
                <SectionHeading title="Option 3: Airport Taxi or Ride Hailing App" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Official Taxis</SubHeading>
                        <p className={prose}>
                            Licensed airport taxis wait outside arrivals. Under Transport General Authority rules, the meter must be on; if a driver
                            refuses to run the meter, the trip should be free, and you can complain on 19929. Transporting passengers without a
                            licence is fined SAR 5,000, so avoid drivers who walk up to you inside the terminal. Read more on{' '}
                            <Link href={HELP_PATHS.overcharging} className={link}>avoiding taxi overcharging at Jeddah Airport</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Apps Like Uber and Careem</SubHeading>
                        <p className={prose}>
                            Apps work at Jeddah Airport. Follow the app’s terminal pickup directions and check the live price before you confirm.
                            Prices rise when many flights land together, such as in Ramadan and the winter holidays. You also need mobile data or
                            the airport’s free WiFi to book; see <Link href={HELP_PATHS.noSaudiSim} className={link}>no Saudi SIM at Jeddah Airport</Link>.
                        </p>
                    </div>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Taxi and App Pros and Cons</SubHeading>
                    <ProsCons caption="Airport taxi and app pros and cons" rows={TAXI_PROS_CONS} />
                </div>
            </Section>

            {/* Prebooked car */}
            <Section id="car">
                <SectionHeading title="Option 4: A Prebooked Car" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div className="space-y-4">
                        <p className={prose}>
                            With a prebooked car, you book before you fly and know the price in advance. With Ahsas Cab, the driver calls you after
                            you land, meets you at arrivals, helps load your bags and drives you to your Makkah hotel. Drivers drop pilgrims in Ihram
                            as close to the Haram as the roads allow and help carry luggage to the hotel. You pay after the ride, in cash or by card,
                            and there is no cancellation charge.
                        </p>
                        <p className={prose}>
                            If your flight lands late, the pickup moves with it; see{' '}
                            <Link href={HELP_PATHS.flightDelayed} className={link}>flight delayed at Jeddah Airport</Link>.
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
                <div className="mt-10">
                    <SubHeading>Fixed Fares, Jeddah Airport to a Makkah Hotel</SubHeading>
                    <FareTable caption="Fixed fares per car, Jeddah Airport to a Makkah hotel" headers={['Car', 'Passengers', 'Jeddah Airport to Makkah hotel']} rows={fareRows(['jed-mak'])} />
                    <p className="mt-3 text-sm text-slate-500">
                        Source: Ahsas Cab rate list. One price for the whole car. Pay after the ride, in cash or by card. No deposit and no
                        cancellation charge.
                    </p>
                </div>
            </Section>

            {/* Cost by group */}
            <Section id="cost" tone="muted">
                <SectionHeading title="Train or Car? The Real Cost by Group Size" />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    Train fares are per person, while a car is one price for the group. This table adds the train fare to a ride from Makkah
                    station to a Haram hotel. For that ride we use our own SAR {station} Camry fare between a Makkah hotel and the Haramain
                    station as a guide; a local taxi may cost a little less.
                </p>
                <DataTable
                    caption="Train plus station ride against a prebooked car, by group size"
                    headers={['Group', 'Train, economy, plus station to hotel', 'Prebooked car, door to door', 'Cheaper option']}
                    rows={GROUP_COST}
                    stickyFirstColumn
                />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The tipping point is about two people. From three people up, a car is usually cheaper, and it saves the two station transfers.
                </p>
                <div className="mt-10">
                    <SubHeading>Door to Door Time: An Example</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>
                        Your flight lands at Terminal 1 at 10 pm and you clear immigration at 11 pm. These are our working estimates for the rest
                        of the trip, not timetables.
                    </p>
                    <DataTable caption="Door to door time after immigration, train against car" headers={['Step', 'Train', 'Prebooked car']} rows={DOOR_TO_DOOR} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        On a good connection the train is as fast as a car. With a long wait for the next train, a car usually gets you to your
                        hotel first, and you never carry bags between stations.
                    </p>
                </div>
            </Section>

            {/* Choose */}
            <Section id="choose">
                <SectionHeading title="Which Option Should You Choose?" />
                <div className="max-w-3xl">
                    <CheckList items={CHOOSE} />
                    <p className={`mt-6 ${prose}`}>
                        Travelling with elders? Our <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>guide for elderly parents and
                        wheelchair users</Link> covers airport assistance and the right car.
                    </p>
                </div>
            </Section>

            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <Section>
                <SectionHeading title="Book Your Jeddah Airport to Makkah Ride" intro="Pay after the ride, no deposit, no cancellation charge." />
                <CtaBox href={WHATSAPP} button="Confirm my car">
                    Send your flight number on WhatsApp at {BUSINESS_PHONE.display}. We confirm the car and the fixed fare in under 5 minutes,
                    24 hours a day.
                </CtaBox>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>What Happens After You Message Us</SubHeading>
                        <NumberedList items={AFTER_MESSAGE} />
                    </div>
                    <div>
                        <SubHeading>Copy This WhatsApp Message</SubHeading>
                        <MessageTemplate text={MESSAGE} href={getWhatsAppLink(MESSAGE)} />
                        <p className={`mt-4 ${prose}`}>
                            Going to Madinah first? See <Link href="/routes/jeddah-airport-to-madinah" className={link}>Jeddah Airport to Madinah
                            hotel</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            <AboutAhsasCab />

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Land, Meet Your Driver, Reach Your Hotel"
                text={`Send your flight on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed price for the whole car, from SAR ${camry}.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
