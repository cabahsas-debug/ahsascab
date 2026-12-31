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
import type { FareVehicleId } from '@/data/home-content';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.bookUmrahTaxi;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'How to Book an Umrah Taxi in Saudi Arabia: Checklist';
const JED_MAK = rateFare('jed-mak', 'camry');
const HOURLY = rateFare('hourly', 'camry');
const DESCRIPTION = `Book an Umrah taxi in Saudi Arabia the safe way: steps, licence checks, red flags and fixed fares from SAR ${JED_MAK}. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Umrah taxi booking. Flight number and landing time: , terminal: , people: , large bags: , rides needed: , hotels: ');
const MESSAGE = 'Umrah taxi booking. Flight (number), landing Jeddah (date and time), terminal (number). (Number) adults, (number) children, (number) large bags. Rides needed: (Jeddah Airport to Makkah / Makkah to Madinah / Ziyarat / to the airport) on (dates). Hotels: (Makkah hotel), (Madinah hotel).';

const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;

/** Column order for every fare table on this page. */
const CARS: [string, FareVehicleId, number][] = [
    ['Camry, 4 people', 'camry', 4],
    ['Staria or H1 Starex, 7 people', 'staria', 7],
    ['Hiace, 11 people', 'hiace', 11],
    ['GMC, 7 people', 'gmc', 7],
    ['Coaster, 21 people', 'coaster', 21],
];

const FARE_LIST: [string, string][] = [
    ['Jeddah Airport to Makkah', 'jed-mak'],
    ['Makkah to Jeddah Airport', 'mak-jed'],
    ['Makkah to Madinah, either way', 'mak-mad'],
    ['Jeddah Airport to Madinah', 'jed-mad'],
    ['Madinah to Jeddah Airport', 'mad-jed'],
    ['Madinah Airport to hotel', 'madair-mad'],
    ['Madinah hotel to Madinah Airport', 'mad-madair'],
    ['Madinah Ziyarat', 'mad-ziyarat'],
];
const FARE_ROWS = FARE_LIST.map(([label, id]) => [label, ...CARS.map(([, v]) => String(rateFare(id, v)))]);

/** A common four ride trip: arrival, Makkah to Madinah, Madinah Ziyarat, then the ride home. */
const VIA_JEDDAH = ['jed-mak', 'mak-mad', 'mad-ziyarat', 'mad-jed'];
const VIA_MADINAH = ['jed-mak', 'mak-mad', 'mad-ziyarat', 'mad-madair'];
const total = (rides: string[], v: FareVehicleId) => rides.reduce((sum, r) => sum + rateFare(r, v), 0);
const BUDGET = CARS.map(([car, v, seats]) => {
    const jed = total(VIA_JEDDAH, v);
    const mad = total(VIA_MADINAH, v);
    return [car, sar(jed), `About ${sar(Math.round(jed / seats))}`, sar(mad), `About ${sar(Math.round(mad / seats))}`];
});
const SAVE_CAMRY = total(VIA_JEDDAH, 'camry') - total(VIA_MADINAH, 'camry');
const SAVE_HIACE = total(VIA_JEDDAH, 'hiace') - total(VIA_MADINAH, 'hiace');

const TOC = [
    { id: 'options', label: 'Booking options' },
    { id: 'steps', label: 'Step by step' },
    { id: 'check', label: 'What to check' },
    { id: 'fares', label: 'Fares' },
    { id: 'budget', label: 'Trip budget' },
    { id: 'pickup', label: 'Pickup points' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Carrying passengers without a licence is fined SAR 5,000 in Saudi Arabia.',
    'Saudi guidance asks Umrah pilgrims to use authorised transport, such as taxis that show driver details and company badges.',
    'During the Hajj period, operators must not take visit visa holders into Makkah; fines go up to SAR 100,000.',
    'A fixed fare for the whole car is easier to plan than a meter or a price agreed at the curb.',
    'Ahsas Cab: no prepayment, no cancellation charge, replies on WhatsApp in under 5 minutes.',
];

const OPTIONS = [
    ['Umrah taxi company, booked ahead', 'WhatsApp or phone before you fly', 'Fixed, for the whole car', 'Driver meets you; match the car to your bags'],
    ['Official airport taxi', 'Taxi stand outside arrivals', 'Meter or quoted at the stand', 'No booking needed; queues in busy hours'],
    ['Ride hailing app', 'Uber, Careem and others', 'Shown in the app', 'Needs data or Wi Fi on landing; car size can vary'],
    ['Hotel or package transfer', 'Through your hotel or agent', 'Often included or fixed', 'Check what is included before you pay'],
    ['Driver who walks up to you', 'Inside the terminal', 'Agreed on the spot', 'Avoid: may be unlicensed'],
];

const RIDES = [
    ['Jeddah Airport to your Makkah or Madinah hotel', 'The day you land'],
    ['Makkah to Madinah, or Madinah to Makkah', 'In the middle of the trip'],
    ['Ziyarat in Makkah or Madinah', 'Any free day'],
    ['Hotel to Jeddah or Madinah Airport', 'The day you fly home'],
];

const DETAILS = [
    'Flight number, date and landing time',
    'Arrival terminal (Terminal 1, Terminal 4 or the Hajj and Umrah Terminal)',
    'Hotel name in Makkah or Madinah',
    'Number of adults, children and infants',
    'Number of large bags, and any wheelchair or walker',
    'Whether you will be in Ihram',
];

const WHEN_TO_BOOK = [
    ['Normal Umrah months', 'A few days before you fly'],
    ['Ramadan, especially the last 10 nights', 'As early as you can'],
    ['Winter school holidays', 'As early as you can'],
    ['Start of the Umrah season after Hajj', 'As early as you can'],
];

const RED_FLAGS = [
    ['A driver walks up to you inside the terminal', 'Travel guides advise avoiding drivers who approach you inside; they may be unlicensed'],
    ['No company name or licence details', 'You have no one to call if something goes wrong'],
    ['A price per person that grows at the end', 'The total can end up higher than a whole car fare'],
    ['Full payment asked before you land', 'You carry the risk if the driver does not come'],
    ['A car far too small for your bags', 'Bags on laps or a second car at extra cost'],
    ['An offer to take a visit visa holder into Makkah during the Hajj period', 'Not allowed; fines go up to SAR 100,000 and the vehicle can be confiscated'],
];

const WHICH_CAR = [
    ['Toyota Camry', 'Up to 4', 'Couples and small families with normal bags'],
    ['Hyundai Staria or H1 Starex', 'Up to 7', 'Families with more bags'],
    ['Toyota Hiace', 'Up to 11', 'Large families and small groups'],
    ['GMC Yukon', 'Up to 7', 'A more premium ride'],
    ['Toyota Coaster', '17 to 21', 'Groups travelling together'],
];

const MISSING = [
    ['Arrival terminal', 'Driver waits at Terminal 1 while you land at Terminal 4', 'Check your ticket or airline app and send the terminal'],
    ['Bag count', 'A Camry comes for 8 large suitcases', 'Send the number of large bags, not just people'],
    ['Hotel name in Arabic or exact spelling', 'Time lost finding the hotel near the Haram', 'Send the hotel name and the booking map pin'],
    ['Ihram or not', 'No plan for a drop near the Haram', 'Say if you will land in Ihram'],
    ['Children and infants', 'Not enough seats planned for the whole family', 'Send ages of children'],
    ['Phone not working on landing', 'Driver cannot reach you', 'Turn on roaming or get a SIM after customs'],
];

const PICKUP = [
    ['Jeddah Airport, Terminal 1', 'North Jeddah', 'Saudia and many international airlines; the driver calls you after landing'],
    ['Jeddah Airport, Terminal 4', 'North Jeddah', 'Wizz Air, AJet, SalamAir, Pegasus and Akasa'],
    ['Hajj and Umrah Terminal', 'Jeddah Airport', 'Tell us this terminal when you book'],
    ['Madinah Airport', '15 to 20 km from Masjid an Nabawi', 'One main terminal; SIM booths are after customs'],
    ['Your Makkah hotel', 'Near the Haram or in districts such as Al Jamiah', 'Pilgrims in Ihram are dropped near the Haram, with help for luggage'],
    ['Your Madinah hotel', 'Markaziyah north or south side, or outer districts', 'Busy just before and after each prayer'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the right car for each ride and the fixed fares.',
    'We confirm every ride on WhatsApp, with dates, terminals and hotels.',
    'On each day, the driver calls you, meets you and helps with your luggage.',
    'You pay after each ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How do I book an Umrah taxi in Saudi Arabia?', answer: 'Send your flight, terminal, hotel, number of people and bags to a licensed company on WhatsApp or by phone. Get a fixed fare for the whole car in writing, and confirm how and when you pay.' },
    { question: 'How far ahead should I book?', answer: 'A few days ahead in normal months. Book as early as you can for Ramadan, the winter holidays and the start of the Umrah season.' },
    { question: 'Do I have to pay in advance?', answer: 'Not with Ahsas Cab. There is no prepayment; you pay after the ride, in cash or by card.' },
    { question: 'How can I tell if a taxi is licensed?', answer: 'Ask for the company’s licence details, and look for driver details and company badges. Saudi guidance asks Umrah pilgrims to use authorised transport.' },
    { question: 'Is a taxi or the train better for Umrah?', answer: 'For one or two people with light bags, the train can be cheaper. For three or more people, or many bags, a taxi is often cheaper and easier.' },
    { question: 'Can I book all my Umrah rides at once?', answer: 'Yes. Send all your rides in one WhatsApp message and we confirm each car and fare.' },
    { question: 'What if my flight changes?', answer: 'Send us the new flight number and time on WhatsApp. There is no cancellation charge, and we update your booking.' },
    { question: 'Do you accept card payment?', answer: 'Yes. You pay after the ride, in cash or by card.' },
    { question: 'Can a taxi take a visit visa holder to Makkah during the Hajj period?', answer: 'No. During the Hajj period, transport operators must not take visit visa holders into Makkah or the holy sites. Fines go up to SAR 100,000, and the vehicle can be confiscated.' },
];

const RELATED = [
    { label: 'Umrah Taxi Service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Landing at Jeddah Airport for Umrah', href: BLOG_PATHS.landingJeddah },
    { label: 'Madinah first or Makkah first', href: BLOG_PATHS.madinahOrMakkahFirst },
    { label: 'Umrah taxi vs Uber, Careem and airport taxis', href: BLOG_PATHS.taxiVsApps },
    { label: 'Your complete Umrah transport plan', href: BLOG_PATHS.transportPlan },
    { label: 'Landing at Madinah Airport', href: BLOG_PATHS.landingMadinah },
    { label: 'When to leave Makkah for Jeddah Airport', href: BLOG_PATHS.leaveMakkahJeddah },
    { label: 'Jeddah Airport Zamzam and luggage rules', href: BLOG_PATHS.jeddahZamzamLuggage },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['book Umrah taxi Saudi Arabia', 'Umrah taxi booking', 'licensed taxi for Umrah', 'Umrah taxi fares', 'Umrah transport Makkah Madinah'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function BookUmrahTaxiPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="How to Book an Umrah Taxi" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Booking a taxi for Umrah should be simple: you send your flight and hotel, you get a fixed price, and a driver meets you.
                    But first time pilgrims often meet drivers who walk up inside the terminal, quote one price and ask for more later, or
                    ask for money before the trip. This guide shows you how to book an Umrah taxi in Saudi Arabia step by step, what to check
                    before you say yes, and what the main routes should cost. For the full service, see{' '}
                    <Link href="/umrah-taxi-service-saudi-arabia" className={link}>Umrah Taxi Service in Saudi Arabia</Link>.
                </p>
                <ShortAnswer>
                    Book a licensed company before you fly, by WhatsApp or phone. Send your flight number, arrival terminal, hotel, number of
                    people and number of bags. Get a fixed fare for the whole car in writing, and choose a company that lets you pay after the
                    ride. Avoid drivers who approach you inside the airport. With Ahsas Cab, Jeddah Airport to Makkah starts at SAR {JED_MAK}{' '}
                    for a Camry, paid after the ride.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims between Jeddah, Makkah and Madinah since 2015. Licence
                    and fine rules checked against Saudi news reports in December 2026; fares from the Ahsas Cab rate list.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            <Section id="options">
                <SectionHeading title="Your Booking Options at a Glance" />
                <DataTable caption="Ways to get an Umrah taxi in Saudi Arabia" headers={['Option', 'How you book', 'Price', 'Good to know']} rows={OPTIONS} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    For an honest comparison of apps, airport taxis and booked cars, see{' '}
                    <Link href={BLOG_PATHS.taxiVsApps} className={link}>Umrah taxi vs Uber, Careem and airport taxis</Link>.
                </p>
            </Section>

            {/* Steps */}
            <Section id="steps" tone="muted">
                <SectionHeading title="How to Book an Umrah Taxi, Step by Step" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Step 1: Pick Your Rides</SubHeading>
                        <p className={`mb-4 ${prose}`}>A typical Umrah trip needs three to five rides. Write them down before you contact anyone.</p>
                        <DataTable caption="Rides a typical Umrah trip needs" headers={['Ride', 'When you need it']} rows={RIDES} />
                        <p className={`mt-4 ${prose}`}>
                            Not sure of the order? See <Link href={BLOG_PATHS.madinahOrMakkahFirst} className={link}>Madinah first or Makkah
                            first</Link>, or map every ride with{' '}
                            <Link href={BLOG_PATHS.transportPlan} className={link}>your complete Umrah transport plan</Link>.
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
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Step 2: Send the Right Details</SubHeading>
                        <p className={`mb-4 ${prose}`}>A good company will ask for these. Sending them in one message saves time and avoids the wrong car showing up.</p>
                        <CheckList items={DETAILS} />
                    </div>
                    <div>
                        <SubHeading>Step 3: Get the Fare in Writing</SubHeading>
                        <p className={prose}>
                            Ask for one fixed price for the whole car, not per person, and ask what it includes: tolls (Saudi highways have
                            none), waiting, extra stops and help with luggage. Keep the WhatsApp message as your record.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Step 4: Confirm How You Pay</SubHeading>
                        </div>
                        <p className={prose}>
                            Ask whether you pay before or after the ride, and whether cash or card is accepted. With Ahsas Cab there is no
                            prepayment: you pay after the ride, in cash or by card.
                        </p>
                        <div className="mt-6">
                            <SubHeading>Step 5: Save the Contact and Meeting Plan</SubHeading>
                        </div>
                        <p className={prose}>
                            Save the company’s WhatsApp number before you fly, and agree how the driver will find you. With Ahsas Cab, the
                            driver calls you after you land. Make sure your phone works on landing, with roaming or a local SIM.
                        </p>
                    </div>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>When Should You Book?</SubHeading>
                    <DataTable caption="When to book an Umrah taxi by season" headers={['Season', 'Book']} rows={WHEN_TO_BOOK} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>If your plans change, message us. There is no cancellation charge.</p>
                </div>
            </Section>

            {/* Checks */}
            <Section id="check">
                <SectionHeading title="What to Check Before You Book" />
                <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>1. The Company Is Licensed</SubHeading>
                        <p className={prose}>
                            In Saudi Arabia, carrying passengers for money needs a licence from the Transport General Authority (TGA), and
                            doing it without one is fined SAR 5,000. Saudi guidance for Umrah pilgrims asks them to use authorised transport,
                            including taxis that show the driver’s details and company badges. Ask the company for its licence details.
                        </p>
                    </div>
                    <div>
                        <SubHeading>2. The Fare Is Fixed and for the Whole Car</SubHeading>
                        <p className={prose}>
                            A fixed fare for the whole car means no surprises when you arrive. Ask the company to confirm the fare in writing on
                            WhatsApp before the trip.
                        </p>
                    </div>
                    <div>
                        <SubHeading>3. You Know When and How You Pay</SubHeading>
                        <p className={prose}>
                            Some companies ask for a deposit or full payment in advance. Paying after the ride means you only pay for a trip that
                            happened. Ahsas Cab takes no prepayment.
                        </p>
                    </div>
                    <div>
                        <SubHeading>4. The Car Fits Your Bags</SubHeading>
                        <p className={prose}>
                            A Camry suits up to 4 people with normal luggage. Families with many suitcases may need a Staria, H1 Starex or
                            Hiace. Tell the company your bag count so the right car comes. See{' '}
                            <Link href={HELP_PATHS.luggage} className={link}>too much luggage for your Umrah taxi</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>5. The Cancellation Terms Are Clear</SubHeading>
                        <p className={prose}>
                            Flights get delayed and plans change. Ask what happens if you cancel or change a ride. Ahsas Cab has no cancellation
                            charge.
                        </p>
                    </div>
                    <div>
                        <SubHeading>6. You Can Reach a Real Person</SubHeading>
                        <p className={prose}>
                            Check that the WhatsApp number replies quickly and that someone speaks your language. Ahsas Cab replies in under 5
                            minutes on WhatsApp, 24 hours a day, in Urdu, Arabic or English.
                        </p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>Red Flags to Watch For</SubHeading>
                    <DataTable caption="Red flags when booking an Umrah taxi" headers={['Red flag', 'Why it matters']} rows={RED_FLAGS} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        For what to expect after landing, see{' '}
                        <Link href={BLOG_PATHS.landingJeddah} className={link}>landing at Jeddah Airport for Umrah</Link>.
                    </p>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Umrah Taxi Fares for the Main Routes"
                    intro="These are Ahsas Cab fares in SAR, for the whole car, paid after the ride."
                />
                <DataTable
                    caption="Ahsas Cab Umrah taxi fares in SAR by route and car"
                    headers={['Route', 'Camry', 'Staria or H1 Starex', 'Hiace', 'GMC', 'Coaster']}
                    rows={FARE_ROWS}
                    stickyFirstColumn
                />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Hourly hire starts from SAR {HOURLY}. Comparing the train for the first ride? See{' '}
                    <Link href={BLOG_PATHS.trainBusTaxi} className={link}>Jeddah Airport to Makkah: train, bus or taxi</Link>.
                </p>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Which Car for Your Group?</SubHeading>
                    <DataTable caption="Which car suits your group" headers={['Car', 'Passengers', 'Best for']} rows={WHICH_CAR} stickyFirstColumn />
                </div>
            </Section>

            {/* Budget */}
            <Section id="budget">
                <SectionHeading
                    title="Your Whole Trip Budget by Taxi"
                    intro="We added up a common four ride trip: Jeddah Airport to Makkah, Makkah to Madinah, a Madinah Ziyarat, and the ride home. The per person figure assumes the car is full."
                />
                <DataTable
                    caption="Whole Umrah trip taxi budget by car"
                    headers={['Car', 'Fly home from Jeddah', 'Per person', 'Fly home from Madinah', 'Per person']}
                    rows={BUDGET}
                    stickyFirstColumn
                />
                <div className="mt-8 max-w-3xl">
                    <SubHeading>What the Numbers Show</SubHeading>
                    <CheckList
                        items={[
                            'The bigger the group, the lower the cost per person. A full Hiace costs about half as much per person as a full Camry.',
                            `Flying home from Madinah saves ${sar(SAVE_CAMRY)} on a Camry and ${sar(SAVE_HIACE)} on a Hiace, because the last ride is short.`,
                            'Booking all rides with one company in one message means one fixed total you can plan around before you fly.',
                        ]}
                    />
                </div>
                <div className="mt-10">
                    <SubHeading>What Goes Wrong When a Detail Is Missing</SubHeading>
                    <p className={`mb-6 max-w-3xl ${prose}`}>From our own bookings, these are the details pilgrims most often leave out, and what happens when they do.</p>
                    <DataTable caption="Missing booking details and how to fix them" headers={['Missing detail', 'What can go wrong', 'Fix']} rows={MISSING} stickyFirstColumn />
                </div>
            </Section>

            {/* Pickup */}
            <Section id="pickup" tone="muted">
                <SectionHeading title="Where Your Umrah Taxi Meets You" />
                <DataTable caption="Umrah taxi pickup points" headers={['Pickup point', 'Where it is', 'What to know']} rows={PICKUP} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Jeddah Airport also has other ways out: official taxis, car rental desks, buses, licensed ride apps and the Haramain train.
                    A booked taxi simply removes the queue and the price talk at the curb. Arriving in Madinah instead? See{' '}
                    <Link href={BLOG_PATHS.landingMadinah} className={link}>landing at Madinah Airport</Link>. Flying home? See{' '}
                    <Link href={BLOG_PATHS.leaveMakkahJeddah} className={link}>when to leave Makkah for Jeddah Airport</Link> and the{' '}
                    <Link href={BLOG_PATHS.jeddahZamzamLuggage} className={link}>Jeddah Airport Zamzam and luggage rules</Link>.
                </p>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    For the ride between the cities, see <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link>;
                    for the arrival ride, <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah</Link>.
                    More answers are in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section tone="muted">
                <SectionHeading title="Book Your Umrah Taxi" />
                <CtaBox href={WHATSAPP} button="Book my Umrah rides">
                    Send your rides on WhatsApp or call {BUSINESS_PHONE.display}. We reply in under 5 minutes, 24 hours a day on WhatsApp,
                    with the cars and fixed fares. Pay after each ride, no deposit, no cancellation charge.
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
                title="Book Once, Ride With a Fixed Fare"
                text={`Send your flight and hotels on WhatsApp or call ${BUSINESS_PHONE.display}. We confirm every ride with one fixed fare each.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
