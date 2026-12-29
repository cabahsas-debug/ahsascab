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

const PATH = BLOG_PATHS.leaveMakkahJeddah;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'When to Leave Makkah for Jeddah Airport: Time Guide';
const ROUTE = 'mak-jed';
const CAMRY = rateFare(ROUTE, 'camry');
const DESCRIPTION = `When to leave Makkah for Jeddah Airport: the 4 to 6 hour rule, times by flight and season, Haram pickup tips. Camry SAR ${CAMRY}. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Makkah hotel to Jeddah Airport. Flight time and date: , terminal: , hotel: , people: , bags: ');
const MESSAGE = 'Makkah hotel to Jeddah Airport. Flight (number) at (time) on (date), terminal (1, 4 or Hajj and Umrah). Hotel: (name). (Number) people, (number) bags.';

const TOC = [
    { id: 'rule', label: 'The simple rule' },
    { id: 'flights', label: 'Times by flight' },
    { id: 'last-hours', label: 'Your last hours' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Jeddah Airport window: arrive at least 4 hours, and not more than 6 hours, before departure.',
    'Drive: about 85 to 100 km, about 1 to 1.5 hours, longer in Ramadan and peak weeks.',
    'Leave your Makkah hotel: about 5.5 to 6 hours before an international flight.',
    'Terminals: Terminal 1, Terminal 4 and the Hajj and Umrah Terminal; check yours before you leave.',
    `Fare: Makkah hotel to Jeddah Airport from SAR ${CAMRY} for the whole car.`,
];

const TRIP = [
    ['Checkout and loading bags', '20 minutes', '30 minutes'],
    ['Leaving the Haram area to the main road', '10 to 20 minutes', '30 to 45 minutes'],
    ['Drive to Jeddah Airport', 'About 1 hour', 'About 1.5 hours'],
    ['Total from hotel room to airport', 'About 1.5 to 2 hours', 'About 2.5 to 2.75 hours'],
];

const ANSWER = [
    ['Normal day', 'About 5.5 to 6 hours before take off', 'About 4 hours before'],
    ['Ramadan, Eid, the winter holidays, end of the Umrah season', 'About 6.5 to 7 hours before', 'About 4 hours before, with traffic absorbed on the way'],
];

const HOTEL_AREAS = [
    ['Clock tower and Ajyad, inside the pedestrian zone', 'Walk with bags to the nearest open road, then Haram area traffic', 'Leave 15 to 20 minutes earlier'],
    ['Ibrahim al Khalil Road', 'Busy near prayer times', 'Use the times above'],
    ['Aziziyah and Misfalah', 'Further from the Haram crowds, easier exit to the main road', 'You can often leave 10 to 15 minutes later'],
];

const WORK_IT_OUT = [
    'Write down your flight time.',
    'Take away 4 hours: this is when you should reach the airport.',
    'Take away 1 hour for the drive, or 1.5 hours in a busy season.',
    'Take away 10 to 20 minutes to leave the Haram area, or 30 to 45 minutes in a busy season.',
    'Take away 20 to 30 minutes for checkout and loading bags.',
    'The result is the time to leave your room. Book your pickup for that time.',
];

const BY_FLIGHT = [
    ['02:00', '20:00 to 20:30 the evening before', '19:00 to 19:30 the evening before', 'About 22:00'],
    ['08:00', '02:00 to 02:30', '01:00 to 01:30', 'About 04:00'],
    ['14:00', '08:00 to 08:30', '07:00 to 07:30', 'About 10:00'],
    ['20:00', '14:00 to 14:30', '13:00 to 13:30', 'About 16:00'],
];

const TERMINALS = [
    ['Terminal 1', 'Saudia and many international airlines', 'Large terminal; follow the signs to your airline’s check in zone'],
    ['Terminal 4', 'Low cost airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air; North Terminal flights moved here from 17 October 2026', 'Confirm the terminal in your airline app before you leave'],
    ['Hajj and Umrah Terminal', 'Many pilgrim charter and package flights in season', 'Ask your group or airline whether your flight uses it'],
];

const PRAYER_TIMES = [
    ['Just after Fajr, Dhuhr, Asr, Maghrib or Isha', 'Move the pickup 30 to 45 minutes later, or earlier before the prayer'],
    ['Friday around Jumuah', 'Leave before the Friday crowds gather, or well after the prayer ends'],
    ['Late at night', 'Usually the easiest time to leave the Haram area'],
];

const MISTAKES = [
    'Leaving after the last prayer without allowing for the crowds leaving the mosque.',
    'Arriving at the airport more than 6 hours early and waiting outside.',
    'Not checking your terminal, especially after the move to Terminal 4.',
    'Packing Zamzam inside your suitcase, or using bags tied with rope or wrapped in cloth, which Jeddah Airport refuses.',
    'Booking the airport car at the last minute in a busy season.',
    'Forgetting checkout time; ask the hotel to keep your bags if your flight is late.',
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the car, the fixed fare and a suggested pickup time for your flight.',
    'We confirm the pickup time with you on WhatsApp.',
    'The driver meets you at the nearest open road to your hotel and loads your bags.',
    'You pay after the ride at the airport, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How many hours before my flight should I leave Makkah?', answer: 'About 5.5 to 6 hours before an international flight on a normal day, and about 6.5 to 7 hours in busy seasons, so you reach Jeddah Airport about 4 hours before departure.' },
    { question: 'How early can I enter Jeddah Airport?', answer: 'The airport has asked passengers not to arrive more than 6 hours before their flight, and at least 4 hours before.' },
    { question: 'How long is the drive from Makkah to Jeddah Airport?', answer: 'About 1 to 1.5 hours for about 85 to 100 km, plus time to leave the Haram area.' },
    { question: 'Is the Haramain train faster to Jeddah Airport?', answer: 'The ride from Makkah station to the airport station is about 45 to 55 minutes, but you first need a ride to the station in Al Rusaifah, and the airport station is at Terminal 1. For families with bags, a car from the hotel is usually simpler.' },
    { question: 'What if traffic is bad on the way?', answer: 'That is why the busy season times include extra road time. If you are worried, message us and we will advise an earlier pickup.' },
    {
        question: 'How much is a taxi from Makkah to Jeddah Airport?',
        answer: `With Ahsas Cab: Camry SAR ${CAMRY}, Staria or Starex SAR ${rateFare(ROUTE, 'staria')}, Hiace SAR ${rateFare(ROUTE, 'hiace')}, GMC Yukon SAR ${rateFare(ROUTE, 'gmc')} and Coaster SAR ${rateFare(ROUTE, 'coaster')}, for the whole car.`,
    },
    { question: 'What if I arrive more than 6 hours early?', answer: 'You may be asked to wait before entering departures. Wait in the public area or a cafe, and enter when you are inside the 6 hour window.' },
    { question: 'Which terminal does Saudia use at Jeddah?', answer: 'Saudia flies from Terminal 1, along with many international airlines. Low cost airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air use Terminal 4. Always check your ticket.' },
    { question: 'Can I go to the airport straight after my last Tawaf?', answer: 'Only if your bags are already in the car or with you. Usually it is easier to finish Tawaf, return to the hotel, collect your bags and meet the driver at the agreed time.' },
];

const RELATED = [
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Jeddah Airport Zamzam and luggage rules', href: BLOG_PATHS.jeddahZamzamLuggage },
    { label: 'Late for your flight from Makkah?', href: HELP_PATHS.lateFlight },
    { label: 'Roads closed near the Haram', href: HELP_PATHS.haramRoads },
    { label: 'Too much luggage for your Umrah taxi?', href: HELP_PATHS.luggage },
    { label: 'Eid ul Fitr in Makkah and Madinah', href: EVENT_PATHS.eid },
    { label: 'Jeddah Airport to Makkah: train, bus or taxi?', href: BLOG_PATHS.trainBusTaxi },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['when to leave Makkah for Jeddah Airport', 'how early Jeddah airport', 'Makkah to Jeddah airport time', 'Jeddah airport 4 hours rule', 'Makkah hotel to Jeddah airport taxi'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function LeaveMakkahJeddahPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="When to Leave Makkah for Jeddah Airport" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    A common worry on the last day of Umrah is simple: when should I leave Makkah so I do not miss my flight? Leave too late
                    and Haram traffic or a long check in queue can cost you the flight. Leave too early and you may wait outside, because
                    Jeddah Airport does not want passengers too far ahead of their flight. This guide gives you a clear departure time for
                    your flight, terminal and season; for the ride itself, see our{' '}
                    <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport</Link> page.
                </p>
                <ShortAnswer>
                    Jeddah Airport asks passengers to arrive no less than 4 hours and no more than 6 hours before departure. The drive from a
                    Makkah hotel is about 1 to 1.5 hours, plus time to leave the Haram area. So for an international flight, leave your
                    Makkah hotel about 5.5 to 6 hours before take off. For a 20:00 flight, that means leaving at about 14:00 to 14:30. With
                    Ahsas Cab, Makkah to Jeddah Airport is SAR {CAMRY} in a Camry.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims from Makkah hotels to Jeddah Airport since 2015.
                    Airport guidance checked in December 2026. We review this guide when Jeddah Airport changes its arrival advice or
                    terminals.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            {/* The rule */}
            <Section id="rule">
                <SectionHeading title="The Simple Rule" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Jeddah Airport’s Window: 4 to 6 Hours</SubHeading>
                        <p className={prose}>
                            King Abdulaziz International Airport has asked passengers, including Umrah pilgrims, to report no less than four
                            hours and no more than six hours before their flight. The four hour minimum gives time for long check in and
                            security queues in busy seasons. The six hour maximum is there to stop terminals from overcrowding; in the past, the
                            airport has limited entry to passengers within a few hours of their flight for the same reason.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            So the goal is not to leave as early as possible. The goal is to reach the airport inside the 4 to 6 hour window.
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
                    <SubHeading>Add Up Your Trip From the Hotel</SubHeading>
                    <DataTable caption="Time from your Makkah hotel room to Jeddah Airport" headers={['Step', 'Normal day', 'Busy day']} rows={TRIP} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        These are our working estimates from driving this road. Add the 4 hours the airport asks for, and you get the time to
                        leave your room.
                    </p>
                </div>
                <div className="mt-10">
                    <SubHeading>The Answer for an International Flight</SubHeading>
                    <DataTable caption="When to leave your Makkah hotel for an international flight" headers={['Day type', 'Leave your hotel room', 'Reach the airport']} rows={ANSWER} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        On a busy day you leave earlier because of the road, not to sit at the airport longer. If traffic is light and you would
                        arrive more than 6 hours early, wait at a cafe or pray in the terminal area before entering departures.
                    </p>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Domestic Flights</SubHeading>
                        <p className={prose}>
                            For flights within Saudi Arabia, follow your airline’s advice on when to arrive, then add the same 1.5 to 2.75 hours
                            from your Makkah hotel.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Work It Out Yourself</SubHeading>
                        <NumberedList items={WORK_IT_OUT} />
                        <p className={`mt-4 ${prose}`}>
                            Example: a 03:30 flight from Terminal 1 on a normal day. Reach the airport by 23:30, drive from 22:30, leave the Haram
                            area from about 22:15, and leave your room at about 21:45 to 22:00.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Adjust for Your Hotel Area</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>
                        Where your hotel is changes the first part of the trip. These are our working estimates from picking up in each area.
                    </p>
                    <DataTable caption="Adjust your leaving time by Makkah hotel area" headers={['Hotel area', 'What changes', 'Adjust your leaving time']} rows={HOTEL_AREAS} stickyFirstColumn />
                </div>
            </Section>

            {/* By flight */}
            <Section id="flights" tone="muted">
                <SectionHeading title="Departure Times by Flight" />
                <SubHeading>International Flights</SubHeading>
                <DataTable
                    caption="When to leave your Makkah hotel by flight time"
                    headers={['Flight leaves', 'Normal day: leave hotel', 'Busy season: leave hotel', 'Reach the airport by']}
                    rows={BY_FLIGHT}
                    stickyFirstColumn
                />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Busy season means Ramadan, Eid, the winter school holidays and the last weeks of the Umrah season, when many pilgrims fly
                    out together. See <Link href={EVENT_PATHS.eid} className={link}>Eid ul Fitr transport</Link> for the busiest dates.
                </p>
                <div className="mt-10">
                    <SubHeading>Which Terminal Are You Flying From?</SubHeading>
                    <DataTable caption="Jeddah Airport departure terminals" headers={['Terminal', 'Who flies from there', 'Tip']} rows={TERMINALS} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>Tell your driver the terminal when you book, so you are dropped at the right door.</p>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Night Flights</SubHeading>
                    <p className={prose}>
                        Some flights to Pakistan, India and Southeast Asia leave late at night or before dawn. For these, plan your last Tawaf
                        and Isha early, rest for a few hours, and keep your bags packed and by the door before the pickup time.
                    </p>
                </div>
            </Section>

            {/* Last hours */}
            <Section id="last-hours">
                <SectionHeading title="Your Last Hours in Makkah" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Farewell Tawaf</SubHeading>
                        <p className={prose}>
                            Many pilgrims perform a farewell Tawaf before leaving Makkah. Allow enough time for it in the crowds, and finish
                            before your pickup time. If you are unsure whether it applies to you after Umrah, ask your scholar.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Pickup Near the Haram</SubHeading>
                        <p className={prose}>
                            Roads around the Haram are busy or closed around prayer times, and some hotels are inside the pedestrian zone. Our
                            driver meets you at the nearest open road and helps carry your bags. Avoid a pickup right after a big prayer, when
                            thousands leave the mosque at once; 30 to 45 minutes after the prayer is usually easier. See{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link>.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Plan Around Prayer Times</SubHeading>
                        <DataTable caption="Plan your pickup around prayer times" headers={['Your pickup falls', 'Plan']} rows={PRAYER_TIMES} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>Mistakes to Avoid</SubHeading>
                        <CheckList items={MISTAKES} />
                        <p className={`mt-4 ${prose}`}>
                            Packing tips are in <Link href={BLOG_PATHS.jeddahZamzamLuggage} className={link}>Jeddah Airport Zamzam and luggage
                            rules</Link>.
                        </p>
                    </div>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Running Late?</SubHeading>
                    <p className={prose}>
                        Message us at once on WhatsApp. See <Link href={HELP_PATHS.lateFlight} className={link}>late for your flight from
                        Makkah?</Link> for what to do.
                    </p>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading title="Fixed Fares: Makkah Hotel to Jeddah Airport" intro="One price for the whole car, bags included, from our published rate list." />
                <FareTable caption="Fixed fares per car from a Makkah hotel to Jeddah Airport" headers={['Car', 'Passengers', 'Makkah hotel to Jeddah Airport']} rows={fareRows([ROUTE])} />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge. See the full
                    route page: <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport</Link>.
                </p>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    Comparing the train? See <Link href={BLOG_PATHS.trainBusTaxi} className={link}>Jeddah Airport to Makkah: train, bus or
                    taxi</Link>. More questions are answered in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section tone="muted">
                <SectionHeading title="Book Your Ride to Jeddah Airport" />
                <CtaBox href={WHATSAPP} button="Book my airport ride">
                    Send your hotel, flight time and terminal on WhatsApp or call {BUSINESS_PHONE.display}. We confirm the car, the pickup
                    time and the fixed fare in under 5 minutes, 24 hours a day on WhatsApp.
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
                title="Leave Makkah on Time, Reach Jeddah Calmly"
                text={`Send your flight time on WhatsApp or call ${BUSINESS_PHONE.display}. We suggest the right pickup time for you.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
