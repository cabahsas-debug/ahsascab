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
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.stariaPeopleBags;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Hyundai Staria for Umrah: How Many People and Bags Fit?';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Staria booking. From: , to: , date and time: , adults: , children (ages): , large suitcases: , Zamzam boxes: , wheelchair or stroller: ');
const MESSAGE = 'Staria booking. From (airport or hotel) to (hotel or city), (date and time). Flight (number) if airport. (Number) adults, (number) children (ages), (number) large suitcases, (number) Zamzam boxes. Wheelchair or stroller: (yes or no).';

const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
const S = (r: string) => rateFare(r, 'staria');
const per = (n: number, people: number) => (n % people === 0 ? sar(n / people) : `About ${sar(Math.round(n / people))}`);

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
const FARES = ROUTES.map(([label, id]) => [label, sar(S(id)), per(S(id), 5), per(S(id), 7)]);
const FARE_MIN = Math.min(...ROUTES.map(([, id]) => S(id)));
const FARE_MAX = Math.max(...ROUTES.map(([, id]) => S(id)));
const JED_MAK = S('jed-mak');

/** Economy train seat, Jeddah Airport to Makkah, in SAR; fares vary by date. */
const TRAIN_LOW = 40;
const TRAIN_HIGH = 70;
const STATION = S('mak-train');

