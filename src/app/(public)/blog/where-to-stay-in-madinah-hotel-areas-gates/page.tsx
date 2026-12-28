import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, FareTable, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { fareRows, rateFare } from '@/data/help-content';
import { EVENT_PATHS } from '@/data/events-content';
import { FAQ_PATH } from '@/data/faq-hub';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.whereToStayMadinah;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Where to Stay in Madinah: Hotel Areas and Gates';
const CAMRY = rateFare('madair-mad', 'camry');
const HOURLY = rateFare('hourly', 'camry');
const DESCRIPTION = `Where to stay in Madinah: north or south of Masjid an Nabawi, women’s gates, outer areas and airport rides. Camry SAR ${CAMRY}. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, ride to my Madinah hotel. From (Madinah Airport or Makkah): , date and time: , hotel: , people: , bags: ');
const MESSAGE = 'Ride to my Madinah hotel. From (Madinah Airport or Makkah) on (date), (time). Hotel: (name), (north or south side if you know). (Number) people, (number) bags.';

const TOC = [
    { id: 'areas', label: 'Areas at a glance' },
    { id: 'central', label: 'The central area' },
    { id: 'outer', label: 'Staying further out' },
    { id: 'suits', label: 'Which area suits you' },
    { id: 'transfer', label: 'Airport transfer and drop points' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Central district: the Markaziyah, divided informally into north, south, east and west sides.',
    'Women’s entrances: mainly on the north side, Gates 25 to 29 and Gate 41.',
    'Hotels within about 200 metres of the gates cost the most.',
    'Outer districts: about 15 to 25 minutes by bus or taxi; Quba Road and beyond 25 to 40 minutes.',
    'Airport to the central area: about 20 to 30 minutes by car.',
];

const AREAS = [
    ['Central north', 'A few minutes to the women’s gates', 'Women, elders, Rawdah visits', 'Highest prices'],
    ['Central south', 'A few minutes to Bab al Salam', 'Men, the old mosque, Jannat al Baqi', 'Longer walk to women’s gates'],
    ['Central west', 'Short walk', 'Newer hotels, wide pedestrian streets', 'Prices vary'],
    ['Central east', 'Short walk', 'Near Jannat al Baqi', 'Check the gate nearest your hotel'],
    ['Outer districts, such as Aziziyah', '15 to 25 minutes by bus or taxi', 'Longer stays on a budget', 'A ride for every prayer'],
    ['Quba Road and beyond', '25 to 40 minutes by taxi', 'Lowest cost', 'Daily transport needed'],
];

const GATES = [
    ['King Fahd Gate', 'North', 'Main northern entrance; many hotels face it'],
    ['Gates 25 to 29', 'North', 'Main women’s entrances'],
    ['Gate 41', 'North east', 'Women’s entrance'],
    ['Bab al Salam', 'South', 'Entrance used by many pilgrims for the old mosque and the salam'],
];

const WALKING = [
    ['200 metres', '3 minutes', '30 minutes', '2 hours'],
    ['500 metres', '7 minutes', '1 hour 10 minutes', '4.5 hours'],
    ['1 km', '13 minutes', '2 hours 15 minutes', '9 hours'],
];

const FAR_HOTEL = [
    ['Walk or ride to each prayer', 'A few minutes on foot', '15 to 25 minutes each way by bus or taxi'],
    ['Daily time going to and from the mosque, for 3 prayers', 'About 30 to 45 minutes walking', 'About 1.5 to 2.5 hours on the road'],
    ['Daily transport cost', 'None', `Shuttle, bus fares or hire, for example 2 hours at SAR ${HOURLY} = SAR ${HOURLY * 2} a day`],
    ['Easy to pray all five prayers in the mosque', 'Yes', 'Harder, especially Fajr and Isha'],
];

const HOTEL_QUESTIONS = [
    'Which gate of Masjid an Nabawi is nearest, and how many metres away?',
    'How far is the nearest women’s entrance?',
    'Is there a lift, and a step free entrance?',
    'Is there a shuttle to the mosque, and how often does it run?',
    'Can you keep our bags after checkout?',
    'Where can a car stop to drop us with luggage?',
];

const SUITS = [
    ['Women travelling with family', 'Central north', 'Shortest walk to the women’s entrances and the Rawdah gates'],
    ['Elderly parents or a wheelchair user', 'Central north or the side nearest your preferred gate', 'Fewer long walks; ask the hotel about step free entrances and lifts'],
    ['Men who want the old mosque and Bab al Salam', 'Central south', 'Short walk to Bab al Salam and Jannat al Baqi'],
    ['Families on a budget, short stay', 'A little outside the 200 metre zone in the central area', 'Lower prices with a short walk'],
    ['Long stay on a tight budget', 'Outer districts', 'Cheaper rooms; plan daily transport'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the car and the fixed fare.',
    'At the airport, the driver calls you after you land; from Makkah, we confirm the pickup time on WhatsApp.',
    'The driver takes you to the closest drop point for your hotel and helps with your bags.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'Which side of Masjid an Nabawi is best for women?', answer: 'The north side. The main women’s entrances are Gates 25 to 29 and Gate 41, and most hotels on the north side are a 3 to 8 minute walk from them.' },
    { question: 'What is the Markaziyah in Madinah?', answer: 'The central district immediately around Masjid an Nabawi, informally divided into north, south, east and west sides.' },
    { question: 'Is it worth staying far from Masjid an Nabawi to save money?', answer: 'For long stays on a tight budget, it can be. For short stays, a central hotel usually saves hours each day and makes it easier to pray all five prayers in the mosque.' },
    { question: 'How far is Madinah Airport from the hotels near the mosque?', answer: 'About 15 to 20 km, around 20 to 30 minutes by car.' },
    { question: 'Can the taxi drop me at my hotel door?', answer: 'Where traffic allows. Near prayer times the streets are busy, so the driver stops at the closest point and helps with your bags.' },
    { question: 'Which gate is near Bab al Salam hotels?', answer: 'Hotels on the south side are close to Bab al Salam, the entrance many pilgrims use for the older part of the mosque and for sending salam.' },
    { question: 'Do hotels near Masjid an Nabawi have Green Dome views?', answer: 'Some hotels on the north and north west sides offer full or partial Green Dome views from upper floors. These rooms book out quickly in peak season.' },
    { question: 'Which side is closest to the Rawdah entrances for women?', answer: 'The north side, where the women’s entrances used for Rawdah visits face. You also need a Rawdah permit on Nusuk.' },
    { question: 'How much walking will I do in Madinah?', answer: 'About ten walks a day if you pray all five prayers in the mosque. From a hotel 200 metres away that is about 30 minutes a day; from 1 km away, over 2 hours.' },
];

const RELATED = [
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Landing at Madinah Airport for Umrah', href: BLOG_PATHS.landingMadinah },
    { label: 'Madinah hotel to airport departure guide', href: BLOG_PATHS.leavingMadinah },
    { label: 'Makkah and Madinah hotel transfers', href: '/services/hotel-transfers' },
    { label: 'Umrah with elderly parents', href: BLOG_PATHS.elderlyWheelchair },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['where to stay in Madinah', 'best area in Madinah near Masjid Nabawi', 'Markaziyah north or south', 'Madinah hotels near women’s gate', 'Madinah hotel transfer'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function WhereToStayMadinahPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Where to Stay in Madinah" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    In Madinah, your hotel’s location shapes your whole stay. Five prayers a day means up to ten walks to and from Masjid an
                    Nabawi, so a few hundred metres make a real difference, especially for women, elders and families. This guide explains
                    the hotel areas around the mosque, which gates each side is near, and how your airport ride and drop point work; for the
                    ride itself, see our <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to hotel</Link> page.
                </p>
                <ShortAnswer>
                    Stay in the Markaziyah, the central district around Masjid an Nabawi, if you can. The north side, along King Fahd Road
                    opposite King Fahd Gate, is closest to the main women’s entrances, Gates 25 to 29 and Gate 41. The south side is close to
                    Bab al Salam and the older part of the mosque. Outer districts such as Aziziyah are cheaper but 15 to 25 minutes away by
                    bus or taxi. Madinah Airport is about 15 to 20 km from the central area; a Camry with Ahsas Cab is SAR {CAMRY}.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims to Madinah hotels since 2015. Facts checked in
                    December 2026. Gate use can change with crowd management; we review this guide every few months.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="areas">
                <SectionHeading title="The Areas at a Glance" />
                <DataTable
                    caption="Madinah hotel areas compared"
                    headers={['Area', 'Walk or ride to the mosque', 'Good for', 'Trade off']}
                    rows={AREAS}
                    stickyFirstColumn
                />
            </Section>

            {/* Central area */}
            <Section id="central" tone="muted">
                <SectionHeading title="The Central Area: North, South, East and West" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Central North</SubHeading>
                        <p className={prose}>
                            The north side faces King Fahd Gate and the large northern expansion of the mosque. The main women’s prayer halls are
                            in the northern part, with women’s entrances along Gates 25 to 29 and Gate 41 on the north east corner. From most
                            hotels here, women can reach their gate in about 3 to 8 minutes on foot, under the large courtyard umbrellas. Many
                            hotels line King Fahd Road, and some upper floor rooms on the north and north west sides look towards the Green Dome.
                            Expect the highest prices in Madinah, and book early in peak season.
                        </p>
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
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Central South</SubHeading>
                        <p className={prose}>
                            The south side is close to Bab al Salam, the gate many pilgrims use for the older part of the mosque and for sending
                            salam at the grave of the Prophet, peace be upon him. It is also close to Jannat al Baqi. For men it is very
                            convenient; women usually walk a little longer to reach the women’s entrances.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Central West</SubHeading>
                        <p className={prose}>
                            The west side has many newer hotels and wide pedestrian streets. Walking times depend on which gate you use, so check
                            the distance from your hotel to the nearest gate before you book.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Central East</SubHeading>
                        <p className={prose}>
                            The east side is near Jannat al Baqi. As with every side, the walk depends on your hotel’s position and the gate you
                            use.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Gates to Know</SubHeading>
                        <DataTable caption="Masjid an Nabawi gates to know" headers={['Gate', 'Side', 'Why it matters']} rows={GATES} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Gate numbers and women’s entrances can change with crowd management, so follow the signs and the staff on the day.
                        </p>
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>Price Zones</SubHeading>
                            <p className={prose}>
                                Hotels within about 200 metres of the mosque gates cost the most but give the easiest access to all five prayers.
                                A few hundred metres further, prices usually drop while the walk stays short.
                            </p>
                        </div>
                        <div>
                            <SubHeading>Rawdah and the Women’s Side</SubHeading>
                            <p className={prose}>
                                The women’s entrances used for Rawdah visits face north, which is another reason women pilgrims often choose the
                                north side. Book your Rawdah time on Nusuk before you travel, as slots can fill weeks ahead.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>How Distance Adds Up Over a Day</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>
                        Five prayers in the mosque means about ten walks a day between your hotel and the gate. At an easy walking pace of about
                        4.5 km an hour, the daily total looks like this. These are our own calculations, before crowds at the gates.
                    </p>
                    <DataTable
                        caption="Walking time from your hotel to Masjid an Nabawi"
                        headers={['Hotel to nearest gate', 'One walk, about', 'Ten walks a day, about', 'Over a 4 night stay, about']}
                        rows={WALKING}
                        stickyFirstColumn
                    />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        For elders, children and anyone walking slowly, the difference is even bigger. A hotel 300 metres closer can give a
                        family back hours over a short stay.
                    </p>
                </div>
            </Section>

            {/* Outer */}
            <Section id="outer">
                <SectionHeading title="Staying Further Out" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Outer Districts</SubHeading>
                        <p className={prose}>
                            Districts such as Aziziyah and Al Salam are about 15 to 25 minutes from the mosque by bus or taxi. Hotels here are
                            cheaper, and some offer a shuttle to the central area. Areas along Quba Road and beyond are 25 to 40 minutes by taxi
                            and suit long stays where cost matters most.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Near Quba</SubHeading>
                        <p className={prose}>
                            Some pilgrims like being near Masjid Quba, the first mosque built in Islam, about 6 km from Masjid an Nabawi. It is
                            quieter, but you will need a ride to Masjid an Nabawi for most prayers. You can also visit Quba on a{' '}
                            <Link href="/services/ziyarat-tours" className={link}>Madinah Ziyarat</Link> morning instead.
                        </p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>What a Far Hotel Really Costs</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>
                        A cheaper room can come with a daily transport cost and a lot of time on the road. This example uses our hourly hire,
                        from SAR {HOURLY}, as a guide; a shuttle or bus may cost less.
                    </p>
                    <DataTable caption="Central hotel compared with an outer district hotel" headers={['', 'Central hotel', 'Outer district hotel']} rows={FAR_HOTEL} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        These are our working estimates. For short stays of 2 to 4 nights, the time saved by a central hotel is often worth more
                        than the difference in room price.
                    </p>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Questions to Ask Your Hotel Before You Book</SubHeading>
                    <CheckList items={HOTEL_QUESTIONS} />
                    <p className={`mt-4 ${prose}`}>Send us the hotel’s answer to the last question, and we plan the drop point with your driver.</p>
                </div>
            </Section>

            <Section id="suits" tone="muted">
                <SectionHeading title="Which Area Suits You?" />
                <DataTable caption="Best Madinah hotel area for your group" headers={['You are', 'Best area', 'Why']} rows={SUITS} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Travelling with elders? See <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>Umrah with elderly parents or a
                    wheelchair</Link> for the right car and Haram tips.
                </p>
            </Section>

            {/* Transfers */}
            <Section id="transfer">
                <SectionHeading title="Airport Transfer and Drop Points" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>From Madinah Airport to Your Hotel</SubHeading>
                        <p className={prose}>
                            The drive from Prince Mohammad bin Abdulaziz Airport to the central area is about 20 to 30 minutes on King Khalid
                            Road. With Ahsas Cab, the driver calls you after you land, meets you at arrivals and helps with your bags. See{' '}
                            <Link href={BLOG_PATHS.landingMadinah} className={link}>landing at Madinah Airport for Umrah</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Where the Car Can Stop</SubHeading>
                        <p className={prose}>
                            The streets right around the mosque get very busy near prayer times, and some areas are pedestrian only. The driver
                            stops at the closest point traffic allows to your hotel entrance and helps with your bags. Send your hotel name when
                            you book, so the driver knows the best side to approach from.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Coming From Makkah</SubHeading>
                        <p className={prose}>
                            The drive from Makkah to the central area of Madinah is about 4.5 to 5 hours. Plan to arrive outside the busiest prayer
                            times if you can, when the streets around the mosque are easier. See{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link>, and for hotel to hotel
                            rides in either city, <Link href="/services/hotel-transfers" className={link}>Makkah and Madinah hotel transfers</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Getting Around Once You Are in Madinah</SubHeading>
                        <CheckList
                            items={[
                                'Walk to the mosque if you stay in the central area.',
                                'Use the hotel shuttle or a taxi from outer districts.',
                                `Book our hourly hire from SAR ${HOURLY} for shopping or a late return from the mosque.`,
                                'Do Quba, Uhud and Masjid al Qiblatain on a Madinah Ziyarat morning.',
                            ]}
                        />
                    </Card>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Book Early in Busy Seasons</SubHeading>
                    <p className={prose}>
                        Central hotels can fill early in Ramadan and the winter holidays. See{' '}
                        <Link href={EVENT_PATHS.ramadan} className={link}>Ramadan Umrah transport</Link>, and split your nights with{' '}
                        <Link href={BLOG_PATHS.daysItinerary} className={link}>how many days in Makkah and Madinah</Link>.
                    </p>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading title="Fixed Fares to and From Madinah Hotels" intro="One price for the whole car, from our published rate list." />
                <FareTable
                    caption="Fixed fares per car for Madinah hotel rides"
                    headers={['Car', 'Passengers', 'Madinah Airport to hotel', 'Madinah hotel to Madinah Airport', 'Makkah to Madinah hotel', 'Madinah Ziyarat']}
                    rows={fareRows(['madair-mad', 'mad-madair', 'mak-mad', 'mad-ziyarat'])}
                />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.
                </p>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    More questions are answered in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section tone="muted">
                <SectionHeading title="Book Your Madinah Hotel Transfer" />
                <CtaBox href={WHATSAPP} button="Book my hotel ride">
                    Send your hotel name and flight or travel time on WhatsApp or call {BUSINESS_PHONE.display}. We confirm the car and the
                    fixed fare in under 5 minutes, 24 hours a day on WhatsApp.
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
                title="Tell Us Your Madinah Hotel, We Plan the Drop"
                text={`Send your hotel and travel time on WhatsApp or call ${BUSINESS_PHONE.display}. We confirm the car in minutes.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
