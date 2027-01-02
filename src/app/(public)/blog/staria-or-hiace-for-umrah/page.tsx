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

const PATH = BLOG_PATHS.stariaOrHiace;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Staria or Hiace for Umrah? When 7 Seats Are Not Enough';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Staria or Hiace? From: , to: , date and time: , adults: , children: , large suitcases: , Zamzam boxes: , elders or wheelchair: ');
const MESSAGE = 'Staria or Hiace? From (airport or hotel) to (hotel or city), (date and time). (Number) adults, (number) children, (number) large suitcases, (number) Zamzam boxes. Elders or wheelchair: (yes or no).';

const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
const S = (r: string) => rateFare(r, 'staria');
const H = (r: string) => rateFare(r, 'hiace');
const C = (r: string) => rateFare(r, 'camry');
const each = (n: number, people: number) => (n % people === 0 ? sar(n / people) : `About ${sar(Math.round(n / people))}`);

/** Passengers we carry in each van. */
const STARIA_MAX = 7;
const HIACE_MAX = 11;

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
const FARES = ROUTES.map(([label, id]) => [label, sar(S(id)), sar(H(id)), sar(H(id) - S(id)), each(S(id), 7), each(H(id), 9), each(H(id), 11)]);
const GAPS = ROUTES.map(([, id]) => H(id) - S(id));
const GAP_MIN = Math.min(...GAPS);
const GAP_MAX = Math.max(...GAPS);

const TRIP = ['jed-mak', 'mak-mad', 'mad-ziyarat', 'mad-jed'];
const total = (v: FareVehicleId) => TRIP.reduce((sum, r) => sum + rateFare(r, v), 0);
const TRIP_STARIA = total('staria');
const TRIP_HIACE = total('hiace');

/** One Hiace against a Staria plus a Camry, for groups of 8 to 11. */
const TWO_CARS: [string, string][] = [
    ['Jeddah Airport to Makkah', 'jed-mak'],
    ['Makkah to Madinah', 'mak-mad'],
    ['Jeddah Airport to Madinah', 'jed-mad'],
    ['Makkah to Jeddah Airport', 'mak-jed'],
    ['Madinah Ziyarat', 'mad-ziyarat'],
];
const TWO_CAR_ROWS = TWO_CARS.map(([label, id]) => [label, sar(S(id) + C(id)), sar(H(id)), sar(S(id) + C(id) - H(id))]);

const SPARE_GROUPS = [5, 6, 7, 9, 11];
const spare = (max: number, n: number) => (n > max ? 'Does not fit with us' : String(max - n));
const SPARE_MEANING: Record<number, string> = {
    5: 'Both roomy',
    6: 'Staria fine; Hiace very roomy',
    7: 'Staria full; Hiace has room to stretch and keep bags beside you',
    9: 'Hiace comfortable',
    11: 'Hiace full',
};
const SPARE = SPARE_GROUPS.map((n) => [`${n} people`, spare(STARIA_MAX, n), spare(HIACE_MAX, n), SPARE_MEANING[n]]);

