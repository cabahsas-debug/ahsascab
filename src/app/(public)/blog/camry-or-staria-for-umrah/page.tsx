import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { rateFare } from '@/data/help-content';
import { FAQ_PATH } from '@/data/faq-hub';
import type { FareVehicleId } from '@/data/home-content';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.camryOrStaria;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Camry or Staria for Umrah? Choose the Right Car';
const DESCRIPTION = `Camry or Staria for Umrah? Compare seats, bags, comfort and fares on every route, with a simple checklist. Book on WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Camry or Staria? From: , to: , date and time: , adults: , children: , large suitcases: , elders or wheelchair: ');
const MESSAGE = 'Camry or Staria? From (airport or hotel) to (hotel or city), (date and time). (Number) adults, (number) children, (number) large suitcases. Elders or wheelchair: (yes or no).';

const f = rateFare;
const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
const C = (r: string) => f(r, 'camry');
const S = (r: string) => f(r, 'staria');

const ROUTES: [string, string][] = [
    ['Jeddah Airport to Makkah', 'jed-mak'],
    ['Makkah to Jeddah Airport', 'mak-jed'],
    ['Makkah to Madinah, either way', 'mak-mad'],
    ['Jeddah Airport to Madinah', 'jed-mad'],
    ['Madinah to Jeddah Airport', 'mad-jed'],
    ['Madinah Airport to hotel', 'madair-mad'],
    ['Madinah hotel to Madinah Airport', 'mad-madair'],
    ['Madinah Ziyarat', 'mad-ziyarat'],
];
const FARES = ROUTES.map(([label, id]) => [label, sar(C(id)), sar(S(id)), sar(S(id) - C(id))]);
const GAPS = ROUTES.map(([, id]) => S(id) - C(id));
const GAP_MIN = Math.min(...GAPS);
const GAP_MAX = Math.max(...GAPS);

/** A common four ride trip: arrival, Makkah to Madinah, Madinah Ziyarat, then home. */
const HOME_JED = ['jed-mak', 'mak-mad', 'mad-ziyarat', 'mad-jed'];
const HOME_MAD = ['jed-mak', 'mak-mad', 'mad-ziyarat', 'mad-madair'];
const total = (rides: string[], v: FareVehicleId) => rides.reduce((sum, r) => sum + f(r, v), 0);
const per = (n: number, people: number) => `About ${sar(Math.round(n / people))}`;
const CJ = total(HOME_JED, 'camry');
const SJ = total(HOME_JED, 'staria');
const TRIP = [
    ['Fly home from Jeddah', sar(CJ), sar(SJ)],
    ['Fly home from Madinah', sar(total(HOME_MAD, 'camry')), sar(total(HOME_MAD, 'staria'))],
    ['Per person, 4 people, home from Jeddah', per(CJ, 4), per(SJ, 4)],
    ['Per person, full car, home from Jeddah', `${per(CJ, 4)} (4 people)`, `${per(SJ, 7)} (7 people)`],
];
const EXTRA_PER_PERSON_4 = Math.round(SJ / 4) - Math.round(CJ / 4);

/** Mixing cars: Staria for rides with suitcases, Camry for rides without. */
const MIX = [
    ['Jeddah Airport to Makkah', 'Yes', 'Staria', sar(S('jed-mak'))],
    ['Makkah Ziyarat tour', 'No', 'Camry', `${sar(C('mak-ziyarat'))} instead of ${sar(S('mak-ziyarat'))}`],
    ['Makkah hotel to Haramain station', 'No', 'Either', `${sar(C('mak-train'))} in either car`],
    ['Makkah to Madinah', 'Yes', 'Staria', sar(S('mak-mad'))],
    ['Madinah Ziyarat', 'No', 'Camry', `${sar(C('mad-ziyarat'))} instead of ${sar(S('mad-ziyarat'))}`],
    ['Madinah to Jeddah Airport', 'Yes', 'Staria', sar(S('mad-jed'))],
];
const MIX_SAVING = S('mak-ziyarat') - C('mak-ziyarat') + (S('mad-ziyarat') - C('mad-ziyarat'));

/** Our typical ride times, in hours, used for the extra cost per hour. */
const PER_HOUR: [string, string, string, number][] = [
    ['Jeddah Airport to Makkah', 'About 1 to 1.5 hours', 'jed-mak', 1.25],
    ['Jeddah Airport to Madinah', 'About 4 to 5 hours', 'jed-mad', 4.5],
    ['Makkah to Madinah', 'About 4.5 to 5 hours', 'mak-mad', 4.75],
];
const PER_HOUR_ROWS = PER_HOUR.map(([label, time, id, hours]) => {
    const extra = S(id) - C(id);
    return [label, time, sar(extra), `About ${sar(Math.round(extra / hours))}`, `About ${sar(Math.round(extra / hours / 4))}`];
});
const MAKMAD_EACH_HOUR = Math.round((S('mak-mad') - C('mak-mad')) / 4.75 / 4);

const TOC = [
    { id: 'side-by-side', label: 'Side by side' },
    { id: 'space', label: 'Space' },
    { id: 'cost', label: 'Cost' },
    { id: 'checklist', label: 'Checklist' },
    { id: 'mix', label: 'Mix cars' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Camry: 5 seats, so up to 4 passengers; boot about 15.1 cubic feet, about 427 litres.',
    'Staria: up to 7 passengers with us; a large van with sliding side doors.',
    `Fare gap: SAR ${GAP_MIN} to SAR ${GAP_MAX} depending on the route, for the whole car.`,
    'A Staria is usually cheaper than two Camrys for the same group.',
    'Both: fixed fare, pay after the ride, no cancellation charge.',
];

const SIDE = [
    ['Type', 'Midsize sedan', 'Large van (minivan)'],
    ['Passengers with us', 'Up to 4', 'Up to 7'],
    ['Luggage', 'About 2 large suitcases and 2 cabin bags, from our trips', 'Much more; depends on the seat layout'],
    ['Doors', '4 regular doors', 'Sliding side doors and a tailgate'],
    ['Height', 'About 1.45 m', 'About 1.99 m'],
    ['Jeddah Airport to Makkah', sar(C('jed-mak')), sar(S('jed-mak'))],
    ['Makkah to Madinah', sar(C('mak-mad')), sar(S('mak-mad'))],
    ['Best for', 'Solo pilgrims, couples, small families with light bags', 'Families, groups of 5 to 7, many bags, elders'],
];

const LUGGAGE = [
    ['Boot size', 'About 15.1 cubic feet, about 427 litres', 'Far more space behind the rear seats'],
    ['What usually fits, from our trips', 'About 2 large suitcases and 2 cabin bags', 'Large suitcases for a family, plus cabin bags and Zamzam'],
    ['Folding seats to fit more', 'Rear seats fold 60/40, but are usually full of people', 'Seats slide and fold, so space can be traded between people and bags'],
];

const ACCESS = [
    ['Step in', 'Low sedan seat; you sit down into the car', 'Higher floor; you step up and in'],
    ['Doors', 'Regular doors', 'Wide sliding side doors, good in tight hotel drop zones'],
    ['For elders', 'The front seat is often easiest', 'Sliding doors and more headroom help; ask us for help with the step'],
    ['For children', 'Fine for one or two', 'Easy for families with several children'],
];

const CHECKLIST = [
    ['5, 6 or 7 people', 'Staria'],
    ['More than 2 or 3 large suitcases in the group', 'Staria'],
    ['4 adults on Makkah to Madinah or Jeddah Airport to Madinah', 'Staria, for comfort'],
    ['An elder who finds a low seat hard, or a wheelchair plus suitcases', 'Staria'],
    ['Several small children', 'Staria'],
    ['1 to 4 people, light bags, a short ride', 'Camry'],
    ['A ziyarat trip or a hotel to station ride, no suitcases', 'Camry, even for 4 adults'],
    ['1 or 2 people on any route', 'Camry'],
];

const SEASON = [
    ['Summer heat', 'Both cars have air conditioning; the Staria’s extra room helps on a long hot ride'],
    ['Ramadan and the last 10 nights', 'Streets near the Haram are busy; book early, whichever car'],
    ['Landing late at night', 'A Staria gives tired children more room to rest, seat belts on, on the drive to Madinah'],
    ['Pilgrims in Ihram', 'More room in a Staria for 4 adults in Ihram with Umrah bags'],
];

const POINTS = [
    ['Jeddah Airport, Terminal 1 or Terminal 4', 'Quick to load for light bags', 'Room for the whole family’s checked bags'],
    ['Makkah hotel near the Haram, drop in Ihram', 'Fine for 1 to 4 with light bags', 'Sliding doors help on busy hotel streets with many bags'],
    ['Makkah Haramain station, Al Rusaifah', `${sar(C('mak-train'))}, the easy pick without suitcases`, `${sar(S('mak-train'))}, the same fare`],
    ['Abyar Ali Miqat, on the way from Madinah', 'Fine for 2 or 3', 'More room for 4 adults in Ihram for the rest of the ride'],
    ['Madinah hotel, Markaziyah north or south', 'Easy in busy streets between prayers', 'Best for families with suitcases'],
    ['Madinah Airport', `${sar(C('mad-madair'))} from your hotel`, `${sar(S('mad-madair'))} from your hotel`],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes and tell you whether a Camry or a Staria fits your group and bags.',
    'We confirm the car and the fixed fare on WhatsApp.',
    'The driver calls you, meets you and helps with your luggage.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'Is a Camry or a Staria better for a family of 4?', answer: 'A Camry works if you have about 2 large suitcases in all. With 2 large suitcases each, or on a long ride to Madinah, a Staria is the better choice.' },
    { question: 'How many people fit in a Staria?', answer: 'With Ahsas Cab, up to 7 passengers. The Staria is sold in Saudi Arabia with 7 or 9 seats.' },
    { question: 'How much more is a Staria than a Camry?', answer: `SAR ${GAP_MIN} to SAR ${GAP_MAX} more, depending on the route, for the whole car. From Jeddah Airport to Makkah it is ${sar(S('jed-mak'))} vs ${sar(C('jed-mak'))}.` },
    { question: 'Is one Staria cheaper than two Camrys?', answer: `Yes. From Jeddah Airport to Makkah, one Staria is ${sar(S('jed-mak'))}, and two Camrys are ${sar(C('jed-mak') * 2)}.` },
    { question: 'Which is easier for elderly pilgrims?', answer: 'It depends. A Camry’s front seat is low and easy to sit into. A Staria has wide sliding doors and more headroom, but a higher step. Tell us about any mobility needs when you book.' },
    { question: 'Can I use a Camry for some rides and a Staria for others?', answer: 'Yes. Use a Staria for rides with suitcases and a Camry for ziyarat or short rides without bags. Send your whole plan and we suggest a car for each ride.' },
    { question: 'Is the Staria the same as the H1 Starex?', answer: 'Both are Hyundai vans that take up to 7 passengers with us, and both have the same fares. The Staria is the newer model.' },
    { question: 'Can I change from a Camry to a Staria after booking?', answer: 'Yes. Message us on WhatsApp with the change. There is no cancellation charge, and we confirm the new fare.' },
    { question: 'Does a wheelchair fit in a Staria with suitcases?', answer: 'Often yes, because the Staria has far more space than a Camry. Tell us about the wheelchair and the bag count when you book, so we can confirm.' },
];

const RELATED = [
    { label: 'Toyota Camry', href: '/fleet/toyota-camry' },
    { label: 'Hyundai Staria', href: '/fleet/hyundai-staria' },
    { label: 'Hyundai H1 Starex', href: '/fleet/hyundai-starex' },
    { label: 'Toyota Camry for Umrah: how many people and bags fit?', href: BLOG_PATHS.camryPeopleBags },
    { label: 'Umrah with elderly parents', href: BLOG_PATHS.elderlyWheelchair },
    { label: 'Makkah to Madinah: train, taxi or bus?', href: BLOG_PATHS.makkahMadinahTrain },
    { label: 'Jeddah Airport to Madinah by road', href: BLOG_PATHS.jeddahMadinahRoad },
    { label: 'Your complete Umrah transport plan', href: BLOG_PATHS.transportPlan },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Camry or Staria for Umrah', 'Camry vs Staria', 'Umrah taxi for family of 4', 'Staria taxi Makkah', 'which car for Umrah'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function CamryOrStariaPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Camry or Staria" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    When you book an Umrah taxi with us, the first choice is usually between two cars: the{' '}
                    <Link href="/fleet/toyota-camry" className={link}>Toyota Camry</Link>, our lowest fare, and the{' '}
                    <Link href="/fleet/hyundai-staria" className={link}>Hyundai Staria</Link>, our family van. The Camry is SAR{' '}
                    {S('jed-mak') - C('jed-mak')} cheaper from Jeddah Airport to Makkah. The Staria takes more people and far more bags. This
                    guide compares the two side by side, so you can pick the one that fits your group, your bags and your route.
                </p>
                <ShortAnswer>
                    Choose the Camry for 1 to 4 people with light luggage, about 2 large suitcases in all. Choose the Staria for 5 to 7
                    people, or for any group with more than 2 or 3 large suitcases, or for a long ride such as Makkah to Madinah with 4
                    adults. The Staria costs SAR {S('jed-mak') - C('jed-mak')} more from Jeddah Airport to Makkah ({sar(S('jed-mak'))} vs{' '}
                    {sar(C('jed-mak'))}) and SAR {S('mak-mad') - C('mak-mad')} more from Makkah to Madinah ({sar(S('mak-mad'))} vs{' '}
                    {sar(C('mak-mad'))}).
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims in both cars between Jeddah, Makkah and Madinah
                    since 2015. Car specifications checked against Saudi market listings and Hyundai in January 2027; fares from the Ahsas
                    Cab rate list.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="side-by-side">
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="Side by Side" />
                        <DataTable caption="Toyota Camry and Hyundai Staria side by side" headers={['', 'Toyota Camry', 'Hyundai Staria']} rows={SIDE} stickyFirstColumn />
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
            </Section>

            {/* Space */}
            <Section id="space" tone="muted">
                <SectionHeading title="Space: People, Bags and Comfort" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Seats</SubHeading>
                        <p className={prose}>
                            The Camry has 5 seats, so it takes up to 4 passengers. The Staria is sold in Saudi Arabia with 7 or 9 seats; with
                            us it takes up to 7 passengers, so everyone has a proper seat and there is room left for bags.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Luggage</SubHeading>
                        </div>
                        <DataTable caption="Camry and Staria luggage space" headers={['', 'Camry', 'Staria']} rows={LUGGAGE} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Tell us your group size and bag count when you book, so the right car comes. For the Camry in detail, see{' '}
                            <Link href={BLOG_PATHS.camryPeopleBags} className={link}>Toyota Camry for Umrah: how many people and bags fit</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Getting In and Out</SubHeading>
                        <DataTable caption="Getting in and out of a Camry and a Staria" headers={['', 'Camry', 'Staria']} rows={ACCESS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Travelling with elders? See <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>Umrah with elderly parents</Link>.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Comfort on Long Rides</SubHeading>
                        </div>
                        <p className={prose}>
                            The longest Umrah rides are Makkah to Madinah, about 4.5 to 5 hours, and Jeddah Airport to Madinah, about 4 to 5
                            hours. In a Camry, 4 adults share a tight back seat for that time. In a Staria, the same 4 adults each get room to
                            stretch, rest or sleep. For 2 or 3 people, both cars are comfortable. See{' '}
                            <Link href={BLOG_PATHS.makkahMadinahTrain} className={link}>Makkah to Madinah: train, taxi or bus</Link> and{' '}
                            <Link href={BLOG_PATHS.jeddahMadinahRoad} className={link}>Jeddah Airport to Madinah by road</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Cost */}
            <Section id="cost">
                <SectionHeading
                    title="Cost: Fares on Every Route"
                    intro="All fares are for the whole car, not per person. No prepayment, no cancellation charge, pay after the ride in cash or by card."
                />
                <DataTable caption="Camry and Staria fares by route" headers={['Route', 'Camry', 'Staria', 'Difference']} rows={FARES} stickyFirstColumn />
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>The Whole Trip</SubHeading>
                        <p className={`mb-4 ${prose}`}>A common four ride trip: Jeddah Airport to Makkah, Makkah to Madinah, a Madinah Ziyarat, and the ride home.</p>
                        <DataTable caption="Whole trip cost in a Camry or a Staria" headers={['', 'Camry', 'Staria']} rows={TRIP} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>What It Means</SubHeading>
                        <p className={prose}>
                            For 4 people, the Staria costs about SAR {EXTRA_PER_PERSON_4} more per person for the whole trip, for much more
                            room. For 5 to 7 people, the Staria is the only one of the two that fits, and it is the cheaper per person. For the
                            whole trip plan, see <Link href={BLOG_PATHS.transportPlan} className={link}>your complete Umrah transport plan</Link>.
                        </p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>What the Extra Room Costs per Hour</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>
                        The Staria costs a little more, but on long rides that extra is small for each hour of comfort. This is our own
                        calculation from our fares and typical ride times.
                    </p>
                    <DataTable
                        caption="Staria extra cost per hour of ride"
                        headers={['Route', 'Ride time', 'Staria extra', 'Extra per hour, whole car', 'Extra per hour, each of 4 people']}
                        rows={PER_HOUR_ROWS}
                        stickyFirstColumn
                    />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        The pattern: the longer the ride, the better value the Staria’s extra room. On Makkah to Madinah, 4 adults pay about
                        SAR {MAKMAD_EACH_HOUR} each per hour for a roomier ride.
                    </p>
                </div>
            </Section>

            {/* Checklist */}
            <Section id="checklist" tone="muted">
                <SectionHeading
                    title="Which One Should You Book? A Decision Checklist"
                    intro="This is our own checklist from booking pilgrims. Go down the list; the first line that matches you is your answer."
                />
                <DataTable caption="Camry or Staria decision checklist" headers={['If this is you', 'Book']} rows={CHECKLIST} stickyFirstColumn />
                <div className="mt-10">
                    <SubHeading>Season and Time of Day</SubHeading>
                    <DataTable caption="What to think about by season and time" headers={['Situation', 'What to think about']} rows={SEASON} stickyFirstColumn />
                </div>
            </Section>

            {/* Mix */}
            <Section id="mix">
                <SectionHeading
                    title="Bags Decide the Car, Not the Trip"
                    intro="Some families book one car for the whole trip. But your bags only travel on some rides. A family of 4 with 6 large suitcases can mix cars and save:"
                />
                <DataTable caption="Mixing a Camry and a Staria by ride" headers={['Ride', 'Carrying suitcases?', 'Car for 4 people with 6 bags', 'Fare']} rows={MIX} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    On this trip, using a Camry for the two ziyarat tours saves {sar(MIX_SAVING)}, and the station ride costs the same in
                    either car. Tell us your whole plan in one message, and we will suggest the right car for each ride.
                </p>
                <div className="mt-10">
                    <SubHeading>Camry or Staria at Each Umrah Point</SubHeading>
                    <DataTable caption="Camry or Staria at each Umrah point" headers={['Point', 'Camry', 'Staria']} rows={POINTS} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        The H1 Starex has the same fares as the Staria on every route. See{' '}
                        <Link href="/fleet/hyundai-starex" className={link}>Hyundai H1 Starex</Link>.
                    </p>
                </div>
            </Section>

            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    More answers are in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section>
                <SectionHeading title="Book the Right Car for Your Group" />
                <CtaBox href={WHATSAPP} button="Which car do I need?">
                    Send your route, date, number of people and number of large bags on WhatsApp or call {BUSINESS_PHONE.display}. We reply
                    in under 5 minutes, 24 hours a day on WhatsApp, and tell you honestly whether a Camry is enough or you need a Staria. Pay
                    after the ride, no deposit, no cancellation charge.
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
                title="Camry or Staria, the Right Car Comes"
                text={`Send your group size and bag count on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare for the whole car.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
