import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows } from '@/data/help-content';

const PATH = HELP_PATHS.lateFlight;
const TITLE = 'Late for Your Flight From Makkah? Reach Jeddah in Time';
const DESCRIPTION = `Late for your flight from Makkah? See how much time you need, the fastest way to Jeddah Airport and what to do now. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I need a ride to Jeddah Airport. Hotel: , flight number and time: , terminal: , people: , bags: ');
const MESSAGE = 'Airport ride needed. (Hotel), Makkah to Jeddah Airport, Terminal (number). Flight (number) at (time) on (date). (Number) people, (number) bags, (number) Zamzam. Please suggest a pickup time.';

const TOC = [
    { id: 'time', label: 'How much time' },
    { id: 'late-now', label: 'Running late now' },
    { id: 'avoid', label: 'What makes you late' },
    { id: 'madinah', label: 'From Madinah' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const ENOUGH = [
    ['More than 6 hours', 'You are fine. Leave at a planned time between prayers'],
    ['5 to 6 hours', 'Leave now. Book a car that comes straight away'],
    ['3 to 5 hours', 'Leave immediately, call your airline on the way'],
    ['Less than 3 hours', 'Call your airline now. Ask about check in closing time and rebooking'],
];

const PICKUP_BY_FLIGHT = [
    ['02:00', '21:00 to 22:00 the evening before, after the Isha crowd clears'],
    ['06:00', '01:00 to 02:00'],
    ['10:00', '05:00 to 06:00, after Fajr; check the prayer time'],
    ['15:00', '10:00 to 11:00'],
    ['21:00', '16:00 to 17:00; avoid leaving right after Asr'],
];

const STEPS_TIME = [
    ['Bringing bags down and loading the car', '15 to 20 minutes'],
    ['Getting out of the Haram area, if near a prayer', '0 to 45 minutes'],
    ['Drive from Makkah to Jeddah Airport, about 100 km', '1 hour 15 minutes'],
    ['Finding the right terminal and a trolley', '10 to 15 minutes'],
    ['Check in queue, Zamzam drop and bag drop', '30 to 90 minutes, longer in peak season'],
    ['Passport control and security', '20 to 45 minutes'],
    ['Walking to the gate before boarding closes', '15 to 30 minutes'],
    ['Total from hotel door to gate', 'About 3 to 5 hours'],
];

const LATE_STEPS = [
    'Check your airline’s check in closing time. Open the airline app or your ticket. If online check in is open, do it now; it can save a queue at the airport.',
    'Call or message your airline if you may miss the cut off. Ask whether they can hold your check in or what rebooking costs. It is easier to change before the flight than after a no show.',
    'Choose the fastest way to the airport from the options below.',
    'Tell your driver your terminal and that you are in a hurry, so he goes to the right door.',
    'At the airport, go straight to your airline’s counter and tell the staff your flight is leaving soon.',
];

const FASTEST = [
    ['Car waiting at your hotel', '1 hour 15 minutes, plus traffic near the Haram', 'You have family and luggage, or the train times do not fit'],
    ['Haramain train from Makkah station', '15 to 25 minutes to the station, then about 45 minutes by train', 'You travel light and a seat is free soon'],
    ['Car booked now, not yet at the hotel', 'Its arrival time plus 1 hour 15 minutes', 'Only if a car can reach you quickly'],
];

const MISSED = [
    'Go to your airline’s ticket desk at the airport and ask for the next available flight.',
    'If you need another night, check your visa dates first, because the Umrah entry visa for this season is valid for a limited time.',
    'Book your ride for the new flight early, and leave earlier than last time.',
    'Keep receipts. Some travel insurance covers missed flights caused by delays you could not control.',
];

const FROM_MADINAH = [
    ['Madinah Airport, international flight', 'About 4 hours before; the drive from the Central Area is 20 to 30 minutes'],
    ['Jeddah Airport, from a Madinah hotel by road', '8 to 9 hours before; the drive is 4 to 5 hours'],
    ['Jeddah Airport, from Madinah by Haramain train', 'Allow the train time of about 2 hours, plus the airport’s 4 hours, plus the ride to Madinah station'],
];

const PLAN = [
    ['Confirm flight time and terminal', 'Bags packed and in the lobby 15 minutes before pickup'],
    ['Book or confirm your car and pickup point', 'Leave about 5.5 to 6 hours before an international flight'],
    ['Count bags and Zamzam', 'Message your driver when you come down'],
    ['Check online check in', 'Last prayer at least 2 hours before pickup'],
];

const FAQS: FaqItem[] = [
    { question: 'How early should I leave Makkah for an international flight from Jeddah?', answer: 'Leave your hotel about 5.5 to 6 hours before departure, and about 6.5 to 7 hours in peak season. Jeddah Airport asks passengers to arrive at least 4 hours before, and the trip from your room takes about 1.5 to 2 hours with loading and Haram area traffic.' },
    { question: 'How long is the drive from Makkah to Jeddah Airport?', answer: 'About 1 hour 15 minutes for 100 km, longer near the Haram at prayer times or in heavy traffic.' },
    { question: 'Is the Haramain train faster than a taxi to Jeddah Airport?', answer: 'The train takes about 45 minutes from Makkah station to the airport station, but you also need to reach the station in Al Rusayfah and wait for the next train. For families with luggage, a car is often just as fast and easier.' },
    { question: 'What should I do if I am late for my flight?', answer: 'Check the check in closing time, call your airline, do online check in if possible, and take the fastest ride available. If you miss the flight, ask the airline desk for the next flight.' },
    { question: 'Which terminal is my flight from?', answer: 'Check your ticket or airline app. Since 17 October 2026, flights that used the North Terminal moved to Terminal 4 and the Hajj and Umrah Terminal. Send us your flight number and we confirm it.' },
    { question: 'Can I book my airport ride the day before?', answer: 'Yes, and it is the best way to avoid a late start. Book a day ahead with a fixed pickup time between prayers.' },
    { question: 'What time should I leave Makkah for a 2 am flight?', answer: 'About 20:00 to 20:30 the evening before, or 19:00 to 19:30 in a busy season, so you reach the airport about 4 hours before departure.' },
    { question: 'Can I arrive at Jeddah Airport too early?', answer: 'Yes. In peak season the airport has asked passengers not to arrive more than six hours before departure. Aim to arrive about 4 hours before.' },
    { question: 'How do I get wheelchair help at Jeddah Airport?', answer: 'Request it from your airline in advance. Tell your driver too, so he stops at the departures door and helps you inside.' },
];

const RELATED = [
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Roads closed near the Haram?', href: HELP_PATHS.haramRoads },
    { label: 'Too much luggage for your taxi?', href: HELP_PATHS.luggage },
    { label: 'Madinah hotel to airport', href: '/services/madinah-airport-transfer' },
    { label: 'Taxi overcharging at Jeddah Airport', href: HELP_PATHS.overcharging },
    { label: 'Flight delayed at Jeddah Airport?', href: HELP_PATHS.flightDelayed },
    { label: 'Nusuk transport booking problem?', href: HELP_PATHS.nusuk },
    { label: 'Track your booking', href: '/track-booking' },
    { label: 'Toyota Hiace for groups', href: '/fleet/toyota-hiace' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['late for flight Makkah to Jeddah', 'how early leave Makkah for Jeddah Airport', 'Makkah to Jeddah Airport time', 'Jeddah Airport check in time'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function LateForFlightPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Late for Your Flight From Makkah? How to Reach Jeddah Airport in Time" crumb="Late for your flight" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    It is your last day in Makkah. You prayed one more time at the Haram, the crowd took longer to clear than you expected,
                    and now your flight from Jeddah leaves in four and a half hours. Is that enough? For an international flight from Jeddah,
                    it is very tight.
                </p>
                <ShortAnswer>
                    Jeddah Airport asks international passengers to arrive at least 4 hours before departure, and some airlines open check in
                    for international flights 4 hours before take off. The drive from a Makkah hotel takes about 1 hour 15 minutes, plus time
                    for loading and traffic near the Haram. So leave your hotel about 5.5 to 6 hours before an international flight, and about 6.5 to 7 hours in peak season. If you
                    are already late, call your airline first, then take the fastest route: a car waiting at your hotel now, or the Haramain
                    train if you travel light.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, taking pilgrims to Jeddah Airport since 2015. Airport and train times
                    checked against King Abdulaziz International Airport, airline and Saudi government sources in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Do You Have Enough Time?" />
                <DataTable caption="Do you have enough time" headers={['Time until your international flight', 'What to do']} rows={ENOUGH} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">For domestic flights, airlines usually need less time, but check your ticket.</p>
                <div className="mt-10">
                    <SubHeading>Your Pickup Time, by Flight Time</SubHeading>
                    <DataTable caption="Pickup time by flight time" headers={['International flight leaves Jeddah at', 'Leave your Makkah hotel at about']} rows={PICKUP_BY_FLIGHT} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        Then move the time to the nearest gap between prayers. If your hotel is near the Haram and the time falls close to a
                        prayer, leave earlier, not later. Book the ride on our{' '}
                        <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport</Link> page.
                    </p>
                </div>
            </Section>

            {/* Time */}
            <Section id="time">
                <SectionHeading
                    title="How Much Time You Really Need"
                    intro="It is easy to plan only for the drive. The drive is less than half of the time you need."
                />
                <DataTable caption="Time needed from hotel door to gate" headers={['Step', 'Time (about)']} rows={STEPS_TIME} stickyFirstColumn />
                <div className="mt-4 max-w-3xl space-y-4">
                    <p className={prose}>
                        That is why Jeddah Airport has asked passengers in peak season to report no less than four hours and no more than six
                        hours before departure. Leaving your Makkah hotel about 5.5 to 6 hours before an international flight covers the drive and
                        the 4 hours at the airport; in peak season, leave about 6.5 to 7 hours before.
                    </p>
                    <p className={prose}>
                        Do not go too early either. In peak season the airport has also asked passengers not to arrive more than six hours before
                        departure, because terminals fill up. Four to five hours from your hotel is the balance.
                    </p>
                </div>
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Check Your Terminal Before You Leave</SubHeading>
                        <p className={prose}>
                            Jeddah has three departure points for pilgrims: Terminal 1, Terminal 4 and the Hajj and Umrah Terminal. Since 17
                            October 2026, flights that used the North Terminal moved to Terminal 4 and the Hajj and Umrah Terminal, and low cost
                            airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air use Terminal 4. Going to the wrong one can cost you
                            20 minutes or more. Send your flight number to your driver and he takes you to the right door.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Zamzam Takes Its Own Queue</SubHeading>
                        <p className={prose}>
                            Zamzam must be checked in separately, not inside your suitcase. At busy times, that adds a queue. If you plan to buy
                            the sealed 5 litre bottle at the airport’s official counter, add that time too. More in our guide to{' '}
                            <Link href={HELP_PATHS.luggage} className={link}>fitting luggage and Zamzam in your taxi</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Elders and Wheelchair Users</SubHeading>
                        <p className={prose}>
                            If someone in your family needs a wheelchair at the airport, ask your airline for wheelchair assistance when you book
                            or at least two days before the flight. Tell us too, so the driver stops right at the departures door and helps you to
                            the check in area. Add 30 minutes to your plan, because assistance queues can be slow in busy hours.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Late now */}
            <Section id="late-now" tone="muted">
                <SectionHeading title="Running Late Right Now? Do This" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <NumberedList items={LATE_STEPS} />
                    <div className="space-y-8">
                        <div>
                            <SubHeading>The Fastest Options From Makkah</SubHeading>
                            <DataTable caption="Fastest options from Makkah to Jeddah Airport" headers={['Option', 'Time to Jeddah Airport (about)', 'Good when']} rows={FASTEST} stickyFirstColumn />
                            <p className={`mt-4 ${prose}`}>
                                The Haramain station in Al Rusayfah is about 3.5 km from the Haram, and the airport station is built into the
                                Terminal 1 complex. Trains from the airport run roughly every hour, so check the next train from Makkah on the
                                official site before you rely on it. With many suitcases and Zamzam, a car door to door is often still the safer
                                choice.
                            </p>
                        </div>
                        <div>
                            <SubHeading>If You Miss the Flight</SubHeading>
                            <CheckList items={MISSED} />
                        </div>
                    </div>
                </div>
            </Section>

            {/* Avoid */}
            <Section id="avoid">
                <SectionHeading title="What Makes Pilgrims Late, and How to Avoid It" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>One More Prayer at the Haram</SubHeading>
                        <p className={prose}>
                            It is natural to want one last prayer or a final Tawaf. But leaving the Haram after a prayer takes time, and roads near
                            the central area stay closed to cars until the crowd clears. Plan your last prayer with at least two hours to spare
                            before your pickup.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Road Closures Near Your Hotel</SubHeading>
                        <p className={prose}>
                            If your hotel is in Ajyad, near the Clock Tower, on Ibrahim Al Khalil Road or in Misfalah, cars may not reach the door
                            around prayer times. Book your pickup in the middle of the gap between two prayers. Read our guide to{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Friday and Ramadan</SubHeading>
                        <p className={prose}>
                            Friday midday has the longest closures of the week. In Ramadan, the crowd builds from Asr until late at night, and in
                            the last ten nights the central area is for people on foot. Avoid booking flights that force you to leave at these
                            times, or leave much earlier. See our <Link href="/services/ramadan-transport" className={link}>Ramadan transport</Link> plan.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Too Much Luggage</SubHeading>
                        <p className={prose}>
                            A car that is too small means a second car, or unpacking at the curb. Count your bags and Zamzam before the day and book
                            the right car. See <Link href={HELP_PATHS.luggage} className={link}>too much luggage for your taxi</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>A Street Taxi That Does Not Come</SubHeading>
                        <p className={prose}>
                            Waiting for a taxi outside the hotel after a prayer can take a long time, with many people looking for the same cars.
                            Book your airport ride a day ahead at a fixed time, so you also avoid the{' '}
                            <Link href={HELP_PATHS.overcharging} className={link}>high last minute prices some cars quote</Link>.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Madinah */}
            <Section id="madinah" tone="muted">
                <SectionHeading title="Flying Home From Madinah or via Madinah" />
                <DataTable caption="When to leave when flying home from Madinah" headers={['Your departure', 'Leave your hotel (about)']} rows={FROM_MADINAH} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>
                    For the short run to the airport in Madinah, book our{' '}
                    <Link href="/services/madinah-airport-transfer" className={link}>Madinah hotel to airport taxi</Link>; for the long road to
                    Jeddah, see <Link href="/routes/jeddah-airport-to-madinah" className={link}>Jeddah Airport and Madinah transfers</Link>.
                </p>
                <div className="mt-10">
                    <SubHeading>A Plan That Works</SubHeading>
                    <DataTable caption="A plan that works for your last day" headers={['Day before', 'Day of the flight']} rows={PLAN} stickyFirstColumn />
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading
                    title="Fixed Fares to the Airport"
                    intro="One price for the whole car, one way, booked ahead so you are not searching for a taxi on your last day."
                />
                <FareTable
                    caption="Fixed fares per car to the airport"
                    headers={['Car', 'Passengers', 'Makkah hotel to Jeddah Airport', 'Madinah hotel to Madinah Airport', 'Madinah hotel to Jeddah Airport']}
                    rows={fareRows(['mak-jed', 'mad-madair', 'mad-jed'])}
                />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.</p>
                <CtaBox href={WHATSAPP} button="Get my pickup time">
                    Flight soon? Send your hotel, flight number and time on WhatsApp and we tell you the best pickup time.
                </CtaBox>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Copy This WhatsApp Message</SubHeading>
                    <MessageTemplate text={MESSAGE} href={getWhatsAppLink(MESSAGE)} />
                </div>
            </Section>

            {/* FAQ (visible only, no structured data) */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Book Your Airport Ride Today"
                text={`Send your hotel, flight and group size on WhatsApp or call ${BUSINESS_PHONE.display}. A fixed fare in under 5 minutes, a pickup time planned around the prayers, and payment only when you arrive.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
