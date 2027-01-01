import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, rateFare } from '@/data/help-content';
import { FAQ_PATH } from '@/data/faq-hub';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.camryPeopleBags;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Toyota Camry for Umrah: How Many People and Bags Fit?';
const camry = (route: string) => rateFare(route, 'camry');
const staria = (route: string) => rateFare(route, 'staria');
const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
const perPerson = (fare: number) => (fare % 4 === 0 ? sar(fare / 4) : `About ${sar(Math.round(fare / 4))}`);

const ROUTES: [string, string][] = [
    ['Jeddah Airport to Makkah', 'jed-mak'],
    ['Makkah to Jeddah Airport', 'mak-jed'],
    ['Makkah to Madinah, either way', 'mak-mad'],
    ['Jeddah Airport to Madinah', 'jed-mad'],
    ['Madinah to Jeddah Airport', 'mad-jed'],
    ['Madinah Airport to hotel', 'madair-mad'],
    ['Madinah hotel to Madinah Airport', 'mad-madair'],
    ['Madinah Ziyarat', 'mad-ziyarat'],
    ['Makkah hotel to Haramain station', 'mak-train'],
];
const FARES = ROUTES.map(([label, id]) => [label, sar(camry(id)), perPerson(camry(id))]);
const ROUTE_FARES = ROUTES.map(([, id]) => camry(id));
const FARE_MIN = Math.min(...ROUTE_FARES);
const FARE_MAX = Math.max(...ROUTE_FARES);
const HOURLY = camry('hourly');

