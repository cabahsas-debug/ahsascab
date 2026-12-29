import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows } from '@/data/help-content';

const PATH = HELP_PATHS.haramRoads;
const TITLE = 'Roads Closed Near the Haram? Makkah Hotel Pickup Guide';
const DESCRIPTION = `Roads near the Haram close at prayer times. See where taxis can stop in Ajyad, Misfalah and Aziziyah, and when to book. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, pickup from my hotel near the Haram. Hotel and tower: , date: , flight time: , people: , bags: ');
const MESSAGE = 'Pickup from (hotel), (tower or entrance), near the Haram. To Jeddah Airport, (date), flight at (time). (Number) people, (number) bags. Please suggest a time between prayers.';

const TOC = [
    { id: 'glance', label: 'At a glance' },
    { id: 'why', label: 'Why roads close' },
    { id: 'areas', label: 'Area by area' },
    { id: 'plan', label: 'Plan your pickup' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const AT_A_GLANCE = [
    ['Ajyad and the Clock Tower area', 'Often not at prayer times', 'Pickup between prayers, at the hotel’s vehicle entrance'],
    ['Ibrahim Al Khalil Road and Misfalah', 'Sometimes, outside prayer times', 'Pickup between prayers, nearest open street'],
    ['Jabal Omar and Shubaika', 'Through the hotel’s own vehicle access, when open', 'Ask the hotel for the car drop point'],
    ['Aziziyah, Kudai, Al Shisha, Al Naseem', 'Usually yes', 'Pickup at the main door'],
    ['Madinah Central Area', 'Often not at prayer times', 'Pickup between prayers, at the hotel’s side or vehicle entrance'],
];

const RISK = [
    ['Ajyad, Clock Tower', 'Low', 'High', 'Very high', 'Very high', 'Cars kept out'],
    ['Ibrahim Al Khalil, Misfalah', 'Low', 'Medium', 'High', 'High', 'Very high'],
    ['Jabal Omar, Shubaika', 'Low', 'Medium', 'High', 'High', 'Very high'],
    ['Aziziyah, Kudai, Al Shisha', 'Low', 'Low', 'Medium', 'Medium', 'Medium'],
    ['Madinah Central Area', 'Low', 'High', 'Very high', 'High', 'Very high'],
];

const TIMES = [
    ['Normal day, between prayers', 'Cars can usually reach hotel vehicle entrances'],
    ['Around each of the five prayers', 'Roads closed to cars for a period before and after'],
    ['Friday midday', 'Longer closures than other days'],
    ['Ramadan evenings', 'Heavy closures from Asr until late night'],
    ['Last ten nights of Ramadan', 'Central area for pedestrians only, all day'],
    ['Hajj season', 'Entry to Makkah by permit only'],
];

const AREA_TABLE = [
    ['Ajyad, Clock Tower', '2 to 10 minutes', 'Between prayers, by vehicle entrance', 'Tower name and entrance'],
    ['Ibrahim Al Khalil, Misfalah', '5 to 15 minutes', 'Between prayers', 'Hotel name and nearest side street'],
    ['Jabal Omar, Shubaika', '5 to 15 minutes', 'By hotel access road', 'Tower name and car drop point'],
    ['Aziziyah, Kudai, Al Shisha, Al Naseem', 'By car or shuttle', 'Usually yes', 'Hotel name'],
    ['Madinah Central Area', '2 to 10 minutes', 'Between prayers', 'Hotel name and side entrance'],
];

const WINDOWS = [
    ['Morning', 'Early morning, after the Fajr crowd has left'],
    ['Afternoon', 'Mid morning, between Fajr and Dhuhr'],
    ['Evening', 'Between Dhuhr and Asr'],
    ['Late night', 'Between Maghrib and Isha, or after the Isha crowd has cleared'],
];

const MEETING = [
    'Ask your hotel reception where taxis and private cars pick up guests.',
    'Send that point to your driver the day before, with the tower name and entrance.',
    'On the day, your driver sends you a WhatsApp location pin of where he is waiting.',
    'If the road is closed when you come down, wait inside the lobby and message him. He tells you when the road opens or where to walk.',
];

const ELDERS = [
    'Bring bags down 15 minutes before the pickup, with a hotel trolley or porter.',
    'If the car must wait a short walk away, our driver comes to the hotel and helps carry the bags to the car.',
    'For elders or wheelchair users, ask the hotel for a wheelchair to the car, and tell us in advance so the driver comes as close as the road allows.',
];

const ARRIVING = [
    ['Between prayers', 'Driver goes to your hotel’s vehicle entrance'],
    ['Just before a prayer', 'Driver may wait outside the central area until roads open, or stop at the nearest open street'],
    ['In Ihram, wanting to go straight to Umrah', 'Driver drops you near the Haram and takes your luggage to the hotel'],
    ['In the last ten nights of Ramadan', 'Driver stops outside the central area and helps you with bags to the nearest point you can walk from'],
];

const FAQS: FaqItem[] = [
    { question: 'Can a taxi reach my hotel near the Haram?', answer: 'Usually yes between prayers, through the hotel’s vehicle entrance or the nearest open street. Around prayer times, on Friday midday and in the last ten nights of Ramadan, cars are kept out of the central area.' },
    { question: 'When are roads closed near the Haram?', answer: 'Before, during and after each prayer, for longer on Fridays, from Asr to late night in Ramadan, and all day for vehicles in the last ten nights of Ramadan. Exact times change each season.' },
    { question: 'What is the best time for a hotel pickup in Makkah?', answer: 'The middle of the gap between two prayers. The morning between Fajr and Dhuhr is usually the easiest.' },
    { question: 'What if the road is closed when my car arrives?', answer: 'Wait in the hotel lobby and message your driver. He sends a location pin where he is waiting, or tells you when the road opens, and helps carry your bags.' },
    { question: 'Can the hotel shuttle take me to my airport taxi?', answer: 'It is not a good plan. Hotel shuttles often stop at prayer times too, and they do not carry big luggage. Meet your driver at the hotel’s vehicle entrance instead.' },
    { question: 'Is it easier to stay in Aziziyah or Kudai for taxi pickups?', answer: 'Yes. Roads there stay open and cars usually reach the door. The trade off is a shuttle or car ride to the Haram for each prayer.' },
    { question: 'Why can’t my driver wait outside the hotel?', answer: 'Near the Haram, cars that stop where they block walkers can be fined or towed. Your driver may circle the block or wait at a side street, so be ready in the lobby at the agreed time.' },
    { question: 'Can I meet my driver at a Haram gate?', answer: 'No. Cars cannot stop at the gates. Use the gates as family meeting points inside the mosque area, and meet your driver at the hotel’s vehicle entrance or a street he confirms.' },
    { question: 'Do the same closures happen in Madinah?', answer: 'Yes, around Masjid an Nabawi at prayer times. Book your pickup between prayers and meet your driver at the hotel’s side or vehicle entrance.' },
];

const RELATED = [
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Too much luggage for your taxi?', href: HELP_PATHS.luggage },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Hotel transfers in Makkah', href: '/services/hotel-transfers' },
    { label: 'Our process', href: '/our-process' },
    { label: 'Can’t find your driver?', href: HELP_PATHS.cantFindDriver },
    { label: 'Flight delayed at Jeddah Airport?', href: HELP_PATHS.flightDelayed },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Toyota Camry for small families', href: '/fleet/toyota-camry' },
    { label: 'Late for your flight from Makkah', href: HELP_PATHS.lateFlight },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['roads closed near Haram', 'Makkah hotel pickup taxi', 'Haram road closures prayer times', 'Ajyad taxi pickup', 'Makkah traffic Ramadan'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function HaramRoadsPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Roads Closed Near the Haram? How Hotel Pickups Work in Makkah" crumb="Haram road closures" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    Your hotel is five minutes’ walk from the Haram. That was the reason you chose it. But when your taxi to the airport is
                    due, the street outside is full of people walking to Asr, and a police officer is turning cars away. Your driver calls: “I
                    cannot reach the hotel. Can you come to me?” With suitcases, children and an elderly parent, that short walk suddenly feels
                    very long.
                </p>
                <ShortAnswer>
                    Roads around Masjid al Haram close to cars before, during and after each prayer, and for longer on Fridays, in Ramadan and
                    in Hajj season. Plan your pickup outside prayer times, ask your hotel which vehicle entrance or street cars can use, and
                    share that with your driver. With Ahsas Cab, the driver sends you the exact pickup point on WhatsApp and helps carry your
                    bags to the car.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, picking up pilgrims from Haram area hotels since 2015. Traffic rules
                    checked against Saudi news and official guidance in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            {/* At a glance */}
            <Section id="glance" tone="muted">
                <SectionHeading title="Pickup at a Glance" />
                <DataTable caption="Hotel pickup at a glance by area" headers={['Hotel area', 'Can the car reach the door?', 'Best plan']} rows={AT_A_GLANCE} stickyFirstColumn />
                <div className="mt-10">
                    <SubHeading>Closure Risk by Area and Time</SubHeading>
                    <DataTable
                        caption="Closure risk by area and time"
                        headers={['Area', 'Between prayers', 'Around a prayer', 'Friday midday', 'Ramadan evening', 'Last ten nights of Ramadan']}
                        rows={RISK}
                        stickyFirstColumn
                    />
                    <p className="mt-3 text-sm text-slate-500">
                        A general guide based on how closures usually work in these areas, not an official schedule. Check the season’s traffic
                        plan for exact times.
                    </p>
                </div>
            </Section>

            {/* Why */}
            <Section id="why">
                <SectionHeading title="Why Roads Close Near the Haram" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Prayer Times</SubHeading>
                        <p className={prose}>
                            The central area around Masjid al Haram has pedestrian routes, and cars are kept out of them for long periods around
                            each prayer. Footfall in the courtyards and access roads rises for several hours before, during and after prayer times,
                            so the closures are wider than the prayer itself. Traffic officers are posted on the roads leading to the Haram, and
                            cars parked where they block walkers can be towed and fined.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            This is also why your driver cannot wait long outside a hotel near the Haram. Stopping where cars block walkers can
                            bring a fine or towing, so he may circle the block or wait at a side street. Be ready in the lobby at the agreed time,
                            and the pickup takes a minute instead of twenty.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Fridays</SubHeading>
                        <p className={prose}>
                            Jumuah draws the largest weekly crowd. Past Makkah traffic plans have kept cars out of the central area for about 30
                            minutes before and after daily prayers, and for about an hour before and after on Fridays. Exact times change, so treat
                            Friday midday as the hardest time of the week for a hotel pickup.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Ramadan, and Above All the Last Ten Nights</SubHeading>
                        <p className={prose}>
                            In Ramadan the crowd builds from Asr until late at night. In past years, the Ministry has said that in the last ten days
                            of Ramadan the roads of the central area are for people on foot only, with all vehicles banned at all times. If your
                            hotel is near the Haram, plan to meet your car outside the central area in those days. Our{' '}
                            <Link href="/services/ramadan-transport" className={link}>Ramadan transport plan</Link> covers this in detail.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Hajj Season</SubHeading>
                        <p className={prose}>
                            During Hajj, entry to Makkah itself is limited to vehicles with special permits, on top of the central area closures.
                            Umrah travel also pauses around the Hajj period, so few Umrah pilgrims face this.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>What to Expect Near the Haram, by Time</SubHeading>
                    <DataTable caption="What to expect near the Haram by time" headers={['Time', 'What to expect near the Haram']} rows={TIMES} stickyFirstColumn />
                </div>
            </Section>

            {/* Areas */}
            <Section id="areas" tone="muted">
                <SectionHeading title="Area by Area: Where Your Driver Can Stop" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Ajyad and the Clock Tower Area</SubHeading>
                        <p className={prose}>
                            Hotels here are the closest to the Haram, and they feel the closures most. Many of the big towers around the Clock
                            Tower have their own vehicle entrances and drop off points, some reached through tunnels. Ask reception which entrance
                            taxis use and tell your driver the tower name and the entrance, not only the hotel name.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Ibrahim Al Khalil Road and Misfalah</SubHeading>
                        <p className={prose}>
                            Ibrahim Al Khalil Road runs south from the Haram through Misfalah, with many mid range hotels. Outside prayer times,
                            cars can usually stop near the hotel. Around prayers, the road fills with walkers and your driver may wait at the
                            nearest side street.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Jabal Omar and Shubaika</SubHeading>
                        <p className={prose}>
                            The newer towers on the west side have their own access roads and car drop points. Many also run shuttles to the
                            Haram. Ask the hotel where private cars stop, because it is not always the main lobby.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Aziziyah, Kudai, Al Shisha and Al Naseem</SubHeading>
                        <p className={prose}>
                            These areas are a few kilometres from the Haram. Roads stay open, and cars usually stop at the main door. Many hotels
                            here run free shuttle buses to the Haram, but hotel shuttles often pause at prayer times too, so do not plan your
                            airport pickup around a shuttle. For rides between hotels, see our{' '}
                            <Link href="/services/hotel-transfers" className={link}>Makkah hotel transfers</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Madinah Central Area</SubHeading>
                        <p className={prose}>
                            Around Masjid an Nabawi, inside King Faisal Road, hotels sit close together and streets fill at prayer times. The same
                            rule applies: book your pickup between prayers and meet your driver at the hotel’s side or vehicle entrance. Arriving
                            by air? Our <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to hotel taxi</Link> plans
                            the drop around the prayers.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>What to Tell Your Driver, by Area</SubHeading>
                    <DataTable caption="What to tell your driver by area" headers={['Area', 'Walk to the Haram (about)', 'Car at the door?', 'What to tell your driver']} rows={AREA_TABLE} stickyFirstColumn />
                </div>
            </Section>

            {/* Plan */}
            <Section id="plan">
                <SectionHeading title="How to Plan Your Pickup Near the Haram" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Pick the Right Time</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            The best pickup time is in the middle of the gap between two prayers, not just after one ends. The long gap between
                            Fajr and Dhuhr is the easiest time of day for a hotel pickup near the Haram. Avoid Friday midday, and in Ramadan avoid
                            the hours from Asr to late night.
                        </p>
                        <DataTable caption="Good pickup windows by flight time" headers={['Your flight leaves Jeddah', 'Good pickup window from a Haram area hotel']} rows={WINDOWS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            For an international flight, leave your Makkah hotel about 5.5 to 6 hours before departure. If the only good window is
                            earlier, take it and wait at the airport, rather than be stuck behind a closure. Book the ride on our{' '}
                            <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport</Link> page.
                        </p>
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>Agree the Meeting Point</SubHeading>
                            <NumberedList items={MEETING} />
                            <p className={`mt-4 ${prose}`}>
                                Use Haram gates, such as the King Abdulaziz Gate facing the Clock Tower, as meeting points for your family inside the
                                mosque area, not for the car. Cars cannot stop at the gates, so the car pickup should always be at your hotel’s
                                vehicle entrance or a street your driver confirms.
                            </p>
                        </div>
                        <div>
                            <SubHeading>Luggage, Elders and Wheelchairs</SubHeading>
                            <CheckList items={ELDERS} />
                            <p className={`mt-3 ${prose}`}>
                                Carrying a lot? See <Link href={HELP_PATHS.luggage} className={link}>which car fits your bags and Zamzam</Link>.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <Card>
                        <SubHeading>Arriving in Ihram</SubHeading>
                        <p className={prose}>
                            Coming from the airport to do Umrah, you may want to go straight to the Haram. Our driver drops you as near the Haram
                            as the roads allow, then helps take your luggage to your hotel, so you can go to Umrah without carrying bags. Book it
                            with our <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah taxi</Link>.
                        </p>
                    </Card>
                    <div>
                        <SubHeading>Arriving From the Airport During a Closure</SubHeading>
                        <DataTable caption="Arriving from the airport during a closure" headers={['You reach Makkah', 'What happens']} rows={ARRIVING} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            If you land close to a prayer, a 20 to 30 minute wait outside the central area is often faster than trying to push
                            through the crowd. If your flight is late, read <Link href={HELP_PATHS.flightDelayed} className={link}>what happens when
                            your flight to Jeddah is delayed</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Fixed Fares From Your Makkah Hotel"
                    intro="The fare stays the same if the car has to wait at a side street or a vehicle entrance. One price for the whole car, one way."
                />
                <FareTable
                    caption="Fixed fares per car from a Makkah hotel"
                    headers={['Car', 'Passengers', 'Makkah hotel to Jeddah Airport', 'Makkah to Madinah', 'Makkah hotel to Haramain station']}
                    rows={fareRows(['mak-jed', 'mak-mad', 'mak-train'])}
                />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge. The road to
                    Madinah is on our <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link> page.
                </p>
                <CtaBox href={WHATSAPP} button="Suggest my pickup time">
                    Hotel near the Haram? Send your hotel name, tower and flight time on WhatsApp and we suggest the best pickup time around the
                    prayers.
                </CtaBox>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Copy This WhatsApp Message</SubHeading>
                    <MessageTemplate text={MESSAGE} href={getWhatsAppLink(MESSAGE)} />
                </div>
            </Section>

            {/* FAQ (visible only, no structured data) */}
            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Book a Pickup That Works Around the Prayers"
                text={`Send your hotel, date and flight time on WhatsApp or call ${BUSINESS_PHONE.display}. A fixed fare in under 5 minutes, a pickup time that avoids the closures, and payment only when you arrive.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
