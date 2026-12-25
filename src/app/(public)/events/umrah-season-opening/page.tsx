import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';
import { EVENT_PATHS, SEASON_LAST_UPDATED, UMRAH_1448 as U } from '@/data/events-content';

const PATH = EVENT_PATHS.seasonOpening;
const TITLE = 'Umrah Season Opening 2027 | New Season Dates and Taxi';
const DESCRIPTION = `Umrah season 1448 dates: last visa 9 March, last entry 23 March, exit 7 April 2027. Next season and airport taxi fares. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, new Umrah season booking. Flight number and landing time: , airport: , people: , hotel: ');
const MESSAGE = 'New Umrah season booking. Flight (number) landing (date and time) at (Jeddah or Madinah). (Number) people, (number) bags. Hotel: (name). Then Makkah to Madinah on (date)?';

const s = (id: string) => rateFare(id, 'staria');
const FAMILY_TOTAL = s('jed-mak') + s('mak-mad') + s('mad-ziyarat') + s('mad-madair');

const TOC = [
    { id: 'calendar', label: 'Season calendar' },
    { id: 'reopens', label: 'When Umrah reopens' },
    { id: 'planning', label: 'Your first Umrah' },
    { id: 'transport', label: 'Opening weeks transport' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'The season opens on 14 Dhul Hijjah for visas and 15 Dhul Hijjah for Makkah, in both 2025 and 2026.',
    `Current season (1448): open now, last departure ${U.lastDeparture}.`,
    'Next season (1449): expected to open around 20 to 21 May 2027, official dates to come from the Ministry.',
    'Pakistan sent the most Umrah pilgrims in the first weeks of the 1448 season, about 200,000.',
    'Ahsas Cab: fixed fares, pay after the ride, no cancellation charge.',
];

const CALENDAR = [
    ['Umrah visas issued, pilgrims enter Saudi Arabia', U.visasOpen, '14 Dhul Hijjah 1447'],
    ['Makkah entry and Umrah permits on Nusuk', U.makkahOpen, '15 Dhul Hijjah 1447'],
    ['Last date to issue an Umrah visa', `Tuesday ${U.lastVisa}`, '1 Shawwal 1448'],
    ['Last date to enter Saudi Arabia on an Umrah visa', `Tuesday ${U.lastEntry}`, '15 Shawwal 1448'],
    ['Last date for Umrah pilgrims to leave', `Wednesday ${U.lastDeparture}`, '30 Shawwal 1448'],
];

const OPENING_BY_YEAR = [
    ['1447 (2025)', '10 June 2025, 14 Dhul Hijjah 1446', '11 June 2025, 15 Dhul Hijjah 1446'],
    ['1448 (2026)', '31 May 2026, 14 Dhul Hijjah 1447', '1 June 2026, 15 Dhul Hijjah 1447'],
    ['1449 (2027), our estimate', 'Around 20 May 2027, 14 Dhul Hijjah 1448', 'Around 21 May 2027, 15 Dhul Hijjah 1448'],
];

const NUMBERS = [
    ['Days from first visa to last departure', `311 days (31 May 2026 to ${U.lastDeparture})`],
    ['Days with no Umrah before the next season', `About 43 days (7 April to around 20 May 2027, estimate)`],
    ['Average Umrah visa arrivals in the first weeks', 'About 20,700 a day (931,500 over roughly 45 days, 15 Dhul Hijjah to the end of Muharram)'],
];

const MONTHS = [
    ['June 2026, first weeks', 'Hajj pilgrims still leaving; busy airports; very hot'],
    ['July to December 2026', 'Steady Umrah traffic; heat starts to ease from October'],
    ['Rajab and Shaban, January 2027', 'Rising demand before Ramadan'],
    ['Ramadan, 8 February to 8 March 2027', 'Busiest weeks of the season'],
    ['After Eid, 9 March to 7 April 2027', `Last visa on ${U.lastVisa}, last entry on ${U.lastEntry}, last departure on ${U.lastDeparture}`],
];

const FIRST_DAYS = [
    'Land at Jeddah Airport or Madinah Airport with your visa, Nusuk booking and hotel BRN.',
    'Book your Umrah permit slot on Nusuk for the day you plan to perform Umrah.',
    'If you land in Jeddah, enter Ihram before the Miqat. Many pilgrims wear it from home or on the plane.',
    'Take your ride straight to your Makkah hotel, rest, then perform Umrah in the cooler hours.',
];

const FIRST_THREE = [
    ['14 Dhul Hijjah 1448', 'Around 20 May 2027', 'Visas issued, first pilgrims may land', 'Jeddah or Madinah Airport to your hotel'],
    ['15 Dhul Hijjah 1448', 'Around 21 May 2027', 'Makkah entry and Nusuk Umrah permits open', 'Madinah to Makkah, or airport straight to Makkah'],
    ['16 Dhul Hijjah onward', 'Around 22 May 2027', 'Umrah flows grow; Hajj pilgrims still leaving', 'Makkah to Madinah, Ziyarat, airport drops'],
];

const FAMILY_PLAN = [
    ['Jeddah Airport to Makkah hotel', 'Hyundai Staria', `SAR ${s('jed-mak')}`],
    ['Makkah to Madinah hotel', 'Hyundai Staria', `SAR ${s('mak-mad')}`],
    ['Madinah Ziyarat', 'Hyundai Staria', `SAR ${s('mad-ziyarat')}`],
    ['Madinah hotel to Madinah Airport', 'Hyundai Staria', `SAR ${s('mad-madair')}`],
    ['Total for the whole family', '', `SAR ${FAMILY_TOTAL}`],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the car and the fixed fare.',
    'Your driver’s name and number come before your flight.',
    'The driver calls you after landing and meets you at arrivals.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'When does the Umrah season open?', answer: `The 1448 season opened on 31 May 2026 for visas and on 1 June 2026 for Makkah and Nusuk permits. The next season is expected around 20 and 21 May 2027, once the Ministry confirms it.` },
    { question: 'Can I land on the first day of the season?', answer: 'Yes, pilgrims can enter Saudi Arabia from the visa date. Makkah entry and Umrah permits open the next day, so plan Umrah from 15 Dhul Hijjah.' },
    { question: 'Is the start of the season crowded?', answer: 'Airports are busy because Hajj pilgrims are still leaving. In 2026, 931,500 pilgrims arrived on Umrah visas between 15 Dhul Hijjah and the end of Muharram.' },
    { question: 'Do residents need a permit when the season opens?', answer: 'Yes. Residents and GCC nationals need a Nusuk Umrah permit, even without a visa.' },
    { question: 'Do taxi fares go up at the start of the season?', answer: 'Not with us. Our fixed fares stay the same all year, and you pay after the ride.' },
    { question: 'How long is the 1448 Umrah season?', answer: `About 311 days, from the first visas on 31 May 2026 to the last departure on ${U.lastDeparture}.` },
    { question: 'Can I do a second Umrah during my stay?', answer: `Yes. Pilgrims usually go to Masjid Aisha in Taneem, put on Ihram there, and return to the Haram. A Camry by the hour starts from SAR ${rateFare('hourly', 'camry')}.` },
    { question: 'Where should I start, Makkah or Madinah?', answer: 'If you land on the first visa day, Madinah first is easier, because Makkah entry opens a day later. Later in the season, most pilgrims land in Jeddah and go to Makkah first.' },
];

const RELATED = [
    { label: 'Hajj season and Umrah 2027', href: EVENT_PATHS.hajjSeason },
    { label: 'Ramadan Umrah transport 2027', href: EVENT_PATHS.ramadan },
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Nusuk transport booking problem?', href: HELP_PATHS.nusuk },
    { label: 'Late for your flight from Makkah?', href: HELP_PATHS.lateFlight },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Umrah season opening', 'new Umrah season 2027', 'Umrah season 1448 dates', 'Umrah visa last date 2027', 'Umrah reopening after Hajj'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function UmrahSeasonOpeningPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Umrah Season 1448 Opening: Dates, Nusuk and Transport Guide" crumb="Umrah season opening" whatsapp={WHATSAPP}>
                <p className="text-sm font-semibold text-slate-600">
                    Last updated: <time dateTime={SEASON_LAST_UPDATED.iso}>{SEASON_LAST_UPDATED.label}</time>. Next review: when the Ministry
                    publishes the 1449 Umrah calendar, usually in May.
                </p>
                <p className={`text-base md:text-lg ${prose}`}>
                    Every year, about two weeks after Eid al Adha, Saudi Arabia opens a new Umrah season. Visas start again, the first pilgrims
                    land in Jeddah and Madinah, and Makkah opens to Umrah visitors once more. This page covers the current 1448 season and what
                    to expect when the next season opens after Hajj 2027.
                </p>
                <ShortAnswer>
                    The 1448 Umrah season opened on 31 May 2026 for visas and entry to Saudi Arabia, and on 1 June 2026 for Makkah entry and
                    Nusuk Umrah permits. It closes with the last visa on {U.lastVisa}, the last entry on {U.lastEntry}, and the last departure
                    on {U.lastDeparture}. The next season usually opens on 14 and 15 Dhul Hijjah, which is expected around 20 and 21 May 2027,
                    after Hajj 1448.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims since 2015. Dates checked against the Ministry of Hajj
                    and Umrah’s 1448 Umrah calendar in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            {/* Calendar */}
            <Section id="calendar">
                <SectionHeading title="The 1448 Umrah Season Calendar (Official)" />
                <DataTable caption="The 1448 Umrah season calendar" headers={['Step', 'Gregorian date', 'Hijri date']} rows={CALENDAR} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    What the last three dates mean for your trip, and what happens in the weeks of the Hajj pause, are covered in our{' '}
                    <Link href={EVENT_PATHS.hajjSeason} className={link}>Hajj season and Umrah guide</Link>.
                </p>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>How the Opening Date Moves Each Year</SubHeading>
                        <DataTable caption="Umrah season opening dates by year" headers={['Season', 'Visas open', 'Makkah and Nusuk open']} rows={OPENING_BY_YEAR} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            The Hijri date stayed the same, so the Gregorian date moves about 11 days earlier each year. The 2027 row is our estimate
                            from the Umm al Qura calendar until the Ministry announces the 1449 calendar, usually in May.
                        </p>
                    </div>
                    <div>
                        <SubHeading>The Season in Numbers</SubHeading>
                        <DataTable caption="The 1448 season in numbers" headers={['Measure', '1448 season']} rows={NUMBERS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            We worked these out from the Ministry’s dates and the Pilgrim Experience Program’s arrival figures. The daily number is
                            an average; real days vary.
                        </p>
                    </div>
                </div>
                <div className="mt-8 max-w-3xl">
                    <Card>
                        <SubHeading>How We Checked These Dates</SubHeading>
                        <p className={prose}>
                            The 1448 dates come from the Ministry of Hajj and Umrah’s calendar, published through the Saudi Press Agency on 17 May
                            2026 and reported by Saudi Gazette, Arab News and Okaz. The 1449 estimate uses the same Hijri dates as 1447 and 1448 on
                            the Umm al Qura calendar. We will replace it with the official dates when the Ministry announces them.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Reopens */}
            <Section id="reopens" tone="muted">
                <SectionHeading title="What Happens When Umrah Reopens" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Two Flows at the Airports</SubHeading>
                        <p className={prose}>
                            The new season starts while Hajj pilgrims are still going home. In 2026, the passports directorate described saying
                            farewell to departing Hajj pilgrims and welcoming the first Umrah pilgrims of 1448 on back to back days. So in the first
                            weeks, Jeddah Airport and Madinah Airport handle both groups at once. Expect long queues at immigration and busy pickup
                            areas.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Visa First, Then Nusuk</SubHeading>
                        <p className={prose}>
                            The visa date and the Makkah date are one day apart. International pilgrims can land from the visa date, but Umrah itself
                            needs a Nusuk permit, which opens from 15 Dhul Hijjah. Tourist visa holders who want to do Umrah outside Hajj season also
                            need an Umrah permit from the Nusuk app. Your hotel and transport must be booked through approved providers for the visa,
                            each with a Booking Reference Number (BRN); our guide to{' '}
                            <Link href={HELP_PATHS.nusuk} className={link}>Nusuk transport booking problems</Link> explains how.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>A Fast Start</SubHeading>
                        <p className={prose}>
                            The 1448 season began strongly. Between 15 Dhul Hijjah and the end of Muharram 1448, 931,500 pilgrims arrived on Umrah
                            visas, 22.5% more than the year before. Pakistan was the largest source country with about 200,000 pilgrims, followed by
                            Indonesia with about 170,000 and Iraq with about 130,000.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Before the visas open, the Ministry qualifies foreign agents through Nusuk and the Umrah Path system, and Umrah companies
                            sign their service contracts. That is why packages from Pakistan, India and other countries usually appear a few weeks
                            before the season opens.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Summer Heat</SubHeading>
                        <p className={prose}>
                            The season opens in late May or June, when Makkah and Madinah are at their hottest, with afternoon temperatures often above
                            40°C. Plan Umrah rituals for the night or early morning, and travel between cities in an air conditioned car rather than
                            waiting in the open for a bus or taxi. Hotels near the Haram can fill quickly in the first weeks after Hajj, so book as
                            soon as your visa dates are fixed.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Planning */}
            <Section id="planning">
                <SectionHeading title="Planning Your First Umrah of the Season" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Which Months to Pick</SubHeading>
                        <DataTable caption="What to expect month by month in the 1448 season" headers={['Time in the 1448 season', 'What to expect']} rows={MONTHS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Ramadan is the busiest part of the season; see our{' '}
                            <Link href={EVENT_PATHS.ramadan} className={link}>Ramadan Umrah transport guide</Link>. If your dates fall between early
                            April and late May 2027, Umrah is paused for Hajj, so do not buy flights until the Ministry publishes the 1449 calendar.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Your First Days After Landing</SubHeading>
                        <NumberedList items={FIRST_DAYS} />
                        <p className={`mt-4 ${prose}`}>
                            Residents of Saudi Arabia and GCC nationals do not need an Umrah visa, but they still need a Nusuk Umrah permit. Permits
                            for them also open with the season.
                        </p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>Your First Three Days, by Hijri Date (1449 Estimate)</SubHeading>
                    <DataTable caption="Your first three days of the 1449 season" headers={['Day', 'Expected date', 'What happens', 'Your ride']} rows={FIRST_THREE} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        If you land on the first visa day, start in Madinah or wait one day before travelling to Makkah, because the Makkah permit
                        opens a day later.
                    </p>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Hotel Areas in Makkah</SubHeading>
                        <p className={prose}>
                            Most Umrah pilgrims stay in Ajyad, on Ibrahim Al Khalil Road and in the Clock Tower area close to the Haram, or further
                            out in Aziziyah and Misfalah for lower prices. Hotels close to the Haram may sit inside the pedestrian area, so the car
                            stops at the nearest open road and our driver helps you walk the luggage in. See{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>A Second Umrah From Makkah</SubHeading>
                        <p className={prose}>
                            Pilgrims who want another Umrah during their stay go out to Masjid Aisha in Taneem, the nearest Miqat to the Haram, and
                            put on Ihram there. We can drive you there and back with a{' '}
                            <Link href="/fleet/toyota-camry" className={link}>Toyota Camry</Link> by the hour, from SAR {rateFare('hourly', 'camry')}.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Transport */}
            <Section id="transport" tone="muted">
                <SectionHeading title="Transport in the Opening Weeks" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Jeddah Airport Arrivals</SubHeading>
                        <p className={prose}>
                            In the first weeks of a season, the Hajj and Umrah Terminal is busy with departing Hajj pilgrims, and Umrah flights also
                            land at Terminal 1 and Terminal 4. Our driver calls you after you land, meets you at arrivals and helps with your bags. You
                            pay after the ride, so a long immigration queue costs you nothing extra with us. If your flight is late, see{' '}
                            <Link href={HELP_PATHS.flightDelayed} className={link}>flight delayed at Jeddah Airport</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Pilgrims Arriving in Ihram</SubHeading>
                        <p className={prose}>
                            Most pilgrims who land in Jeddah go straight to Makkah for Umrah. On our{' '}
                            <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah taxi</Link>, drivers drop you as
                            close to the Haram as the roads allow and help carry your luggage to the hotel, so you can rest before Tawaf. No Saudi SIM
                            yet? Message us on WhatsApp over the airport’s free WiFi; our{' '}
                            <Link href={HELP_PATHS.noSaudiSim} className={link}>no Saudi SIM guide</Link> and{' '}
                            <Link href={HELP_PATHS.cantFindDriver} className={link}>can’t find your driver guide</Link> explain the meeting steps.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Madinah First</SubHeading>
                        <p className={prose}>
                            Some groups start in Madinah, then travel to Makkah for Umrah. Madinah stays busy in the first weeks because many Hajj
                            pilgrims visit Masjid an Nabawi after Hajj. A Madinah first plan usually means three rides:{' '}
                            <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to hotel</Link>, Madinah to Makkah, and{' '}
                            <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah to Jeddah Airport</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Avoid the Heat on the Road</SubHeading>
                        <p className={prose}>
                            The drive from Jeddah Airport to Makkah takes about 1 to 1.5 hours, and{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah</Link> about 4.5 to 5 hours. In June, many
                            families prefer to travel after Asr or at night. Tell us your preferred time and we plan the pickup around it.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Example Plan, Family of 6 in June</SubHeading>
                    <DataTable caption="Example plan for a family of six in June" headers={['Ride', 'Car', 'Fare']} rows={FAMILY_PLAN} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        That is about SAR {Math.round(FAMILY_TOTAL / 6)} a person for every ride of the trip, with one{' '}
                        <Link href="/fleet/hyundai-staria" className={link}>Hyundai Staria</Link> and one driver contact on WhatsApp.
                    </p>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading title="Fixed Fares for the New Umrah Season" intro="One price for the whole car, one way, from our published rate list." />
                <FareTable
                    caption="Fixed fares per car for the new Umrah season"
                    headers={['Car', 'Passengers', 'Jeddah Airport to Makkah', 'Makkah to Madinah', 'Makkah to Jeddah Airport', 'Madinah Airport to hotel']}
                    rows={fareRows(['jed-mak', 'mak-mad', 'mak-jed', 'madair-mad'])}
                />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Fares do not change when the new season opens. Pay after the ride, in cash or by card. No deposit
                    and no cancellation charge.
                </p>
                <CtaBox href={WHATSAPP} button="Confirm my car">
                    Landing in the first weeks of the season? Send your flight number on WhatsApp and we confirm your car and fare in under 5 minutes.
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

            {/* FAQ (visible only, no structured data) */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <AboutAhsasCab />

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Book Your Ride for the New Season"
                text={`Send your flight and hotel on WhatsApp or call ${BUSINESS_PHONE.display}. We confirm fixed fares in under 5 minutes, 24 hours a day on WhatsApp.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
