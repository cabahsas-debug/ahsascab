import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, FareTable, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows } from '@/data/help-content';
import { EVENT_PATHS } from '@/data/events-content';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_GUIDES_PUBLISHED as PUBLISHED, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.landingJeddah;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Landing at Jeddah Airport for Umrah: Step by Step';
const DESCRIPTION = `Landing in Jeddah for Umrah? Ihram, immigration, bags, SIM, meeting your driver and the road to Makkah, step by step. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Jeddah Airport pickup. Flight number and landing time: , terminal: , people: , bags: , hotel in Makkah: ');
const MESSAGE = 'Jeddah Airport pickup. Flight (number), landing (date and time) at (terminal). (Number) people, (number) bags, in Ihram. Hotel: (name) in Makkah.';

const TOC = [
    { id: 'timeline', label: 'Arrival timeline' },
    { id: 'before', label: 'Before you land' },
    { id: 'airport', label: 'Inside the airport' },
    { id: 'driver', label: 'Driver and road to Makkah' },
    { id: 'mistakes', label: 'Mistakes to avoid' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Ihram: before the Miqat, on the plane; the crew usually announces it.',
    'Passport: valid for at least six months from your arrival date.',
    'Immigration: fingerprints and a photo are taken; e gates are being used at Jeddah to speed up entry.',
    'SIM cards: STC, Mobily and Zain counters are in the arrivals hall; you need your passport and a fingerprint.',
    'Umrah permit: you must have a Nusuk permit before you go to Masjid al Haram.',
    'Makkah: about 85 to 90 km from the airport.',
];

const TIMELINE = [
    ['1. Ihram and intention', 'On the plane, before the Miqat', 'Before landing'],
    ['2. Immigration', 'Passport control', '30 to 90 minutes in busy times'],
    ['3. Bags and customs', 'Baggage hall', '15 to 45 minutes'],
    ['4. SIM or WiFi', 'Arrivals hall', '10 to 20 minutes'],
    ['5. Meet your driver', 'Arrivals exit', '10 to 15 minutes'],
    ['6. Drive to Makkah', 'Jeddah to Makkah road', 'About 1 to 1.5 hours'],
    ['7. Check in, rest, perform Umrah', 'Your hotel and the Haram', 'At your Nusuk permit time'],
];

const NUSUK_TIME = [
    ['Immigration', '30 min', '90 min'],
    ['Bags and customs', '15 min', '45 min'],
    ['SIM or WiFi', '10 min', '20 min'],
    ['Meet your driver', '10 min', '15 min'],
    ['Drive to Makkah', '60 min', '90 min'],
    ['Hotel check in', '30 min', '30 min'],
    ['Total', 'About 2 hours 35 min', 'About 4 hours 50 min'],
];

const DOCUMENTS = [
    'Passport, valid for at least six months from your arrival date.',
    'Umrah visa or another visa that allows Umrah, printed and on your phone.',
    'Return or onward ticket; immigration can ask for it.',
    'Hotel booking and your Nusuk booking reference.',
    'Your driver’s WhatsApp number and the booking message, saved offline.',
    'Some Saudi riyals for small costs, or a card.',
];

const MIQAT = [
    ['Pakistan, India, Bangladesh, Southeast Asia', 'Yalamlam or Qarn al Manazil'],
    ['UK, Europe, Egypt, North Africa', 'Al Juhfah, near Rabigh'],
    ['Iraq and the north east', 'Dhat Irq'],
    ['Madinah, by road', 'Dhul Hulayfah'],
];

const TERMINALS = [
    ['Terminal 1', 'Main international terminal, with the Haramain train station in the same complex and the aquarium as a meeting landmark'],
    ['Terminal 4', 'Low cost airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air; North Terminal flights moved here from 17 October 2026'],
    ['Hajj and Umrah Terminal', 'Used in the Hajj and Umrah seasons for many pilgrim flights'],
];

const MISTAKES = [
    'Waiting to put on Ihram until you land in Jeddah.',
    'Leaving the baggage hall before reporting a missing bag.',
    'Not telling your driver which terminal you land at.',
    'Taking a ride from someone who walks up to you inside the terminal.',
    'Booking a Nusuk Umrah time too close to your landing time.',
    'Trying to call your driver on WhatsApp instead of sending a message or voice note.',
    'Carrying all documents in checked luggage instead of your hand bag.',
];

const CHECKLIST = [
    ['☐', 'Ihram on and intention made before the Miqat'],
    ['☐', 'Passport, visa, return ticket and hotel booking in your hand bag'],
    ['☐', 'Flight number sent to your driver'],
    ['☐', 'Immigration cleared, fingerprints taken'],
    ['☐', 'All bags collected; any missing bag reported'],
    ['☐', 'SIM bought or airport WiFi connected'],
    ['☐', 'Driver met at arrivals'],
    ['☐', 'Nusuk Umrah permit time checked'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the car and the fixed fare.',
    'The driver calls you after you land and agrees the meeting point.',
    'The driver loads your bags and drives you to your Makkah hotel.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'Where do I put on Ihram if I land in Jeddah?', answer: 'On the plane, before it crosses the Miqat. The Ministry of Hajj and Umrah says pilgrims arriving first at Jeddah must not wait until after landing. Many pilgrims change at home or at the departure airport.' },
    { question: 'How long does immigration take at Jeddah Airport?', answer: 'It depends on the season and how many flights land together. In busy periods allow 30 to 90 minutes. E gates are being used to speed up Umrah entry.' },
    { question: 'Can I buy a SIM card at Jeddah Airport?', answer: 'Yes. STC, Mobily and Zain counters are in the arrivals hall. You need your passport and a fingerprint, and prices are similar to city shops.' },
    { question: 'How do I find my driver at Jeddah Airport?', answer: 'Your Ahsas Cab driver calls you after you land and meets you at the arrivals exit. Use the free WiFi to message us on WhatsApp if you have no SIM.' },
    { question: 'Can I do Umrah straight after landing?', answer: 'Yes, once you have a Nusuk Umrah permit for that time. Many pilgrims check in, rest briefly in Ihram, and then go to the Haram.' },
    { question: 'How far is Makkah from Jeddah Airport?', answer: 'About 85 to 90 km, or about 1 to 1.5 hours by car.' },
    { question: 'When should I book my Nusuk Umrah time after landing?', answer: 'At least 3 hours after landing in quiet periods, and 5 hours or more in busy seasons. Immigration, bags, the drive and check in can take from about 2.5 to almost 5 hours.' },
    { question: 'Which Miqat does my flight from Pakistan cross?', answer: 'Flights from Pakistan usually cross Yalamlam or Qarn al Manazil. Follow the crew’s announcement, and enter Ihram earlier if you are unsure.' },
    { question: 'Can I call my driver on WhatsApp?', answer: 'WhatsApp calls are restricted in Saudi Arabia, but messages and voice notes work. Use the airport’s free WiFi to message us if you have no SIM.' },
];

const RELATED = [
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Jeddah Airport to Makkah: train, bus or taxi?', href: BLOG_PATHS.trainBusTaxi },
    { label: 'Jeddah Airport to Makkah with elderly parents', href: BLOG_PATHS.elderlyWheelchair },
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Nusuk transport booking problem?', href: HELP_PATHS.nusuk },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Jeddah Airport arrival for Umrah', 'what to do after landing in Jeddah for Umrah', 'Jeddah Airport immigration Umrah', 'Ihram before Jeddah', 'SIM card at Jeddah Airport'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function LandingJeddahPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Landing at Jeddah Airport" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={PUBLISHED.iso} label={PUBLISHED.label} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Your first Umrah begins the moment the plane touches down in Jeddah. Immigration, bags, a SIM card, finding your driver and
                    the road to Makkah all come before your first Tawaf, and doing them in the right order saves hours. This guide walks you
                    through every step, from your seat on the plane to your hotel; for the ride itself, see our{' '}
                    <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah taxi</Link> page.
                </p>
                <ShortAnswer>
                    Put on Ihram before the plane crosses the Miqat, because pilgrims who land first in Jeddah must not wait until after
                    landing. After you land, clear immigration with your passport and Umrah visa, collect your bags, buy a SIM in the arrivals
                    hall or use the free WiFi, then meet your driver at arrivals. The drive to a Makkah hotel takes about 1 to 1.5 hours. Rest,
                    check your Nusuk Umrah permit time, and then perform Umrah.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Checked by the Ahsas Cab team in Al Jamiah, Makkah, meeting pilgrims at Jeddah Airport since 2015. Steps checked against
                    the Ministry of Hajj and Umrah’s Umrah guide in December 2026. We update this guide when airport terminals or Umrah entry
                    rules change.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            {/* Timeline */}
            <Section id="timeline">
                <SectionHeading title="Your Arrival Timeline" />
                <DataTable caption="Your Jeddah Airport arrival timeline" headers={['Step', 'Where', 'Typical time']} rows={TIMELINE} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The times for steps 2 to 5 are our working estimates from meeting pilgrims at arrivals; they change with the season and
                    the number of flights landing together.
                </p>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>When to Book Your Nusuk Umrah Time</SubHeading>
                    <p className={`mb-6 ${prose}`}>
                        Add up the steps after landing to choose a Nusuk Umrah time you can actually reach. These are our working estimates.
                    </p>
                    <DataTable caption="Time from landing to hotel check in" headers={['Step', 'Quick arrival', 'Busy arrival']} rows={NUSUK_TIME} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        So book your Umrah time at least 3 hours after landing in quiet periods, and 5 hours or more in Ramadan, the winter
                        holidays and the first weeks of a new season; see the{' '}
                        <Link href={EVENT_PATHS.seasonOpening} className={link}>Umrah season opening guide</Link>.
                    </p>
                </div>
            </Section>

            {/* Before you land */}
            <Section id="before" tone="muted">
                <SectionHeading title="Before You Land" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Documents to Keep in Your Hand Bag</SubHeading>
                        <CheckList items={DOCUMENTS} />
                        <p className={`mt-4 ${prose}`}>Keep a photo of every document on your phone in case a paper copy goes missing.</p>
                    </div>
                    <div>
                        <SubHeading>Ihram on the Plane</SubHeading>
                        <p className={prose}>
                            If Jeddah is your first stop, the Ministry of Hajj and Umrah says you must enter Ihram before your flight passes the
                            Miqat; you cannot wait until you land in Jeddah. Many pilgrims change into Ihram clothes at home or at the departure
                            airport, then make the intention for Umrah when the crew announces that the plane is near the Miqat. After that, the
                            rules of Ihram apply for the whole journey to Makkah.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            If you fly to Madinah first, you do not need Ihram on the plane. You enter Ihram later, at Dhul Hulayfah, when you
                            travel from Madinah to Makkah.
                        </p>
                    </div>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Which Miqat Does Your Flight Cross?</SubHeading>
                        <DataTable caption="Miqat usually crossed by flights to Jeddah" headers={['Flying from', 'Miqat usually crossed']} rows={MIQAT} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            The exact point depends on the flight path, so follow the crew’s announcement. If you are unsure, enter Ihram earlier
                            rather than later.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Tell Your Driver Your Flight</SubHeading>
                        <p className={prose}>
                            Send your flight number and landing time before you board. If your flight changes, send the new time when you can. See{' '}
                            <Link href={HELP_PATHS.flightDelayed} className={link}>flight delayed at Jeddah Airport</Link> for what happens when you
                            land late.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Inside the airport */}
            <Section id="airport">
                <SectionHeading title="Inside Jeddah Airport" />
                <div>
                    <SubHeading>Step 1: Know Your Terminal</SubHeading>
                    <DataTable caption="Jeddah Airport terminals for Umrah pilgrims" headers={['Terminal', 'What to know']} rows={TERMINALS} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        Tell your driver which terminal you land at, so the pickup point is right. Thinking of the train from Terminal 1? Compare
                        it first in <Link href={BLOG_PATHS.trainBusTaxi} className={link}>train, bus or taxi from Jeddah Airport</Link>.
                    </p>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Step 2: Immigration</SubHeading>
                        <p className={prose}>
                            Follow the signs to passport control with your passport and visa ready. Officers take your fingerprints and a photo. The
                            General Directorate of Passports is also using e gates at Jeddah and Madinah airports to speed up Umrah entry. Stay calm
                            and keep your group together; queues are longest when several large flights land at once.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 3: Bags and Customs</SubHeading>
                        <p className={prose}>
                            Collect your bags and follow the customs rules: do not carry prohibited or restricted items. If a bag is missing, go to
                            the lost luggage desk in the baggage hall before you leave, with your baggage tag and boarding pass. Do not leave the
                            baggage hall without reporting it.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 4: SIM Card or WiFi</SubHeading>
                        <p className={prose}>
                            SIM and internet packages are sold in the arrivals hall. STC, Mobily and Zain counters are there, prices are similar to
                            city shops, and you need your passport and a fingerprint to register the SIM. If you do not want a SIM yet, connect to
                            the airport’s free WiFi and message your driver on WhatsApp. WhatsApp messages and voice notes work in Saudi Arabia, but
                            WhatsApp calls are restricted. More in{' '}
                            <Link href={HELP_PATHS.noSaudiSim} className={link}>no Saudi SIM? How to contact your driver</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 5: Money</SubHeading>
                        <p className={prose}>
                            Cards are accepted in most hotels, shops and taxis, but keep some riyals for small purchases. With Ahsas Cab you pay
                            after the ride, in cash or by card, so you do not need to change money before you meet your driver.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 6: Toilets, Water and Wudu</SubHeading>
                        <p className={prose}>
                            Use the toilets and refill water before you walk out, especially with children or elderly parents. The drive to Makkah
                            is about 1 to 1.5 hours, and you may want to stay in a state of wudu for your first Tawaf.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Driver and road */}
            <Section id="driver" tone="muted">
                <SectionHeading title="Meeting Your Driver and the Road to Makkah" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Step 7: Meet Your Driver at Arrivals</SubHeading>
                        <p className={prose}>
                            With Ahsas Cab, the driver calls you after you land and tells you where to meet at the arrivals exit of your terminal.
                            Stay in one place once you agree the meeting point, and send a photo of where you are standing if it is crowded. The
                            driver loads your bags and takes you to the car. If you cannot find each other, see{' '}
                            <Link href={HELP_PATHS.cantFindDriver} className={link}>can’t find your driver at Jeddah Airport</Link>.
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
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Avoid Unlicensed Drivers</SubHeading>
                        <p className={prose}>
                            People may walk up to you inside the terminal and offer a ride. Unlicensed passenger transport is fined SAR 5,000 under
                            Transport General Authority rules, and these rides often have no fixed price. If you take an official taxi, the meter
                            must be on. Complaints go to 19929. See{' '}
                            <Link href={HELP_PATHS.overcharging} className={link}>avoiding taxi overcharging at Jeddah Airport</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 8: The Drive to Makkah</SubHeading>
                        <p className={prose}>
                            The drive is about 85 to 90 km and takes about 1 to 1.5 hours, longer in Ramadan and at busy times. The road enters
                            Makkah through security checkpoints, where officers may check documents. Pilgrims in Ihram often recite the Talbiyah on
                            the way. Our drivers drop you as close to the Haram as the roads allow and help carry your luggage to the hotel; some
                            hotels sit in the pedestrian zone, so the last stretch is on foot. See{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Step 9: Check In, Rest, Then Umrah</SubHeading>
                        <p className={prose}>
                            Check in, leave your bags and rest if you are tired, but stay in Ihram. Open the Nusuk app, confirm your Umrah permit
                            time, then walk to Masjid al Haram for Tawaf and Sai. Authorities can check Nusuk permits at the checkpoints around the
                            Grand Mosque, so keep the permit ready on your phone.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Too Much Luggage or a Big Group?</SubHeading>
                        <p className={prose}>
                            Tell us the number of people and bags when you book, and we send the right car: a{' '}
                            <Link href="/fleet/toyota-camry" className={link}>Camry</Link> for up to 4, a Staria or Starex for up to 7, a{' '}
                            <Link href="/fleet/toyota-hiace" className={link}>Hiace</Link> for up to 11, or a Coaster for 17 to 21. See{' '}
                            <Link href={HELP_PATHS.luggage} className={link}>too much luggage for your Umrah taxi</Link> and{' '}
                            <Link href={HELP_PATHS.groupFlights} className={link}>group arriving on different flights</Link>.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Mistakes and checklist */}
            <Section id="mistakes">
                <SectionHeading title="Mistakes to Avoid on Arrival" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <CheckList items={MISTAKES} />
                        <p className={`mt-6 ${prose}`}>
                            Going on to Madinah later? See <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link>.
                            Flying into Madinah instead? See <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to
                            hotel</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Arrival Checklist</SubHeading>
                        <DataTable caption="Jeddah Airport arrival checklist" headers={['Done?', 'Task']} rows={CHECKLIST} />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading title="Fixed Fares From Jeddah Airport" intro="One price for the whole car, one way, from our published rate list." />
                <FareTable
                    caption="Fixed fares per car from Jeddah Airport"
                    headers={['Car', 'Passengers', 'To a Makkah hotel', 'To a Madinah hotel']}
                    rows={fareRows(['jed-mak', 'jed-mad'])}
                />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.
                </p>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <Section>
                <SectionHeading title="Book Your Airport Pickup" />
                <CtaBox href={WHATSAPP} button="Confirm my pickup">
                    Send your flight number on WhatsApp at {BUSINESS_PHONE.display}. We confirm the car and the fixed fare in under 5 minutes,
                    24 hours a day.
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
                title="Land in Jeddah, We Take You to Makkah"
                text={`Send your flight on WhatsApp or call ${BUSINESS_PHONE.display}. Your driver calls you after you land.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
