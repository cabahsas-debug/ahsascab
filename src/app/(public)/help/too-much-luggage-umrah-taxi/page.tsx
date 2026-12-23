import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';

const PATH = HELP_PATHS.luggage;
const TITLE = 'Too Much Luggage for Your Umrah Taxi? Here Is the Fix';
const DESCRIPTION = `Too many bags or Zamzam for your Umrah taxi? See what fits each car, Jeddah Airport bag rules and Zamzam limits. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I need a car that fits our luggage. Route: , date: , people: , suitcases: , Zamzam: , wheelchair: ');
const MESSAGE = 'Going home. (Hotel), Makkah to Jeddah Airport, (date), flight (time). (Number) people, (number) large suitcases, (number) cabin bags, (number) Zamzam, (wheelchair yes or no). Photo attached.';

const jm = (v: Parameters<typeof rateFare>[1]) => rateFare('jed-mak', v);
const mj = (v: Parameters<typeof rateFare>[1]) => rateFare('mak-jed', v);

const TOC = [
    { id: 'what-fits', label: 'What fits each car' },
    { id: 'why', label: 'Why bags do not fit' },
    { id: 'count', label: 'Count your bags' },
    { id: 'fix', label: 'How to fix it' },
    { id: 'tips', label: 'Tips by place' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const FITS = [
    { car: 'Toyota Camry', href: '/fleet/toyota-camry', cells: ['Up to 4', '2 to 3', 'Hand bags', 'Couples or 3 people with light bags'] },
    { car: 'Hyundai Staria or H1 Starex', href: '/fleet/hyundai-staria', cells: ['Up to 7', 'About 6', 'Zamzam and hand bags', 'Families of 4 to 6'] },
    { car: 'GMC Yukon', href: '/services/vip-transport', cells: ['Up to 7', 'About 6', 'Zamzam and hand bags', 'Families of 4 to 6 who want more comfort'] },
    { car: 'Toyota Hiace', href: '/fleet/toyota-hiace', cells: ['Up to 11', 'About 10', 'Zamzam and wheelchairs', 'Large families and groups'] },
    { car: 'Toyota Coaster', href: '/fleet/toyota-coaster', cells: ['17 to 21', 'Group luggage', 'Zamzam for the group', 'Umrah groups'] },
];

const COUNT = [
    ['Large suitcase, checked bag', '1 bag'],
    ['Medium or cabin size suitcase', 'Half a bag'],
    ['Zamzam bottle, 5 litres', 'About a quarter of a large bag each'],
    ['Folding wheelchair', '1 bag'],
    ['Stroller or walker', 'Half a bag'],
    ['Backpacks and hand bags', 'Usually travel on laps or at your feet'],
];

const GOING_HOME = [
    ['2 people', '3 suitcases, 2 Zamzam', 'Camry', `SAR ${mj('camry')}`],
    ['4 people', '4 suitcases, 4 Zamzam', 'Staria or Starex', `SAR ${mj('staria')}`],
    ['6 people', '7 suitcases, 6 Zamzam', 'Hiace', `SAR ${mj('hiace')}`],
    ['9 people', '10 suitcases, 9 Zamzam', 'Hiace, or Hiace and Camry if bags are large', `SAR ${mj('hiace')}, or SAR ${mj('hiace') + mj('camry')} for both`],
    ['15 people', 'Group luggage', 'Coaster', `SAR ${mj('coaster')}`],
];

const AIRPORT_RULES = [
    'No bags tied with rope',
    'No bags wrapped in cloth',
    'No round or irregular shaped bags',
    'No cloth luggage or bags with long straps',
    'No bags heavier than the allowance on your ticket',
];

const ZAMZAM_RULES = [
    'Each departing pilgrim may carry one factory sealed 5 litre bottle from the King Abdullah Bin Abdulaziz Zamzam Project.',
    'Do not put Zamzam inside your suitcase. Saudi aviation rules say it must travel separately, and it is handed in at check in.',
    'Many airlines carry the bottle free on top of your normal allowance, but some count it inside your weight.',
    'Flying from Jeddah? Some airlines allow Zamzam only for passengers with an Umrah or Hajj visa or permit. Check with your airline before you buy.',
];

const NIGHT_BEFORE = [
    'Repack everything into suitcases; no rope tied or cloth wrapped bags.',
    'Weigh each bag against your ticket allowance.',
    'Count suitcases, cabin bags, Zamzam bottles and any wheelchair.',
    'Send the final count or a photo to your driver on WhatsApp.',
    'Ask the hotel for a trolley or porter at pickup time.',
    'Keep passports, tickets and medicines in a hand bag, not in a suitcase.',
];

const BY_PLACE = [
    ['Makkah hotel near the Haram', 'Bags down 15 minutes early, porter or trolley ready'],
    ['Makkah hotel in Aziziyah, Kudai or Al Shisha', 'Car usually stops at the door'],
    ['Madinah Central Area', 'Bags in the lobby before the driver arrives'],
    ['Jeddah Airport, going home', 'Consider buying Zamzam at the official airport counter'],
    ['Makkah to Madinah highway', 'Heavy bags flat, small bag with essentials at your feet'],
];

const FAQS: FaqItem[] = [
    { question: 'How many suitcases fit in a Camry taxi?', answer: 'About two or three large suitcases plus hand bags. For four people with four large cases and Zamzam, book a Staria, Starex or Hiace.' },
    { question: 'How many suitcases fit in a 7 seat van?', answer: 'A Hyundai Staria or H1 Starex takes about six large suitcases plus hand bags and Zamzam with up to seven passengers.' },
    { question: 'Can I put Zamzam inside my suitcase?', answer: 'No. Saudi aviation rules say Zamzam must not go inside checked baggage. Each pilgrim may carry one factory sealed 5 litre bottle, checked in separately.' },
    { question: 'Can I take Zamzam from Jeddah on any visa?', answer: 'Not always. Some airlines flying from Jeddah allow Zamzam only for passengers with an Umrah or Hajj visa or permit. Check with your airline.' },
    { question: 'What bags are not allowed at Jeddah Airport?', answer: 'Bags tied with rope, bags wrapped in cloth, round or irregular bags, cloth luggage, bags with long straps, and bags heavier than your ticket allows.' },
    { question: 'What if my bags do not fit on the day?', answer: 'Tell us straight away. We send a bigger car or a second car where one is free, and you pay the fare for the car you use, after the ride.' },
    { question: 'Do you charge extra for luggage?', answer: 'No. Our fares are per car, not per bag. You only pay more if you need a bigger car to fit your luggage.' },
    { question: 'Can a wheelchair fit in the car with our suitcases?', answer: 'Yes, if we know in advance. A folding wheelchair takes about the space of one large suitcase, so tell us when you book and we choose a car with room for it.' },
    { question: 'Should I book a van for the airport pickup too?', answer: 'Yes, if four people arrive with more than three large suitcases, or if you travel with a wheelchair.' },
];

const RELATED = [
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Toyota Hiace for groups', href: '/fleet/toyota-hiace' },
    { label: 'Hyundai Staria 2026', href: '/fleet/hyundai-staria' },
    { label: 'Hyundai H1 Starex', href: '/fleet/hyundai-starex' },
    { label: 'Toyota Camry', href: '/fleet/toyota-camry' },
    { label: 'Taxi overcharging at Jeddah Airport', href: HELP_PATHS.overcharging },
    { label: 'Roads closed near the Haram?', href: HELP_PATHS.haramRoads },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Can’t find your driver at the airport?', href: HELP_PATHS.cantFindDriver },
    { label: 'Late for your flight from Makkah', href: HELP_PATHS.lateFlight },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Umrah taxi luggage', 'Zamzam in taxi', 'Jeddah Airport baggage rules', 'how many suitcases fit in a car Umrah'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function LuggagePage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Too Much Luggage for Your Umrah Taxi? How to Fit Bags and Zamzam" crumb="Too much luggage" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    You came to Saudi Arabia with four suitcases. You are going home with six, a Zamzam bottle for each person, prayer mats,
                    dates and gifts for the whole family. The car you booked for the airport arrives, the driver opens the boot, and everyone
                    looks at the pile of bags. It is a common problem at the end of an Umrah trip, and it is easy to avoid.
                </p>
                <ShortAnswer>
                    Count every bag, including Zamzam and hand bags, and send the count or a photo when you book. We match the car to your
                    luggage, not just to the number of people. If the bags will not fit, the fix is a bigger car, such as a 7 seat van or a
                    Hiace, or a second car, booked before the day you travel.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, loading pilgrims’ bags since 2015. Airport bag and Zamzam rules checked
                    against King Abdulaziz International Airport, GACA and airline sources in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            {/* What fits */}
            <Section id="what-fits" tone="muted">
                <SectionHeading title="How Much Luggage Fits in Each Car?" />
                <FareTable caption="How much luggage fits in each car" headers={['Car', 'Passengers', 'Large suitcases (about)', 'Plus', 'Fits a family going home?']} rows={FITS} />
                <p className={`mt-4 ${prose}`}>
                    A simple rule of thumb: on the way home, count one more large bag per family than you arrived with.
                </p>
                <div className="mt-6 max-w-3xl">
                    <Card>
                        <SubHeading>No Extra Charge for Luggage</SubHeading>
                        <p className={prose}>
                            With Ahsas Cab, the fare is for the car, not for each bag. Choose the car that fits your bags, and the price stays the
                            same however many suitcases are inside. That is also why a fixed fare protects you from the{' '}
                            <Link href={HELP_PATHS.overcharging} className={link}>luggage extras some street taxis add at the hotel</Link>.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Why */}
            <Section id="why">
                <SectionHeading title="Why Your Bags Do Not Fit" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>You Booked by People, Not by Bags</SubHeading>
                        <p className={prose}>
                            Four people fit in a <Link href="/fleet/toyota-camry" className={link}>Toyota Camry</Link>. Four people with four
                            large suitcases, four Zamzam bottles and a folding wheelchair do not. Most luggage problems start at booking, when
                            only the head count is shared.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Zamzam Takes Its Own Space</SubHeading>
                        <p className={prose}>
                            Each pilgrim going home can carry one factory sealed 5 litre Zamzam bottle. Four bottles take about the space of one
                            large suitcase, and they must stay upright and separate from your bags.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Shopping and Gifts</SubHeading>
                        <p className={prose}>
                            Dates, prayer mats, abayas, perfumes and gifts for family add up fast. It is easy to leave with at least one more bag
                            than you arrived with.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Wheelchairs, Walkers and Strollers</SubHeading>
                        <p className={prose}>A folding wheelchair takes the space of a large suitcase. A child’s stroller or a walker needs room too.</p>
                    </Card>
                    <Card>
                        <SubHeading>Group Bags Arriving Together</SubHeading>
                        <p className={prose}>
                            When a group of ten walks out of Jeddah arrivals, the bags come all at once. If the group booked two small cars
                            instead of one <Link href="/fleet/toyota-hiace" className={link}>Toyota Hiace</Link>, the drivers have to share out
                            the bags at the curb.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Arriving With a Lot of Luggage</SubHeading>
                        <p className={prose}>
                            The problem is not only on the way home. Families staying for Ramadan or a long Umrah often land with more bags than a
                            sedan can take. If you arrive with more than three large suitcases for four people, book a van for the{' '}
                            <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah pickup</Link> too, not only
                            for the return.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Count */}
            <Section id="count" tone="muted">
                <SectionHeading title="How to Count Your Luggage Before You Book" />
                <DataTable caption="How to count your luggage" headers={['Item', 'Count as']} rows={COUNT} stickyFirstColumn />
                <p className={`mt-4 ${prose}`}>
                    Add it up and send us the total, or simply send a photo of your bags on WhatsApp. We tell you which car fits before you
                    travel.
                </p>
            </Section>

            {/* Fix */}
            <Section id="fix">
                <SectionHeading title="How to Fix It" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>1. Book a Bigger Car</SubHeading>
                        <p className={prose}>
                            This is the simplest fix. Moving from a Camry to a <Link href="/fleet/hyundai-staria" className={link}>Hyundai
                            Staria</Link> or <Link href="/fleet/hyundai-starex" className={link}>H1 Starex</Link> costs SAR {jm('staria') - jm('camry')}{' '}
                            more from Jeddah Airport to Makkah, and the van takes about twice the luggage. For 7 people with a suitcase and Zamzam
                            each, a Hiace is the safer choice.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>2. Book a Second Car</SubHeading>
                        <p className={prose}>
                            Two cars usually cost more than one big van, but they help when the bags are very large or part of the family wants
                            to leave earlier. For example, a Camry and a Staria together cost SAR {jm('camry') + jm('staria')} from Jeddah Airport
                            to Makkah, against SAR {jm('hiace')} for a Hiace, so compare both before you choose.
                        </p>
                    </Card>
                </div>
                <div className="mt-8">
                    <SubHeading>Best Car for Your Group Going Home</SubHeading>
                    <DataTable caption="Best car for your group going home" headers={['Your group going home', 'Bags', 'Best choice', 'Jeddah Airport run from Makkah hotel']} rows={GOING_HOME} stickyFirstColumn />
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>3. Pack for the Airport Rules</SubHeading>
                        <p className={`mb-3 ${prose}`}>
                            King Abdulaziz International Airport in Jeddah does not accept some kinds of baggage. Repack before your ride, so you
                            do not have to unpack at check in:
                        </p>
                        <CheckList items={AIRPORT_RULES} />
                        <p className={`mt-3 ${prose}`}>Hard shell suitcases stack best in a car boot and pass these rules easily.</p>
                    </Card>
                    <Card>
                        <SubHeading>4. Follow the Zamzam Rules</SubHeading>
                        <CheckList items={ZAMZAM_RULES} />
                    </Card>
                    <Card>
                        <SubHeading>5. Tell Us the Real Count</SubHeading>
                        <p className={prose}>
                            At Ahsas Cab, we fit the car to whatever luggage you bring. The only thing we need is an honest count or a photo
                            before the day. Our driver then loads the heaviest suitcases first, flat on the floor, with Zamzam upright on top.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>6. Check Your Airline Allowance Before You Shop</SubHeading>
                        <p className={prose}>
                            A bag that fits the car may still be too heavy for the plane. Check the allowance on your ticket, weigh your bags at
                            the hotel the night before, and if you need more, buy extra baggage through your airline before the airport. With
                            many airlines, extra baggage bought in advance costs less than paying at the desk. Overweight bags are one of the bag
                            types Jeddah Airport asks passengers to avoid.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Tips by place */}
            <Section id="tips" tone="muted">
                <SectionHeading title="Luggage Tips for Makkah, Madinah and Jeddah" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>At Your Makkah Hotel</SubHeading>
                        <p className={prose}>
                            Near the Haram, in Ajyad, on Ibrahim Al Khalil Road and in Misfalah, cars often cannot stop at the hotel door at prayer
                            times. Your driver uses the hotel’s vehicle entrance or the nearest open street. Ask the hotel for a luggage trolley or
                            a porter before the pickup, and bring the bags down 15 minutes early, so loading does not hold up the road. When you
                            arrive in Ihram and the car stops away from the door, our driver helps take your luggage to the hotel. Read more on{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>road closures and hotel pickups near the Haram</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>At Your Madinah Hotel</SubHeading>
                        <p className={prose}>
                            In the Central Area around Masjid an Nabawi, hotels sit close together and streets are busy at prayer times. Bring your
                            bags to the lobby before the driver arrives, and keep Zamzam bottles together in one place so none is left behind.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>At Jeddah Airport</SubHeading>
                        <p className={prose}>
                            You may not need to carry Zamzam in the car at all. Official counters at King Abdulaziz International Airport sell the
                            sealed 5 litre bottle, and it is then checked in separately. Buying it at the airport means fewer bottles in the boot
                            and no risk of a bottle cracking on the road. Ask your airline first whether you can carry it on your ticket.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Between Makkah and Madinah</SubHeading>
                        <p className={prose}>
                            On the 450 km drive on our <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link>,
                            heavy bags shift if they are not packed well. Ask the driver to load suitcases flat, with soft bags filling the gaps.
                            Keep medicines, documents, chargers and water in a small bag at your feet, not in the boot.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>The Night Before You Leave</SubHeading>
                        <CheckList items={NIGHT_BEFORE} />
                    </div>
                    <div>
                        <SubHeading>Luggage Tips by Place</SubHeading>
                        <DataTable caption="Luggage tips by place" headers={['Where', 'Luggage tip']} rows={BY_PLACE} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading
                    title="Fixed Fares by Car"
                    intro="One price for the whole car, one way, whatever luggage you bring, as long as it fits the car you booked."
                />
                <FareTable
                    caption="Fixed fares per car"
                    headers={['Car', 'Passengers', 'Jeddah Airport to Makkah hotel', 'Makkah hotel to Jeddah Airport', 'Makkah to Madinah']}
                    rows={fareRows(['jed-mak', 'mak-jed', 'mak-mad'])}
                />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge. The airport run
                    home is on our <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport</Link> page.
                </p>
                <CtaBox href={WHATSAPP} button="Check which car fits">
                    Not sure which car fits? Send a photo of your bags on WhatsApp and we tell you in under 5 minutes.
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

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Book a Car That Fits Your Bags"
                text={`Send your route, date, group size and bag count on WhatsApp or call ${BUSINESS_PHONE.display}. A fixed fare in under 5 minutes, a car that fits your luggage, and payment only when you arrive.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