const TOC = [
    { id: 'side-by-side', label: 'Side by side' },
    { id: 'space', label: 'Space' },
    { id: 'cost', label: 'Cost' },
    { id: 'zone', label: '7 to 11 people' },
    { id: 'spare-seats', label: 'Spare seats' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Staria: up to 7 passengers with us, about 6 large suitcases; about 5.25 m long and 1.99 m tall.',
    'Hiace: up to 11 passengers with us, about 10 large suitcases; the Hiace Commuter is sold in Saudi Arabia with 13 seats, about 5.9 m long and 2.28 m tall.',
    `Fare gap: SAR ${GAP_MIN} to SAR ${GAP_MAX} on the main Umrah routes, for the whole car.`,
    'One Hiace is cheaper than a Staria plus a Camry for the same group.',
    'Both: fixed fare, pay after the ride, no cancellation charge.',
];

const SIDE = [
    ['Type', 'Large van (minivan)', 'Passenger van (minibus)'],
    ['Passengers with us', `Up to ${STARIA_MAX}`, `Up to ${HIACE_MAX}`],
    ['Large suitcases, from our trips', 'About 6, plus hand bags', 'About 10, plus hand bags'],
    ['Seats sold in Saudi Arabia', '7 or 9', '13 (Hiace Commuter)'],
    ['Length', 'About 5,253 mm', 'About 5,915 mm'],
    ['Height', 'About 1,990 mm', 'About 2,280 mm'],
    ['Jeddah Airport to Makkah', sar(S('jed-mak')), sar(H('jed-mak'))],
    ['Makkah to Madinah', sar(S('mak-mad')), sar(H('mak-mad'))],
    ['Best for', 'Families of 4 to 7 with up to about 6 suitcases', 'Groups of 8 to 11, or 6 to 7 with many bags'],
];

const LUGGAGE = [
    ['5 people, 10 large suitcases', 'Does not fit', 'Fits'],
    ['6 people, 6 large suitcases', 'Fits, a full boot', 'Plenty of room'],
    ['7 people, 7 large suitcases', 'Tight', 'Room to spare'],
    ['7 people, 12 to 14 large suitcases', 'Does not fit', 'Often fits; tell us the count so we can confirm'],
    ['8 to 10 people, one suitcase each', 'Does not fit', 'Fits'],
    ['11 people, 11 suitcases plus Zamzam', 'Does not fit', 'Tight; add a second car or book a Coaster'],
];

const ACCESS = [
    ['Height', 'About 1.99 m', 'About 2.28 m, a taller van'],
    ['Doors', 'Wide sliding side doors', 'Sliding side door'],
    ['For elders', 'Easier for most', 'A higher step; tell us if anyone needs help'],
    ['In narrow hotel streets', 'Shorter, about 5.25 m', 'Longer, about 5.9 m'],
];

const ZONE = [
    ['5 or 6', 'Up to 6', 'Staria', 'Room for people and bags'],
    ['5 or 6', '7 to 10', 'Hiace', 'Bags beat seats'],
    ['7', 'Hand bags only', 'Staria', 'Full, but it works'],
    ['7', '7 or more', 'Hiace', 'A full Staria has no room left'],
    ['8', 'Any', 'Hiace', 'More than 7 passengers'],
    ['9 to 11', 'Up to about 10 in all', 'Hiace', 'Fits the group'],
    ['9 to 11', 'Two each', 'Hiace plus a Camry for bags, or a Coaster', 'Too many bags for one Hiace'],
    ['12 or more', 'Any', 'Toyota Coaster', '17 to 21 passengers'],
];

const ROUTE_FIT = [
    ['Short rides near the Haram or the Prophet’s Mosque', 'Easier in busy streets', 'Longer van; plan drops between prayers'],
    ['Jeddah Airport to Makkah, about 1 to 1.5 hours', 'Fine for up to 7 with up to about 6 suitcases', 'Best for 8 to 11, or heavy luggage'],
    ['Makkah to Madinah, about 4.5 to 5 hours', 'Fine for up to 6 with room to rest', 'Best for 7 or more'],
    ['Madinah Ziyarat', 'Easy for a family', 'Good for a large family in one van'],
];

const POINTS = [
    ['Jeddah Airport, Terminal 1 or Terminal 4', 'Driver calls you after landing', 'Same; room for a large family’s checked bags'],
    ['Hajj and Umrah Terminal', 'Tell us this terminal when you book', 'Tell us this terminal when you book'],
    ['Your Makkah hotel near the Haram', 'Pilgrims in Ihram dropped near the Haram, with help for luggage', 'Same; a longer van, so plan the drop between prayers'],
    ['Abyar Ali Miqat, about 14 km from Masjid an Nabawi', 'A stop can be arranged', 'A stop can be arranged'],
    ['Your Madinah hotel, Markaziyah north or south', 'Easy between prayers', 'Plan the drop between prayers'],
    ['Madinah Airport, about 15 to 20 km from the mosque', `${sar(S('mad-madair'))} from your hotel`, `${sar(H('mad-madair'))} from your hotel`],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes and tell you whether a Staria or a Hiace fits your people, bags and Zamzam.',
    'We confirm the van and the fixed fare on WhatsApp.',
    'The driver calls you, meets you and helps with your luggage.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How many people fit in a Staria and a Hiace?', answer: `With Ahsas Cab, a Staria takes up to ${STARIA_MAX} passengers and a Hiace up to ${HIACE_MAX}.` },
    { question: 'Is a Staria enough for 7 people with luggage?', answer: 'With light bags, yes. With a large suitcase each, it gets tight, so book a Hiace for the rides with suitcases.' },
    { question: 'How much more is a Hiace than a Staria?', answer: `SAR ${GAP_MIN} to SAR ${GAP_MAX} more on the main Umrah routes, for the whole car. From Jeddah Airport to Makkah it is ${sar(H('jed-mak'))} vs ${sar(S('jed-mak'))}.` },
    { question: 'Is one Hiace cheaper than a Staria and a Camry?', answer: `Yes. From Jeddah Airport to Makkah, one Hiace is ${sar(H('jed-mak'))}, and a Staria plus a Camry is ${sar(S('jed-mak') + C('jed-mak'))}.` },
    { question: 'Which van is easier for elderly pilgrims?', answer: 'The Staria, for most. It is lower, with wide sliding doors. The Hiace is taller, so tell us if anyone needs help getting in.' },
    { question: 'What if we are more than 11 people?', answer: `Book a Toyota Coaster, which takes 17 to 21 passengers. From Jeddah Airport to Makkah it is ${sar(rateFare('jed-mak', 'coaster'))} for the whole bus.` },
    { question: 'Do children count as passengers?', answer: 'Yes. Every child needs a seat and a seat belt, so count children when you tell us your group size.' },
    { question: 'Can the van stop at Abyar Ali on the way from Madinah to Makkah?', answer: 'Yes. A stop at Abyar Ali can be arranged in a Staria or a Hiace; mention it when you book.' },
    { question: 'Our family is staying in two hotels. One van or two?', answer: 'If you all travel at the same time, one van is cheaper. If you stay in two hotels or leave at different times, two cars can make sense. Tell us your plan and we suggest the best option.' },
];

