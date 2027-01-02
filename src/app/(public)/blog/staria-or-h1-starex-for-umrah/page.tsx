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

const PATH = BLOG_PATHS.stariaOrStarex;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Staria or H1 Starex for Umrah? The Real Difference';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, family van booking. From: , to: , date and time: , people: , large suitcases: , van preference (Staria, H1 Starex or either): ');
const MESSAGE = 'Family van booking. From (airport or hotel) to (hotel or city), (date and time). (Number) people, (number) large suitcases. Van preference: (Staria, H1 Starex or either), because (reason).';

const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
const S = (r: string) => rateFare(r, 'staria');
const X = (r: string) => rateFare(r, 'starex');
const each = (n: number, people: number) => (n % people === 0 ? sar(n / people) : `About ${sar(Math.round(n / people))}`);

/** Dimensions in mm, matching the Staria and H1 Starex fleet pages. */
const STARIA = { length: 5253, wheelbase: 3273, height: 1990 };
const STAREX = { length: 5150, wheelbase: 3200, height: 1925 };
const mm = (n: number) => `${n.toLocaleString('en-US')} mm`;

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
/** The two vans share one fare column; this holds on every route listed here. */
const SAME_FARE = ROUTES.every(([, id]) => S(id) === X(id));
const FARES = ROUTES.map(([label, id]) => [label, sar(S(id)), each(S(id), 5), each(S(id), 7)]);

const LADDER_CARS: [string, string, FareVehicleId, number][] = [
    ['Toyota Camry', 'Up to 4', 'camry', 4],
    ['Hyundai Staria or H1 Starex', 'Up to 7', 'staria', 7],
    ['Toyota Hiace', 'Up to 11', 'hiace', 11],
    ['Toyota Coaster', '17 to 21', 'coaster', 21],
];
const LADDER = LADDER_CARS.map(([name, pax, id, full]) => {
    const fare = rateFare('jed-mak', id);
    return [name, pax, sar(fare), each(fare, full)];
});