const TOC = [
    { id: 'at-a-glance', label: 'At a glance' },
    { id: 'passengers', label: 'Passengers' },
    { id: 'luggage', label: 'Luggage' },
    { id: 'planner', label: 'Planner' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Passengers with us: up to 7.',
    'Versions sold in Saudi Arabia: 7 seats or 9 seats.',
    'Luggage: about 6 large suitcases plus hand bags, from our own trips.',
    'Size: about 5.25 m long and about 1.99 m tall, with a high ceiling and sliding side doors.',
    `Ahsas Cab Staria fares: from ${sar(FARE_MIN)} to ${sar(FARE_MAX)}, for the whole car.`,
];

const GLANCE = [
    ['Type', 'Large van (minivan)'],
    ['Passengers with Ahsas Cab', 'Up to 7'],
    ['Versions sold', '7 seats or 9 seats'],
    ['Luggage', 'About 6 large suitcases plus hand bags'],
    ['Doors', 'Sliding side doors and a tailgate'],
    ['Length and height', 'About 5,253 mm by 1,990 mm'],
    ['Best for', 'Families of 4 to 7, elders and children'],
    ['Jeddah Airport to Makkah', `${sar(JED_MAK)} for the whole car`],
];

const SEATS = [
    ['Front passenger', 'An elder, or anyone who gets car sick'],
    ['Second row', 'Grandparents, or parents with young children; closest to the sliding doors'],
    ['Third row', 'Older children and younger adults'],
];

const FIT = [
    ['4', 'Up to 6', 'Yes, with room to spare'],
    ['4', '7 or 8', 'Sometimes, with the rear seats slid forward; tell us the count so we can confirm'],
    ['5', 'Up to 6', 'Yes'],
    ['6', '6', 'Yes, a full boot'],
    ['7', 'Hand bags only, such as a ziyarat', 'Yes'],
    ['7', '7 (one each)', 'Tight; book a Hiace for the rides with suitcases'],
];

const PLANNER = [
    ['1 to 4', 'Up to 2', 'Camry', 'A Staria is more than you need'],
    ['3 or 4', '3 to 6', 'Staria', 'The bags decide it'],
    ['5 or 6', 'Up to 6', 'Staria', 'Room for people and bags'],
    ['7', 'Hand bags only', 'Staria', 'Full, but it works'],
    ['7', '7 or more', 'Hiace', 'Too many bags for a full Staria'],
    ['8 to 11', 'Any', 'Hiace', 'More than 7 passengers'],
];

const PACKING = [
    ['Large checked suitcases', 'In the back, heaviest at the bottom, flat on the floor', 'Keeps the load steady on the highway'],
    ['Zamzam boxes', 'In the back, upright, on top of or beside the suitcases', 'Keeps the sealed boxes upright and dry'],
    ['Folding wheelchair or stroller', 'In the back, loaded last', 'Comes out first at the hotel'],
    ['Cabin bags', 'At your feet', 'Leaves the back for big bags'],
    ['Passports, tickets, medicine, phone chargers', 'A small bag on your lap', 'Never in a suitcase in the back'],
    ['Water and snacks for children', 'Within reach of your seat', 'Easy to reach on a long ride'],
];

const POINTS = [
    ['Jeddah Airport, Terminal 1 or Terminal 4', 'The driver calls you after landing; room for the family’s checked bags'],
    ['Hajj and Umrah Terminal', 'Tell us this terminal when you book'],
    ['Your Makkah hotel near the Haram', 'Pilgrims in Ihram are dropped near the Haram, with help for luggage; sliding doors help on busy streets'],
    ['Abyar Ali Miqat, on the way from Madinah', 'About 14 km from Masjid an Nabawi; a stop can be arranged'],
    ['Your Madinah hotel, Markaziyah north or south', 'Busy just before and after each prayer; plan drops between prayers'],
    ['Madinah Airport', `About 15 to 20 km from the mosque; ${sar(S('mad-madair'))} from your hotel`],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes and tell you if a Staria fits your people, bags and Zamzam, or which car does.',
    'We confirm the ride and the fixed fare on WhatsApp.',
    'The driver calls you, meets you and helps with your luggage.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How many people fit in a Staria taxi?', answer: 'With Ahsas Cab, up to 7 passengers. The Staria is sold with 7 or 9 seats.' },
    { question: 'How many suitcases fit in a Staria?', answer: 'About 6 large suitcases plus hand bags, from our own trips. With 7 people each carrying a large suitcase, it gets tight, so we suggest a Hiace for the rides with suitcases.' },
    { question: 'Is a Staria good for elderly pilgrims?', answer: 'Yes, for most. It has a high ceiling and wide sliding doors. The step is higher than a sedan’s, so tell us if anyone needs help getting in.' },
    { question: 'How much is a Staria from Jeddah Airport to Makkah?', answer: `${sar(JED_MAK)} for the whole car, paid after the ride.` },
    { question: 'Can a Staria carry Zamzam for the whole family?', answer: 'Usually yes, along with your suitcases, as long as the total stays around 6 large items plus hand bags. Tell us the number of Zamzam boxes when you book the ride home.' },
    { question: 'Is a Staria comfortable from Makkah to Madinah?', answer: `Yes. On the 4.5 to 5 hour ride, each passenger has a proper seat, with room to rest. It is ${sar(S('mak-mad'))} for the whole car.` },
    { question: 'Is a Staria cheaper than the train for 7 people?', answer: `From Jeddah Airport to Makkah, a full Staria works out at about ${sar(Math.round(JED_MAK / 7))} each, against about SAR ${TRAIN_LOW} to ${TRAIN_HIGH} each for an economy train seat, before the ride from Makkah station. For 7 people with light bags, the Staria is usually cheaper and goes door to door.` },
    { question: 'Can I book a Staria for Madinah Ziyarat?', answer: `Yes. The Madinah Ziyarat in a Staria is ${sar(S('mad-ziyarat'))} for the whole car.` },
    { question: 'Can we book one Staria for our whole trip?', answer: 'Yes. Send every ride in one WhatsApp message, and we confirm the car and fare for each one. You pay after each ride.' },
];

