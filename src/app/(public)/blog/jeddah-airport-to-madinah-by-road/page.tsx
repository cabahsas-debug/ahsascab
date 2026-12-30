import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { rateFare } from '@/data/help-content';
import { FAQ_PATH } from '@/data/faq-hub';
import type { FareVehicleId } from '@/data/home-content';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.jeddahMadinahRoad;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Jeddah Airport to Madinah by Road: Time, Stops, Fares';
const ROUTE = 'jed-mad';
const fare = (v: FareVehicleId) => rateFare(ROUTE, v);
const CAMRY = fare('camry');
const DESCRIPTION = `Jeddah Airport to Madinah by car: about 410 km, 4 to 5 hours, prayer stops and fares from SAR ${CAMRY}. Book on WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Jeddah Airport to Madinah hotel by car. Flight number and landing time: , terminal: , people: , large bags: , hotel in Madinah: , prayer stop needed: ');
const MESSAGE = 'Jeddah Airport to Madinah hotel by car. Flight (number), landing (date and time) at terminal (number). (Number) people, (number) large bags. Hotel: (name) in Madinah. Prayer stop needed: (yes or no).';

const TOC = [
    { id: 'glance', label: 'Trip at a glance' },
    { id: 'route', label: 'Route and drive time' },
    { id: 'stops', label: 'Stops on the way' },
    { id: 'fares', label: 'Car and fare' },
    { id: 'planner', label: 'Arrival planner' },
    { id: 'season', label: 'By season' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Distance: Jeddah to Madinah is about 410 km by road.',
    'Time: about 4 to 5 hours from airport arrivals to your Madinah hotel.',
    'Road: a major highway north, toll free, with speed cameras.',
    'Stops: petrol stations along the way, some with a small mosque, shops and toilets.',
    'Ihram: not needed if you go to Madinah first.',
    `Fare: from SAR ${CAMRY} for a Camry, the whole car, door to door.`,
];

const GLANCE = [
    ['Meet the driver and load bags at the airport', 'Arrivals hall', '10 to 15 minutes'],
    ['Jeddah Airport to Rabigh area', 'About 145 km', 'About 1.5 hours'],
    ['Rabigh area to Madinah', 'About 285 km', 'About 3 to 3.5 hours'],
    ['A short stop for prayer or the toilet', 'On the highway', '15 to 20 minutes'],
    ['Into Madinah and to your hotel', 'City streets', '15 to 30 minutes'],
];

const ROAD_FACTS = [
    ['Speed limit up to 140 km/h for cars on the Jeddah to Madinah road', 'Good time on a clear road; your driver keeps to the posted limit'],
    ['Buses limited to 100 km/h', 'One reason the bus takes longer than a car'],
    ['Speed cameras along the highway', 'Steady speeds, no rush'],
    ['No tolls', 'No extra road charges on top of your fare'],
];

const KEEP_IN_CAR = [
    ['Passport and visa', 'You may be asked for them on the road or at the hotel'],
    ['Water and a light snack', 'You will be on the road for hours after a long flight'],
    ['Phone charger', 'To share your location and message your hotel'],
    ['Medicine for the day', 'Bags in the boot are hard to reach on the highway'],
    ['A light jacket in winter', 'Car air conditioning and desert nights can feel cool'],
    ['Hotel name and booking', 'For the driver and for check in'],
];

const NIGHT_DAY = [
    ['Traffic', 'Usually lighter', 'More trucks and cars'],
    ['Heat', 'Cooler, especially in summer', 'Hot from late morning'],
    ['Rest', 'You can sleep in the car', 'Easier to stay awake and see the road'],
    ['Arrival', 'You may reach Madinah around Fajr', 'You may reach the hotel before or around check in time'],
];

const CARS: [string, string, FareVehicleId, number][] = [
    ['Toyota Camry', 'Up to 4', 'camry', 4],
    ['Hyundai Staria or H1 Starex', 'Up to 7', 'staria', 7],
    ['Toyota Hiace', 'Up to 11', 'hiace', 11],
    ['GMC Yukon', 'Up to 7', 'gmc', 7],
    ['Toyota Coaster', '17 to 21', 'coaster', 21],
];
const FARE_TABLE = CARS.map(([car, pax, v, seats]) => [car, pax, `SAR ${fare(v)}`, `About SAR ${Math.round(fare(v) / seats)}`]);

const PLANNER = [
    ['2:00 am', '3:30 am', '8:00 am', 'Ask your hotel about early check in'],
    ['6:00 am', '7:30 am', '12:00 pm', 'Dhuhr near the Haram, busy streets'],
    ['11:00 am', '12:30 pm', '5:00 pm', 'Usually after check in time'],
    ['4:00 pm', '5:30 pm', '10:00 pm', 'Maghrib on the road'],
    ['9:00 pm', '10:30 pm', '3:00 am', 'Quiet roads; rest before Fajr'],
];

const SEASONS = [
    ['Normal Umrah months', 'Usually clear', '15 to 20 minutes', 'About 4 to 4.5 hours'],
    ['Winter school holidays', 'More family cars', '20 to 30 minutes', 'About 4.5 to 5 hours'],
    ['Ramadan, especially the last 10 nights', 'Busier, more so near Iftar', '30 to 45 minutes near the Haram', 'About 5 hours or more'],
    ['Summer', 'Clear, very hot by day', '15 to 20 minutes', 'About 4 to 4.5 hours; a night drive is cooler'],
];

const LANDMARKS = [
    ['Leaving Jeddah Airport, north side of Jeddah', 'Start', 'City traffic is behind you within minutes'],
    ['Rabigh area and King Abdullah Economic City', 'After about 1.5 hours', 'About a third of the way; a good point for a first stop'],
    ['Open highway north', 'Middle of the trip', 'Long, straight road; a good time to rest'],
    ['Outskirts of Madinah', 'Last 20 to 30 minutes', 'Slower city roads begin'],
];

const ARRIVING = [
    ['Markaziyah north side, near women’s gates 25 to 29', 'Busy just before and after each prayer; drop close to your hotel'],
    ['Markaziyah south side, near Bab al Salam', 'Very busy at prayer times; arrive between prayers if you can'],
    ['Outer districts, 15 to 25 minutes from the mosque', 'Easier drop, quieter streets'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the right car for your group and bags, and the fixed fare.',
    'We confirm your booking on WhatsApp with your flight, terminal, hotel and any prayer stop.',
    'After you land, the driver calls you, meets you and helps with your luggage.',
    'You drive to your hotel in Madinah with a stop if needed, and pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How far is Jeddah Airport from Madinah by road?', answer: 'About 400 to 410 km. Jeddah to Madinah is about 410 km by road.' },
    { question: 'How long is the drive from Jeddah Airport to Madinah?', answer: 'About 4 hours of driving on a clear road, and about 4 to 5 hours from arrivals to your hotel with one short stop.' },
    { question: 'Are there toilets and mosques on the way?', answer: 'Yes. There are petrol stations along the highway, and some have a small mosque or prayer room, toilets and a shop.' },
    { question: 'Is the Jeddah to Madinah road safe at night?', answer: 'It is a major highway with speed cameras. Traffic is usually lighter at night. Our drivers keep to the posted limit, and you can ask for a stop if you need one.' },
    { question: 'Do I have to wear Ihram from Jeddah to Madinah?', answer: 'No. You enter Ihram later at Abyar Ali when you travel from Madinah to Makkah for Umrah.' },
    { question: 'How much is a taxi from Jeddah Airport to Madinah?', answer: `With Ahsas Cab, SAR ${CAMRY} for a Camry (up to 4), SAR ${fare('staria')} for a Staria or H1 Starex (up to 7) and SAR ${fare('hiace')} for a Hiace (up to 11), for the whole car.` },
    { question: 'Can I sleep in the car on the way?', answer: 'Yes. Some passengers rest after a long flight. Keep your passport, phone and medicine in a small bag beside you.' },
    { question: 'Can we stop at a ziyarat place on the way into Madinah?', answer: 'Extra stops are discussed case by case. Tell us when you book, and we will confirm what is possible and any change to the fare.' },
    { question: 'Should I keep my passport with me during the drive?', answer: 'Yes. Keep your passport and visa in the car with you, not in a suitcase in the boot. You may need them on the road and at hotel check in.' },
];

const RELATED = [
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Jeddah Airport to Madinah: train, car, bus or flight?', href: BLOG_PATHS.jeddahMadinahOptions },
    { label: 'Landing at Jeddah Airport for Umrah', href: BLOG_PATHS.landingJeddah },
    { label: 'Where to stay in Madinah', href: BLOG_PATHS.whereToStayMadinah },
    { label: 'Ihram at Abyar Ali', href: BLOG_PATHS.abyarAliMiqat },
    { label: 'How many days in Makkah and Madinah', href: BLOG_PATHS.daysItinerary },
    { label: 'Makkah to Madinah: train, taxi or bus?', href: BLOG_PATHS.makkahMadinahTrain },
    { label: 'Umrah with elderly parents', href: BLOG_PATHS.elderlyWheelchair },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Jeddah Airport to Madinah by road', 'Jeddah to Madinah drive time', 'Jeddah to Madinah distance by car', 'Jeddah to Madinah taxi', 'stops on Jeddah Madinah highway'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function JeddahMadinahRoadPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Jeddah Airport to Madinah by Road" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    You have just landed in Jeddah after a long flight, and your hotel is in Madinah, about 400 km away. If you are going by
                    car, you probably want to know how long it really takes, where you can stop to pray or rest, and what the road is like at
                    night. This guide answers all of that, in plain words, from a team that drives pilgrims on this road; to book the ride,
                    see <Link href="/routes/jeddah-airport-to-madinah" className={link}>Jeddah Airport to Madinah hotel</Link>.
                </p>
                <ShortAnswer>
                    The drive from Jeddah Airport to Madinah is about 400 to 410 km on a toll free highway, and takes about 4 to 5 hours door
                    to door, including a short stop. You do not need Ihram for this trip. With Ahsas Cab, a Camry for up to 4 people is SAR{' '}
                    {CAMRY} for the whole car, and you pay after the ride.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims from Jeddah Airport to Madinah hotels since 2015.
                    Distances and road rules checked against published sources in December 2026; fares from the Ahsas Cab rate list.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="glance">
                <SectionHeading title="The Trip at a Glance" />
                <DataTable caption="Jeddah Airport to Madinah by road, stage by stage" headers={['Stage', 'Roughly', 'Time']} rows={GLANCE} stickyFirstColumn />
            </Section>

            {/* Route */}
            <Section id="route" tone="muted">
                <SectionHeading title="The Route, Distance and Drive Time" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div className="space-y-8">
                        <div>
                            <SubHeading>Distance</SubHeading>
                            <p className={prose}>
                                Jeddah to Madinah is about 410 km by road. From the airport, which sits on the north side of Jeddah, the road
                                part of the trip is a little shorter. The first stretch, from Jeddah Airport to the Rabigh area, is about 145 km
                                and takes about 1.5 hours. The rest of the way to Madinah is about 285 km.
                            </p>
                        </div>
                        <div>
                            <SubHeading>The Road</SubHeading>
                            <p className={prose}>
                                The trip runs on the Jeddah to Madinah highway, heading north. Saudi highways are toll free, signed in Arabic and
                                English, and watched by the Saher speed camera system.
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
                <div className="mt-10">
                    <DataTable caption="Jeddah to Madinah road facts" headers={['Road fact', 'What it means for you']} rows={ROAD_FACTS} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        The higher speed limit is a maximum, not a target. Traffic police have said drivers do not need to drive at the top
                        limit, and we would rather you arrive rested than early.
                    </p>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Real Drive Time</SubHeading>
                        <p className={prose}>
                            On a clear road, the drive itself takes about 4 hours. Add time to meet the driver, a short stop, and city traffic in
                            Madinah, and most trips take about 4 to 5 hours from arrivals to your hotel. In busy seasons such as Ramadan, or near
                            a prayer time close to the Haram, the last part into Madinah can be slower.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Do I Need Ihram?</SubHeading>
                        <p className={prose}>
                            No. Ihram is needed when you go to Makkah for Umrah. If you go to Madinah first, you travel in normal clothes and
                            enter Ihram later at Abyar Ali, the Miqat for people coming from Madinah. See{' '}
                            <Link href={BLOG_PATHS.abyarAliMiqat} className={link}>Ihram at Abyar Ali</Link>.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Stops */}
            <Section id="stops">
                <SectionHeading title="Stops on the Way" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>What You Will Find on the Highway</SubHeading>
                        <p className={prose}>
                            There are petrol stations along the highway between Jeddah and Madinah. Some have a small mosque or prayer room,
                            toilets, a shop for water and snacks, and a place to sit. They are not all the same, so if you need something
                            special, such as a family toilet or a quiet place for an elder, tell your driver at the start of the trip.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Prayer on the Road</SubHeading>
                        <p className={prose}>
                            A 4 to 5 hour trip often crosses one prayer time, and sometimes two. Tell your driver which prayers you want to stop
                            for. Short stops for prayer or the toilet can be discussed when you book, and one stop of 15 to 20 minutes is often
                            enough.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>What to Keep With You in the Car</SubHeading>
                        <DataTable caption="What to keep with you in the car" headers={['Keep in the car', 'Why']} rows={KEEP_IN_CAR} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>Driving at Night vs in the Day</SubHeading>
                        <DataTable caption="Night drive or day drive" headers={['', 'Night drive', 'Day drive']} rows={NIGHT_DAY} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Some Umrah flights land late at night. If you land after midnight, the airport train station is closed until 6:30 am,
                            so a car is often the simplest way to reach Madinah. See{' '}
                            <Link href={BLOG_PATHS.jeddahMadinahOptions} className={link}>Jeddah Airport to Madinah: train, car, bus or
                            flight?</Link>
                        </p>
                    </div>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Travelling With Elders, Children or a Wheelchair</SubHeading>
                    <p className={prose}>
                        A car is the easiest choice for people who cannot walk far, because there are no station walks or transfers. Tell us
                        about a wheelchair or walker when you book, so we can send a car with room for it. For more help, see{' '}
                        <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>Umrah with elderly parents</Link>.
                    </p>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Which Car for Your Group, and the Fare"
                    intro="All fares are for the whole car, from Jeddah Airport to your hotel in Madinah. No prepayment, no cancellation charge, and you pay after the ride in cash or by card."
                />
                <DataTable caption="Fares per car, Jeddah Airport to a Madinah hotel" headers={['Car', 'Passengers', 'Fare', 'Per person, full car']} rows={FARE_TABLE} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Bags matter as much as people. A family of 4 with 8 large suitcases may need a Staria rather than a Camry. Tell us your bag
                    count and we will match the car to it.
                </p>
            </Section>

            {/* Planner */}
            <Section id="planner">
                <SectionHeading title="When Will You Reach Madinah? A Landing Time Planner" />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    This is our own planning estimate. It assumes about 1 to 1.5 hours from landing to meeting the driver (immigration and
                    bags), and about 4.5 hours on the road with one stop. Your times will vary with queues, traffic and the season.
                </p>
                <DataTable
                    caption="Landing time planner, Jeddah Airport to Madinah"
                    headers={['You land in Jeddah at', 'You leave the airport around', 'You reach your Madinah hotel around', 'What to plan for']}
                    rows={PLANNER}
                    stickyFirstColumn
                />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Two things stand out. First, a landing between about 4 pm and 9 pm usually means one prayer stop on the highway. Second, a
                    night landing often puts you in Madinah before hotel check in time, so ask your hotel about early check in or a place to
                    leave your bags.
                </p>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Is the Car Cheaper Than the Train?</SubHeading>
                    <p className={prose}>
                        For 3 or more people, usually yes. The train is about SAR 150 a seat in economy, so 3 adults pay about SAR 450, more
                        than a Camry at SAR {CAMRY}, before the ride from Madinah station to your hotel. For the full comparison, see{' '}
                        <Link href={BLOG_PATHS.jeddahMadinahOptions} className={link}>Jeddah Airport to Madinah: train, car, bus or flight?</Link>
                    </p>
                </div>
            </Section>

            {/* Season */}
            <Section id="season" tone="muted">
                <SectionHeading title="How the Season Changes Your Drive" />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    The road is the same all year, but the trip feels different by season. This table is our own estimate from driving
                    pilgrims, not an official figure.
                </p>
                <DataTable
                    caption="Jeddah Airport to Madinah drive by season"
                    headers={['Season', 'Highway', 'Last part into Madinah', 'Total, arrivals to hotel']}
                    rows={SEASONS}
                    stickyFirstColumn
                />
            </Section>

            {/* Landmarks */}
            <Section>
                <SectionHeading title="Landmarks on the Way and Arriving in Madinah" />
                <SubHeading>Along the Highway</SubHeading>
                <DataTable caption="Landmarks on the Jeddah to Madinah highway" headers={['Point on the trip', 'Roughly when', 'What it means']} rows={LANDMARKS} stickyFirstColumn />
                <div className="mt-10">
                    <SubHeading>Arriving at Your Madinah Hotel</SubHeading>
                    <DataTable caption="Arriving at your Madinah hotel by area" headers={['Your hotel area', 'What to expect on arrival']} rows={ARRIVING} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        Not sure which area to book? See <Link href={BLOG_PATHS.whereToStayMadinah} className={link}>where to stay in
                        Madinah</Link>. Planning the rest of the trip? See{' '}
                        <Link href={BLOG_PATHS.daysItinerary} className={link}>how many days in Makkah and Madinah</Link> and{' '}
                        <Link href={BLOG_PATHS.makkahMadinahTrain} className={link}>Makkah to Madinah: train, taxi or bus?</Link>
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
                <SectionHeading title="Book Your Ride to Madinah" />
                <CtaBox href={WHATSAPP} button="Book my Madinah ride">
                    Send your flight number, terminal and Madinah hotel on WhatsApp or call {BUSINESS_PHONE.display}. We reply in under 5
                    minutes, 24 hours a day on WhatsApp, with the car and the fixed fare. Pay after the ride, no deposit, no cancellation
                    charge.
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
                title="Rest in the Car, Arrive in Madinah"
                text={`Send your flight on WhatsApp or call ${BUSINESS_PHONE.display}. Your driver meets you at arrivals and takes you to your hotel.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
