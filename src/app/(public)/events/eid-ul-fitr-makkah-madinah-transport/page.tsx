import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';
import { EVENT_PATHS, RAMADAN_1448 as R } from '@/data/events-content';

const PATH = EVENT_PATHS.eid;
const TITLE = 'Eid ul Fitr 2027 Makkah and Madinah | Transport Guide';
const DESCRIPTION = `Eid ul Fitr 2027 in Makkah and Madinah: expected date, Eid prayer crowds, when to leave for the airport and fixed taxi fares. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Eid ul Fitr transport. Hotel: , to airport or city: , date: , flight time: , people: , bags: ');
const MESSAGE = 'After Eid. (Hotel), (Makkah or Madinah) to (airport), (date), flight (number) at (time). (Number) people, (number) bags, (number) Zamzam. If Eid moves by a day, please keep the same flight time.';

const TOC = [
    { id: 'eid-days', label: 'Eid night and morning' },
    { id: 'going-home', label: 'Going home' },
    { id: 'staying', label: 'Staying for Eid' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const AT_A_GLANCE = [
    ['Last day of Ramadan', R.lastDay, 'Morning rides only near the Haram'],
    ['Eid moon announcement', 'Evening of Monday 8 March', 'Avoid rides near the Haram'],
    ['Eid prayer', 'Shortly after sunrise, Tuesday 9 March', 'Avoid rides until late morning'],
    ['Eid day, afternoon', 'Tuesday 9 March', 'Departures and family visits begin'],
    ['Days after Eid', 'From Wednesday 10 March', 'Airport peak; leave very early'],
];

const WHEN = [
    ['Eid night', 'Full, very slow', 'Normal to busy'],
    ['Eid morning to late morning', 'Full', 'Quiet early, busier from midday'],
    ['Eid afternoon', 'Easing', 'Busy, departures begin'],
    ['Days 2 to 4 of Eid', 'Busy around prayers', 'Very busy, airport peak'],
    ['About a week after Eid', 'Back to normal Umrah season', 'Easing'],
];

const LEAVE = [
    ['Jeddah Airport, international, from a Makkah hotel', 'About 5.5 to 6 hours before the flight, and about 6.5 to 7 hours in the days after Eid'],
    ['Jeddah Airport, from a Madinah hotel by road', '8 to 9 hours before the flight'],
    ['Madinah Airport, international, from the Central Area', 'About 4 hours before the flight, earlier in the days after Eid'],
];

const EID_FLIGHTS = [
    ['Tue 9 Mar, 02:00 (Eid night)', 'Meet your driver outside the central area around 20:00 on Mon 8 Mar, or leave before Maghrib and accept a long wait at the airport', 'Leave about 20:00 to 21:00 on Mon 8 Mar'],
    ['Tue 9 Mar, 10:00 (Eid morning)', 'Hard. Leave around 03:00, before the Eid crowd peaks, or move to a later flight', 'Leave around 04:00 to 05:00'],
    ['Tue 9 Mar, 18:00 (Eid evening)', 'Leave around midday, after the Eid crowd clears', 'Leave around 12:00'],
    ['Wed 10 Mar or later', 'Leave about 6.5 to 7 hours before, between prayers', 'Leave about 4 to 5 hours before'],
];

const PLAN = [
    ['Eid prayer in Makkah, hotel near the Haram', 'Walk; no car'],
    ['Eid prayer in Makkah, hotel further out', 'Car in the early hours, walk the last part; return after the crowd thins'],
    ['Makkah Ziyarat', 'Morning of day 2 or 3 of Eid'],
    ['Makkah to Madinah', 'Morning of day 2 or 3 of Eid'],
    ['Madinah Ziyarat', 'Morning of day 2 or 3 of Eid'],
    ['Airport', 'From Makkah, about 6.5 to 7 hours before an international flight; never on Eid morning unless the flight forces it'],
];

const FAQS: FaqItem[] = [
    { question: 'When is Eid al Fitr 2027 in Saudi Arabia?', answer: `Eid al Fitr 1448 is expected on ${R.eid} under the Umm al Qura calendar. The moon is expected to be announced on the evening of Monday 8 March, and the date can move by a day.` },
    { question: 'Can I take a taxi to the Haram for the Eid prayer?', answer: 'Not to the door. Cars cannot reach the area on Eid morning. From hotels near the Haram, walk; from further out, a car can take you towards the centre in the early hours, and you walk the rest.' },
    { question: 'When should I leave Makkah for my flight after Eid?', answer: 'Leave your hotel about 5.5 to 6 hours before an international flight from Jeddah, and about 6.5 to 7 hours in the days after Eid. Avoid Eid morning, and book the ride before Ramadan begins.' },
    { question: 'Are taxi fares higher at Eid?', answer: 'Street prices can rise. Ahsas Cab fares stay the same all year.' },
    { question: 'Is it a good idea to travel from Makkah to Madinah on Eid day?', answer: 'No. Travel on the morning of day 2 or 3 of Eid, and allow about 5 hours for the drive.' },
    { question: 'What if Eid moves by a day and my ride is booked?', answer: 'Your ride stays on the date and time you booked. If you want it moved because of the new Eid date, message us and we change it at no charge.' },
    { question: 'My flight from Jeddah is on Eid morning. When should I leave Makkah?', answer: 'It is the hardest slot of the season. From a hotel near the Haram, leave around 03:00, before the Eid crowd peaks, or move to a later flight if you can. From Aziziyah, Kudai or Al Shisha, leave around 04:00 to 05:00.' },
    { question: 'Do you drive on Eid day?', answer: 'Yes. Our WhatsApp is answered 24/7, and rides on Eid are planned around the Eid prayer and road closures. Book early, because Eid days fill up.' },
    { question: 'When should I land if I want to pray Eid in Makkah?', answer: 'By the morning of Monday 8 March 2027 if you can, so you reach your hotel before the Eid night crowd.' },
];

const RELATED = [
    { label: 'Ramadan Umrah transport 2027', href: EVENT_PATHS.ramadan },
    { label: 'Last 10 nights of Ramadan in Makkah', href: EVENT_PATHS.lastTenNights },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Late for your flight from Makkah?', href: HELP_PATHS.lateFlight },
    { label: 'Cancel or change your Umrah taxi', href: HELP_PATHS.cancelChange },
    { label: 'Too much luggage for your taxi?', href: HELP_PATHS.luggage },
    { label: 'Group arriving on different flights', href: HELP_PATHS.groupFlights },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Roads closed near the Haram?', href: HELP_PATHS.haramRoads },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Eid ul Fitr 2027 Makkah', 'Eid al Fitr 2027 Saudi date', 'Eid prayer Masjid al Haram transport', 'taxi after Eid Jeddah Airport', 'Eid Madinah transport'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function EidEventPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Eid ul Fitr 2027 in Makkah and Madinah: Transport and Airport Guide" crumb="Eid ul Fitr transport" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    Praying Eid ul Fitr at Masjid al Haram or Masjid an Nabawi is a memory families keep for life. But the hours around Eid are
                    also when transport is hardest: the Eid moon is announced late at night, Itikaf ends, the Haram fills before Fajr for the
                    Eid prayer, and in the days after, the airports see some of their busiest departures of the year. A little planning makes
                    the difference.
                </p>
                <ShortAnswer>
                    Eid al Fitr 1448 is expected on {R.eid}, with the moon expected to be announced on the evening of Monday 8 March. The date
                    can move by a day: in 2026, the crescent was not seen on the expected evening and Eid came a day later. Do not plan car rides
                    near the Haram on Eid night or Eid morning. For flights home, leave your Makkah hotel about 5.5 to 6 hours before an international
                    departure, or about 6.5 to 7 hours in the days after Eid, and book that ride before Ramadan begins. With Ahsas Cab, the fares stay the
                    same at Eid, and you pay after the ride.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims through every Eid since 2015. Dates from the Umm al Qura
                    calendar; airport and crowd facts from Saudi sources, checked in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Eid 1448 at a Glance" />
                <DataTable caption="Eid 1448 at a glance" headers={['Moment', 'Expected (Umm al Qura)', 'Transport advice']} rows={AT_A_GLANCE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">If the moon is not seen on Monday evening, every row moves forward by one day.</p>
            </Section>

            {/* Eid days */}
            <Section id="eid-days">
                <SectionHeading title="Eid Night, Eid Morning and the Days After" />
                <div className="grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Eid Night</SubHeading>
                        <p className={prose}>
                            The Shawwal moon is announced after Maghrib on the 29th day of Ramadan. In 1448, that is expected on Monday 8 March 2027.
                            If the moon is seen, Eid is the next day; if not, Ramadan completes 30 days and Eid moves a day. That evening, pilgrims in
                            Itikaf leave the Haram, families arrive for the Eid prayer, and shops stay busy late into the night. Roads around the Haram
                            are at their fullest.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Because the announcement comes so late, do not book an intercity ride or an airport transfer for Eid night itself. If your
                            plans depend on the Eid date, agree a flexible time with us and confirm the moment the moon is announced. Changing it costs
                            nothing, as our guide to <Link href={HELP_PATHS.cancelChange} className={link}>changing your Umrah taxi</Link> explains.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Eid Morning</SubHeading>
                        <p className={prose}>
                            Worshippers gather inside and outside Masjid al Haram even before Fajr to secure a place for the Eid prayer, which is held
                            shortly after sunrise. In 2025, the Eid prayer in Makkah began at about 6:30 am. The Haram, its courtyards and the streets
                            around it are full from before Fajr until well after the prayer ends. The same happens around Masjid an Nabawi in Madinah.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>The Days After Eid</SubHeading>
                        <p className={prose}>
                            Eid is a holiday across Saudi Arabia. Some residents travel to Makkah and Madinah to spend it in the holy cities, while
                            large numbers of Umrah pilgrims start going home. This means busy roads on the Jeddah to Makkah and Makkah to Madinah
                            highways, full hotels, and long queues at Jeddah and Madinah airports.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Roads and Airports Around Eid</SubHeading>
                    <DataTable caption="Roads and airports around Eid" headers={['When', 'Roads near the Haram', 'Highways and airports']} rows={WHEN} stickyFirstColumn />
                    <p className="mt-3 text-sm text-slate-500">A planning guide based on how Eid usually runs, not an official schedule.</p>
                </div>
            </Section>

            {/* Going home */}
            <Section id="going-home" tone="muted">
                <SectionHeading title="Going Home After Eid" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>The Airport Peak</SubHeading>
                        <p className={prose}>
                            The days after Ramadan and Eid are among the busiest for departures from Jeddah. In past years, Jeddah Airport asked
                            passengers, including Umrah pilgrims and those on charter flights, to arrive no less than four hours and no more than six
                            hours before departure, because of the outflow after Ramadan. Some airlines also open international check in only 4 hours
                            before take off.
                        </p>
                        <div className="mt-6">
                            <SubHeading>When to Leave Your Hotel</SubHeading>
                            <DataTable caption="When to leave your hotel after Eid" headers={['Your departure', 'Leave your hotel']} rows={LEAVE} stickyFirstColumn />
                            <p className={`mt-4 ${prose}`}>
                                On Eid morning itself, wait until the Eid crowd has cleared, usually late morning, unless your flight is so early that
                                you must leave the night before. Book the ride on our{' '}
                                <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport</Link> page.
                            </p>
                        </div>
                    </div>
                    <div className="space-y-5">
                        <Card>
                            <SubHeading>Book Before Ramadan Starts</SubHeading>
                            <p className={prose}>
                                Airport rides for the days after Eid fill up quickly. Book it as soon as your return flight is fixed. With Ahsas Cab
                                there is no deposit and free cancellation, so there is no risk in booking early.
                            </p>
                        </Card>
                        <Card>
                            <SubHeading>The Haramain Train After Eid</SubHeading>
                            <p className={prose}>
                                The train from Makkah station in Al Rusayfah reaches the airport station in about 45 minutes, but seats can sell out
                                after Eid and you still need a ride to the station. For families with luggage and Zamzam, a car door to door is often
                                easier on these days.
                            </p>
                        </Card>
                        <Card>
                            <SubHeading>Pack for the Airport Rules</SubHeading>
                            <p className={prose}>
                                Repack before your ride: Jeddah Airport does not accept bags tied with rope, wrapped in cloth or round in shape, and
                                Zamzam must be checked in separately, not inside your suitcase. See{' '}
                                <Link href={HELP_PATHS.luggage} className={link}>too much luggage for your taxi</Link> and{' '}
                                <Link href={HELP_PATHS.lateFlight} className={link}>late for your flight from Makkah</Link>.
                            </p>
                        </Card>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>Flights on Eid Night or Eid Day: When to Leave</SubHeading>
                    <p className={`mb-4 ${prose}`}>For an international flight from Jeddah, by where your Makkah hotel is. Based on the expected Eid date.</p>
                    <DataTable caption="When to leave for flights on Eid night or Eid day" headers={['Your flight', 'Hotel near the Haram', 'Hotel in Aziziyah, Kudai or Al Shisha']} rows={EID_FLIGHTS} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        If you have not booked flights yet, avoid Eid morning departures from Jeddah. Flights from the afternoon of Eid day onward
                        are much easier to reach. Hotels near the Haram are hardest at Eid; our guide to{' '}
                        <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link> explains why.
                    </p>
                </div>
            </Section>

            {/* Staying */}
            <Section id="staying">
                <SectionHeading title="Staying in Makkah or Madinah for Eid" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Eid Prayer at Masjid al Haram</SubHeading>
                        <p className={prose}>
                            If your hotel is near the Haram, walk. No car can reach the area on Eid morning. Leave your room before Fajr if you want a
                            place inside or in the courtyards, take water, and agree a family meeting point, such as a numbered gate, for after the
                            prayer. If your hotel is in Aziziyah, Kudai or Al Shisha, a car can take you towards the centre in the early hours, but you
                            will walk the last part, and the ride back must wait until the crowd thins.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Eid Prayer at Masjid an Nabawi</SubHeading>
                        <p className={prose}>
                            In Madinah, the Central Area inside King Faisal Road fills before Fajr too. Hotels close to the mosque make the Eid prayer
                            easy on foot. Plan any Ziyarat or ride out of the city for the afternoon or the following days.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Ziyarat and Day Trips During Eid</SubHeading>
                        <p className={prose}>
                            The days of Eid are a good time for Ziyarat once the first morning has passed. In Makkah, visit Jabal al Nour, Jabal
                            Thawr, Arafat, Muzdalifah and Mina by the hour, from SAR {rateFare('hourly', 'camry')} an hour. In Madinah, Ziyarat to
                            Masjid Quba, Mount Uhud and Masjid al Qiblatain costs from SAR {rateFare('mad-ziyarat', 'camry')} for the whole car. See
                            our <Link href="/services/ziyarat-tours" className={link}>Ziyarat tours</Link>. Go in the morning of day 2 or 3, when
                            roads are calmer than on Eid day.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Moving Between Makkah and Madinah After Eid</SubHeading>
                        <p className={prose}>
                            If you spent Eid in Makkah and are going on to Madinah, travel on day 2 or 3 of Eid in the morning, not on Eid day itself.
                            The highway is busier than normal with families travelling for the holiday, so allow 5 hours instead of 4. Book it on our{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link> page.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Flying In for Eid</SubHeading>
                        <p className={prose}>
                            Some families fly to Makkah only for the end of Ramadan and Eid. If you do, try to land at Jeddah by the morning of Monday
                            8 March 2027, so you reach your hotel before the Eid night crowd. Landing on Eid night or Eid morning means your driver on
                            the <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah taxi</Link> can take you only
                            as close as the closures allow, and you walk the last part with your bags carried for you. The days before Eid are covered
                            in our <Link href={EVENT_PATHS.lastTenNights} className={link}>last 10 nights of Ramadan guide</Link>.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Your Eid Plan at a Glance</SubHeading>
                    <DataTable caption="Your Eid plan at a glance" headers={['Plan', 'Best time']} rows={PLAN} stickyFirstColumn />
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Eid Fares: The Same as Every Day"
                    intro="One price for the whole car, one way, from our published rate list. No Eid surcharge."
                />
                <FareTable
                    caption="Eid fixed fares per car"
                    headers={['Car', 'Passengers', 'Makkah hotel to Jeddah Airport', 'Makkah to Madinah', 'Madinah hotel to Madinah Airport', 'Madinah hotel to Jeddah Airport']}
                    rows={fareRows(['mak-jed', 'mak-mad', 'mad-madair', 'mad-jed'])}
                />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.</p>
                <CtaBox href={WHATSAPP} button="Book before the rush">
                    Flying home after Eid? Book your airport ride now on WhatsApp, before the Eid rush.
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
                title="Book Your Eid Rides Now"
                text={`Send your Eid plans on WhatsApp or call ${BUSINESS_PHONE.display}. Fixed fares, no Eid surcharge, and payment only after each ride.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
