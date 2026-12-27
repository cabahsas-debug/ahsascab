import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, FareTable, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';
import { EVENT_PATHS } from '@/data/events-content';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.abyarAliMiqat;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const camry = rateFare('mad-mak', 'camry');
const TITLE = 'Madinah to Makkah: Ihram at Abyar Ali Miqat Guide';
const DESCRIPTION = `Going from Madinah to Makkah for Umrah? Where to enter Ihram at Abyar Ali, what is there, timing and fares. Camry SAR ${camry}. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Madinah to Makkah for Umrah with a stop at Miqat Abyar Ali. Date and pickup time: , Madinah hotel: , Makkah hotel: , people: , bags: ');
const MESSAGE = 'Madinah to Makkah for Umrah on (date), pickup (time). Stop at Miqat Abyar Ali, please. Madinah hotel: (name). Makkah hotel: (name). (Number) people, (number) bags.';

const TOC = [
    { id: 'about', label: 'About the Miqat' },
    { id: 'steps', label: 'Step by step' },
    { id: 'planning', label: 'Planning the day' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Name: Miqat Dhul Hulayfah, Masjid ash Shajarah (Mosque of the Tree), Abyar Ali or Bir Ali.',
    'Distance: about 14 km from Masjid an Nabawi, on the western side of Wadi al Aqiq.',
    'Hours: open around the clock.',
    'Facilities: restrooms, wudu areas, Ihram changing areas, parking for buses and cars.',
    'Size: the second largest Miqat mosque, after Qarn al Manazil.',
    'By train: wear Ihram before boarding in Madinah and make your intention when the train passes the Miqat.',
];

const FACILITIES = [
    ['Prayer hall', 'Large mosque for the two rakat many pilgrims pray before Ihram'],
    ['Restrooms', 'Several restroom blocks on site'],
    ['Wudu areas', 'Wudu areas on site'],
    ['Ihram changing areas', 'For those who did not change at the hotel'],
    ['Parking', 'Courtyard redeveloped in 2026 so dozens of buses can arrive at the same time'],
    ['Opening hours', 'Open daily, around the clock'],
];

const WHERE_IHRAM = [
    ['Madinah, by car or bus', 'Masjid Dhul Hulayfah at Abyar Ali, on the way out of the city'],
    ['Madinah, by Haramain train', 'Wear Ihram before boarding; make the intention when the train passes the Miqat'],
    ['Abroad, flying into Jeddah', 'On the plane, before the Miqat on your flight path'],
    ['Jeddah, as a resident', 'From home'],
    ['Riyadh, Taif or the east', 'Qarn al Manazil'],
    ['Already in Makkah, for another Umrah', 'Outside the Haram boundary, usually Masjid Aisha at Taneem'],
];

const AT_MIQAT = [
    'Use the restroom and renew wudu.',
    'Pray two rakat in the mosque if it is not a disliked prayer time; many pilgrims time the stop for a prayer in congregation.',
    'Make your intention for Umrah and start reciting the Talbiyah: Labbayk Allahumma labbayk.',
    'From now on, the rules of Ihram apply.',
];

const DAY_TIME = [
    ['Madinah hotel to the Miqat', 'About 15 to 25 min'],
    ['Stop at the Miqat', 'About 20 to 40 min'],
    ['Drive to Makkah', 'About 4.5 to 5 hours'],
    ['Hotel check in', 'About 30 min'],
    ['Total from leaving your Madinah hotel', 'About 5 hours 35 min to 6 hours 35 min'],
];

const DEPARTURES = [
    ['After Fajr, around 6:00', '11:30 to 12:30', 'After a rest, in the afternoon or evening'],
    ['Around 10:00', '15:30 to 16:30', 'In the evening or at night'],
    ['After Asr', 'Late night', 'After Fajr the next day, when it is usually calmer'],
];

const MISTAKES = [
    'Passing the Miqat without entering Ihram. If you are unsure whether you will stop, make the intention before you leave Madinah.',
    'Making the intention at the hotel and then using perfume or clipping nails afterwards.',
    'Booking a Nusuk time too soon after you leave Madinah.',
    'Leaving important documents in the boot instead of your hand bag.',
    'Forgetting that the train does not stop at the Miqat.',
];

const CHECKLIST = [
    ['The night before', 'Pack bags, keep Ihram clothes and documents in your hand bag, confirm the pickup time with your driver'],
    ['Morning, at the hotel', 'Cut nails, ghusl, wear Ihram clothes, and use only unscented soap and items from now on'],
    ['At the Miqat', 'Restroom, wudu, two rakat if it is not a disliked time, intention, start the Talbiyah'],
    ['On the road', 'Keep reciting the Talbiyah; avoid what Ihram forbids'],
    ['In Makkah', 'Check in, rest if needed in Ihram, Umrah at your Nusuk time'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the car and the fixed fare.',
    'The driver comes to your Madinah hotel at the agreed time and loads your bags.',
    'The driver stops at the Abyar Ali Miqat, then drives on to Makkah.',
    'You pay after the ride at your Makkah hotel, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'Where is the Miqat for people coming from Madinah?', answer: 'At Dhul Hulayfah, in the Abyar Ali area, about 14 km from Masjid an Nabawi on the road to Makkah. The mosque there is Masjid ash Shajarah, also called Masjid Dhul Hulayfah.' },
    { question: 'Is Masjid Dhul Hulayfah open at night?', answer: 'Yes, it is open around the clock, every day.' },
    { question: 'Can I change into Ihram at the Miqat?', answer: 'Yes, there are changing areas, restrooms and wudu areas. Changing at your hotel is quicker in busy seasons.' },
    { question: 'How long does the stop at Abyar Ali take?', answer: 'About 20 to 40 minutes for most families, longer when many buses arrive together.' },
    { question: 'What if I take the train from Madinah to Makkah?', answer: 'Wear your Ihram before boarding and make your intention when the train passes the Miqat, shortly after leaving Madinah. The train does not stop there.' },
    { question: 'How long from the Miqat to Makkah?', answer: 'About 430 to 450 km, around 4.5 to 5 hours by car.' },
    { question: 'Is Abyar Ali the same as Bir Ali?', answer: 'Yes. Abyar Ali, Bir Ali, Dhul Hulayfah and Masjid ash Shajarah all refer to the same Miqat for people coming from Madinah.' },
    { question: 'Can I enter Ihram at my Madinah hotel?', answer: 'You can wear the Ihram clothes at the hotel. Many pilgrims make the intention at the Miqat itself. If you are worried you might pass the Miqat without stopping, many scholars allow making the intention before it; ask your own scholar.' },
    { question: 'What if I passed the Miqat without entering Ihram?', answer: 'Ask a scholar straight away. A common answer is to go back to the Miqat and enter Ihram there if you can, before starting Umrah.' },
];

const RELATED = [
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Makkah to Madinah: train, bus or taxi?', href: BLOG_PATHS.makkahMadinahTrain },
    { label: 'How many days in Makkah and Madinah?', href: BLOG_PATHS.daysItinerary },
    { label: 'Madinah Ziyarat', href: '/services/ziyarat-tours' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Nusuk transport booking problem?', href: HELP_PATHS.nusuk },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Madinah to Makkah Ihram Miqat', 'Abyar Ali Miqat', 'Masjid Dhul Hulayfah', 'Ihram from Madinah', 'Miqat for Madinah', 'Madinah to Makkah for Umrah'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function AbyarAliMiqatPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Ihram at Abyar Ali" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Many pilgrims start their trip in Madinah, then travel to Makkah for Umrah. If you do, you must enter Ihram at the Miqat for
                    the people of Madinah: Dhul Hulayfah, now called Abyar Ali, on the way out of the city. This guide explains where the
                    Miqat is, what you will find there, and how to plan the stop on your{' '}
                    <Link href="/services/makkah-madinah-taxi" className={link}>Madinah to Makkah taxi</Link> ride.
                </p>
                <ShortAnswer>
                    Masjid Dhul Hulayfah, also called Masjid ash Shajarah or the Abyar Ali mosque, is about 14 km from Masjid an Nabawi on the
                    road to Makkah and is open 24 hours. It has restrooms, wudu areas and rooms for changing into Ihram. Shower and wear your
                    Ihram clothes at your Madinah hotel, then stop at the Miqat to pray two rakat if you wish and make your intention for
                    Umrah. From there, Makkah is about 430 to 450 km, around 4.5 to 5 hours by car.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Checked by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims from Madinah to Makkah since 2015. Facts checked in
                    December 2026. We review this guide when the Miqat site or Umrah rules change.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            {/* About */}
            <Section id="about">
                <SectionHeading title="About Masjid Dhul Hulayfah" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Why This Miqat</SubHeading>
                        <p className={prose}>
                            The Prophet, peace be upon him, fixed Dhul Hulayfah as the Miqat for the people of Madinah. Anyone travelling from
                            Madinah to Makkah for Umrah or Hajj, residents and visitors alike, must enter Ihram here or before it. The area is also
                            known as Abyar Ali, after wells that were dug there.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Where It Is</SubHeading>
                        <p className={prose}>
                            The mosque stands in the Abyar Ali district, on the western side of Wadi al Aqiq, on the way out of Madinah towards
                            Makkah. The Pilgrim Experience Program puts it about 14 km from Masjid an Nabawi; older guides give 7 to 10 km,
                            depending on where they measure from. By car from the central area, it is usually a short drive.
                        </p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>What You Will Find There</SubHeading>
                    <DataTable caption="Facilities at Masjid Dhul Hulayfah, Abyar Ali" headers={['Facility', 'Notes']} rows={FACILITIES} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        The site covers about 178,000 square metres. In 2026 it was upgraded under the Al Madinah Region Development Authority to
                        increase capacity and services. In the busy seasons, many buses stop at the same time, so the changing areas can be
                        crowded; changing at your hotel saves time.
                    </p>
                </div>
                <div className="mt-10">
                    <SubHeading>Where to Enter Ihram, by Starting Point</SubHeading>
                    <DataTable caption="Where to enter Ihram, by starting point" headers={['You start from', 'Where you enter Ihram']} rows={WHERE_IHRAM} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        This page covers the first two rows. For flights into Jeddah, see{' '}
                        <Link href={BLOG_PATHS.landingJeddah} className={link}>landing at Jeddah Airport for Umrah</Link>.
                    </p>
                </div>
            </Section>

            {/* Steps */}
            <Section id="steps" tone="muted">
                <SectionHeading title="Step by Step: Madinah Hotel to Makkah Hotel" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Step 1: Get Ready at Your Hotel</SubHeading>
                        <p className={prose}>
                            Cut nails, trim hair if needed, and take a shower (ghusl) at your Madinah hotel. Men put on the two Ihram sheets; women
                            wear their normal modest clothes. Do not make the intention yet; that comes at the Miqat. Pack your bags the night
                            before so checkout is quick.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 2: Leave for the Miqat</SubHeading>
                        <p className={prose}>
                            Your driver picks you up at the hotel and drives the short way to Masjid Dhul Hulayfah. Tell us when you book that you
                            want to stop at the Miqat, so the driver plans for it.
                        </p>
                    </Card>
                </div>
                <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Step 3: At the Miqat</SubHeading>
                        <NumberedList items={AT_MIQAT} />
                        <p className={`mt-4 ${prose}`}>
                            Plan for a stop of about 20 to 40 minutes, longer in the busy seasons when many buses arrive together.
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
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Step 4: The Road to Makkah</SubHeading>
                        <p className={prose}>
                            From the Miqat, Makkah is about 430 to 450 km, around 4.5 to 5 hours by car on the Makkah to Madinah highway. Recite
                            the Talbiyah often on the way. Short stops for the toilet or prayer can be discussed when you book.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 5: Arrive at Your Makkah Hotel</SubHeading>
                        <p className={prose}>
                            Our drivers drop pilgrims in Ihram as close to the Haram as the roads allow and help carry luggage to the hotel. Hotels
                            in the pedestrian zone are reached on foot for the last stretch; see{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 6: Perform Umrah</SubHeading>
                        <p className={prose}>
                            Check in, rest if you need to while staying in Ihram, then go to Masjid al Haram at your Nusuk Umrah permit time for
                            Tawaf and Sai, and finish with cutting or shaving the hair.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Going by Train Instead?</SubHeading>
                        <p className={prose}>
                            The Haramain train does not stop at the Miqat. Put on your Ihram clothes before you board in Madinah, and make your
                            intention when the train passes the Miqat, shortly after leaving. Compare costs in{' '}
                            <Link href={BLOG_PATHS.makkahMadinahTrain} className={link}>Makkah to Madinah: train, bus or taxi</Link>.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Planning */}
            <Section id="planning">
                <SectionHeading title="Planning the Day" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>When to Book Your Nusuk Umrah Time</SubHeading>
                        <DataTable caption="Time from your Madinah hotel to check in at Makkah" headers={['Step', 'Time']} rows={DAY_TIME} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            These are our working estimates. Book your Umrah time at least 7 hours after you plan to leave your Madinah hotel, to
                            leave room for traffic or a longer stop.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Pick a Departure Time</SubHeading>
                        <DataTable caption="Departure times from Madinah and when to perform Umrah" headers={['Leave your Madinah hotel', 'Reach Makkah, about', 'Umrah']} rows={DEPARTURES} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>Check prayer times for your date in a prayer app.</p>
                    </div>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Mistakes to Avoid</SubHeading>
                        <CheckList items={MISTAKES} />
                    </div>
                    <div>
                        <SubHeading>For Women, Children and Elders</SubHeading>
                        <CheckList
                            items={[
                                'Women enter Ihram in their normal modest clothes; there is no special garment.',
                                'Children can perform Umrah; parents make the intention for very young children.',
                                <>Elders can change at the hotel so the Miqat stop is short. See <Link href={BLOG_PATHS.elderlyWheelchair} className={link}>Umrah with elderly parents</Link> for wheelchair and cart tips at the Haram.</>,
                            ]}
                        />
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>Your Ihram Checklist, Hour by Hour</SubHeading>
                    <DataTable caption="Ihram checklist from Madinah to Makkah" headers={['When', 'What to do']} rows={CHECKLIST} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        If you want to visit Quba, Uhud or Masjid al Qiblatain, do it on an earlier day with our{' '}
                        <Link href="/services/ziyarat-tours" className={link}>Madinah Ziyarat</Link>, not on the morning you leave for Makkah.
                        Ask your own scholar about any detail of Ihram you are unsure of.
                    </p>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading title="Fixed Fares: Madinah Hotel to Makkah Hotel" intro="One price for the whole car, with the Miqat stop, from our published rate list." />
                <FareTable caption="Fixed fares per car, Madinah hotel to Makkah hotel" headers={['Car', 'Passengers', 'Madinah to Makkah']} rows={fareRows(['mad-mak'])} />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.
                </p>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <Section>
                <SectionHeading title="Book Your Madinah to Makkah Ride With a Miqat Stop" />
                <CtaBox href={WHATSAPP} button="Confirm my car">
                    Send your hotel names, date and pickup time on WhatsApp at {BUSINESS_PHONE.display}, and tell us you want to stop at Abyar
                    Ali. We confirm the car and the fixed fare in under 5 minutes, 24 hours a day.
                </CtaBox>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>What Happens After You Message Us</SubHeading>
                        <NumberedList items={AFTER_MESSAGE} />
                        <p className={`mt-4 ${prose}`}>
                            Planning during the Hajj months? Umrah pauses for part of the year; see{' '}
                            <Link href={EVENT_PATHS.hajjSeason} className={link}>Hajj season and Umrah 2027</Link>.
                        </p>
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
                title="Madinah to Makkah, With Your Miqat Stop"
                text={`Send your hotels and date on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed price for the whole car, from SAR ${camry}.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
