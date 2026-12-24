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

const PATH = EVENT_PATHS.ramadan;
const TITLE = 'Ramadan Umrah Transport 2027 | Makkah and Madinah Taxi';
const DESCRIPTION = `Ramadan 2027 Umrah transport: expected dates, best travel hours, Haram road closures and fixed taxi fares from SAR ${rateFare('jed-mak', 'camry')}. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Ramadan Umrah transport. People: , arriving: , Makkah hotel and dates: , Madinah hotel and dates: , departing: ');
const MESSAGE = 'Ramadan Umrah. (Number) people, (number) bags. Arriving Jeddah (date, time, flight). Makkah hotel (name, dates). Madinah hotel (name, dates). Departing from (airport) on (date, time). Please quote all rides.';

const s = (id: string) => rateFare(id, 'staria');
const PLAN_A = s('jed-mak') + s('mak-jed');
const PLAN_B = s('jed-mak') + s('mak-mad') + s('mad-ziyarat') + s('mad-madair');
const PLAN_C = s('madair-mad') + s('mad-ziyarat') + s('mad-mak') + s('mak-jed');
const comma = (n: number) => n.toLocaleString('en-US');

const TOC = [
    { id: 'roads', label: 'Roads and crowds' },
    { id: 'planning', label: 'Planning your rides' },
    { id: 'areas', label: 'Area by area' },
    { id: 'eid', label: 'Eid and the trip home' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const AT_A_GLANCE = [
    ['First Taraweeh', R.firstTaraweeh],
    ['1 Ramadan', R.firstDay],
    ['Last ten nights begin', R.lastTenStart],
    ['Laylat al Qadr, most likely the 27th night', 'Night before Saturday 6 March 2027'],
    ['Last day of Ramadan', R.lastDay],
    ['Eid al Fitr, 1 Shawwal', R.eid],
];

const CROWDS = [
    ['5 am to 8 am', 'Busiest'],
    ['8 am to 3 pm', 'Lightest'],
    ['4 pm to 10 pm', 'Busiest'],
    ['11 pm to 4 am', 'Moderate'],
];

const BEST_TIMES = [
    ['Jeddah Airport to Makkah', 'Arrive in the morning or early afternoon', 'Reaching Makkah between Asr and Taraweeh'],
    ['Makkah hotel to Madinah', 'Leave after Fajr crowds clear, mid morning', 'Leaving close to Maghrib, so you do not break the fast on the road unprepared'],
    ['Madinah hotel to Makkah', 'Leave mid morning, stop at Dhul Hulayfah for Ihram', 'Arriving in Makkah in the last ten nights after Isha'],
    ['Makkah hotel to Jeddah Airport', 'Between Dhuhr and Asr', 'From Asr to late night, and Fridays at midday'],
    ['Hotel pickup near the Haram', '8 am to 3 pm', '4 pm to 10 pm'],
];

const PLANS = [
    ['10 days, Makkah only', `Jeddah Airport to Makkah (SAR ${s('jed-mak')}), Makkah to Jeddah Airport (SAR ${s('mak-jed')})`, `SAR ${comma(PLAN_A)}`, `SAR ${PLAN_A / 5}`],
    ['15 days, Makkah first then Madinah', `Jeddah Airport to Makkah (${s('jed-mak')}), Makkah to Madinah (${s('mak-mad')}), Madinah Ziyarat (${s('mad-ziyarat')}), Madinah hotel to Madinah Airport (${s('mad-madair')})`, `SAR ${comma(PLAN_B)}`, `SAR ${PLAN_B / 5}`],
    ['Full month, Madinah first then Makkah for the last ten nights', `Madinah Airport to hotel (${s('madair-mad')}), Madinah Ziyarat (${s('mad-ziyarat')}), Madinah to Makkah (${s('mad-mak')}), Makkah to Jeddah Airport (${s('mak-jed')})`, `SAR ${comma(PLAN_C)}`, `SAR ${PLAN_C / 5}`],
];

const STAGES = [
    ['First days', 'Arrival rush at Jeddah and Madinah; book airport pickups early'],
    ['Middle of the month', 'Best time for Umrah and for Makkah to Madinah trips'],
    ['Last ten nights', 'Central area for pedestrians; meet your car outside the centre'],
    ['Eid al Fitr', 'Departure peak; leave very early for the airport'],
];

const FAQS: FaqItem[] = [
    { question: 'When does Ramadan 2027 start in Saudi Arabia?', answer: `Ramadan 1448 is expected to begin on ${R.firstDay} under the Umm al Qura calendar, with Eid al Fitr expected on ${R.eid}. The dates can move by a day after the moon sighting.` },
    { question: 'Are Umrah taxi fares higher in Ramadan?', answer: 'Street prices can rise. Ahsas Cab fares stay the same all year, from our published rate list.' },
    { question: 'What is the best time of day to travel in Makkah during Ramadan?', answer: 'Between about 8 am and 3 pm, the quietest hours at the Haram. The busiest are 5 am to 8 am and 4 pm to 10 pm.' },
    { question: 'Can a taxi reach my hotel near the Haram in the last ten nights?', answer: 'Often not at busy times. The central area roads are kept for people on foot. Meet your car outside the central area or at a time your driver confirms.' },
    { question: 'Should I travel from Makkah to Madinah during Ramadan?', answer: 'Yes, but leave in the mid morning so you arrive before Iftar, or tell your driver if you want to stop to break the fast on the road.' },
    { question: 'How early should I book Ramadan transport?', answer: 'As soon as your flights are fixed. There is no deposit and cancellation is free, so early booking has no risk.' },
    { question: 'Is it better to go to Madinah first or Makkah first in Ramadan?', answer: 'Some families go to Madinah first and spend the last ten nights in Makkah. If you do, travel from Madinah to Makkah in the morning, a day or two before the last ten nights begin.' },
    { question: 'Is Eid morning a good time to leave Makkah?', answer: 'No. The Eid prayer fills the Haram area from before sunrise. Plan your ride for late morning or later, or leave the night before for an early flight.' },
    { question: 'How much does Ramadan Umrah transport cost for a family?', answer: `For a family of five in a Staria, a 15 day trip with Makkah, Madinah and Ziyarat costs SAR ${comma(PLAN_B)} in total, about SAR ${PLAN_B / 5} each.` },
];

const RELATED = [
    { label: 'Last 10 nights of Ramadan in Makkah', href: EVENT_PATHS.lastTenNights },
    { label: 'Eid ul Fitr in Makkah and Madinah', href: EVENT_PATHS.eid },
    { label: 'Ramadan transport service', href: '/services/ramadan-transport' },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Roads closed near the Haram?', href: HELP_PATHS.haramRoads },
    { label: 'Late for your flight from Makkah?', href: HELP_PATHS.lateFlight },
    { label: 'Nusuk transport booking problem?', href: HELP_PATHS.nusuk },
    { label: 'Group arriving on different flights', href: HELP_PATHS.groupFlights },
    { label: 'Cancel or change your Umrah taxi', href: HELP_PATHS.cancelChange },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Ramadan Umrah transport 2027', 'Ramadan taxi Makkah', 'Ramadan 1448 dates Saudi', 'Umrah in Ramadan transport', 'Makkah Madinah taxi Ramadan'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function RamadanEventPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Ramadan Umrah Transport 2027: Taxi Guide for Makkah and Madinah" crumb="Ramadan Umrah transport" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    Umrah in Ramadan is the dream of many families, and it is also the busiest time of the year on every road between Jeddah,
                    Makkah and Madinah. The airport fills, hotels near the Haram sell out, roads close for hours around Taraweeh, and in the
                    last ten nights the area around the Grand Mosque is for people on foot only. Good transport planning is what turns a
                    stressful Ramadan trip into a calm one.
                </p>
                <ShortAnswer>
                    Ramadan 1448 is expected to begin on {R.firstDay}, with Eid al Fitr expected on {R.eid}, subject to the moon sighting.
                    Book your airport and Makkah to Madinah rides as soon as your flights are fixed. Plan pickups in the quieter hours, between
                    about 8 am and 3 pm, and avoid the busiest windows from 4 pm to 10 pm and 5 am to 8 am. With Ahsas Cab, the fares stay the
                    same in Ramadan as the rest of the year, and you pay after the ride.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims through every Ramadan since 2015. Dates checked against
                    the Umm al Qura calendar and crowd guidance against the Ministry of Hajj and Umrah and Saudi news in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Ramadan 1448 at a Glance" />
                <DataTable caption="Ramadan 1448 expected dates" headers={['Event', 'Expected date (Umm al Qura)']} rows={AT_A_GLANCE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">
                    All dates are expected and can move by a day after the official moon sighting in Saudi Arabia.
                </p>
            </Section>

            {/* Roads */}
            <Section id="roads">
                <SectionHeading title="What Ramadan Does to Roads and Crowds" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>The Daily Rhythm Changes</SubHeading>
                        <p className={prose}>
                            In Ramadan, Makkah wakes up at night. Suhoor is eaten before Fajr, many people rest during the day, and the city fills
                            from Asr through Iftar, Isha and Taraweeh until late. In the last ten nights, Tahajjud prayers add another peak after
                            midnight.
                        </p>
                        <p className={`mt-3 mb-4 ${prose}`}>During Ramadan 2026, the Ministry of Hajj and Umrah shared crowd patterns at the Grand Mosque:</p>
                        <DataTable caption="Crowd level at the Haram by time of day" headers={['Time of day', 'Crowd level at the Haram']} rows={CROWDS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            These hours shape the roads too. Hotel pickups near the Haram are easiest in the late morning and early afternoon, and
                            hardest from Asr until late at night.
                        </p>
                    </div>
                    <div className="space-y-5">
                        <Card>
                            <SubHeading>Roads Close Around the Haram</SubHeading>
                            <p className={prose}>
                                Authorities run pedestrian only routes in the central area, and cars are kept out for long periods around prayer
                                times. In the last ten nights, the central area roads have been reserved for people on foot. Large parking sites on
                                the edges of the city, more than 42,000 spaces in 2026, take private cars and buses, with shuttles into the centre.
                                Our guide to <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link> explains how
                                hotel pickups work.
                            </p>
                        </Card>
                        <Card>
                            <SubHeading>The Last Ten Nights</SubHeading>
                            <p className={prose}>
                                This is the peak of the whole year. Prayer spaces fill early for Maghrib, Isha, Taraweeh and Tahajjud. The Ministry
                                has asked pilgrims to perform Umrah only once in this period and to pray in other mosques across Makkah to ease
                                pressure on the Haram. For transport, it means: no car pickups at hotels inside the central area at busy times,
                                longer walks, and booking every ride well ahead. See our full{' '}
                                <Link href={EVENT_PATHS.lastTenNights} className={link}>last 10 nights of Ramadan transport guide</Link>.
                            </p>
                            <p className={`mt-3 ${prose}`}>
                                If someone in your family plans Itikaf in the Haram for the last ten nights, book their ride out early too. After
                                Itikaf ends with the Eid moon, the roads around the Haram are at their fullest, and a booked car at a fixed time and
                                meeting point saves a long search.
                            </p>
                        </Card>
                        <Card>
                            <SubHeading>The Airport</SubHeading>
                            <p className={prose}>
                                Ramadan brings extra Umrah flights to Jeddah and Madinah. After Ramadan, departures peak, and in past years Jeddah
                                Airport has asked passengers to arrive at least four hours before departure because of the outflow of pilgrims after
                                the holy month.
                            </p>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* Planning */}
            <Section id="planning" tone="muted">
                <SectionHeading title="Planning Your Rides in Ramadan" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Book Early</SubHeading>
                        <p className={prose}>
                            In Ramadan, many more families want vans on the same days. Book every leg as soon as your flights are fixed. With
                            Ahsas Cab you pay nothing until the ride and{' '}
                            <Link href={HELP_PATHS.cancelChange} className={link}>cancellation is free</Link>, so booking early costs you nothing.
                            On an Umrah visa, your rides also need to be linked in Nusuk; see{' '}
                            <Link href={HELP_PATHS.nusuk} className={link}>Nusuk transport booking problems</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Breaking Your Fast on the Road</SubHeading>
                        <p className={prose}>
                            If your drive crosses Maghrib, tell your driver. Bring dates and water in a small bag at your feet. On the{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah highway</Link>, your driver can stop at a
                            service station at Iftar time so you can break the fast and pray Maghrib.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Arriving in Ihram</SubHeading>
                        <p className={prose}>
                            Coming from Jeddah for Umrah, put on Ihram on the plane before the Miqat. If you land in the afternoon, you may reach
                            Makkah near Iftar, when the Haram is at its busiest. Our driver on the{' '}
                            <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah taxi</Link> drops you as near
                            as the roads allow and takes your luggage to the hotel, so you can go straight to Umrah. In the last ten nights, plan to
                            walk the final part from outside the central area.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>One Umrah, Many Prayers</SubHeading>
                        <p className={prose}>
                            The Ministry asks pilgrims to perform Umrah only once in the last ten days. Plan your Umrah for the first or middle part
                            of Ramadan if you want an easier Tawaf, and keep the last ten nights for prayer.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Best Times for Each Ride</SubHeading>
                    <DataTable caption="Best times for each ride in Ramadan" headers={['Ride', 'Best time in Ramadan', 'Avoid']} rows={BEST_TIMES} stickyFirstColumn />
                </div>
                <div className="mt-10">
                    <SubHeading>Sample Ramadan Transport Plans for a Family of Five</SubHeading>
                    <p className={`mb-4 ${prose}`}>
                        All rides in a <Link href="/fleet/hyundai-staria" className={link}>Hyundai Staria</Link> or{' '}
                        <Link href="/fleet/hyundai-starex" className={link}>Starex</Link>, fixed fares per van.
                    </p>
                    <DataTable caption="Sample Ramadan transport plans for a family of five" headers={['Plan', 'Rides', 'Total', 'Each person']} rows={PLANS} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        Some families choose the third plan so they spend the last ten nights in Makkah. If you do, book the Madinah to Makkah
                        ride for a morning before the last ten nights begin, around 26 or 27 February 2027, to avoid arriving into the full
                        closures. Our <Link href="/services/ramadan-transport" className={link}>Ramadan transport service</Link> can book every leg
                        in one message.
                    </p>
                </div>
            </Section>

            {/* Areas */}
            <Section id="areas">
                <SectionHeading title="Ramadan in Makkah and Madinah, Area by Area" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Makkah Hotels Near the Haram</SubHeading>
                        <p className={prose}>
                            In Ajyad, around the Clock Tower, on Ibrahim Al Khalil Road and in Misfalah, Ramadan closures are longest. Cars often
                            cannot reach hotel doors from Asr until late night, and in the last ten nights not at all at busy times. Book pickups
                            between about 8 am and 3 pm, and ask your hotel which vehicle entrance is open. Read our guide to{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Makkah Hotels Further Out</SubHeading>
                        <p className={prose}>
                            In Aziziyah, Kudai, Al Shisha and Al Naseem, cars usually reach the door even in Ramadan. Many hotels here run shuttles
                            to the Haram, but shuttles also pause around prayers and fill quickly at Iftar and Taraweeh. These areas are a smart
                            choice for families who want easy airport and Madinah pickups.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Masjid Aisha in Taneem</SubHeading>
                        <p className={prose}>
                            Many pilgrims who stay in Makkah go to Masjid Aisha in Taneem to put on Ihram for another Umrah. In the last ten days,
                            the Ministry asks pilgrims to perform Umrah only once, so plan any extra Umrah for earlier in the month. A{' '}
                            <Link href="/fleet/toyota-camry" className={link}>Toyota Camry</Link> by the hour starts from SAR{' '}
                            {rateFare('hourly', 'camry')}.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Madinah Central Area</SubHeading>
                        <p className={prose}>
                            Around Masjid an Nabawi, inside King Faisal Road, the streets fill for Taraweeh and Tahajjud. Arrive in Madinah in the
                            late morning or early afternoon, and plan <Link href="/services/ziyarat-tours" className={link}>Ziyarat to Quba, Uhud and
                            Qiblatain</Link> in the quieter morning hours.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Dhul Hulayfah, the Miqat on the Way From Madinah</SubHeading>
                        <p className={prose}>
                            Going from Madinah to Makkah for Umrah, your driver stops at Dhul Hulayfah, also called Abyar Ali, so you can put on
                            Ihram. In Ramadan the mosque is busy around prayer times, so allow extra time for the stop.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Eid */}
            <Section id="eid" tone="muted">
                <SectionHeading title="Eid and the Trip Home" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div className="space-y-4">
                        <p className={prose}>
                            Right after Ramadan and Eid, departures from Jeddah peak. In past years, Jeddah Airport has asked passengers to arrive
                            at least four hours, and not more than six hours, before their flight because of the post Ramadan outflow. Leave your
                            Makkah hotel 4 to 5 hours before an international flight, keep to the 5 hour end in this peak, and book that ride
                            before Ramadan even begins. More on timing in{' '}
                            <Link href={HELP_PATHS.lateFlight} className={link}>late for your flight from Makkah</Link>.
                        </p>
                        <p className={prose}>
                            Eid morning itself is not a good time to travel from a hotel near the Haram. The Eid prayer fills the Haram and its
                            surroundings from before sunrise, and the roads clear only some hours later. If your flight is on Eid day, plan the
                            airport ride for late morning or after, or leave the night before if your flight is early. Our{' '}
                            <Link href={EVENT_PATHS.eid} className={link}>Eid ul Fitr transport guide</Link> covers it hour by hour.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Transport Tips by Ramadan Stage</SubHeading>
                        <DataTable caption="Transport tips by Ramadan stage" headers={['Ramadan stage', 'Transport tip']} rows={STAGES} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading
                    title="Ramadan Fares: The Same as the Rest of the Year"
                    intro="Street prices often rise in busy seasons. Our fixed fares do not. One price for the whole car, one way."
                />
                <FareTable
                    caption="Ramadan fixed fares per car"
                    headers={['Car', 'Passengers', 'Jeddah Airport to Makkah hotel', 'Makkah to Madinah', 'Makkah hotel to Jeddah Airport', 'Madinah Ziyarat']}
                    rows={fareRows(['jed-mak', 'mak-mad', 'mak-jed', 'mad-ziyarat'])}
                />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.</p>
                <CtaBox href={WHATSAPP} button="Lock in my rides">
                    Coming for Ramadan? Send your flights, hotels and group size on WhatsApp and lock in every ride now.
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
                title="Book Your Ramadan Rides Now"
                text={`Send your Ramadan plan on WhatsApp or call ${BUSINESS_PHONE.display}. Fixed fares for every ride in under 5 minutes, and payment only after each ride.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
