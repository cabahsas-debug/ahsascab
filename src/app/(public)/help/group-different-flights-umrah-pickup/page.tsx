import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';

const PATH = HELP_PATHS.groupFlights;
const TITLE = 'Group on Different Flights? Plan One Umrah Pickup';
const DESCRIPTION = `Group landing at Jeddah on different flights? See when to book one van or separate cars, real costs and where to wait. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, our group lands on different flights. Flight numbers and times: , people on each flight: , hotel: ');
const MESSAGE = 'Group of (number) to (hotel), Makkah. Flight 1 (number) lands Jeddah (time), Terminal (number), (number) people, (number) bags. Flight 2 (number) lands (time), Terminal (number), (number) people, (number) bags. Please quote one van and separate cars.';

/** Jeddah Airport to Makkah hotel fare for one car type. */
const jm = (v: Parameters<typeof rateFare>[1]) => rateFare('jed-mak', v);

const TOC = [
    { id: 'options', label: 'Your options' },
    { id: 'costs', label: 'Real costs' },
    { id: 'terminals', label: 'Terminals and airports' },
    { id: 'leader', label: 'Group leader’s plan' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const BY_GAP = [
    ['Under 1 hour', 'One van after the last flight', 'One van, driver collects from each terminal'],
    ['1 to 2 hours', 'One van; first group waits in arrivals', 'Usually two cars'],
    ['2 to 4 hours', 'Two cars, or one van if everyone is happy to wait', 'Two cars'],
    ['More than 4 hours, or different days', 'A car for each flight', 'A car for each flight'],
];

const EXAMPLE = [
    ['One Hiace after Flight B', 'Hiace', `SAR ${jm('hiace')}`, 'Group A waits about 1.5 hours'],
    ['A car for each flight', 'Camry for A, Staria for B', `SAR ${jm('camry')} + SAR ${jm('staria')} = SAR ${jm('camry') + jm('staria')}`, 'No waiting'],
    ['Difference', '', `SAR ${jm('camry') + jm('staria') - jm('hiace')} more for two cars`, '1.5 hours saved for Group A'],
];

const split = (label: string, one: string, oneFare: number, two: string, twoFare: number) => {
    const extra = twoFare - oneFare;
    return [label, `${one}, SAR ${oneFare}`, `${two}, SAR ${twoFare}`, extra > 0 ? `SAR ${extra}` : 'Nothing'];
};
const BY_SIZE = [
    split('7 people, 3 + 4', 'Staria or Starex', jm('staria'), 'Camry + Camry', jm('camry') * 2),
    split('10 people, 4 + 6', 'Hiace', jm('hiace'), 'Camry + Staria', jm('camry') + jm('staria')),
    split('11 people, 5 + 6', 'Hiace', jm('hiace'), 'Staria + Staria', jm('staria') * 2),
    split('15 people, 7 + 8', 'Coaster', jm('coaster'), 'Staria + Hiace', jm('staria') + jm('hiace')),
];

const WAIT_SPOTS = [
    ['Terminal 1', 'The public arrivals area, with cafes, prayer rooms and seating; paid lounges for longer waits'],
    ['Hajj and Umrah Terminal', 'Air conditioned lounges in the public area'],
    ['Terminal 4', 'Inside the arrivals hall'],
];

const SPLIT_CITIES = [
    ['Both at Jeddah, close times', 'One van after the last flight', 'Same van'],
    ['Both at Jeddah, far apart', 'Car from Jeddah Airport to Makkah', 'Car from Jeddah Airport to Makkah'],
    ['Jeddah and Madinah', 'Car from Jeddah Airport to Makkah', 'Car from Madinah Airport to Madinah hotel'],
];

const SEND_US = [
    'Every flight number, landing time and terminal',
    'How many people on each flight, with elders, children and wheelchairs noted',
    'Suitcases and bags on each flight',
    'The hotel in Makkah or Madinah',
    'One phone number for each group that will be on WhatsApp after landing',
    'Whether you prefer one van with waiting, or a car for each flight',
];

const ON_THE_DAY = [
    'The first group messages us after landing.',
    'If you chose one van, the first group waits inside arrivals; the driver comes after the last flight lands.',
    'If one flight is delayed, tell us. We can send the waiting group on ahead in a separate car if the delay is long, and quote it before we do.',
    'The driver counts heads and bags before leaving the airport.',
];

const FAQS: FaqItem[] = [
    { question: 'Should my group book one van or two cars if we land on different flights?', answer: 'One van if the flights land within about two hours at the same terminal. Two cars if the gap is longer, the terminals are different, or you travel with elders or small children.' },
    { question: 'Can one driver pick us up from two terminals?', answer: 'Yes, if the flights land close together. The driver collects each group at its own terminal. For a long gap, separate cars are easier.' },
    { question: 'Where can the first group wait at Jeddah Airport?', answer: 'Inside the arrivals area. Terminal 1 has cafes, prayer rooms and seating, and the Hajj and Umrah Terminal has air conditioned lounges in the public area.' },
    { question: 'What if one flight is delayed?', answer: 'Tell us the new landing time. If the delay is long, we can send the waiting group on ahead in a separate car and quote it first.' },
    { question: 'Do I need separate Nusuk transport bookings for each flight?', answer: 'Each group’s airport transfer should match its own flight and passenger names. Give your provider every flight number and passenger list.' },
    { question: 'Is it cheaper to share one van?', answer: `Usually yes. For example, one Hiace from Jeddah Airport to Makkah costs SAR ${jm('hiace')}, while a Camry and a Staria cost SAR ${jm('camry') + jm('staria')} together.` },
    { question: 'What if we arrive on different days?', answer: 'Book each pickup separately, on its own date and flight. Tell us everyone is going to the same hotel.' },
    { question: 'Can the first group go and do Umrah before the others arrive?', answer: 'Yes. Book a separate car for them. The driver drops them near the Haram and takes their luggage to the hotel.' },
    { question: 'Is a Coaster cheaper than two vans for 15 people?', answer: `Not really. From Jeddah Airport to Makkah, a Coaster costs SAR ${jm('coaster')}, and a Staria plus a Hiace cost SAR ${jm('staria') + jm('hiace')} together, with no waiting.` },
];

const RELATED = [
    { label: 'Toyota Hiace for groups', href: '/fleet/toyota-hiace' },
    { label: 'Hyundai Staria 2026', href: '/fleet/hyundai-staria' },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Flight delayed at Jeddah Airport?', href: HELP_PATHS.flightDelayed },
    { label: 'Can’t find your driver?', href: HELP_PATHS.cantFindDriver },
    { label: 'Nusuk transport booking problem?', href: HELP_PATHS.nusuk },
    { label: 'Late for your flight from Makkah?', href: HELP_PATHS.lateFlight },
    { label: 'Too much luggage for your taxi?', href: HELP_PATHS.luggage },
    { label: 'Roads closed near the Haram?', href: HELP_PATHS.haramRoads },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['group different flights Jeddah Airport', 'Umrah group pickup', 'family arriving different flights Jeddah', 'one van or two cars Umrah'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function GroupFlightsPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Group Arriving on Different Flights? How to Plan One Umrah Pickup" crumb="Group on different flights" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    Your parents fly from Lahore and land at Jeddah at 10 am. You, your wife and children fly from Dubai and land at 3 pm.
                    Your brother’s family comes through Istanbul and lands at 9 pm. Everyone is going to the same hotel in Makkah. Do you book
                    one van, two cars or three? And who waits at the airport?
                </p>
                <ShortAnswer>
                    It depends on the gap between the flights. If the flights land within about two hours of each other and at the same
                    terminal, book one van for the whole group and pick up after the last flight. If the gap is longer, or the flights land at
                    different terminals or airports, book a separate car for each flight. It costs a little more but saves elders and children
                    from waiting for hours. Send us all the flight numbers and we quote both options before you travel.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, planning family and group pickups at Jeddah and Madinah since 2015.
                    Fares from our rate list, checked in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="What to Book, by the Gap Between Flights" />
                <DataTable caption="What to book by the gap between flights" headers={['Gap between the first and last landing', 'Same terminal', 'Different terminals or airports']} rows={BY_GAP} stickyFirstColumn />
            </Section>

            {/* Options */}
            <Section id="options">
                <SectionHeading title="Your Options, With Real Costs" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Option 1: One Van After the Last Flight</SubHeading>
                        <p className={`mb-3 ${prose}`}>
                            The first group waits in the arrivals area until the last flight lands, then everyone rides together in one{' '}
                            <Link href="/fleet/toyota-hiace" className={link}>Toyota Hiace</Link> or{' '}
                            <Link href="/fleet/hyundai-staria" className={link}>Hyundai Staria</Link>.
                        </p>
                        <CheckList items={['Best for: flights within about two hours, at the same terminal.', 'Saves: money and one set of luggage loading.', 'Watch out: elders and children waiting in Ihram for hours after a long flight.']} />
                    </Card>
                    <Card>
                        <SubHeading>Option 2: A Car for Each Flight</SubHeading>
                        <p className={`mb-3 ${prose}`}>Each group is met when it lands and goes straight to the hotel.</p>
                        <CheckList items={['Best for: gaps of more than two hours, different terminals, or different airports.', 'Saves: waiting time, tired elders, and the stress of one late flight holding up everyone.', 'Watch out: it costs more than one big van.']} />
                    </Card>
                    <Card>
                        <SubHeading>Option 3: Mix Both</SubHeading>
                        <p className={prose}>The first group takes a car straight away. The later flights, if close together, share one van.</p>
                    </Card>
                    <Card>
                        <SubHeading>Option 4: The Early Group Takes the Train</SubHeading>
                        <p className={prose}>
                            If the first group travels light, the Haramain train from the airport station in Terminal 1 reaches Makkah in about 45
                            minutes, for about SAR 40 to 70 a seat in economy. They then need a ride from Makkah station in Al Rusayfah to the hotel.
                            This works for one or two people, not for elders with heavy bags.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Costs */}
            <Section id="costs" tone="muted">
                <SectionHeading title="What It Costs: A Group of 10 on Two Flights" intro="Flight A lands at 13:00 with 4 people. Flight B lands at 14:30 with 6 people. Both land at Terminal 1, and everyone goes to a Makkah hotel." />
                <DataTable caption="Cost for a group of ten on two flights" headers={['Plan', 'Cars', 'Fare', 'Waiting']} rows={EXAMPLE} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>
                    With healthy adults and a gap of 1.5 hours, the Hiace saves money. With elders or small children, the extra SAR{' '}
                    {jm('camry') + jm('staria') - jm('hiace')} for two cars may be worth it.
                </p>
                <div className="mt-10">
                    <SubHeading>One Vehicle or Two: The Cost by Group Size</SubHeading>
                    <p className={`mb-4 ${prose}`}>
                        <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to a Makkah hotel</Link>, fixed fares per car.
                    </p>
                    <DataTable caption="One vehicle or two by group size" headers={['Group and split', 'One vehicle after the last flight', 'A car for each flight', 'Extra for two cars']} rows={BY_SIZE} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        The last row is worth knowing: for about 15 people, two separate vans cost the same as one{' '}
                        <Link href="/fleet/toyota-coaster" className={link}>Toyota Coaster</Link>, so there is no reason to make anyone wait.
                    </p>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Think About Hotel Check In</SubHeading>
                        <p className={prose}>
                            If the first group lands early in the morning, the hotel room may not be ready until the afternoon check in time. Ask
                            the hotel for early check in, or let the first group rest in the lobby and leave bags at the desk. Sometimes that is a
                            reason to send them on ahead anyway, so they can do Umrah first.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Arriving on Different Days</SubHeading>
                        <p className={prose}>
                            If part of the group lands a day or more apart, treat them as separate bookings. Book each pickup on its own date and
                            flight, and tell us they are going to the same hotel so we can plan the same driver where possible.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Terminals */}
            <Section id="terminals">
                <SectionHeading title="Different Terminals, Different Airports" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Terminals at Jeddah</SubHeading>
                        <p className={prose}>
                            Jeddah Airport has three arrival points for Umrah flights: Terminal 1, Terminal 4 and the Hajj and Umrah Terminal.
                            They are separate buildings reached by road, not a short walk with luggage. Since 17 October 2026, flights that used
                            the North Terminal moved to Terminal 4 and the Hajj and Umrah Terminal, and low cost airlines such as Wizz Air, AJet,
                            SalamAir, Pegasus and Akasa Air use Terminal 4.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            If your family lands at two terminals, do not ask anyone to walk between them. Either the driver collects each group at
                            its own terminal, or you book a car for each. If a group cannot see the driver, share our guide on{' '}
                            <Link href={HELP_PATHS.cantFindDriver} className={link}>finding your driver at Jeddah Airport</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Where the First Group Can Wait</SubHeading>
                        <DataTable caption="Where the first group can wait" headers={['Terminal', 'Where to wait']} rows={WAIT_SPOTS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Wherever you wait, stay inside the arrivals area, not outside on the curb, especially in summer heat.
                        </p>
                    </div>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <Card>
                        <SubHeading>Madinah Airport</SubHeading>
                        <p className={prose}>
                            Madinah Airport is smaller, with one main arrivals area, so meeting two flights there is simpler than at Jeddah. The
                            drive from Madinah Airport to the Central Area takes about 25 to 30 minutes, so a short wait for the second flight is
                            often fine. See our <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to hotel taxi</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>One Group in Madinah, One in Jeddah</SubHeading>
                        <p className={prose}>
                            Some families fly into different cities, for example parents to Madinah and children to Jeddah. In that case, book a car
                            from each airport to each group’s first hotel, and meet later, either in Makkah or in Madinah. Our{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah van</Link> can bring one side of the family
                            to the other, at a fixed fare for the whole van.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Rides for a Split Group</SubHeading>
                    <DataTable caption="Rides for a split group" headers={['Split', 'Ride for group 1', 'Ride for group 2']} rows={SPLIT_CITIES} stickyFirstColumn />
                </div>
            </Section>

            {/* Leader */}
            <Section id="leader" tone="muted">
                <SectionHeading title="The Group Leader’s Plan" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>What to Send Us Before You Fly</SubHeading>
                        <CheckList items={SEND_US} />
                        <p className={`mt-4 ${prose}`}>We reply with both options and their fixed fares, so you choose before you travel.</p>
                        <div className="mt-8">
                            <SubHeading>Copy This WhatsApp Message</SubHeading>
                            <MessageTemplate text={MESSAGE} href={getWhatsAppLink(MESSAGE)} />
                        </div>
                    </div>
                    <div>
                        <SubHeading>On the Day</SubHeading>
                        <NumberedList items={ON_THE_DAY} />
                        <p className={`mt-4 ${prose}`}>
                            If one flight is late, our guide to <Link href={HELP_PATHS.flightDelayed} className={link}>flight delays at Jeddah
                            Airport</Link> explains how the pickup moves.
                        </p>
                    </div>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Doing Umrah in Two Groups</SubHeading>
                        <p className={prose}>
                            If the first group arrives in Ihram, they may want to go straight to Umrah rather than wait. That is a good reason for a
                            separate car. Our driver drops them as near the Haram as the roads allow and takes their luggage to the hotel, so the
                            later group can join them after.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Nusuk Bookings for a Split Group</SubHeading>
                        <p className={prose}>
                            If you travel on Umrah visas, each group’s airport transfer must match its own flight and names in Nusuk. Give your
                            provider the flight number and passenger list for every flight, not just the group total. See our guide to{' '}
                            <Link href={HELP_PATHS.nusuk} className={link}>Nusuk transport booking problems</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Going Home on Different Flights</SubHeading>
                        <p className={prose}>
                            Plan the return the same way. If the flights leave far apart, book a car for each group and leave each hotel 4 to 5
                            hours before that group’s international flight. Read{' '}
                            <Link href={HELP_PATHS.lateFlight} className={link}>late for your flight from Makkah</Link> for the time you really
                            need.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading title="Fixed Fares for Group Pickups" intro="One price for the whole car, one way, from the airport to your hotel." />
                <FareTable
                    caption="Fixed fares per car for group pickups"
                    headers={['Car', 'Passengers', 'Jeddah Airport to Makkah hotel', 'Jeddah Airport to Madinah hotel', 'Madinah Airport to Madinah hotel']}
                    rows={fareRows(['jed-mak', 'jed-mad', 'madair-mad'])}
                />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.</p>
                <CtaBox href={WHATSAPP} button="Quote both options">
                    Planning a family or group trip? Send all your flight numbers on WhatsApp and we quote one van and separate cars side by side.
                </CtaBox>
            </Section>

            {/* FAQ (visible only, no structured data) */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Book Your Group Pickup"
                text={`Send all flight numbers, group sizes and your hotel on WhatsApp or call ${BUSINESS_PHONE.display}. Fixed fares for both options in under 5 minutes, and payment only when you arrive.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
