import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, rateFare } from '@/data/help-content';
import { EVENT_PATHS } from '@/data/events-content';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_GUIDES_PUBLISHED as PUBLISHED, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.elderlyWheelchair;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Jeddah Airport to Makkah With Elderly Parents';
const DESCRIPTION = `Umrah with elderly parents or a wheelchair: airport assistance, the right car, Haram wheelchairs and Tanaqol carts. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Jeddah Airport to Makkah with elderly parents. Flight number and landing time: , terminal: , people: , bags: , wheelchairs: , hotel: ');
const MESSAGE = 'Jeddah Airport to Makkah with elderly parents. Flight (number), landing (date and time) at (terminal). (Number) people, (number) bags, (number) wheelchairs. Hotel: (name).';

const f = (vehicle: Parameters<typeof rateFare>[1]) => `SAR ${rateFare('jed-mak', vehicle)}`;

const TOC = [
    { id: 'airport', label: 'Before you fly and at the airport' },
    { id: 'ride', label: 'The ride to Makkah' },
    { id: 'haram', label: 'Umrah at the Haram' },
    { id: 'planner', label: 'Family planner' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Airport wheelchair help in Jeddah is arranged through your airline; request it early.',
    'Many airlines carry mobility equipment such as a wheelchair free; Saudia allows two pieces for each passenger with reduced mobility.',
    'From Jeddah Airport to Makkah is about 85 to 90 km, about 1 to 1.5 hours by car.',
    'Free manual wheelchairs at the Haram: at gates such as King Abdulaziz Gate and Ajyad Gate.',
    'Electric carts on Tanaqol: about SAR 57.50 for Tawaf or Sai, SAR 115 for both, single seat.',
    'Ahsas Cab: one fixed price per car, wheelchair and bags included, pay after the ride, no cancellation charge.',
];

const AIRPORT_STEPS = [
    ['Leaving the plane', 'Wait for the wheelchair staff; do not walk the long corridors alone'],
    ['Immigration', 'Ask the wheelchair staff to stay with your parent through passport control; keep passports together'],
    ['Bags', 'One family member collects all bags while another stays with your parent'],
    ['Toilets', 'Use the accessible restrooms before leaving the terminal'],
    ['Meeting your driver', 'Tell us in advance that you have a wheelchair, so the driver comes ready to help'],
];

const CARS = [
    [<Link key="camry" href="/fleet/toyota-camry" className={link}>Toyota Camry</Link>, 'Up to 4', 'Low step in; fine for a small family with a folding wheelchair and light bags', f('camry')],
    [<Link key="staria" href="/fleet/hyundai-staria" className={link}>Hyundai Staria</Link>, 'Up to 7', 'Sliding side door and high roof, easy to sit down in; room for a wheelchair and bags', f('staria')],
    [<Link key="starex" href="/fleet/hyundai-starex" className={link}>Hyundai H1 Starex</Link>, 'Up to 7', 'Sliding door and plenty of luggage space', f('starex')],
    [<Link key="gmc" href="/services/vip-transport" className={link}>GMC Yukon</Link>, 'Up to 7', 'Most comfortable ride and seats for a long day; a higher step in', f('gmc')],
    [<Link key="hiace" href="/fleet/toyota-hiace" className={link}>Toyota Hiace</Link>, 'Up to 11', 'Big family with several elders, wheelchairs and many bags', f('hiace')],
];

const CHANGES = [
    ['Prebooked car', '1', 'None', 'The driver helps'],
    ['Haramain train', '2: train, then a taxi', '2: airport station and Makkah station', 'You'],
    ['Bus', '1, after a wait', '1: bus terminal or drop area', 'You, with help loading'],
];

const ENERGY = [
    'Sit your parent in the front seat or the middle row near the door, not the back row.',
    'Keep water, dates and any regular medicines in a small bag inside the car, not in the boot.',
    'Tell the driver if you need a short stop for the toilet or prayer on the way. Extra stops are discussed when you book.',
    'If you land late at night, rest in the hotel first and perform Umrah after Fajr, when the Haram is usually calmer.',
];

const HOTEL_AREAS = [
    ['Clock Tower and Ajyad', 'Next to the Haram', 'Shortest walk; costs more'],
    ['Ibrahim Al Khalil Road', 'Short walk', 'Good balance of price and distance'],
    ['Aziziyah and Misfalah', 'Further out', 'Lower prices, but a daily ride or bus to the Haram'],
];

const HARAM_OPTIONS = [
    ['Free manual wheelchair', 'Free', 'Ask at gates such as King Abdulaziz Gate and Ajyad Gate; you push it yourself or a family member does'],
    ['Electric cart for Tawaf only or Sai only, single seat', 'About SAR 57.50', 'Book on the Tanaqol app'],
    ['Electric cart for Tawaf and Sai, single seat', 'About SAR 115', 'Book on the Tanaqol app'],
    ['Double seat cart', 'About SAR 115 for one ritual, SAR 230 for both', 'Book on the Tanaqol app'],
];

const TAWAF_TIMING = [
    'The hours after Fajr and late at night are usually calmer.',
    'The upper floors and the roof are longer routes but much less crowded for wheelchairs and carts.',
    'Rest between Tawaf and Sai; there is no need to do both without a break.',
    'Keep a phone and the hotel card in your parent’s pocket in case you are separated.',
];

const PARENT_BAG = [
    'Passport copy and the hotel card.',
    'Regular medicines with a written list of names and doses.',
    'Water, dates and a light snack.',
    'A phone with your number saved, and a power bank.',
    'A light shawl for air conditioned halls and early Fajr.',
];

const PLANNER = [
    ['Person 1', 'Stays with your parent from the plane to the car'],
    ['Person 2', 'Collects all bags and the folding wheelchair'],
    ['Person 3', 'Buys the SIM or connects to WiFi and messages the driver'],
    ['Everyone', 'Keeps passports, medicines and water in one hand bag'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with the right car for your people, bags and wheelchairs, and the fixed fare.',
    'The driver calls you after landing and agrees a meeting point close to the exit.',
    'The driver loads the bags and the wheelchair, and drives you to your hotel.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How do I get a wheelchair at Jeddah Airport?', answer: 'Ask your airline when you book, or at least 48 hours before the flight. The airport’s wheelchair service and help for elderly passengers are arranged through the airline’s special assistance.' },
    { question: 'Can I take my own wheelchair on the plane?', answer: 'Usually yes, as mobility equipment, often free. Saudia allows two pieces for each passenger with reduced mobility and asks for 48 hours notice for an electric chair. Check your airline’s rules.' },
    { question: 'Which car is best for elderly parents?', answer: 'A Hyundai Staria is a good choice: the sliding door and high roof make it easy to get in, and it has room for a wheelchair and bags. A GMC Yukon gives the most comfortable ride.' },
    { question: 'Are wheelchairs free at Masjid al Haram?', answer: 'Manual wheelchairs are free at gates such as King Abdulaziz Gate and Ajyad Gate. Electric carts for Tawaf and Sai are paid, from about SAR 57.50, and booked on the Tanaqol app.' },
    { question: 'Is there an extra charge for a wheelchair in the taxi?', answer: 'No. The fare is one fixed price for the whole car. Just tell us about the wheelchair when you book, so we send a car with enough room.' },
    { question: 'When is the best time for an elderly parent to do Tawaf?', answer: 'After Fajr or late at night, when it is usually calmer. The upper floors and the roof are less crowded for wheelchairs and carts.' },
    { question: 'Is Tawaf in a wheelchair valid?', answer: 'Many scholars allow Tawaf and Sai in a wheelchair or cart for pilgrims who need it. Ask your own scholar if you are unsure.' },
    { question: 'Where are free wheelchairs at Masjid al Haram?', answer: 'At gates such as King Abdulaziz Gate and Ajyad Gate, and points have also been reported near Bab al Salam (Gate 19) and the Shubaika Bridge (Gate 64). Ask the staff at the nearest gate.' },
    { question: 'Is the train a good option for elderly parents?', answer: 'Usually not. The train means two vehicles and two station walks with bags. A car from arrivals to the hotel means one vehicle and no station walks.' },
];

const RELATED = [
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Landing at Jeddah Airport for Umrah: step by step', href: BLOG_PATHS.landingJeddah },
    { label: 'Jeddah Airport to Makkah: train, bus or taxi?', href: BLOG_PATHS.trainBusTaxi },
    { label: 'Hyundai Staria for Umrah', href: '/fleet/hyundai-staria' },
    { label: 'GMC Yukon and VIP transport', href: '/services/vip-transport' },
    { label: 'Too much luggage for your Umrah taxi?', href: HELP_PATHS.luggage },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Jeddah Airport to Makkah with elderly parents', 'Umrah with wheelchair', 'wheelchair taxi Jeddah to Makkah', 'Umrah with parents', 'wheelchair at Masjid al Haram'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function ElderlyWheelchairPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Elderly parents and wheelchairs" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={PUBLISHED.iso} label={PUBLISHED.label} />
                <p className={`text-base md:text-lg ${prose}`}>
                    Bringing your mother, father or grandparents for Umrah is a blessing, and it takes a little more planning. Long walks at
                    the airport, heavy bags, a 90 km drive and the crowds at the Haram are all harder for elders and wheelchair users. This
                    guide covers each step from Jeddah Airport to your Makkah hotel and on to Tawaf; for the ride itself, see our{' '}
                    <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah taxi</Link> page.
                </p>
                <ShortAnswer>
                    Ask your airline for wheelchair assistance when you book, ideally at least 48 hours before the flight, so staff meet your
                    parent at the plane in Jeddah. Book a car before you fly and tell the company about the wheelchair, so the right car comes
                    to arrivals and the driver helps with bags. In Makkah, free manual wheelchairs are available at several Haram gates, and
                    electric carts for Tawaf and Sai can be booked on the Tanaqol app from about SAR 57.50.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Checked by the Ahsas Cab team in Al Jamiah, Makkah, driving families with elderly parents from Jeddah Airport since 2015.
                    Services and prices checked in December 2026; cart prices and wheelchair points are reviewed every few months.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            {/* Before you fly and at the airport */}
            <Section id="airport">
                <SectionHeading title="Before You Fly and at Jeddah Airport" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Book Wheelchair Assistance With Your Airline</SubHeading>
                        <p className={prose}>
                            King Abdulaziz International Airport offers wheelchair service, priority access and help for elderly and special needs
                            passengers, subject to your airline’s policy. The request goes through the airline, not the airport. Ask for it when
                            you book the ticket, or at least 48 hours before the flight, in the airline’s Special Assistance or Manage Booking
                            section. Ask again at check in, and request seats together so a family member sits next to your parent.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Bring Your Own Wheelchair?</SubHeading>
                        <p className={prose}>
                            A light folding wheelchair helps a lot at the hotel and in the Haram courtyards. Many airlines carry it free as mobility
                            equipment; Saudia, for example, allows two pieces of mobility equipment free for each passenger with reduced mobility,
                            and asks for 48 hours notice for an electric wheelchair. Check your airline’s battery rules for electric chairs.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Ihram for Elders</SubHeading>
                        <p className={prose}>
                            Elders landing first in Jeddah still need to enter Ihram before the plane crosses the Miqat. Changing at home or at the
                            departure airport is much easier than in a small aircraft toilet. Comfortable sandals and a light shawl for the cold
                            cabin help. The full arrival order is in our{' '}
                            <Link href={BLOG_PATHS.landingJeddah} className={link}>step by step guide to landing at Jeddah Airport</Link>.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>At Jeddah Airport, Step by Step for Elders</SubHeading>
                    <DataTable caption="Jeddah Airport tips for elderly pilgrims" headers={['Step', 'Tip for elders']} rows={AIRPORT_STEPS} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        If your parent cannot wait long, tell us your terminal and flight so the meeting is quick. See{' '}
                        <Link href={HELP_PATHS.cantFindDriver} className={link}>can’t find your driver at Jeddah Airport</Link> and{' '}
                        <Link href={HELP_PATHS.flightDelayed} className={link}>flight delayed at Jeddah Airport</Link>.
                    </p>
                </div>
            </Section>

            {/* Ride */}
            <Section id="ride" tone="muted">
                <SectionHeading title="The Ride From Jeddah Airport to Makkah" />
                <SubHeading>Choose a Car That Fits Your Parent, Not Just the Seats</SubHeading>
                <DataTable
                    caption="Cars for elderly parents and wheelchair users, with fixed fares to a Makkah hotel"
                    headers={['Car', 'Seats', 'Why it suits elders', 'Fare to a Makkah hotel']}
                    rows={CARS}
                    stickyFirstColumn
                />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    A folding wheelchair takes about the space of one large suitcase. Tell us the number of people, bags and wheelchairs when
                    you book, and we send a car with room for all of them. Fares come from our rate list: one price for the whole car, wheelchair
                    and bags included, paid after the ride.
                </p>
                <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Fewer Changes, Less Tiring</SubHeading>
                        <p className={`mb-6 ${prose}`}>
                            For an elder, every change of vehicle means standing up, walking, waiting and sitting down again. Count them before you
                            choose.
                        </p>
                        <DataTable caption="Vehicle changes for an elderly parent, by way to Makkah" headers={['Way to Makkah', 'Vehicles your parent boards', 'Station or bus walks', 'Who carries the bags']} rows={CHANGES} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            One car from arrivals to the hotel is the gentlest option for most elders. See{' '}
                            <Link href={BLOG_PATHS.trainBusTaxi} className={link}>train, bus or taxi from Jeddah Airport</Link> for the full cost
                            comparison.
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
                        <SubHeading>Plan Around Your Parent’s Energy, Not the Clock</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            The drive is about 1 to 1.5 hours. For an elderly parent, the hard part is the whole day: the flight, immigration, the
                            drive and then Tawaf. A few simple choices help:
                        </p>
                        <CheckList items={ENERGY} />
                    </div>
                    <div>
                        <SubHeading>At the Hotel</SubHeading>
                        <p className={prose}>
                            Our drivers drop pilgrims in Ihram as close to the Haram as the roads allow and help carry luggage to the hotel. Some
                            hotels near the Haram are inside the pedestrian zone, so the last few hundred metres are on foot or by wheelchair. Ask
                            your hotel in advance whether it has a step free entrance and a lift near your room. See{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>roads closed near the Haram</Link>.
                        </p>
                    </div>
                </div>
                <div className="mt-10">
                    <SubHeading>Choosing a Hotel Area for Elders</SubHeading>
                    <DataTable caption="Makkah hotel areas for elderly pilgrims" headers={['Area', 'Distance to the Haram', 'For elders']} rows={HOTEL_AREAS} stickyFirstColumn />
                    <p className={`mt-4 max-w-3xl ${prose}`}>
                        A closer hotel can save your parent a long walk twice a day. If you stay further out, our hourly hire from SAR{' '}
                        {rateFare('hourly', 'camry')} can take the family to and from the Haram area.
                    </p>
                </div>
            </Section>

            {/* Haram */}
            <Section id="haram">
                <SectionHeading title="Umrah at the Haram With Elders" />
                <SubHeading>Wheelchairs and Carts at Masjid al Haram</SubHeading>
                <DataTable caption="Wheelchairs and electric carts at Masjid al Haram" headers={['Option', 'Cost', 'How to get it']} rows={HARAM_OPTIONS} stickyFirstColumn />
                <div className="mt-4 max-w-3xl space-y-4">
                    <p className={prose}>
                        The General Authority for the Care of the Two Holy Mosques runs golf carts around the clock for Tawaf and Sai, including a
                        service on the Mataf roof for the elderly. Around 5,000 carts are managed through Tanaqol. In busy periods, book a day
                        ahead. Prices are as reported in 2026 and can change.
                    </p>
                    <p className={prose}>
                        Free wheelchair points have also been reported in the east courtyard near Bab al Salam (Gate 19) and the west courtyard at
                        the Shubaika Bridge (Gate 64). Ask the staff at the nearest gate, since points can move. Many scholars allow Tawaf and Sai
                        in a wheelchair or cart for those who need it; ask your own scholar if you are unsure.
                    </p>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Avoid Unofficial Pushers</SubHeading>
                        <p className={prose}>
                            Not everyone who offers to push a wheelchair is an official attendant. Use the official counters or the app, and agree
                            everything before you start.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Nusuk Permit</SubHeading>
                        <p className={prose}>
                            Every pilgrim, including elders, needs a Nusuk Umrah permit for the chosen time. Pick a time a few hours after you
                            reach the hotel, so your parent can rest first.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Timing Tawaf for Elders</SubHeading>
                        <CheckList items={TAWAF_TIMING} />
                        <p className={`mt-4 ${prose}`}>
                            Winter brings the mildest weather and is usually the easiest season for elders. Ramadan is the most crowded month; see{' '}
                            <Link href={EVENT_PATHS.ramadan} className={link}>Ramadan Umrah transport</Link> if you plan to travel then.
                        </p>
                    </div>
                    <div>
                        <SubHeading>A Small Bag for Your Parent</SubHeading>
                        <CheckList items={PARENT_BAG} />
                    </div>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>In Madinah Later</SubHeading>
                    <p className={prose}>
                        Masjid an Nabawi also has wheelchairs, electric carts and priority paths for elders, with a free cart loan service at exits
                        309 and 343. When you travel on, our <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah
                        taxi</Link> runs hotel to hotel, so your parent does not change vehicles.
                    </p>
                </div>
            </Section>

            {/* Planner */}
            <Section id="planner" tone="muted">
                <SectionHeading title="Family Planner: Who Does What" />
                <div className="max-w-3xl">
                    <DataTable caption="Arrival day jobs for the family" headers={['Family member', 'Job on arrival day']} rows={PLANNER} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        Small families can combine jobs, but the first one never changes: someone always stays with your parent.
                    </p>
                </div>
            </Section>

            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <Section>
                <SectionHeading title="Book a Comfortable Ride for Your Parents" />
                <CtaBox href={WHATSAPP} button="Confirm my car">
                    Send your flight, the number of people, bags and wheelchairs on WhatsApp at {BUSINESS_PHONE.display}. We confirm the right
                    car and the fixed fare in under 5 minutes, 24 hours a day. Drivers speak Urdu, Arabic and English.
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
                title="A Gentle Ride for the Whole Family"
                text={`Send your flight and wheelchair needs on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed price for the whole car.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
