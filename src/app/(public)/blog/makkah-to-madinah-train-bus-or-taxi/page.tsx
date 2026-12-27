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
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.makkahMadinahTrain;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const camry = rateFare('mak-mad', 'camry');
const staria = rateFare('mak-mad', 'staria');
const hiace = rateFare('mak-mad', 'hiace');
const stationRide = rateFare('mak-train', 'camry');
const TITLE = 'Makkah to Madinah: Train, Bus or Taxi? 2027 Guide';
const DESCRIPTION = `Haramain train, bus or taxi from Makkah to Madinah? Real cost by group size, door to door time and tips. Camry SAR ${camry}. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Makkah to Madinah. Date and pickup time: , Makkah hotel: , Madinah hotel: , people: , bags: ');
const MESSAGE = 'Makkah to Madinah on (date), pickup (time). Makkah hotel: (name). Madinah hotel: (name). (Number) people, (number) bags.';

const TOC = [
    { id: 'compare', label: 'All three options' },
    { id: 'train', label: 'Haramain train' },
    { id: 'bus', label: 'Intercity bus' },
    { id: 'car', label: 'Car, hotel to hotel' },
    { id: 'cost', label: 'Real cost by group' },
    { id: 'time', label: 'Door to door time' },
    { id: 'choose', label: 'Which to choose' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Distance: about 450 km by road.',
    'Train: about 2 hours 20 minutes, roughly hourly, from Makkah station in Al Rusaifah to Madinah station, about 9 to 13 km from Masjid an Nabawi.',
    'Bus: about 5.5 hours or more, from bus stations, a few departures a day.',
    'Car: about 4.5 to 5 hours, hotel door to hotel door.',
    'No Ihram is needed to go to Madinah. Coming back to Makkah for Umrah, you enter Ihram at Dhul Hulayfah.',
];

const COMPARE = [
    ['Cost', 'About SAR 145 to 190 a seat, economy', 'About SAR 130 to 170 a seat', `From SAR ${camry} for the whole car`],
    ['Time on the move', 'About 2 hours 20 min', 'About 5.5 hours or more', 'About 4.5 to 5 hours'],
    ['Door to door?', 'No, two stations', 'No, two bus stations', 'Yes'],
    ['Bags', 'You carry them through both stations', 'Under the bus; you carry them to and from it', 'The driver helps load and unload'],
    ['Stops on the way', 'None you choose', 'Set rest stops', 'Can be discussed when you book'],
    ['Best for', 'Solo travellers with light bags', 'Tight budgets with time', 'Two or more people, families, elders'],
];

const TRAIN_FARES = [
    ['Economy', 'Around SAR 145 to 190 a person'],
    ['Business', 'Around SAR 240 to 410 a person'],
    ['Children', 'About 50% off in economy'],
    ['Infants', 'About 90% off'],
];

const TRAIN_STEPS = [
    'Check out and take a taxi from your Makkah hotel to Makkah station.',
    'Arrive early for bag screening and boarding.',
    'Ride about 2 hours 20 minutes.',
    'Collect your bags and take a taxi from Madinah station to your hotel, about 9 to 13 km.',
];

const TRAIN_PROS_CONS = [
    ['Fastest time on the move', 'A taxi ride at each end'],
    ['Comfortable seats, no traffic', 'Fares are per person'],
    ['Good for solo travellers', 'You carry your own bags'],
    ['', 'Busy and expensive in peak seasons'],
];

const BUS_PROS_CONS = [
    ['Low fare a seat', 'Slowest option'],
    ['Space for bags under the bus', 'Bus stations at both ends'],
    ['Set rest stops', 'Fixed departure times'],
];

const CAR_PROS_CONS = [
    ['Door to door, no stations', 'Longer time on the road than the train'],
    ['One price for the whole group', 'Road traffic in peak seasons'],
    ['Driver helps with bags', ''],
    ['Leave at a time that suits you', ''],
];

const twoRides = stationRide * 2;
const GROUP_COST = [
    ['1 adult', `SAR 145 to 190 + ${twoRides} = SAR ${145 + twoRides} to ${190 + twoRides}`, 'SAR 130 to 170', `Camry SAR ${camry}`, 'Bus; then train or car, about the same'],
    ['2 adults', `SAR 290 to 380 + ${twoRides} = SAR ${290 + twoRides} to ${380 + twoRides}`, 'SAR 260 to 340', `Camry SAR ${camry}`, 'Bus or car'],
    ['3 adults', `SAR 435 to 570 + ${twoRides} = SAR ${435 + twoRides} to ${570 + twoRides}`, 'SAR 390 to 510', `Camry SAR ${camry}`, 'Car'],
    ['4 adults', `SAR 580 to 760 + ${twoRides} = SAR ${580 + twoRides} to ${760 + twoRides}`, 'SAR 520 to 680', `Camry SAR ${camry}`, 'Car, by far'],
    ['6 people, 2 of them children', 'About SAR 725 to 950 + bigger cars at both stations', 'About SAR 780 to 1,020 before child discounts', `Staria SAR ${staria}`, 'Car'],
    ['10 people', 'SAR 1,450 to 1,900 + two cars at each station', 'SAR 1,300 to 1,700', `Hiace SAR ${hiace}`, 'Car'],
];

const DOOR_TO_DOOR = [
    ['Hotel to station', '20 to 30 min', 'None, pickup at your hotel'],
    ['Arrive early, screening, boarding', 'About 30 min', 'None'],
    ['Wait for your train', '0 to 60 min', 'None'],
    ['Time on the move', 'About 2 hours 20 min', 'About 4.5 to 5 hours'],
    ['Station to your Madinah hotel', '20 to 30 min', 'None, drop at your hotel'],
    ['Total', 'About 3 hours 40 min to 4 hours 50 min', 'About 4.5 to 5 hours'],
];

const LEAVE_TIMES = [
    ['After Fajr, around 6:00', '10:30 to 11:00', 'Dhuhr at Masjid an Nabawi on the same day'],
    ['Around 9:00', '13:30 to 14:00', 'A relaxed morning after a late night Tawaf'],
    ['After Asr', 'Around Isha or later', 'Avoiding the afternoon sun in summer'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the car and the fixed fare.',
    'The driver comes to your Makkah hotel at the agreed time and loads your bags.',
    'You travel straight to your Madinah hotel.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'What is the cheapest way from Makkah to Madinah?', answer: `For one person, the bus, at about SAR 130 to 170 a seat. For three or more people, a car is cheapest: a Camry is SAR ${camry} for the whole car, hotel to hotel.` },
    { question: 'How long is the train from Makkah to Madinah?', answer: 'About 2 hours 20 minutes between stations. Door to door, with the station rides and waiting, it is closer to 3 hours 40 minutes to 4 hours 50 minutes.' },
    { question: 'How long is the drive from Makkah to Madinah?', answer: 'About 4.5 to 5 hours for about 450 km, from your Makkah hotel to your Madinah hotel.' },
    { question: 'How much is a taxi from Makkah to Madinah?', answer: `With Ahsas Cab: Camry SAR ${camry}, Staria or Starex SAR ${staria}, Hiace SAR ${hiace}, GMC Yukon SAR ${rateFare('mak-mad', 'gmc')} and Coaster SAR ${rateFare('mak-mad', 'coaster')}, one price for the whole car.` },
    { question: 'Do I need Ihram to travel from Makkah to Madinah?', answer: 'No. Ihram is only needed when you travel to Makkah for Umrah. On the way back from Madinah, you enter Ihram at Dhul Hulayfah.' },
    { question: 'Is the Madinah train station near Masjid an Nabawi?', answer: 'No. It is in Al Hadra, about 9 to 13 km from the mosque, so you need a taxi or bus to your hotel.' },
    { question: 'Can I fly from Makkah to Madinah?', answer: 'Not directly, because Makkah has no airport. You can fly from Jeddah to Madinah in about 55 minutes, but with the drive to Jeddah Airport and check in, it usually takes longer than the train or a car.' },
    { question: 'What time should I leave Makkah for Madinah?', answer: 'A good plan is to leave after Fajr, around 6:00, and reach Madinah by about 10:30 to 11:00, in time for Dhuhr. Check prayer times for your date.' },
    { question: 'Can the car stop on the way?', answer: 'Short stops for the toilet or prayer can be discussed when you book. Tell us in your message so the driver can plan.' },
];

const RELATED = [
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Madinah to Makkah: Ihram at Abyar Ali', href: BLOG_PATHS.abyarAliMiqat },
    { label: 'How many days in Makkah and Madinah?', href: BLOG_PATHS.daysItinerary },
    { label: 'Madinah Ziyarat', href: '/services/ziyarat-tours' },
    { label: 'Jeddah Airport to Makkah: train, bus or taxi?', href: BLOG_PATHS.trainBusTaxi },
    { label: 'Too much luggage for your Umrah taxi?', href: HELP_PATHS.luggage },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Makkah to Madinah train or taxi', 'Haramain train Makkah to Madinah price', 'Makkah to Madinah bus', 'cheapest way Makkah to Madinah', 'Makkah to Madinah by car'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

function ProsCons({ caption, rows }: { caption: string; rows: string[][] }) {
    return <DataTable caption={caption} headers={['Pros', 'Cons']} rows={rows} />;
}

export default function MakkahMadinahTrainPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Makkah to Madinah: train, bus or taxi" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    After Umrah in Makkah, most pilgrims travel on to Madinah to pray at Masjid an Nabawi. The two cities are about 450 km
                    apart, and you can go by the Haramain high speed train, by intercity bus, or by car from hotel to hotel. The train looks
                    fastest on paper, but the real answer depends on how many of you are travelling and how many bags you have. This guide
                    compares all three; for the ride itself, see our <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to
                    Madinah taxi</Link> page.
                </p>
                <ShortAnswer>
                    For one person with a small bag, the Haramain train is the quickest, at about 2 hours 20 minutes and around SAR 145 to 190
                    a seat in economy, plus rides to and from both stations. For two or more people, a car is usually cheaper: a Camry from
                    your Makkah hotel to your Madinah hotel is SAR {camry} for the whole car, about 4.5 to 5 hours, with no stations and no
                    carrying bags. Buses are the slowest, at about 5.5 hours or more.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Checked by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims between Makkah and Madinah since 2015. Fares checked in
                    December 2026. Train and bus fares change with demand; we review this guide every few months.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="compare">
                <SectionHeading title="All Three Options at a Glance" />
                <DataTable
                    caption="Makkah to Madinah: train, bus and car compared"
                    headers={['', 'Haramain train', 'Intercity bus', 'Car, hotel to hotel']}
                    rows={COMPARE}
                    stickyFirstColumn
                />
            </Section>

            {/* Train */}
            <Section id="train" tone="muted">
                <SectionHeading title="Option 1: The Haramain High Speed Train" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Route and Time</SubHeading>
                        <p className={prose}>
                            The Haramain High Speed Railway links Makkah station in Al Rusaifah with Madinah station in Al Hadra, stopping at Jeddah
                            and King Abdullah Economic City on some services. The full ride takes about 2 hours 20 minutes, and trains run roughly
                            every hour. Madinah station is about 9 to 13 km from Masjid an Nabawi, so you need a taxi or bus at both ends.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Train Fares, Makkah to Madinah</SubHeading>
                        <DataTable caption="Haramain train fares, Makkah to Madinah, one way" headers={['Class', 'One way']} rows={TRAIN_FARES} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Fares change with the date and demand. Check the live price on the official Haramain booking site or app, and book early
                            in Ramadan and the holidays, when trains fill up.
                        </p>
                    </div>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>What the Train Really Involves</SubHeading>
                        <NumberedList items={TRAIN_STEPS} />
                        <p className={`mt-4 ${prose}`}>
                            With Ihram over, the ride is easier than arriving from the airport, but you still move your bags four times: into the
                            taxi, through the station, onto the train, and out again in Madinah.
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
                <SectionHeading title="Option 2: The Intercity Bus" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div className="space-y-4">
                        <p className={prose}>
                            SAPTCO, Darb Alwatan and other operators run buses between Makkah and Madinah. Darb Alwatan, for example, lists a few
                            daily departures from Jarwal bus station in Makkah to Madinah bus station, taking about 5.5 hours, with fares around SAR
                            130 to 170. Some operators run extra services only in the busy pilgrim seasons. Depending on traffic and rest stops, the
                            trip can take 5 to 8 hours.
                        </p>
                        <p className={prose}>
                            The bus leaves from a bus station, not your hotel, so you still need a ride at both ends. In Makkah, the Makkah Bus city
                            network covers 12 routes, with a one day ticket from SAR 15, which can help with the first leg if you have light bags.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Bus Pros and Cons</SubHeading>
                        <ProsCons caption="Intercity bus pros and cons" rows={BUS_PROS_CONS} />
                    </div>
                </div>
            </Section>

            {/* Car */}
            <Section id="car" tone="muted">
                <SectionHeading title="Option 3: A Car From Hotel to Hotel" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div className="space-y-4">
                        <p className={prose}>
                            A car picks you up at your Makkah hotel and drops you at your Madinah hotel. The drive is about 450 km and takes about
                            4.5 to 5 hours on the Makkah to Madinah highway. With Ahsas Cab, the fare is fixed for the whole car, the driver helps
                            with your bags, and you pay after the ride, in cash or by card. There is no cancellation charge.
                        </p>
                        <SubHeading>Car Pros and Cons</SubHeading>
                        <ProsCons caption="Car from hotel to hotel pros and cons" rows={CAR_PROS_CONS} />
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
                    <SubHeading>Fixed Fares, Makkah Hotel to Madinah Hotel</SubHeading>
                    <FareTable caption="Fixed fares per car, Makkah hotel to Madinah hotel" headers={['Car', 'Passengers', 'Makkah hotel to Madinah hotel']} rows={fareRows(['mak-mad'])} />
                    <p className="mt-3 text-sm text-slate-500">
                        Source: Ahsas Cab rate list. One price for the whole car. Pay after the ride, in cash or by card. No deposit and no
                        cancellation charge.
                    </p>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Where the Car Picks Up and Drops Off</SubHeading>
                        <p className={prose}>
                            In Makkah, hotels in the pedestrian zone around the Haram cannot be reached by car, so the driver meets you at the
                            nearest open road and helps with bags; see <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the
                            Haram</Link>. In Madinah, most pilgrims stay in the central area around Masjid an Nabawi, and the car drops you at your
                            hotel entrance where traffic allows.
                        </p>
                    </div>
                    <div>
                        <SubHeading>What About Flying?</SubHeading>
                        <p className={prose}>
                            You can also fly between Jeddah and Madinah; the flight is about 55 minutes, with fares listed from about SAR 130. But
                            Makkah has no airport, so you first travel about 1 to 1.5 hours to Jeddah Airport, arrive early for check in, fly, then
                            ride from Madinah Airport to your hotel. For most pilgrims it is slower and more tiring than the train or a car. See{' '}
                            <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to hotel</Link> if you do fly.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Cost */}
            <Section id="cost">
                <SectionHeading title="The Real Cost by Group Size" />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    Train and bus fares are per person; a car is one price for the group. For the train, we add two station rides, one in Makkah
                    and one in Madinah. As a guide we count SAR {stationRide} for each, based on our own Camry fare between a hotel and the
                    Haramain station; a local taxi may cost a little less. For the bus, we leave out the station rides to keep it simple.
                </p>
                <DataTable
                    caption="Train, bus and car cost from Makkah to Madinah, by group size"
                    headers={['Group', 'Train, economy, plus two station rides', 'Bus, fares only', 'Car, hotel to hotel', 'Cheapest']}
                    rows={GROUP_COST}
                    stickyFirstColumn
                />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    From three people up, a car is cheaper than both the train and the bus, even before you count the station rides for the bus.
                </p>
            </Section>

            {/* Time */}
            <Section id="time" tone="muted">
                <SectionHeading title="Door to Door Time" />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    The train is fast between stations, but the whole trip includes getting to and from them. These are our working estimates.
                </p>
                <DataTable caption="Door to door time, train against car" headers={['Step', 'Train', 'Car']} rows={DOOR_TO_DOOR} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Door to door, the train saves somewhere between a few minutes and about an hour and a half, not the two or more hours its
                    timetable suggests.
                </p>
                <div className="mt-10">
                    <SubHeading>When to Leave Makkah by Car</SubHeading>
                    <DataTable caption="When to leave Makkah by car and when you reach Madinah" headers={['Leave your Makkah hotel', 'Reach your Madinah hotel, about', 'Good for']} rows={LEAVE_TIMES} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        These are our working estimates for a 4.5 to 5 hour drive; prayer times change through the year, so check a prayer app for
                        your date. Leaving after Fajr is a good choice for families, because you arrive in time to rest and pray Dhuhr in Madinah.
                    </p>
                </div>
            </Section>

            {/* Choose */}
            <Section id="choose">
                <SectionHeading title="Which Option Should You Choose?" />
                <div className="max-w-3xl">
                    <CheckList
                        items={[
                            'Solo, light bag, in a hurry: the train.',
                            'Solo on a tight budget: the bus.',
                            'Couple: a car costs about the same as two bus seats and much less than two train seats plus station rides.',
                            'Family or group of three or more: a car, matched to your bags.',
                            <>Elders or wheelchair users: a car, with no stations or bag carrying. See <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>travelling with elderly parents</Link> for tips that also apply here.</>,
                            <>Coming back to Makkah for another Umrah: a car can stop at Dhul Hulayfah, the Miqat at Abyar Ali; see <Link href={BLOG_PATHS.abyarAliMiqat} className={link}>Ihram at Abyar Ali, step by step</Link>.</>,
                        ]}
                    />
                    <p className={`mt-6 ${prose}`}>
                        Not sure how many nights to spend in each city? See{' '}
                        <Link href={BLOG_PATHS.daysItinerary} className={link}>how many days in Makkah and Madinah</Link>.
                    </p>
                </div>
            </Section>

            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <Section>
                <SectionHeading title="Book Your Makkah to Madinah Ride" intro="Pay after the ride, no deposit, no cancellation charge." />
                <CtaBox href={WHATSAPP} button="Confirm my car">
                    Send your hotel names and travel date on WhatsApp at {BUSINESS_PHONE.display}. We confirm the car and the fixed fare in
                    under 5 minutes, 24 hours a day.
                </CtaBox>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>What Happens After You Message Us</SubHeading>
                        <NumberedList items={AFTER_MESSAGE} />
                        <p className={`mt-4 ${prose}`}>
                            Flying home? Book the last ride too: Madinah hotel to Madinah Airport from SAR {rateFare('mad-madair', 'camry')}, or{' '}
                            <Link href="/services/intercity-transfer" className={link}>Madinah to Jeddah Airport</Link> from SAR{' '}
                            {rateFare('mad-jed', 'camry')} for a Camry.
                        </p>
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
                title="Hotel to Hotel, Makkah to Madinah"
                text={`Send your hotels and date on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed price for the whole car, from SAR ${camry}.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