const RELATED = [
    { label: 'Hyundai Staria', href: '/fleet/hyundai-staria' },
    { label: 'Toyota Hiace', href: '/fleet/toyota-hiace' },
    { label: 'Toyota Coaster', href: '/fleet/toyota-coaster' },
    { label: 'Hyundai Staria for Umrah: how many people and bags fit?', href: BLOG_PATHS.stariaPeopleBags },
    { label: 'Camry or Staria for Umrah?', href: BLOG_PATHS.camryOrStaria },
    { label: 'Jeddah Airport Zamzam and luggage rules', href: BLOG_PATHS.jeddahZamzamLuggage },
    { label: 'Umrah with elderly parents', href: BLOG_PATHS.elderlyWheelchair },
    { label: 'Madinah first or Makkah first', href: BLOG_PATHS.madinahOrMakkahFirst },
    { label: 'Your complete Umrah transport plan', href: BLOG_PATHS.transportPlan },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: `Staria or Hiace for Umrah? See where 7 seats stop working, with a people and bags table and fares on every route. WhatsApp ${BUSINESS_PHONE.display}.`,
        keywords: ['Staria or Hiace for Umrah', 'Staria vs Hiace', 'van for 8 people Umrah', 'Hiace taxi Makkah', 'large family Umrah transport'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function StariaOrHiacePage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Staria or Hiace" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Big Umrah families often sit right on the line: seven people, or eight, or seven plus a lot of luggage. Is a{' '}
                    <Link href="/fleet/hyundai-staria" className={link}>Hyundai Staria</Link> still enough, or is it time for a{' '}
                    <Link href="/fleet/toyota-hiace" className={link}>Toyota Hiace</Link>? The answer changes the fare by only SAR {GAP_MIN} to
                    SAR {GAP_MAX} on the main routes, but it decides whether everyone rides in comfort or squeezes in with bags on their laps.
                    This guide shows where the line is.
                </p>
                <ShortAnswer>
                    With Ahsas Cab, a Staria takes up to {STARIA_MAX} passengers and about 6 large suitcases, and a Hiace up to {HIACE_MAX}{' '}
                    passengers and about 10. Choose the Staria for up to 7 people with up to about 6 suitcases in all. Choose the Hiace for 8
                    to 11 people, or for 7 people with a large suitcase each. The Hiace is SAR {H('jed-mak') - S('jed-mak')} more from Jeddah
                    Airport to Makkah ({sar(H('jed-mak'))} vs {sar(S('jed-mak'))}) and SAR {H('mak-mad') - S('mak-mad')} more from Makkah to
                    Madinah ({sar(H('mak-mad'))} vs {sar(S('mak-mad'))}), for the whole car.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving Umrah families in both vans between Jeddah, Makkah and Madinah
                    since 2015. Van specifications checked against Hyundai, Toyota and Saudi market listings in January 2027; fares from the
                    Ahsas Cab rate list.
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
                        <DataTable caption="Hyundai Staria and Toyota Hiace side by side" headers={['', 'Hyundai Staria', 'Toyota Hiace']} rows={SIDE} stickyFirstColumn />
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
                            The Staria is sold in Saudi Arabia with 7 or 9 seats, and with us it takes up to {STARIA_MAX} passengers. The
                            Hiace Commuter is sold with 13 seats, and with us it takes up to {HIACE_MAX} passengers, which leaves room for the
                            group’s bags.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Luggage, From Our Own Trips</SubHeading>
                        </div>
                        <DataTable caption="Staria and Hiace luggage, from our trips" headers={['Group', 'Staria', 'Hiace']} rows={LUGGAGE} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            This is our own experience, not a maker’s figure. Zamzam boxes and strollers count as bags. For the Staria in
                            detail, see <Link href={BLOG_PATHS.stariaPeopleBags} className={link}>how many people and bags fit in a Hyundai Staria</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Comfort on Long Rides</SubHeading>
                        <p className={prose}>
                            On Makkah to Madinah, about 4.5 to 5 hours, a full Staria of 7 is fine, but every seat is taken. A Hiace with the
                            same 7 people leaves places free to spread out, rest or keep a bag beside you. For elders or families with small
                            children, that extra room matters on the long ride.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Getting In and Out</SubHeading>
                        </div>
                        <DataTable caption="Getting in and out of a Staria and a Hiace" headers={['', 'Staria', 'Hiace']} rows={ACCESS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            The Staria is the easier van to get into and to park near a hotel. The Hiace wins on space. Travelling with
                            elders? See <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>Jeddah Airport to Makkah with elderly parents</Link>.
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
                <DataTable
                    caption="Staria and Hiace fares by route"
                    headers={['Route', 'Staria', 'Hiace', 'Difference', 'Staria, 7 people, each', 'Hiace, 9 people, each', 'Hiace, 11 people, each']}
                    rows={FARES}
                    stickyFirstColumn
                />
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>The Whole Trip</SubHeading>
                        <p className={prose}>
                            For a common four ride trip (Jeddah Airport to Makkah, Makkah to Madinah, a Madinah Ziyarat, and Madinah to
                            Jeddah Airport), a Staria costs {sar(TRIP_STARIA)} and a Hiace {sar(TRIP_HIACE)}.
                        </p>
                    </div>
                    <div>
                        <SubHeading>What the Numbers Show</SubHeading>
                        <p className={prose}>
                            A full Hiace of 9 costs about the same per person as a full Staria of 7. At 10 or 11 people, the Hiace costs less
                            per person than any of our cars except a full Toyota Coaster. For the whole trip plan, see{' '}
                            <Link href={BLOG_PATHS.transportPlan} className={link}>your complete Umrah transport plan</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Zone */}
            <Section id="zone" tone="muted">
                <SectionHeading
                    title="The 7 to 11 People Zone"
                    intro="This is where it is easiest to book the wrong car. This is our own decision table, from booking large families."
                />
                <DataTable caption="Staria or Hiace by people and bags" headers={['People', 'Large suitcases and Zamzam boxes', 'Book', 'Why']} rows={ZONE} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Rule of thumb: count people first, then bags. More than 7 people, or more than about 6 large suitcases, means a Hiace.
                    For bigger groups, see the <Link href="/fleet/toyota-coaster" className={link}>Toyota Coaster</Link>.
                </p>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>One Hiace or a Staria Plus a Camry?</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            When a group of 8 to 11 does not fit in one Staria, some families think of adding a Camry. One Hiace is cheaper,
                            and the family rides together.
                        </p>
                        <DataTable caption="One Hiace against a Staria plus a Camry" headers={['Route', 'Staria plus Camry', 'One Hiace', 'You save']} rows={TWO_CAR_ROWS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>Two cars make sense only if your group stays in two hotels or needs to leave at different times.</p>
                    </div>
                    <div>
                        <SubHeading>Which Routes Favour Which Van</SubHeading>
                        <DataTable caption="Which routes favour which van" headers={['Route', 'Staria', 'Hiace']} rows={ROUTE_FIT} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Spare seats */}
            <Section id="spare-seats">
                <SectionHeading
                    title="Spare Places: The Hidden Comfort Measure"
                    intro={`A van feels roomy when some places are empty. This is our own count, using the passengers we carry: up to ${STARIA_MAX} in a Staria and up to ${HIACE_MAX} in a Hiace.`}
                />
                <DataTable caption="Spare places in a Staria and a Hiace" headers={['Your group', 'Staria, places left', 'Hiace, places left', 'What it means']} rows={SPARE} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The pattern: 7 people in a Hiace still leave {HIACE_MAX - 7} places free, more than a Staria leaves even for 5. That is
                    worth the {sar(H('mak-mad') - S('mak-mad'))} extra on Makkah to Madinah for a family with elders or small children.
                </p>
                <div className="mt-10">
                    <SubHeading>The Van at Each Umrah Point</SubHeading>
                    <DataTable caption="Staria or Hiace at each Umrah point" headers={['Point', 'Staria', 'Hiace']} rows={POINTS} stickyFirstColumn />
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
                <SectionHeading title="Book the Right Van for Your Family" />
                <CtaBox href={WHATSAPP} button="Staria or Hiace?">
                    Send your route, date, number of people, large suitcases and Zamzam boxes on WhatsApp or call {BUSINESS_PHONE.display}.
                    We reply in under 5 minutes, 24 hours a day on WhatsApp, and tell you honestly whether a Staria is enough or you need a
                    Hiace. Pay after the ride, no deposit, no cancellation charge.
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
                title="Staria or Hiace, the Right Van Comes"
                text={`Send your people and bag count on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare for the whole van.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