const TOC = [
    { id: 'side-by-side', label: 'Side by side' },
    { id: 'explained', label: 'The two vans' },
    { id: 'same', label: 'What stays the same' },
    { id: 'fares', label: 'Fares' },
    { id: 'when', label: 'When it matters' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'The Staria is the successor to the Starex, known in some markets as the H1 or Grand Starex.',
    `The Staria is about ${STARIA.length - STAREX.length} mm longer than the H1 Starex, with a wheelbase about ${STARIA.wheelbase - STAREX.wheelbase} mm longer.`,
    `The Staria is about ${STARIA.height - STAREX.height} mm taller overall.`,
    'With Ahsas Cab: both up to 7 passengers, both about 6 large suitcases, both the same fare.',
    'Both: fixed fare, pay after the ride, no cancellation charge.',
];

const SIDE = [
    ['Generation', 'Newer model, launched in 2021', 'Older model, sold internationally since 2007'],
    ['Length', `About ${mm(STARIA.length)}`, `About ${mm(STAREX.length)}`],
    ['Cabin', 'Taller, with a lower beltline and bigger windows', 'Classic van shape'],
    ['Drive', 'Front wheel drive', 'Rear wheel drive'],
    ['Passengers with us', 'Up to 7', 'Up to 7'],
    ['Jeddah Airport to Makkah', sar(S('jed-mak')), sar(X('jed-mak'))],
    ['Makkah to Madinah', sar(S('mak-mad')), sar(X('mak-mad'))],
];

const SIZE = [
    ['Length', `About ${mm(STARIA.length)}`, `About ${mm(STAREX.length)}, ${STARIA.length - STAREX.length} mm shorter`],
    ['Wheelbase', `About ${mm(STARIA.wheelbase)}`, `About ${mm(STAREX.wheelbase)}, ${STARIA.wheelbase - STAREX.wheelbase} mm shorter`],
    ['Overall height', `About ${mm(STARIA.height)}`, `About ${mm(STAREX.height)}, ${STARIA.height - STAREX.height} mm lower`],
];

const INSIDE = [
    ['Feel', 'Modern and open, with large windows', 'Practical and familiar'],
    ['Headroom', 'More, thanks to the taller cabin', 'Good'],
    ['Passengers with us', 'Up to 7', 'Up to 7'],
    ['Luggage, from our trips', 'About 6 large suitcases plus hand bags', 'About 6 large suitcases plus hand bags'],
];

const SAME = [
    'Up to 7 passengers',
    'The same fixed fare for the whole car',
    'No prepayment: pay after the ride, in cash or by card',
    'No cancellation charge',
    'The driver calls you after landing and helps with your luggage',
    'Pilgrims in Ihram are dropped near the Haram',
    'A team that speaks Urdu, Arabic and English',
];

const WHEN = [
    ['An elder who finds a high step hard', 'Yes, a little', 'Ask for a Staria, for its lower beltline and wider view when getting in'],
    ['A tall passenger on a long ride', 'Yes, a little', 'Ask for a Staria, for its taller cabin'],
    ['A family of 4 to 6 with normal bags', 'Not really', 'Either van works well'],
    ['A short ride, such as Jeddah Airport to Makkah', 'Not really', 'Either van'],
    ['7 people with light bags', 'Not really', 'Either van; both take up to 7'],
    ['More than 7 people, or 7 with a large suitcase each', 'Neither', 'Book a Toyota Hiace'],
    ['You want the lowest fare', 'No', 'Same fare for both'],
];

const MYTHS = [
    ['The Staria costs more', 'With Ahsas Cab, both cost exactly the same'],
    ['The Starex holds more people', 'With us, both take up to 7 passengers'],
    ['The Starex is bigger because it looks boxier', 'The Staria is longer and taller'],
    ['An older model means less safe', 'What matters is how a van is looked after; tell us if you have a concern'],
    ['You cannot choose', 'You can ask for one by name when you book'],
];

const HOW_TO_ASK = [
    'Say “Staria” or “H1 Starex” in your WhatsApp message.',
    'Add why, for example “an elder who finds steps hard”, so we understand what matters.',
    'We confirm in writing on WhatsApp which van is coming.',
    'If your preferred van is not free at that time, we tell you before the trip, and you decide.',
];

const POINTS = [
    ['Jeddah Airport, Terminal 1 or Terminal 4', 'The driver calls you after landing; tell us your terminal'],
    ['Your Makkah hotel near the Haram', 'Pilgrims in Ihram are dropped near the Haram, with help for luggage; plan drops between prayers'],
    ['Makkah Haramain station, Al Rusaifah', `A few km from the Haram; ${sar(S('mak-train'))} from your hotel in either van`],
    ['Abyar Ali Miqat', 'About 14 km from Masjid an Nabawi; a stop can be arranged on the way to Makkah'],
    ['Your Madinah hotel, Markaziyah north or south', 'Busy just before and after each prayer'],
    ['Madinah Airport', `About 15 to 20 km from the mosque; ${sar(S('mad-madair'))} from your hotel in either van`],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the fixed fare for your family van.',
    'We confirm the ride on WhatsApp, noting any van preference you gave.',
    'The driver calls you, meets you and helps with your luggage.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'What is the difference between the Staria and the H1 Starex?', answer: 'The Staria is the newer model that replaced the Starex. It is slightly longer and taller, with a lower beltline and bigger windows. With Ahsas Cab, both take up to 7 passengers at the same fare.' },
    { question: 'Is the Staria more expensive than the H1 Starex?', answer: `No. With Ahsas Cab, both cost the same: ${sar(S('jed-mak'))} from Jeddah Airport to Makkah, and ${sar(S('mak-mad'))} from Makkah to Madinah.` },
    { question: 'Which is better for elderly pilgrims?', answer: 'The Staria, a little, because its taller cabin and lower beltline make it easier to get in and out. Tell us about any mobility needs when you book.' },
    { question: 'Can I choose which van I get?', answer: 'Yes. Ask for the Staria or the H1 Starex by name when you book, and we confirm which van is coming in writing.' },
    { question: 'Is the H1 Starex the same as the Grand Starex?', answer: 'Yes. Hyundai sold the same van as the H1 in the Gulf and as the Grand Starex in some other countries.' },
    { question: 'Which van is better for Makkah to Madinah?', answer: 'Both are comfortable for up to 7 people on the 4.5 to 5 hour ride. A tall passenger or an elder may prefer the Staria.' },
    { question: 'Which van is better with a wheelchair and suitcases?', answer: 'Both can usually take a folding wheelchair with a family’s bags. Count the wheelchair as one large item, and tell us about it when you book.' },
    { question: 'Can I change van after booking?', answer: 'Yes. Message us on WhatsApp. There is no cancellation charge, and the fare stays the same between the two.' },
];

const RELATED = [
    { label: 'Hyundai Staria', href: '/fleet/hyundai-staria' },
    { label: 'Hyundai H1 Starex', href: '/fleet/hyundai-starex' },
    { label: 'Hyundai Staria for Umrah: how many people and bags fit?', href: BLOG_PATHS.stariaPeopleBags },
    { label: 'Staria or Hiace for Umrah?', href: BLOG_PATHS.stariaOrHiace },
    { label: 'Camry or Staria for Umrah?', href: BLOG_PATHS.camryOrStaria },
    { label: 'Landing at Jeddah Airport for Umrah', href: BLOG_PATHS.landingJeddah },
    { label: 'Madinah hotel to airport', href: BLOG_PATHS.leavingMadinah },
    { label: 'How to book an Umrah taxi in Saudi Arabia', href: BLOG_PATHS.bookUmrahTaxi },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: `Staria or H1 Starex for Umrah? Same fare, same 7 seats with us. See what differs, when it matters and how to ask. WhatsApp ${BUSINESS_PHONE.display}.`,
        keywords: ['Staria or H1 Starex', 'Staria vs Starex', 'H1 van Umrah', 'Hyundai van taxi Makkah', 'Starex taxi Jeddah'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function StariaOrStarexPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Staria or H1 Starex" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    On our fare list, the <Link href="/fleet/hyundai-staria" className={link}>Hyundai Staria</Link> and the{' '}
                    <Link href="/fleet/hyundai-starex" className={link}>Hyundai H1 Starex</Link> share one column: same fare, same number of
                    passengers. So pilgrims often ask us what the difference is, and whether it is worth asking for one over the other. The
                    short version: they are two generations of the same family van. This guide explains what changes, what does not, and when
                    it is worth saying which one you prefer.
                </p>
                <ShortAnswer>
                    The Staria is the newer model that replaced the H1 Starex (also called the Grand Starex). It is slightly longer and
                    taller, with a lower beltline and bigger windows. The H1 Starex is the older, proven design. With Ahsas Cab, both take up
                    to 7 passengers and {SAME_FARE ? 'cost the same' : 'cost about the same'}: {sar(S('jed-mak'))} from Jeddah Airport to
                    Makkah and {sar(S('mak-mad'))} from Makkah to Madinah. If you prefer one, ask for it by name when you book.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims in both vans between Jeddah, Makkah and Madinah since
                    2015. Van specifications checked against Hyundai and motoring sources in January 2027; fares from the Ahsas Cab rate list.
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
                        <DataTable caption="Hyundai Staria and H1 Starex side by side" headers={['', 'Hyundai Staria', 'Hyundai H1 Starex']} rows={SIDE} stickyFirstColumn />
                    </div>
                    <figure>
                        <Image
                            src={GUIDE.image}
                            alt={GUIDE.alt}
                            width={GUIDE.imageSize.width}
                            height={GUIDE.imageSize.height}
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="h-auto max-h-[520px] w-full rounded-[15px] object-contain"
                        />
                    </figure>
                </div>
            </Section>

            {/* Explained */}
            <Section id="explained" tone="muted">
                <SectionHeading title="The Two Vans, Explained" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>One Family, Two Generations</SubHeading>
                        <p className={prose}>
                            The H1 Starex, sold in some countries as the Grand Starex, was Hyundai’s family and passenger van for many years,
                            and this generation has been sold internationally since 2007. In 2021 Hyundai launched the Staria as its
                            successor, on a new front wheel drive platform; the Starex drives its rear wheels. Both are in our fleet.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Size</SubHeading>
                        </div>
                        <DataTable caption="Staria and H1 Starex size" headers={['', 'Staria', 'H1 Starex']} rows={SIZE} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>The Staria is a little bigger in every direction, so the cabin feels roomier.</p>
                    </div>
                    <div>
                        <SubHeading>Getting In and Out</SubHeading>
                        <p className={prose}>
                            Hyundai designed the Staria with a lower beltline and a taller cabin than the Starex, which gives passengers a
                            better view and more headroom when getting in. For elders, this can make a small but real difference. Both vans
                            have sliding side doors.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Inside</SubHeading>
                        </div>
                        <DataTable caption="Inside the Staria and the H1 Starex" headers={['', 'Staria', 'H1 Starex']} rows={INSIDE} stickyFirstColumn />
                        <div className="mt-6">
                            <SubHeading>On the Road</SubHeading>
                        </div>
                        <p className={prose}>
                            Both vans are built for long passenger trips and carry families between Jeddah, Makkah and Madinah. The Staria is
                            the more modern design; the Starex is the well tested one. For the 4.5 to 5 hour ride from Makkah to Madinah, both
                            are comfortable for a family of up to 7.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Same */}
            <Section id="same">
                <SectionHeading title="What Stays the Same" intro="Whichever van comes, these do not change with Ahsas Cab:" />
                <CheckList items={SAME} />
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Fares for the Staria and the H1 Starex"
                    intro="All fares are for the whole car, not per person. No prepayment, no cancellation charge, pay after the ride in cash or by card."
                />
                <DataTable caption="Staria and H1 Starex fares by route" headers={['Route', 'Staria or H1 Starex', 'Per person, 5 people', 'Per person, 7 people']} rows={FARES} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Because the fare is the same, choosing between them is only about comfort and preference, never about price.
                </p>
                <div className="mt-10">
                    <SubHeading>Where the Staria and H1 Starex Sit in Our Fleet</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>
                        This ladder shows where the two family vans fit between our other cars. Fares are Jeddah Airport to Makkah, for the
                        whole car.
                    </p>
                    <DataTable caption="Fleet ladder, Jeddah Airport to Makkah" headers={['Car', 'Passengers with us', 'Jeddah Airport to Makkah', 'Per person, full car']} rows={LADDER} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        The Staria and H1 Starex are the step between a sedan and a minibus. For 5 to 7 people they are the lowest fare per
                        car; for 8 or more, move up to a Hiace. See{' '}
                        <Link href={BLOG_PATHS.stariaOrHiace} className={link}>Staria or Hiace for Umrah</Link> and, for smaller groups,{' '}
                        <Link href={BLOG_PATHS.camryOrStaria} className={link}>Camry or Staria for Umrah</Link>.
                    </p>
                </div>
            </Section>

            {/* When */}
            <Section id="when">
                <SectionHeading
                    title="When the Difference Matters, and When It Does Not"
                    intro="This is our own guide from booking families in both vans."
                />
                <DataTable caption="When the choice of van matters" headers={['Your situation', 'Does it matter which van?', 'What we suggest']} rows={WHEN} stickyFirstColumn />
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Myths We Hear About the Two Vans</SubHeading>
                        <DataTable caption="Myths about the Staria and the H1 Starex" headers={['What people think', 'What is true']} rows={MYTHS} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>How to Ask for the Van You Prefer</SubHeading>
                        <NumberedList items={HOW_TO_ASK} />
                        <p className={`mt-4 ${prose}`}>
                            For the full booking steps, see{' '}
                            <Link href={BLOG_PATHS.bookUmrahTaxi} className={link}>how to book an Umrah taxi in Saudi Arabia</Link>. For
                            luggage in detail, see{' '}
                            <Link href={BLOG_PATHS.stariaPeopleBags} className={link}>how many people and bags fit in a Hyundai Staria</Link>.
                        </p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>The Family Van at Each Umrah Point</SubHeading>
                    <DataTable caption="The family van at each Umrah point" headers={['Point', 'What to know']} rows={POINTS} stickyFirstColumn />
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
                <SectionHeading title="Book a Staria or H1 Starex" />
                <CtaBox href={WHATSAPP} button="Book a family van">
                    Send your route, date, number of people and bags, and your van preference if any, on WhatsApp or call{' '}
                    {BUSINESS_PHONE.display}. We reply in under 5 minutes, 24 hours a day on WhatsApp. Pay after the ride, no deposit, no
                    cancellation charge.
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
                title="Staria or H1 Starex, One Fare"
                text={`Send your route and van preference on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare for the whole car.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
