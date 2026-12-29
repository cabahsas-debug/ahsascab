import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';
import { EVENT_PATHS, SEASON_LAST_UPDATED, UMRAH_1448 as U } from '@/data/events-content';

const PATH = EVENT_PATHS.hajjSeason;
const TITLE = 'Hajj Season 2027 and Umrah Dates | Makkah Transport';
const DESCRIPTION = `Umrah pauses before Hajj 2027. Key dates, Makkah entry rules and which taxi rides still run. Plan with Ahsas Cab on WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Umrah near Hajj season. Visa type: , arriving: , leaving: , hotels: ');
const MESSAGE = 'Umrah near Hajj season. Visa type: (Umrah, tourist or resident). Arriving (date) at (airport), leaving (date). Hotels: (Makkah and Madinah, dates). Which rides can you do?';

const TOC = [
    { id: 'changes', label: 'What changes' },
    { id: 'planning', label: 'Planning around Hajj' },
    { id: 'madinah', label: 'Madinah in Hajj season' },
    { id: 'transport', label: 'Transport' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Hajj 1448 expected: 14 to 19 May 2027 (8 to 13 Dhul Hijjah).',
    'Makkah: closed to Umrah and tourist visas in the weeks around Hajj; entry needs a Hajj permit or Makkah work or residence papers.',
    'Madinah: open to visitors the whole time.',
    'Nusuk Umrah permits: paused for everyone, residents and citizens included, in 2026.',
    'Overstay after the Umrah exit date: fines, deportation and a possible ban.',
    'Ahsas Cab: fixed fares, pay after the ride, no cancellation charge.',
];

const HAJJ_DATES = [
    ['1 Dhul Hijjah', '1 Dhul Hijjah 1448', 'Friday 7 May 2027'],
    ['Day of Tarwiyah, Hajj begins', '8 Dhul Hijjah', 'Friday 14 May 2027'],
    ['Day of Arafah', '9 Dhul Hijjah', 'Saturday 15 May 2027'],
    ['Eid al Adha', '10 Dhul Hijjah', 'Sunday 16 May 2027'],
    ['Days of Tashreeq end', '13 Dhul Hijjah', 'Wednesday 19 May 2027'],
];

const TIMELINE = [
    ['Last Umrah visa issued', '20 March 2026', '1 Shawwal', `${U.lastVisa}, official (1 Shawwal 1448)`],
    ['Last entry into Saudi Arabia on an Umrah visa', '3 April 2026', '15 Shawwal', `${U.lastEntry}, official (15 Shawwal 1448)`],
    ['Makkah entry limited to Hajj permits, Makkah work and residence papers', '13 April 2026', 'Around 25 Shawwal', 'Around 2 April 2027, estimate'],
    ['Umrah visa holders must leave Saudi Arabia', '18 April 2026', '1 Dhul Qadah', `${U.lastDeparture}, official (30 Shawwal 1448)`],
    ['Umrah permits on Nusuk paused', '18 April to 31 May 2026', '1 Dhul Qadah to 14 Dhul Hijjah', 'Around 7 April to 20 May 2027, estimate'],
    ['Makkah entry and Umrah permits resume', '1 June 2026', '15 Dhul Hijjah', 'Around 21 May 2027, estimate'],
];

const WINDOW = [
    ['Eid al Fitr', '20 March 2026', '9 March 2027, expected'],
    ['Eid to last entry on an Umrah visa', '14 days (3 April)', '14 days (23 March)'],
    ['Eid to Umrah visa exit deadline', '29 days (18 April)', '29 days (7 April)'],
];

const BACKWARDS = [
    ['Get your Umrah visa issued', `By ${U.lastVisa}`],
    ['Land in Saudi Arabia', `By ${U.lastEntry}`],
    ['Book a flight out at least 5 days before the exit deadline', 'By 2 April 2027 or earlier'],
    ['Book your Makkah hotel to Jeddah Airport ride', 'When your flight is booked'],
    ['Leave your Makkah hotel', 'About 6.5 to 7 hours before an international flight in these busy last weeks'],
];

const WHEN_TO_TRAVEL = [
    ['In the weeks after Ramadan', 'Go early in Shawwal and leave well before the Umrah exit deadline'],
    ['In April or the first half of May', 'Plan Madinah only, or move your Umrah to after Hajj'],
    ['Around Eid al Adha', 'Umrah is not possible for most visitors; Madinah is open'],
    ['Late May or June', 'Wait for the Ministry’s reopening date, then book; expect busy airports'],
];

const RIDES_IN_WINDOW = [
    ['Madinah Airport to Madinah hotel', 'Yes'],
    ['Madinah Ziyarat: Quba, Uhud, Qiblatain', 'Yes'],
    ['Jeddah Airport to a Madinah hotel', 'Yes'],
    ['Rides into or inside Makkah', 'Only with the permits the authorities require'],
    ['Makkah to Madinah', 'Only for travellers allowed to be in Makkah'],
];

const ROADS = [
    ['Late March to early April', 'Umrah departures; busy airport roads'],
    ['Early April to mid May', 'Makkah closed to most visitors; Madinah open'],
    ['14 to 19 May', 'Hajj days; holy sites closed to other traffic'],
    ['Late May to June', 'Hajj departures and Umrah reopening; busy airports'],
];

const FAQS: FaqItem[] = [
    { question: 'When is Hajj 2027?', answer: 'Hajj 1448 is expected from Friday 14 May 2027, with the Day of Arafah on Saturday 15 May and Eid al Adha on Sunday 16 May, under the Umm al Qura calendar.' },
    { question: 'Can I do Umrah during Hajj season?', answer: 'Most visitors cannot. In 2026, Umrah permits on Nusuk were paused from 18 April to 31 May for everyone, and Umrah visa holders had to leave Saudi Arabia by 18 April. Watch the Ministry for the 2027 dates.' },
    { question: 'When does Umrah stop before Hajj 2027?', answer: `The Ministry’s 1448 calendar sets the last Umrah visa on ${U.lastVisa}, the last entry on ${U.lastEntry}, and the last departure on ${U.lastDeparture}.` },
    { question: 'Can I visit Madinah during Hajj season?', answer: 'Yes. Madinah stays open to visitors through Hajj and Eid al Adha. We run Madinah Airport transfers and Ziyarat in this period.' },
    { question: 'What happens if I stay in Makkah past the Umrah exit date?', answer: 'It counts as overstay, with fines, deportation and a possible ban from returning. Book a flight well before the deadline.' },
    { question: 'Can Saudi residents do Umrah in Hajj season?', answer: 'Not in the pause window. In 2026, Nusuk Umrah permits were paused for citizens, GCC nationals and residents as well, from 18 April to 31 May.' },
    { question: 'Can I fly into Jeddah and go straight to Madinah in Hajj season?', answer: `Yes, Madinah stays open. The Jeddah Airport to Madinah ride does not enter Makkah. A Camry costs SAR ${rateFare('jed-mad', 'camry')} for the whole car.` },
    { question: 'Do I need a Hajj permit to enter Makkah in May 2027?', answer: 'If 2027 follows the 2026 pattern, yes, for most people. Only Hajj permit holders and people with Makkah work or residence papers may enter during the restriction window.' },
];

const RELATED = [
    { label: 'Umrah season opening after Hajj', href: EVENT_PATHS.seasonOpening },
    { label: 'Ramadan Umrah transport 2027', href: EVENT_PATHS.ramadan },
    { label: 'Eid ul Fitr in Makkah and Madinah', href: EVENT_PATHS.eid },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Nusuk transport booking problem?', href: HELP_PATHS.nusuk },
    { label: 'Late for your flight from Makkah?', href: HELP_PATHS.lateFlight },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Hajj season Umrah', 'Umrah during Hajj season', 'Hajj 2027 dates', 'Makkah entry during Hajj', 'Umrah pause 2027'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function HajjSeasonPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Hajj Season 2027 and Umrah: Travel Pause, Dates and Transport Guide" crumb="Hajj season and Umrah" whatsapp={WHATSAPP}>
                <p className="text-sm font-semibold text-slate-600">
                    Last updated: <time dateTime={SEASON_LAST_UPDATED.iso}>{SEASON_LAST_UPDATED.label}</time>, after the Ministry’s 1448 Umrah
                    calendar confirmed the {U.lastVisa}, {U.lastEntry} and {U.lastDeparture} deadlines.
                </p>
                <p className={`text-base md:text-lg ${prose}`}>
                    Every year, a few weeks after Ramadan, Makkah changes from an Umrah city to a Hajj city. Umrah visas stop, Umrah pilgrims
                    must leave the country, and entry to Makkah is limited to people with Hajj permits or Makkah work and residence papers. If you
                    plan Umrah in April, May or early June, this page tells you what to expect and how to plan around it.
                </p>
                <ShortAnswer>
                    Hajj 1448 is expected around 14 to 18 May 2027, with the Day of Arafah expected on Saturday 15 May and Eid al Adha on Sunday
                    16 May. The Ministry has already set the Umrah deadlines before it: the last Umrah visa is issued on {U.lastVisa}, the last
                    entry on an Umrah visa is {U.lastEntry}, and Umrah pilgrims must leave Saudi Arabia by {U.lastDeparture}. Umrah is then
                    expected to reopen around 21 May 2027, after Hajj.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, serving pilgrims since 2015. Dates checked against the Umm al Qura
                    calendar and the Ministry of Hajj and Umrah’s announcements, in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Key Facts for Hajj Season 2027" />
                        <CheckList items={KEY_FACTS} />
                    </div>
                    <div>
                        <SubHeading>Hajj 1448 Expected Dates</SubHeading>
                        <DataTable caption="Hajj 1448 expected dates" headers={['Day', 'Hijri date', 'Expected date (Umm al Qura)']} rows={HAJJ_DATES} stickyFirstColumn />
                        <p className="mt-3 text-sm text-slate-500">All dates can move by a day after the Dhul Hijjah moon sighting.</p>
                    </div>
                </div>
            </Section>

            {/* Changes */}
            <Section id="changes">
                <SectionHeading
                    title="What Changes in Hajj Season"
                    intro="Saudi Arabia publishes the Umrah deadlines in its Umrah season calendar. For 1448, the visa, entry and exit dates are already official. The Makkah entry restriction, the Nusuk pause and the reopening for 2027 are not announced yet, so those rows are our estimate from the 2026 pattern."
                />
                <SubHeading>The 2026 Timeline, and What It Suggests for 2027</SubHeading>
                <DataTable caption="Hajj season steps in 2026 and 2027" headers={['Step', '2026 (1447)', 'Hijri date in 2026', '2027 (1448)']} rows={TIMELINE} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">
                    Watch the Ministry of Hajj and Umrah for the 2027 Makkah restriction and reopening dates, usually published a few weeks before Hajj.
                </p>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Which 2027 Dates Are Official</SubHeading>
                        <p className={prose}>
                            The {U.lastVisa}, {U.lastEntry} and {U.lastDeparture} deadlines come from the Ministry’s 1448 Umrah season calendar,
                            published on 17 May 2026. For the steps not yet announced, we matched each 2026 step to its Hijri date and found the same
                            Hijri date for 1448 on the Umm al Qura calendar. Those estimates are a planning guide only, so check the Ministry’s
                            announcement before you book flights.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Your Umrah Window After Ramadan</SubHeading>
                        <DataTable caption="Umrah window after Ramadan" headers={['Gap', '2026 (official)', '2027 (official)']} rows={WINDOW} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            So if you want to spend the days after Eid in Makkah, you have about two weeks to arrive and about four weeks before you
                            must leave. Our <Link href={EVENT_PATHS.eid} className={link}>Eid ul Fitr transport guide</Link> covers the days around Eid.
                        </p>
                    </div>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>No Entry to Makkah Without a Permit</SubHeading>
                        <p className={prose}>
                            During the restriction window, only Hajj permit holders and people with approved Makkah work or residence documents may
                            enter the city. Tourists and Umrah pilgrims are refused at the checkpoints on the roads into Makkah. Staying past the
                            Umrah visa exit date is an overstay, with fines, deportation and a possible ban from returning.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Checkpoints stand on the main roads into Makkah, including the Jeddah to Makkah expressway near Al Shumaisi. Hajj
                            permits are linked to the Tasreeh platform, and resident workers apply for Makkah entry permits through Absher or Muqeem.
                            In 2026 the campaign ran under the slogan “No Hajj Without a Permit”, and it applied to every visa type.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Umrah Paused for Everyone</SubHeading>
                        <p className={prose}>
                            In 2026, Umrah permits through Nusuk were paused for Saudi citizens, GCC nationals, residents and holders of other visas
                            too, not only for international Umrah visas. So even a resident of Jeddah could not book an Umrah permit in that window.
                            Residents whose jobs are in Makkah apply for Makkah entry permits through Absher or Muqeem.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Madinah Stays Open</SubHeading>
                        <p className={prose}>
                            Madinah remains accessible to visitors through the Hajj and Eid al Adha period. Visiting Masjid an Nabawi is not affected
                            by the Makkah restrictions, though Madinah is busy with Hajj pilgrims before and after Hajj.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Jeddah Airport</SubHeading>
                        <p className={prose}>
                            Jeddah’s Hajj Terminal works only in the Hajj and Umrah seasons, and in 2026 it handled Hajj traffic from mid May to mid
                            June. Expect very busy arrivals in the weeks before Hajj and departures in the weeks after.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Planning */}
            <Section id="planning" tone="muted">
                <SectionHeading title="Planning Your Umrah Around Hajj" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Umrah After Ramadan, Before the Pause</SubHeading>
                        <p className={prose}>
                            The weeks after Eid al Fitr are a short window for Umrah before the Hajj pause. For 2027 the dates are set: you can enter
                            on an Umrah visa until {U.lastEntry}, and you must leave Saudi Arabia by {U.lastDeparture}. Book flights that leave well
                            before the exit deadline, not on the last day, because airports are busy and a delayed flight can push you into overstay.
                        </p>
                        <p className={`mt-4 mb-3 font-semibold text-slate-800`}>Plan backwards from the exit deadline ({U.lastDeparture}):</p>
                        <DataTable caption="Plan backwards from the exit deadline" headers={['Step', 'When']} rows={BACKWARDS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            The spare days protect you if a flight is cancelled or delayed. Our{' '}
                            <Link href={HELP_PATHS.lateFlight} className={link}>late for your flight from Makkah</Link> page explains what to do on
                            the day.
                        </p>
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>When to Travel Around Hajj</SubHeading>
                            <DataTable caption="When to travel around Hajj" headers={['You want to travel', 'Our suggestion']} rows={WHEN_TO_TRAVEL} stickyFirstColumn />
                        </div>
                        <Card>
                            <SubHeading>Umrah After Hajj</SubHeading>
                            <p className={prose}>
                                In 2026, Makkah entry and Umrah permits on Nusuk resumed on 1 June, about two weeks after Eid al Adha. If 2027 follows the
                                same pattern, that would be around 21 May 2027. The dates, the first weeks and how to plan your first Umrah of the new
                                season are in our <Link href={EVENT_PATHS.seasonOpening} className={link}>Umrah season opening guide</Link>.
                            </p>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* Madinah */}
            <Section id="madinah">
                <SectionHeading title="Visiting Madinah in Hajj Season" />
                <div className="max-w-3xl space-y-4">
                    <p className={prose}>
                        Madinah is the one holy city most visitors can still reach in this period. If you are already in Saudi Arabia and cannot
                        enter Makkah, a trip to Masjid an Nabawi and Ziyarat to Quba, Uhud and Qiblatain is possible. Expect Madinah to be busy with
                        Hajj pilgrims, especially in the weeks before and after Hajj.
                    </p>
                    <p className={prose}>
                        Most visitors stay in the central area around Masjid an Nabawi. Prince Mohammad bin Abdulaziz Airport is around 20 km away,
                        so the <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to hotel ride</Link> is short. Quba
                        Mosque, Mount Uhud and Masjid al Qiblatain can all be covered in one{' '}
                        <Link href="/services/ziyarat-tours" className={link}>Madinah Ziyarat trip</Link>.
                    </p>
                </div>
            </Section>

            {/* Transport */}
            <Section id="transport" tone="muted">
                <SectionHeading title="Transport In and Around Hajj Season" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Before the Pause: The Last Umrah Weeks</SubHeading>
                        <p className={prose}>
                            The last weeks before the Umrah exit deadline are busy on the Makkah to Jeddah Airport road, as Umrah pilgrims leave
                            together. Book your <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport ride</Link>{' '}
                            early and leave your Makkah hotel about 6.5 to 7 hours before an international flight in these busy weeks. Do not book a flight on the exit deadline
                            day itself.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Hajj Days Themselves</SubHeading>
                        <p className={prose}>
                            Between 8 and 13 Dhul Hijjah, expected 14 to 19 May 2027, Hajj pilgrims move between Makkah, Mina, Arafat and
                            Muzdalifah, mostly by organised buses and the Mashair train arranged through their Hajj packages. Roads around the holy
                            sites are closed to other traffic.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>During the Restriction Window</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            While entry to Makkah is limited to Hajj permit holders and Makkah residents and workers, cars and drivers also need the
                            right permits to enter. In this window, Ahsas Cab focuses on rides that do not need Makkah entry:
                        </p>
                        <DataTable caption="Rides in the restriction window" headers={['Ride', 'Usually possible in the restriction window?']} rows={RIDES_IN_WINDOW} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Tell us your visa type and plans, and we confirm which rides we can do for your dates. Fares and cars for the long road are
                            on our <Link href="/routes/jeddah-airport-to-madinah" className={link}>Jeddah Airport to Madinah</Link> page.
                        </p>
                    </div>
                    <div>
                        <SubHeading>What to Expect on the Roads</SubHeading>
                        <DataTable caption="What to expect on the roads in 2027" headers={['Period (2027 estimates)', 'What to expect on the roads']} rows={ROADS} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading title="Fixed Fares Before and After Hajj Season" intro="One price for the whole car, one way, from our published rate list." />
                <FareTable
                    caption="Fixed fares per car before and after Hajj season"
                    headers={['Car', 'Passengers', 'Makkah hotel to Jeddah Airport', 'Madinah Airport to Madinah hotel', 'Madinah Ziyarat', 'Jeddah Airport to Madinah hotel']}
                    rows={fareRows(['mak-jed', 'madair-mad', 'mad-ziyarat', 'jed-mad'])}
                />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.</p>
                <CtaBox href={WHATSAPP} button="Check my dates">
                    Planning Umrah near Hajj season? Send your dates and visa type on WhatsApp and we tell you which rides are possible.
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

            <AboutAhsasCab />

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Plan Your Umrah Around Hajj"
                text={`Send your dates and visa type on WhatsApp or call ${BUSINESS_PHONE.display}. We tell you which rides are possible and confirm fixed fares in under 5 minutes. No prepayment, no cancellation charge, and the fare we quote is the fare you pay.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