const RELATED = [
    { label: 'Hyundai Staria', href: '/fleet/hyundai-staria' },
    { label: 'Camry or Staria for Umrah?', href: BLOG_PATHS.camryOrStaria },
    { label: 'Staria or Hiace for Umrah?', href: BLOG_PATHS.stariaOrHiace },
    { label: 'Hyundai H1 Starex', href: '/fleet/hyundai-starex' },
    { label: 'Toyota Hiace', href: '/fleet/toyota-hiace' },
    { label: 'Jeddah Airport Zamzam and luggage rules', href: BLOG_PATHS.jeddahZamzamLuggage },
    { label: 'Landing at Madinah Airport', href: BLOG_PATHS.landingMadinah },
    { label: 'Where to stay in Madinah', href: BLOG_PATHS.whereToStayMadinah },
    { label: 'Your complete Umrah transport plan', href: BLOG_PATHS.transportPlan },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: `Staria for Umrah: up to 7 passengers, room for a family’s suitcases, fares from SAR ${FARE_MIN} for the whole car. Book on WhatsApp ${BUSINESS_PHONE.display}.`,
        keywords: ['Staria for Umrah', 'Staria taxi Makkah', 'Staria luggage capacity', 'family van for Umrah', 'Staria Jeddah Airport to Makkah'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function StariaPeopleBagsPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Staria people and bags" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    The <Link href="/fleet/hyundai-staria" className={link}>Hyundai Staria</Link> is a car many Umrah families choose with us:
                    a tall, wide van with sliding doors, room for up to 7 passengers, and far more luggage space than a sedan. But a family
                    with grandparents, children, Zamzam and suitcases still wants to know one thing before booking: will it all fit? This
                    guide answers with real numbers and our own loading experience.
                </p>
                <ShortAnswer>
                    With Ahsas Cab, a Staria takes up to 7 passengers. From our trips, it takes about 6 large suitcases plus hand bags, so a
                    family of 4 to 6 with their suitcases fits well, and 7 people fit with light bags. Hyundai lists its 9 seat Staria Wagon
                    with up to 1,303 litres of cargo space, and the seats slide to trade room between people and bags. It costs{' '}
                    {sar(JED_MAK)} from Jeddah Airport to Makkah for the whole car.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims in Starias between Jeddah, Makkah and Madinah since
                    2015. Staria specifications checked against Hyundai and Saudi market listings in January 2027; fares from the Ahsas Cab
                    rate list.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="at-a-glance">
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="The Staria at a Glance" />
                        <DataTable caption="Hyundai Staria at a glance" headers={['', 'Hyundai Staria']} rows={GLANCE} stickyFirstColumn />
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
                <SectionHeading title="How Many Passengers Fit in a Staria?" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Seats and Versions</SubHeading>
                        <p className={prose}>
                            The Staria is sold in Saudi Arabia with 7 seats or 9 seats. The 7 seat version has larger second row seats that
                            recline and slide. The 9 seat wagon has three rows. With Ahsas Cab, a Staria takes up to 7 passengers, so each
                            person has a proper seat and there is room left for luggage.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Who Sits Where</SubHeading>
                        </div>
                        <DataTable caption="Who sits where in a Staria" headers={['Seat', 'Who it suits']} rows={SEATS} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>Children and Infants</SubHeading>
                        <p className={prose}>
                            Every child needs a seat and a seat belt. Tell us the number and ages of children when you book, so we plan the
                            seats for your whole family. Sliding doors make it easier to get children in and out on a busy hotel street.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Elders and Wheelchair Users</SubHeading>
                        </div>
                        <p className={prose}>
                            The Staria’s high ceiling means older pilgrims can get in without bending low. The step is still higher than a
                            sedan’s, so tell us if anyone needs help getting in. A folding wheelchair fits in the back with room left for
                            bags; count it as one large item when you book. See{' '}
                            <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>Jeddah Airport to Makkah with elderly parents</Link>.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Riding in Ihram</SubHeading>
                        </div>
                        <p className={prose}>
                            Four or five adults in Ihram have room to sit without squeezing, which matters on the ride from Jeddah Airport to
                            the Haram and on the longer ride from Abyar Ali to Makkah.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Luggage */}
            <Section id="luggage">
                <SectionHeading title="How Much Luggage Fits in a Staria?" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Cargo Space</SubHeading>
                        <p className={prose}>
                            Hyundai lists its 9 seat Staria Wagon with up to 1,303 litres of cargo space, and the rear seats slide forward to
                            make more room behind them. How much fits depends on the seat layout and on how many people ride. For comparison,
                            a Camry boot is about 427 litres; see{' '}
                            <Link href={BLOG_PATHS.camryPeopleBags} className={link}>how many people and bags fit in a Toyota Camry</Link>.
                        </p>
                        <div className="mt-6">
                            <SubHeading>What Fits, From Our Own Trips</SubHeading>
                        </div>
                        <DataTable caption="What fits in a Staria, from our trips" headers={['People', 'Large suitcases', 'Fits in a Staria?']} rows={FIT} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            This is our own experience, not a maker’s figure. Soft bags fit better than hard cases of the same size.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Umrah Luggage: Why the Staria Helps</SubHeading>
                        <p className={prose}>
                            Some airlines allow 2 checked bags of 23 kg each on international economy; Saudia does. A family of 3 on that
                            allowance can arrive with 6 large suitcases, which no sedan takes, but a Staria does.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Zamzam and Gifts on the Way Home</SubHeading>
                        </div>
                        <p className={prose}>
                            At Jeddah Airport, one factory sealed 5 litre Zamzam container is allowed, and it must not be inside a suitcase.
                            A family of 5 may carry 5 boxes on top of their bags. Tell us the number of Zamzam boxes when you book the ride
                            home. See <Link href={BLOG_PATHS.jeddahZamzamLuggage} className={link}>Jeddah Airport Zamzam and luggage rules</Link>.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Strollers and Wheelchairs</SubHeading>
                        </div>
                        <p className={prose}>
                            A folding stroller or wheelchair takes the space of about one large suitcase. Count it as a bag when you tell us
                            your luggage.
                        </p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>How to Pack a Staria for a Family</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>This is how we load a Staria for a full family, from our own trips.</p>
                    <DataTable caption="How to pack a Staria" headers={['Item', 'Where it rides', 'Why']} rows={PACKING} stickyFirstColumn />
                </div>
            </Section>

            {/* Planner */}
            <Section id="planner" tone="muted">
                <SectionHeading
                    title="Will Your Group Fit? A Staria Planner"
                    intro="This is our own planner, from loading Starias for pilgrims. Count people, large suitcases and Zamzam boxes."
                />
                <DataTable caption="Staria planner by people and bags" headers={['People', 'Large suitcases and Zamzam boxes', 'Our pick', 'Why']} rows={PLANNER} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The rule of thumb: a Staria takes about 6 large suitcases plus hand bags. A full Staria of 7 people works with light
                    bags; with a large suitcase each, move up to a Hiace. For where that line sits, see{' '}
                    <Link href={BLOG_PATHS.stariaOrHiace} className={link}>Staria or Hiace for Umrah</Link>, and for smaller groups,{' '}
                    <Link href={BLOG_PATHS.camryOrStaria} className={link}>Camry or Staria for Umrah</Link>.
                </p>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading
                    title="Staria Fares on Every Umrah Route"
                    intro="All Ahsas Cab fares are for the whole car, not per person. No prepayment, no cancellation charge, pay after the ride in cash or by card."
                />
                <DataTable caption="Staria fares by route" headers={['Route', 'Staria fare', 'Per person, 5 people', 'Per person, 7 people']} rows={FARES} stickyFirstColumn />
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Staria or Train for a Family?</SubHeading>
                        <p className={prose}>
                            For a family, the train’s per seat fare adds up fast. From Jeddah Airport to Makkah, economy is about SAR{' '}
                            {TRAIN_LOW} to {TRAIN_HIGH} a seat, so 5 people pay about {sar(TRAIN_LOW * 5)} to {sar(TRAIN_HIGH * 5)}, plus{' '}
                            {sar(STATION)} for a Staria from Makkah station, which is a few km from the Haram. A Staria is {sar(JED_MAK)} from
                            the airport door to your hotel, with the bags in the back. The train allows one bag up to 25 kg plus one hand item
                            per person. See{' '}
                            <Link href={BLOG_PATHS.trainBusTaxi} className={link}>Jeddah Airport to Makkah: train, bus or taxi</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>The Staria at Each Umrah Point</SubHeading>
                        <DataTable caption="The Staria at each Umrah point" headers={['Point', 'What to know with a Staria']} rows={POINTS} stickyFirstColumn />
                    </div>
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
                <SectionHeading title="Book a Staria for Your Family" />
                <CtaBox href={WHATSAPP} button="Will my family fit?">
                    Send your route, date, number of people, large suitcases and Zamzam boxes on WhatsApp or call {BUSINESS_PHONE.display}.
                    We reply in under 5 minutes, 24 hours a day on WhatsApp, and tell you honestly if a Staria fits or you need a bigger
                    car. Pay after the ride, no deposit, no cancellation charge.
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
                title="One Staria for the Whole Family"
                text={`Send your people and bag count on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare for the whole car.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
