import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows } from '@/data/help-content';
import { EVENT_PATHS, RAMADAN_1448 as R } from '@/data/events-content';

const PATH = EVENT_PATHS.lastTenNights;
const TITLE = 'Last 10 Nights of Ramadan 2027 | Makkah Transport';
const DESCRIPTION = `Last 10 nights of Ramadan 2027 in Makkah: odd night dates, road closures, where taxis can meet you and Eid departures. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, last ten nights of Ramadan. People: , arriving on: , hotel and tower: , leaving on: ');
const MESSAGE = 'Last ten nights. (Number) people, (number) bags. Arriving Makkah on (date) from (Jeddah Airport or Madinah hotel). Hotel (name, tower). Leaving on (date) to (airport or city), flight (time). Please suggest pickup times and meeting points.';

const TOC = [
    { id: 'days', label: 'Day by day' },
    { id: 'nights', label: 'Night by night' },
    { id: 'getting-around', label: 'Getting around' },
    { id: 'travel', label: 'Arriving and leaving' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const ODD_NIGHTS = [
    ['21st night', 'Saturday 27 February 2027'],
    ['23rd night', 'Monday 1 March 2027'],
    ['25th night', 'Wednesday 3 March 2027'],
    ['27th night', 'Friday 5 March 2027'],
    ['29th night', 'Sunday 7 March 2027'],
];

const DAY_BY_DAY = [
    ['Sat 27 Feb', '21st night begins at Maghrib', 'Morning good; evening avoid'],
    ['Sun 28 Feb', 'Day after the 21st night', 'Late morning good'],
    ['Mon 1 Mar', '23rd night begins at Maghrib', 'Morning good; evening avoid'],
    ['Tue 2 Mar', 'Day after the 23rd night', 'Late morning good'],
    ['Wed 3 Mar', '25th night begins at Maghrib', 'Morning good; evening avoid'],
    ['Thu 4 Mar', 'Day before Jumuah and the 27th night', 'Morning good, the last easy day before the peak'],
    ['Fri 5 Mar', 'Jumuah, then the 27th night', 'Avoid all day'],
    ['Sat 6 Mar', 'Day after the 27th night', 'Avoid until late morning'],
    ['Sun 7 Mar', '29th night begins at Maghrib', 'Morning good; evening avoid'],
    ['Mon 8 Mar', 'Last day; Eid moon expected in the evening', 'Morning only'],
    ['Tue 9 Mar', 'Eid al Fitr', 'Avoid until late morning'],
];

const NIGHT = [
    ['Asr to Maghrib', 'People walk in early for Iftar inside the Haram', 'Filling up; cars kept away from the central area'],
    ['Maghrib and Iftar', 'The Haram and courtyards are full', 'Closed to cars'],
    ['Isha and Taraweeh', 'Peak of the evening', 'Closed to cars'],
    ['After Taraweeh to about midnight', 'Some leave, many stay', 'Very slow, foot traffic everywhere'],
    ['Tahajjud, after midnight', 'A second peak', 'Closed to cars around the Haram'],
    ['Suhoor to Fajr', 'Crowd stays for Fajr', 'Busy until after Fajr'],
    ['Morning to mid afternoon', 'Quietest part of the day', 'The best window for car pickups'],
];

const MEET = [
    ['Ajyad, Clock Tower', 'A point outside the central area that the driver confirms, or the hotel’s vehicle access if it is open at that hour'],
    ['Ibrahim Al Khalil Road, Misfalah', 'The nearest open street outside the closed zone'],
    ['Jabal Omar, Shubaika', 'The hotel’s own car drop point, if open; otherwise an outer street'],
    ['Aziziyah, Kudai, Al Shisha, Al Naseem', 'Usually the hotel door'],
];

const LEAVING = [
    ['Makkah to Madinah', 'Mid morning, after the Fajr crowd has cleared'],
    ['Makkah to Jeddah Airport', 'Between about 8 am and 3 pm, and about 6.5 to 7 hours before an international flight'],
    ['Any ride on Friday 5 March 2027', 'Before Jumuah, or wait until after Saturday’s Fajr crowd'],
    ['Any ride on an odd night', 'Choose the day after an even night if you can'],
];

const EID_DAYS = [
    ['Monday 8 March, evening', 'Avoid car rides near the Haram; Eid announcement and Itikaf ending'],
    ['Tuesday 9 March, Eid morning', 'Avoid until late morning'],
    ['Tuesday 9 March, afternoon onward', 'Departures start; leave early for the airport'],
    ['The days after Eid', 'Airport peak; leave your hotel about 6.5 to 7 hours before an international flight'],
];

const FAQS: FaqItem[] = [
    { question: 'When are the last ten nights of Ramadan 2027?', answer: `They are expected to begin on the ${R.lastTenStart.toLowerCase()} and end with Eid al Fitr, expected on ${R.eid}, under the Umm al Qura calendar.` },
    { question: 'Can a taxi reach my hotel near the Haram in the last ten nights?', answer: 'Usually not at busy times. The central area roads are kept for people on foot. Meet your driver at a point outside the central area that he confirms.' },
    { question: 'When is the 27th night in 2027?', answer: 'It is expected to begin on Friday evening, 5 March 2027. Avoid car rides near the Haram from Friday morning until after Saturday’s Fajr.' },
    { question: 'What is the best time to travel in Makkah during the last ten nights?', answer: 'The late morning to mid afternoon, roughly 8 am to 3 pm, when the Haram is quietest.' },
    { question: 'Should I come from Madinah before the last ten nights start?', answer: 'Yes, if you can. Travel on the morning of 26 or 27 February 2027, before the 21st night.' },
    { question: 'When should I book my airport ride for after Eid?', answer: 'Before Ramadan begins. Departures from Jeddah peak after Eid, and cars fill up early.' },
    { question: 'Which is the best day to travel in the last ten nights?', answer: 'The mornings after even nights, and above all Thursday 4 March 2027 in the morning, the last easy day before Jumuah and the 27th night.' },
    { question: 'Is it a good idea to leave Makkah on Friday 5 March 2027?', answer: 'No. It combines Jumuah with the start of the 27th night. Leave on Thursday morning, or wait until late morning on Saturday.' },
    { question: 'What if my family gets separated in the crowd?', answer: 'Go to the meeting point and time you agreed before going in, such as a numbered gate. Meet first, then walk together to your driver.' },
];

const RELATED = [
    { label: 'Ramadan Umrah transport 2027', href: EVENT_PATHS.ramadan },
    { label: 'Eid ul Fitr in Makkah and Madinah', href: EVENT_PATHS.eid },
    { label: 'Roads closed near the Haram?', href: HELP_PATHS.haramRoads },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Late for your flight from Makkah?', href: HELP_PATHS.lateFlight },
    { label: 'Group arriving on different flights', href: HELP_PATHS.groupFlights },
    { label: 'Can’t find your driver?', href: HELP_PATHS.cantFindDriver },
    { label: 'Too much luggage for your taxi?', href: HELP_PATHS.luggage },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['last 10 nights Ramadan Makkah', 'last ten nights Ramadan 2027 dates', '27th night Ramadan 2027', 'Makkah taxi last ten nights', 'Laylat al Qadr Makkah transport'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function LastTenNightsPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Last 10 Nights of Ramadan in Makkah: Transport and Pickup Guide 2027" crumb="Last ten nights of Ramadan" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    The last ten nights of Ramadan are the most crowded days of the whole year at Masjid al Haram. Millions come for Taraweeh,
                    Tahajjud and the hope of Laylat al Qadr. For pilgrims, it is the most beautiful time to be in Makkah. For transport, it is
                    the hardest: the roads around the Haram are kept for people on foot, cars stop far from the hotels, and every airport and
                    intercity ride needs careful timing.
                </p>
                <ShortAnswer>
                    In 1448, the last ten nights are expected to start on the {R.lastTenStart.toLowerCase()} and run until Eid al Fitr, expected
                    on {R.eid}. During these nights, do not expect a car at a hotel door near the Haram at busy times. Book every ride ahead,
                    plan pickups in the late morning or early afternoon, and agree a meeting point outside the central area. The 27th night is
                    expected on Friday evening, 5 March 2027, after Jumuah, which is likely to make it one of the most crowded days of the season.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, working through the last ten nights every year since 2015. Dates from the
                    Umm al Qura calendar; crowd and traffic rules from the Ministry of Hajj and Umrah and Saudi news, checked in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="The Odd Nights in 1448" />
                <DataTable caption="The odd nights of Ramadan 1448" headers={['Night', 'Begins at Maghrib on (expected)']} rows={ODD_NIGHTS} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">These dates can move by a day after the official moon sighting at the start of Ramadan.</p>
            </Section>

            {/* Day by day */}
            <Section id="days">
                <SectionHeading
                    title="Day by Day: When to Travel by Car"
                    intro="A planning guide for rides to and from hotels near the Haram, based on the expected dates."
                />
                <DataTable caption="When to travel by car, day by day" headers={['Day (2027)', 'What happens', 'Car ride from a Haram area hotel']} rows={DAY_BY_DAY} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    If you have a choice, Thursday 4 March in the morning is the best day to travel before the peak, and Tuesday 9 March from
                    midday is the start of the departure rush. For the rest of the month, see our{' '}
                    <Link href={EVENT_PATHS.ramadan} className={link}>Ramadan Umrah transport guide</Link>.
                </p>
            </Section>

            {/* Nights */}
            <Section id="nights" tone="muted">
                <SectionHeading title="Night by Night: How the Crowd Moves" />
                <SubHeading>A Typical Night in the Last Ten</SubHeading>
                <DataTable caption="A typical night in the last ten" headers={['Time', 'What happens', 'Roads near the Haram']} rows={NIGHT} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    In Ramadan 2026, the Ministry of Hajj and Umrah said the Haram was busiest from 4 pm to 10 pm and from 5 am to 8 am, moderate
                    from 11 pm to 4 am, and lightest from 8 am to 3 pm. In the last ten nights, the late night hours fill up much more for Tahajjud.
                </p>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>The Odd Nights</SubHeading>
                        <p className={prose}>
                            Many worshippers seek Laylat al Qadr on the odd nights, so the 21st, 23rd, 25th, 27th and 29th nights are fuller than
                            the even nights. If you can choose, plan any car ride to or from a Haram area hotel on the day after an even night.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>The 27th Night</SubHeading>
                        <p className={prose}>
                            In 1448, the 27th night is expected to begin on Friday evening, 5 March 2027. That day starts with Jumuah crowds at
                            midday and continues into the 27th night, which many consider the most likely night of Laylat al Qadr. Avoid any car
                            pickup near the Haram from Friday morning to Saturday after Fajr. If you must travel, leave Makkah before Jumuah or after
                            Saturday’s Fajr crowd has cleared.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Itikaf</SubHeading>
                        <p className={prose}>
                            Pilgrims in Itikaf stay inside the Haram for the last ten days and leave when Eid is announced. That moment, with
                            thousands leaving at once and the Eid crowd arriving, is one of the hardest for traffic. If someone in your family is in
                            Itikaf, agree a meeting point and a time with your driver before the last ten nights begin.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>One Umrah Only</SubHeading>
                        <p className={prose}>
                            The Ministry asks pilgrims to perform Umrah only once in the last ten days and to pray in other mosques in Makkah too,
                            to ease pressure on the Haram. If you plan to put on Ihram at Masjid Aisha in Taneem for another Umrah, do it earlier in
                            the month.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Getting around */}
            <Section id="getting-around">
                <SectionHeading title="Getting Around in the Last Ten Nights" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>The Central Area Is for People on Foot</SubHeading>
                        <p className={prose}>
                            In past years, the Ministry has said that in the last ten days the roads of the central area are for passers by only,
                            with all vehicles banned at all times. Authorities run pedestrian routes, and cars parked where they block walkers are
                            towed. Motorcycles and bicycles are banned from the area too.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            For you, it means a car cannot wait at a hotel door in Ajyad, around the Clock Tower, on Ibrahim Al Khalil Road or in
                            Misfalah at busy times. Plan to meet your driver at a point he confirms outside the central area, and walk the last part.
                            Our guide to <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link> explains the rest of
                            the year.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Parking Sites and Shuttles</SubHeading>
                        <p className={prose}>
                            To keep private cars out of the centre, Makkah opens large parking sites on the edges of the city with shuttles to the
                            Haram. In 2026, five sites held more than 42,000 vehicles. Public buses and hotel shuttles also run to stations near the
                            Haram, but they fill quickly before Maghrib and Isha.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Where Your Car Can Meet You</SubHeading>
                    <DataTable caption="Where your car can meet you in the last ten nights" headers={['Your hotel', 'Where to meet your driver in the last ten nights']} rows={MEET} stickyFirstColumn />
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Walking With Luggage, Elders and Children</SubHeading>
                        <p className={prose}>
                            If you must walk from the hotel to the car, use a hotel luggage trolley or porter, and keep children close in the crowd.
                            For elders, ask the hotel for a wheelchair to the meeting point. Our driver comes to meet you on foot and helps carry the
                            bags to the car. Carrying a lot? See <Link href={HELP_PATHS.luggage} className={link}>which car fits your luggage</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Staying Further Out Is Easier</SubHeading>
                        <p className={prose}>
                            For families with elders, or anyone with airport or Madinah rides in the last ten nights, a hotel in Aziziyah, Kudai or Al
                            Shisha is much easier for transport. The trade off is a shuttle or car ride to the Haram, which in the last ten nights also
                            means walking from a drop point.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>If Your Family Gets Separated</SubHeading>
                        <p className={prose}>
                            In crowds this size, it is easy to lose each other, and phones may not connect. Before you go in, agree one fixed meeting
                            point, such as a numbered gate, and a fixed time. Give children and elders a card with the hotel name and your number. Do
                            not plan to find each other at the car; meet first, then walk together to your driver.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Travel */}
            <Section id="travel" tone="muted">
                <SectionHeading title="Arriving, Leaving and Travelling Between Cities" />
                <div className="grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Arriving in Makkah During the Last Ten Nights</SubHeading>
                        <p className={prose}>
                            Try to land at Jeddah in the morning, so you reach Makkah in the quiet hours before Asr. Put on Ihram on the plane before
                            the Miqat. On our <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah taxi</Link>,
                            your driver takes you as close as the closures allow and helps take your luggage to the hotel. If you land in the evening,
                            expect to walk the last part from outside the central area, with your bags carried for you.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Coming From Madinah for the Last Ten Nights</SubHeading>
                        <p className={prose}>
                            If you are spending the first part of Ramadan in Madinah, travel to Makkah before the last ten nights begin, ideally on
                            the morning of Friday 26 or Saturday 27 February 2027. On our{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Madinah to Makkah taxi</Link>, your driver stops at Dhul
                            Hulayfah, also called Abyar Ali, for Ihram. Arriving in Makkah on the 21st night itself means arriving into the full
                            closures.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Spending the Last Ten Nights in Madinah Instead</SubHeading>
                        <p className={prose}>
                            Some families stay in Madinah for the last ten nights. Masjid an Nabawi also fills for Taraweeh and Tahajjud, and streets
                            in the Central Area inside King Faisal Road close to cars around prayer times. The same rules apply: book pickups between
                            about 8 am and 3 pm, and meet your driver at the hotel’s side or vehicle entrance. If you go to Makkah for Eid, travel on
                            the morning of Monday 8 March at the latest.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Leaving Makkah During the Last Ten Nights</SubHeading>
                        <DataTable caption="Best time to leave a Haram area hotel" headers={['Your plan', 'Best time to leave a Haram area hotel']} rows={LEAVING} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Book the airport run on our <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah
                            Airport</Link> page, and read <Link href={HELP_PATHS.lateFlight} className={link}>late for your flight from Makkah</Link>{' '}
                            for the time you really need.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Eid Night and the Days After</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            Eid al Fitr is expected on {R.eid}, with the moon expected to be announced on the evening of Monday 8 March. That
                            evening, Itikaf ends, the Eid crowd arrives, and the roads around the Haram are at their fullest. On Eid morning, the Eid
                            prayer fills the area from before sunrise.
                        </p>
                        <p className={`mb-4 ${prose}`}>
                            After Eid, departures from Jeddah peak. In past years, Jeddah Airport asked passengers to arrive at least four hours, and
                            not more than six hours, before departure because of the outflow after Ramadan. Book your airport ride for the days after
                            Eid before Ramadan even begins. Our <Link href={EVENT_PATHS.eid} className={link}>Eid ul Fitr transport guide</Link> has
                            the details.
                        </p>
                        <DataTable caption="Transport advice around Eid" headers={['Day', 'Transport advice']} rows={EID_DAYS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading
                    title="Fixed Fares in the Last Ten Nights"
                    intro="The same fares as any other day of the year. One price for the whole car, one way."
                />
                <FareTable
                    caption="Fixed fares per car in the last ten nights"
                    headers={['Car', 'Passengers', 'Madinah to Makkah', 'Jeddah Airport to Makkah hotel', 'Makkah hotel to Jeddah Airport']}
                    rows={fareRows(['mad-mak', 'jed-mak', 'mak-jed'])}
                />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.</p>
                <CtaBox href={WHATSAPP} button="Book my rides">
                    Coming for the last ten nights? Book every ride now on WhatsApp, including your airport ride after Eid.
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
                title="Book Your Last Ten Nights Rides"
                text={`Send your plan on WhatsApp or call ${BUSINESS_PHONE.display}. Fixed fares, pickup times planned around the prayers, and payment only after each ride.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