const DESCRIPTION = `Camry for Umrah: up to 4 passengers and about 2 large suitcases. See the fit planner and fares from SAR ${FARE_MIN}. Book on WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Camry booking. From: , to: , date and time: , flight number if airport: , people: , large suitcases: , cabin bags: , wheelchair: ');
const MESSAGE = 'Camry booking. From (airport or hotel) to (hotel or city), (date and time). Flight (number) if airport. (Number) people, (number) large suitcases, (number) cabin bags. Wheelchair: (yes or no).';

const TWO_VS_ONE = (
    [
        ['Jeddah Airport to Makkah', 'jed-mak'],
        ['Makkah to Madinah', 'mak-mad'],
        ['Jeddah Airport to Madinah', 'jed-mad'],
        ['Makkah to Jeddah Airport', 'mak-jed'],
        ['Madinah Airport to hotel', 'madair-mad'],
        ['Madinah Ziyarat', 'mad-ziyarat'],
    ] as [string, string][]
).map(([label, id]) => [label, sar(camry(id) * 2), sar(staria(id)), sar(camry(id) * 2 - staria(id))]);

const TOC = [
    { id: 'glance', label: 'At a glance' },
    { id: 'passengers', label: 'Passengers' },
    { id: 'luggage', label: 'Luggage' },
    { id: 'planner', label: 'Fit planner' },
    { id: 'fares', label: 'Fares' },
    { id: 'comfort', label: 'Comfort' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Seats: 5, so up to 4 passengers with the driver.',
    'Boot: about 15.1 cubic feet, about 427 litres, with the rear seats up.',
    'Rear seats: 60/40 split; air conditioning reaches the back seat.',
    'Length: about 4.9 metres, a midsize sedan.',
    `Ahsas Cab Camry fares: from SAR ${FARE_MIN} (Madinah hotel to airport) to SAR ${FARE_MAX} (Jeddah Airport to Madinah), for the whole car.`,
];

const GLANCE = [
    ['Type', 'Midsize sedan'],
    ['Seats', '5 (driver and up to 4 passengers)'],
    ['Boot', 'About 15.1 cubic feet, about 427 litres'],
    ['Rear seats', '60/40 split, rear armrest'],
    ['Length, width, height', 'About 4,920 by 1,840 by 1,445 mm'],
    ['Best for', 'Solo pilgrims, couples and small families with light bags'],
    ['Jeddah Airport to Makkah', `${sar(camry('jed-mak'))} for the whole car`],
];

const SEATS = [
    ['Front passenger', 'An elder, a tall person, or anyone who gets car sick'],
    ['Rear left and rear right', 'Adults, with the most legroom in the back'],
    ['Rear middle', 'A child or a slim adult; the least room on a long trip'],
];

const BAG_FIT = [
    ['2 large checked suitcases and 2 cabin bags', 'Usually yes'],
    ['3 large checked suitcases', 'Sometimes, if they are soft sided and there is little else'],
    ['4 large checked suitcases', 'Usually no'],
    ['Cabin bags and backpacks only, for 4 people', 'Usually yes'],
    ['1 or 2 Zamzam boxes plus 2 large suitcases', 'Often tight'],
];

const TIPS = [
    'Use soft sided bags where you can.',
    'Keep a small bag with passports, medicine and phone chargers on your lap, not in the boot.',
    'Tell us the exact number of large bags, not just people.',
    'If your bags will not fit, one larger car is usually cheaper than two Camrys.',
];

const PLANNER = [
    ['1 or 2', 'Up to 2', 'Camry', 'Plenty of room'],
    ['1 or 2', '3 or 4', 'Camry, if bags are soft; else Staria', 'The boot is the limit, not the seats'],
    ['3', 'Up to 2', 'Camry', 'Good fit'],
    ['3', '3 to 6', 'Staria or H1 Starex', 'Too many bags for the boot'],
    ['4', 'Up to 2, plus cabin bags', 'Camry', 'Fits, a little snug'],
    ['4', '3 to 8', 'Staria or H1 Starex', 'A typical Umrah family with 2 bags each'],
    ['5 to 7', 'Any', 'Staria, H1 Starex or GMC', 'More than 4 passengers'],
    ['8 or more', 'Any', 'Hiace or Coaster', 'Group size'],
];

const COMFORT = [
    ['Makkah hotel to Haramain station', 'About 10 to 15 minutes', 'Very comfortable', 'Very comfortable', 'Comfortable'],
    ['Jeddah Airport to Makkah', 'About 1 to 1.5 hours', 'Very comfortable', 'Comfortable', 'Comfortable, a little snug'],
    ['Madinah Airport to hotel', 'About 20 to 30 minutes', 'Very comfortable', 'Very comfortable', 'Comfortable'],
    ['Makkah to Madinah', 'About 4.5 to 5 hours', 'Very comfortable', 'Comfortable', 'Tight in the back'],
    ['Jeddah Airport to Madinah', 'About 4 to 5 hours', 'Very comfortable', 'Comfortable', 'Tight in the back'],
];

const POINTS = [
    ['Jeddah Airport, Terminal 1 or Terminal 4', 'The driver calls you after landing and meets you; tell us your terminal'],
    ['Your Makkah hotel near the Haram', 'Pilgrims in Ihram are dropped near the Haram, with help for luggage'],
    ['Makkah Haramain station, Al Rusaifah', `A few km from the Haram; ${sar(camry('mak-train'))} from your Makkah hotel`],
    ['Abyar Ali Miqat', 'About 14 km from Masjid an Nabawi; a stop can be arranged on the way to Makkah'],
    ['Your Madinah hotel, Markaziyah north or south', 'Busy just before and after each prayer; plan drops between prayers'],
    ['Madinah Airport', `About 15 to 20 km from the mosque; ${sar(camry('mad-madair'))} from your Madinah hotel`],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes and tell you if a Camry fits your group and bags, or which car does.',
    'We confirm the ride and the fixed fare on WhatsApp.',
    'The driver calls you, meets you and helps with your luggage.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How many people fit in a Camry taxi?', answer: 'Up to 4 passengers. The Camry has 5 seats, and one is the driver’s.' },
    { question: 'How many suitcases fit in a Camry?', answer: 'From our own trips, usually 2 large checked suitcases and 2 cabin bags. Three large soft bags can sometimes fit; four usually do not.' },
    { question: 'Is a Camry big enough for a family of 4 on Umrah?', answer: 'Yes, if you travel light. If each person has a large suitcase or two, a Staria or H1 Starex is the better choice.' },
    { question: 'Is a Camry comfortable from Makkah to Madinah?', answer: 'For 2 or 3 people, yes. Four adults can find the back seat tight on a 4.5 to 5 hour ride.' },
    { question: 'Can a wheelchair fit in a Camry?', answer: 'A folding wheelchair can go in the boot, but it leaves less room for suitcases. Tell us about it when you book.' },
    { question: 'How much is a Camry from Jeddah Airport to Makkah?', answer: `${sar(camry('jed-mak'))} for the whole car, paid after the ride.` },
    { question: 'Is a Camry cheaper than the train from Jeddah Airport to Makkah?', answer: `For 1 or 2 people, the train can be cheaper: economy is about SAR 40 to 70 a seat. For 3 or 4 people, a Camry at ${sar(camry('jed-mak'))} for the whole car is often cheaper, and it goes to your hotel.` },
    { question: 'Is the Camry cool enough in summer?', answer: 'Yes. The air conditioning reaches the back seat, so passengers in the rear stay cool too.' },
    { question: 'Can I book a Camry for Makkah Ziyarat?', answer: `Yes. The Makkah Ziyarat tour is ${sar(camry('mak-ziyarat'))} for a Camry, or you can hire it by the hour from ${sar(HOURLY)}. Tell us the places you want to visit.` },
];

const RELATED = [
    { label: 'Toyota Camry', href: '/fleet/toyota-camry' },
    { label: 'Hyundai Staria', href: '/fleet/hyundai-staria' },
    { label: 'Hyundai H1 Starex', href: '/fleet/hyundai-starex' },
    { label: 'Camry or Staria for Umrah?', href: BLOG_PATHS.camryOrStaria },
    { label: 'Too much luggage for your Umrah taxi?', href: HELP_PATHS.luggage },
    { label: 'Jeddah Airport Zamzam and luggage rules', href: BLOG_PATHS.jeddahZamzamLuggage },
    { label: 'Jeddah Airport to Makkah: train, bus or taxi?', href: BLOG_PATHS.trainBusTaxi },
    { label: 'How to book an Umrah taxi in Saudi Arabia', href: BLOG_PATHS.bookUmrahTaxi },
    { label: 'Umrah with elderly parents', href: BLOG_PATHS.elderlyWheelchair },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Camry for Umrah', 'Camry taxi how many passengers', 'Camry luggage capacity', 'Camry taxi Makkah', 'Camry Jeddah Airport to Makkah'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function CamryPeopleBagsPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Camry for Umrah" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    The <Link href="/fleet/toyota-camry" className={link}>Toyota Camry</Link> is the car many pilgrims picture when they book
                    an Umrah taxi: comfortable, quiet and the lowest fare in our fleet. But a question we hear often before a booking is
                    simple: will all of us, and all our bags, fit? This guide answers it with real numbers, so you book the right car the
                    first time.
                </p>
                <ShortAnswer>
                    A Camry has 5 seats, so it takes the driver and up to 4 passengers. Its boot is about 15.1 cubic feet (about 427 litres).
                    From our own trips, that usually holds 2 large checked suitcases and 2 cabin bags. So a Camry suits 1 to 4 people with
                    light luggage. If you have 4 people with 2 large suitcases each, you need a bigger car, such as a Hyundai Staria.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims in Camrys between Jeddah, Makkah and Madinah since
                    2015. Camry specifications checked against Saudi market listings in January 2027; fares from the Ahsas Cab rate list.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="glance">
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="The Camry at a Glance" />
                        <DataTable caption="Toyota Camry at a glance" headers={['', 'Toyota Camry']} rows={GLANCE} stickyFirstColumn />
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

            {/* Passengers */}
            <Section id="passengers" tone="muted">
                <SectionHeading title="How Many Passengers Fit in a Camry?" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>The Seat Count</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            The Camry has 5 seats: the driver, one passenger in front, and three across the back. So we take up to 4
                            passengers in a Camry. A fifth passenger needs a bigger car.
                        </p>
                        <DataTable caption="Camry seats and who they suit" headers={['Seat', 'Who it suits']} rows={SEATS} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>Three Adults in the Back</SubHeading>
                        <p className={prose}>
                            Three adults fit across the back for a short ride, such as Jeddah Airport to Makkah, about 1 to 1.5 hours. For a
                            long ride, such as Makkah to Madinah, about 4.5 to 5 hours, three adults in the back can be tight. Some families of
                            4 adults find a <Link href="/fleet/hyundai-staria" className={link}>Staria</Link> or{' '}
                            <Link href="/fleet/hyundai-starex" className={link}>H1 Starex</Link> more restful for that trip.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Children and Infants</SubHeading>
                        </div>
                        <p className={prose}>
                            A child counts as a passenger and needs a seat. If you are travelling with children, tell us their ages when you
                            book, so we plan the seats for the whole family.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Elders and Wheelchair Users</SubHeading>
                        <p className={prose}>
                            A sedan sits lower than a van, so getting in and out takes less of a step up. The front seat is usually the easiest
                            for an elder. A folding wheelchair takes space in the boot, which leaves less room for suitcases, so tell us about it
                            when you book. See <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>Umrah with elderly parents</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Riding in Ihram</SubHeading>
                        <p className={prose}>
                            Pilgrims in Ihram often sit more comfortably with a little space on each side. For 4 adults in Ihram with Umrah
                            bags, a larger car can make the ride to the Haram easier.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Luggage */}
            <Section id="luggage">
                <SectionHeading title="How Much Luggage Fits in a Camry?" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>The Boot</SubHeading>
                        <p className={`mb-6 ${prose}`}>
                            The Camry’s boot holds about 15.1 cubic feet, about 427 litres, with the rear seats up. The rear seats fold 60/40,
                            but on an Umrah trip those seats are usually full of people, so the boot is what you have.
                        </p>
                        <SubHeading>What Fits, From Our Own Trips</SubHeading>
                        <DataTable caption="What luggage fits in a Camry boot" headers={['Bags', 'Fits in a Camry boot?']} rows={BAG_FIT} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            This is our own experience, not a maker’s figure. Bag shape matters as much as size: hard cases waste corners,
                            soft bags fill them.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Why Umrah Luggage Is the Problem</SubHeading>
                        <p className={prose}>
                            Some pilgrims fly with a generous allowance. On Saudia, for example, economy passengers on international flights
                            can check two pieces of up to 23 kg each. Four pilgrims on that allowance can arrive with up to 8 large suitcases,
                            which no sedan boot takes. On the way home, Zamzam and gifts add more.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Zamzam on the Way Home</SubHeading>
                        </div>
                        <p className={prose}>
                            At Jeddah Airport, one factory sealed 5 litre Zamzam container is allowed, and it must not be inside a suitcase.
                            Each box needs its own space in the boot. See{' '}
                            <Link href={BLOG_PATHS.jeddahZamzamLuggage} className={link}>Jeddah Airport Zamzam and luggage rules</Link>.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Tips to Fit More</SubHeading>
                        </div>
                        <CheckList items={TIPS} />
                        <p className={`mt-4 ${prose}`}>
                            Still too many bags? See <Link href={HELP_PATHS.luggage} className={link}>too much luggage for your Umrah taxi</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Planner */}
            <Section id="planner" tone="muted">
                <SectionHeading
                    title="Will Your Group Fit? A Camry Fit Planner"
                    intro="This is our own planner, from loading Camrys for pilgrims. Count the people and the large checked suitcases in your group, then find your row."
                />
                <DataTable caption="Camry fit planner by people and suitcases" headers={['People', 'Large suitcases', 'Our pick', 'Why']} rows={PLANNER} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The rule of thumb: count large suitcases, not people. More than 2 or 3 big bags means it is time to look past the Camry.
                    For a full side by side comparison, see <Link href={BLOG_PATHS.camryOrStaria} className={link}>Camry or Staria for
                    Umrah</Link>.
                </p>
                <div className="mt-10">
                    <SubHeading>One Staria or Two Camrys?</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>
                        When a group does not fit in one Camry, some people think of booking two. One larger car is usually cheaper, and the
                        family rides together.
                    </p>
                    <DataTable caption="Two Camrys or one Staria, fares compared" headers={['Route', 'Two Camrys', 'One Staria or H1 Starex', 'You save']} rows={TWO_VS_ONE} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>Across a typical trip, one Staria instead of two Camrys saves several hundred riyals.</p>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading
                    title="Camry Fares on Every Umrah Route"
                    intro="All Ahsas Cab fares are for the whole car, not per person. No prepayment, no cancellation charge, pay after the ride in cash or by card."
                />
                <DataTable caption="Camry fares and cost per person for 4 people" headers={['Route', 'Camry fare', 'Per person, 4 people']} rows={FARES} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Hourly hire starts from {sar(HOURLY)}. Comparing the train for the airport ride? See{' '}
                    <Link href={BLOG_PATHS.trainBusTaxi} className={link}>Jeddah Airport to Makkah: train, bus or taxi</Link>.
                </p>
            </Section>

            {/* Comfort */}
            <Section id="comfort" tone="muted">
                <SectionHeading title="Camry Comfort by Trip Length" intro="This is our own guide from driving pilgrims, not a maker’s rating." />
                <DataTable caption="Camry comfort by trip and number of adults" headers={['Trip', 'Time', '2 adults', '3 adults', '4 adults']} rows={COMFORT} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The pattern: a Camry is an easy choice for short rides with any group up to 4, and for long rides with up to 3 adults.
                </p>
                <div className="mt-10">
                    <SubHeading>The Camry at Each Umrah Point</SubHeading>
                    <DataTable caption="What to know with a Camry at each Umrah point" headers={['Point', 'What to know with a Camry']} rows={POINTS} stickyFirstColumn />
                </div>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    Ready to book? See <Link href={BLOG_PATHS.bookUmrahTaxi} className={link}>how to book an Umrah taxi in Saudi Arabia</Link>.
                    More answers are in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section tone="muted">
                <SectionHeading title="Book a Camry for Your Umrah Trip" />
                <CtaBox href={WHATSAPP} button="Check if a Camry fits">
                    Send your flight, hotel, number of people and number of large bags on WhatsApp or call {BUSINESS_PHONE.display}. We
                    reply in under 5 minutes, 24 hours a day on WhatsApp, and tell you honestly if a Camry is enough or you need a bigger car.
                    Pay after the ride, no deposit, no cancellation charge.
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
                title="The Right Car for Your People and Bags"
                text={`Send your group size and bag count on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare for the whole car.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
