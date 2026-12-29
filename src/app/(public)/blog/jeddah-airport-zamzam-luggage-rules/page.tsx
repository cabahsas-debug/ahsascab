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
import { EVENT_PATHS, UMRAH_1448 } from '@/data/events-content';
import { FAQ_PATH } from '@/data/faq-hub';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.jeddahZamzamLuggage;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'Jeddah Airport Zamzam and Luggage Rules After Umrah';
const DESCRIPTION = `Flying home from Jeddah? Zamzam rules, bags the airport refuses, weight limits and check in steps for Umrah pilgrims. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Makkah hotel to Jeddah Airport. Flight time and date: , terminal: , hotel: , people: , suitcases: , Zamzam bottles: ');
const MESSAGE = 'Makkah hotel to Jeddah Airport. Flight (number) at (time) on (date), terminal (number). Hotel: (name). (Number) people, (number) suitcases, (number) Zamzam bottles.';

const TOC = [
    { id: 'zamzam', label: 'Zamzam water' },
    { id: 'bags', label: 'Bags not accepted' },
    { id: 'weight', label: 'Weight planner' },
    { id: 'check-in', label: 'Check in steps' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Zamzam: one sealed 5 litre official container per pilgrim, not inside checked bags.',
    'From Jeddah: some airlines and the airport ask for an Umrah or Hajj visa or Nusuk proof to carry Zamzam.',
    'Banned bag types: rope tied, cloth wrapped, round or irregular, cloth luggage, long straps, overweight.',
    'Weight: follow your ticket; Saudia economy on international flights, for example, allows two pieces of up to 23 kg each.',
    'Reach the airport about 4 hours before an international flight.',
];

const ZAMZAM_DOS = [
    ['Buy the official factory sealed 5 litre bottle', 'Refill plastic bottles or carry open containers'],
    ['Keep your Nusuk Umrah record on your phone', 'Assume Zamzam is allowed on every visa type from Jeddah'],
    ['Check in Zamzam separately, as the airline asks', 'Pack Zamzam inside your suitcase'],
    ['Check your airline’s Zamzam rule before you fly', 'Expect a connecting airline to apply the same free allowance'],
];

const FAMILY_ZAMZAM = [
    ['Couple', 'Up to 2', 'Both have a Nusuk Umrah record'],
    ['Family of 4 with 2 children', 'Up to 4', 'Ask your airline whether children get the allowance'],
    ['Group of 10', 'Up to 10', 'Each passenger checks in their own container'],
];

const BANNED_BAGS = [
    ['Bags tied with rope', 'Rope catches in the baggage belts', 'Use a suitcase with a zip and wheels'],
    ['Bags wrapped in cloth', 'Cloth tears and loosens on the belts', 'Put the items inside a proper bag'],
    ['Round or irregular shaped bags', 'They roll or jam on the belts', 'Use a bag with at least one flat side'],
    ['Cloth luggage', 'Soft cloth bundles fall apart', 'Use a hard or structured suitcase'],
    ['Bags with long straps', 'Straps tangle in the machines', 'Tuck straps in or remove them'],
    ['Bags over your ticket’s weight', 'Refused or charged as excess', 'Weigh at the hotel and repack'],
];

const CABIN_BAG = [
    ['Passport, boarding pass and phone', 'Power banks and spare lithium batteries, which airlines generally require in the cabin'],
    ['Medicines for the journey', 'Cash, gold and valuables'],
    ['A change of clothes', 'Fragile gifts that could break'],
    ['Small liquids within your airline’s limits', 'Zamzam, which travels separately'],
];

const WEIGHTS = [
    ['Your own clothes and Ihram for a 10 day trip', '8 to 12 kg'],
    ['A 1 kg box of dates', 'About 1 kg each'],
    ['A prayer mat', 'About 0.5 to 1 kg'],
    ['Tasbih, perfume oils and small gifts', '1 to 2 kg'],
    ['A 5 litre Zamzam container', 'About 5 kg, travelling separately'],
];

const CHECK_IN = [
    'Reach the airport about 4 hours before an international flight, and not more than 6 hours early.',
    'Check your terminal: Terminal 1, Terminal 4 or the Hajj and Umrah Terminal.',
    'Go to your airline’s counter with your passport and booking.',
    'Check in your suitcases, then your Zamzam separately as staff direct; show your Nusuk Umrah record if asked.',
    'Keep your boarding pass and baggage tags safe until you collect your bags at home.',
    'Go through passport control and security, then to your gate.',
];

const MISTAKES = [
    'Tying bags with rope or wrapping them in cloth to fit more in.',
    'Packing Zamzam inside your suitcase.',
    'Buying Zamzam before checking your airline’s rule for your visa type.',
    'Forgetting to weigh bags until you are at the counter.',
    'Leaving medicines, documents or valuables in checked bags.',
    'Arriving more than 6 hours early, or less than 4.',
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with a car big enough for your bags and Zamzam, and the fixed fare.',
    'We confirm the pickup time with you on WhatsApp.',
    'The driver loads your suitcases and Zamzam containers at the nearest open road to your hotel.',
    'You pay after the ride at the airport, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'How much Zamzam can I take from Jeddah?', answer: 'Usually one factory sealed 5 litre container from the King Abdullah Zamzam Project per pilgrim. Jeddah Airport may ask for proof of Umrah registration on Nusuk, and some airlines allow it only for Umrah or Hajj visa holders.' },
    { question: 'Can I put Zamzam in my suitcase?', answer: 'No. Zamzam must travel separately from your checked bags, so it can be tagged and handled on its own.' },
    { question: 'Which bags are banned at Jeddah Airport?', answer: 'Bags tied with rope, bags wrapped in cloth, round or irregular bags, cloth luggage, bags with long straps and bags over your ticket’s weight.' },
    { question: 'How much luggage does Saudia allow?', answer: 'On international flights in economy, two pieces of up to 23 kg each. Check your own ticket, as allowances differ by fare and airline.' },
    { question: 'Can I carry Zamzam on a tourist visa from Jeddah?', answer: 'It depends on the airline. Some allow it only with a Umrah or Hajj visa or permit. Keep your Nusuk Umrah permit and ask your airline before you buy.' },
    { question: 'Do you charge extra for Zamzam or bags in the taxi?', answer: 'No. The fare is one price for the whole car, with your bags and Zamzam included. Tell us how many you have so we send a car with enough room.' },
    { question: 'Where do I buy official Zamzam in Makkah?', answer: 'Buy the factory sealed 5 litre container from the King Abdullah Zamzam Project. Ask your hotel or group leader where it is sold nearby, and do not buy refilled or unsealed bottles.' },
    { question: 'Do children get a Zamzam allowance?', answer: 'The allowance is per passenger, but rules for children can differ by airline. Ask your airline before you buy.' },
    { question: 'What if my bag is too heavy at the counter?', answer: 'You will be asked to repack or pay for excess weight. Weigh your bags at the hotel and move heavy items such as dates into another bag within your allowance.' },
    { question: 'Can I put a power bank in my suitcase?', answer: 'Airlines generally require power banks and spare lithium batteries in your cabin bag, not in checked luggage. Check your airline’s rule.' },
];

const RELATED = [
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'When to leave Makkah for Jeddah Airport', href: BLOG_PATHS.leaveMakkahJeddah },
    { label: 'Too much luggage for your Umrah taxi?', href: HELP_PATHS.luggage },
    { label: 'Madinah hotel to airport departure guide', href: BLOG_PATHS.leavingMadinah },
    { label: 'Late for your flight from Makkah?', href: HELP_PATHS.lateFlight },
    { label: `Hajj season and Umrah 2027: last departure ${UMRAH_1448.lastDeparture}`, href: EVENT_PATHS.hajjSeason },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Jeddah Airport Zamzam rules', 'Zamzam water allowance Jeddah', 'Jeddah airport banned bags', 'Umrah luggage rules', 'Saudia baggage allowance Umrah'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function JeddahZamzamLuggagePage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="Jeddah Airport Zamzam and Luggage Rules" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    After Umrah, many pilgrims fly home from Jeddah with heavier bags than they arrived with: Zamzam, dates, prayer mats and
                    gifts for family. Jeddah Airport has clear rules on which bags it accepts and how Zamzam must travel, and a bag that breaks
                    a rule can be turned back at check in. This guide explains the rules in plain words so you pack once and pass check in
                    smoothly; for the ride to the airport, see{' '}
                    <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport</Link>.
                </p>
                <ShortAnswer>
                    Each departing pilgrim can usually take one factory sealed 5 litre Zamzam container from the King Abdullah Zamzam
                    Project. It must not go inside your suitcase; it travels separately with its own tag, and from Jeddah you may need proof
                    of Umrah registration on Nusuk. Jeddah Airport does not accept bags tied with rope, wrapped in cloth, round or irregular
                    bags, cloth luggage, bags with long straps or bags over your ticket’s weight. Pack in proper suitcases and weigh them
                    before you leave your Makkah hotel.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims and their luggage to Jeddah Airport since 2015. Rules
                    checked in December 2026. Zamzam and baggage rules change; we review this guide every few months. Always confirm with your
                    airline.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            {/* Zamzam */}
            <Section id="zamzam">
                <SectionHeading title="Zamzam Water From Jeddah" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div className="space-y-8">
                        <div>
                            <SubHeading>The Basic Rule</SubHeading>
                            <p className={prose}>
                                Saudi Arabia’s General Authority of Civil Aviation lets every departing pilgrim carry one factory sealed 5 litre
                                container of Zamzam water from the King Abdullah bin Abdulaziz Zamzam Project. Putting Zamzam inside your suitcase
                                is not allowed: the container travels separately, so it can be tagged and handled apart from your checked bags.
                            </p>
                        </div>
                        <div>
                            <SubHeading>Extra Conditions at Jeddah</SubHeading>
                            <p className={prose}>
                                Jeddah Airport has set conditions for pilgrims who want to carry Zamzam. It has said each pilgrim on an
                                international flight may carry one Zamzam bottle, must not put it inside checked luggage, and should show proof of
                                Umrah registration through the Nusuk app. Some airlines add their own rule: flydubai, for example, allows Zamzam
                                from Jeddah only for passengers holding an Umrah or Hajj visa or permit, in the standard 5 litre Zamzam Project
                                bottle.
                            </p>
                        </div>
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
                <div className="mt-10">
                    <DataTable caption="Zamzam do and do not" headers={['Do', 'Do not']} rows={ZAMZAM_DOS} />
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Connecting Flights</SubHeading>
                        <p className={prose}>
                            If your route changes airline at a hub, the second airline applies its own rule. Some connecting airlines do not give
                            a free 5 litre allowance on their leg, so check in advance and be ready to pay or leave it behind.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            If your Zamzam is tagged with oversized luggage and has to be collected and checked in again at the connection, allow
                            about 30 to 45 extra minutes there.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Zamzam on a Tourist or Other Visa</SubHeading>
                        <p className={prose}>
                            Rules from Jeddah can be stricter for travellers who are not on a Umrah or Hajj visa. If you performed Umrah on another
                            visa, keep your Nusuk Umrah permit on your phone and ask your airline before you buy Zamzam.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Family Zamzam Planner</SubHeading>
                    <p className={`mb-6 ${prose}`}>The allowance is per passenger, so plan as a family before you buy.</p>
                    <DataTable caption="Zamzam containers by family size" headers={['Family', 'Zamzam containers, if each person qualifies', 'What to check']} rows={FAMILY_ZAMZAM} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        Zamzam containers also take room in the car to the airport. Tell us the number of suitcases and Zamzam containers when
                        you book, so we send a car big enough for all of them.
                    </p>
                </div>
            </Section>

            {/* Bags */}
            <Section id="bags" tone="muted">
                <SectionHeading title="Bags Jeddah Airport Will Not Accept" intro="King Abdulaziz International Airport has told passengers that these bag types are not allowed." />
                <DataTable caption="Bags Jeddah Airport will not accept" headers={['Not allowed', 'Why it causes problems', 'Pack it this way instead']} rows={BANNED_BAGS} stickyFirstColumn />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    If you bought big items such as carpets or boxes of dates, pack them in a strong box or bag with flat sides, or ask your
                    airline how to send them.
                </p>
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Weight Allowance</SubHeading>
                        <p className={prose}>
                            Your allowance is printed on your ticket and depends on the airline and fare. On Saudia international flights in
                            economy, for example, passengers can check two pieces of up to 23 kg each. Low cost airlines often allow much less
                            unless you paid for bags. Weigh every bag at the hotel; some hotels have a luggage scale at reception, or carry a small
                            hand scale.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Dangerous and Banned Items</SubHeading>
                        <p className={prose}>
                            Jeddah Airport has also published a list of items banned from cabin and checked baggage, and banned items are
                            confiscated with no right to claim them back. Check your airline’s list before you pack, especially for power banks,
                            perfumes in large bottles and sharp items.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Extra Luggage on the Drive to the Airport</SubHeading>
                        <p className={prose}>
                            Tell us the number of bags when you book, and we send a car with room for all of them, such as a Staria, Hiace or
                            Coaster. See <Link href={HELP_PATHS.luggage} className={link}>too much luggage for your Umrah taxi?</Link>
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Cabin Bag Basics</SubHeading>
                    <DataTable caption="What to keep in your cabin bag" headers={['Keep in your cabin bag', 'Keep out of checked bags']} rows={CABIN_BAG} />
                    <p className={`mt-4 max-w-3xl ${prose}`}>Check your airline’s own cabin rules, as limits differ.</p>
                </div>
            </Section>

            {/* Weight planner */}
            <Section id="weight">
                <SectionHeading title="Plan Your Weight Before You Shop" />
                <div className="max-w-3xl">
                    <p className={`mb-6 ${prose}`}>
                        Gifts add up quickly. This is a rough weight planner for one 23 kg suitcase; the item weights are approximate.
                    </p>
                    <DataTable caption="Approximate weight of common Umrah gifts" headers={['Item', 'Approximate weight']} rows={WEIGHTS} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        With 8 to 12 kg of clothes, you have about 11 to 15 kg left in one 23 kg suitcase for dates and gifts. Zamzam travels
                        separately, but some airlines count its weight in your allowance, so check yours.
                    </p>
                </div>
            </Section>

            {/* Check in */}
            <Section id="check-in" tone="muted">
                <SectionHeading title="Check In Step by Step" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <NumberedList items={CHECK_IN} />
                        <p className={`mt-4 ${prose}`}>
                            For departure timing, see <Link href={BLOG_PATHS.leaveMakkahJeddah} className={link}>when to leave Makkah for
                            Jeddah Airport</Link>.
                        </p>
                    </div>
                    <div>
                        <SubHeading>Mistakes to Avoid</SubHeading>
                        <CheckList items={MISTAKES} />
                        <p className={`mt-4 ${prose}`}>
                            Flying from Madinah instead? See the <Link href={BLOG_PATHS.leavingMadinah} className={link}>Madinah hotel to
                            airport departure guide</Link>.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading title="Fixed Fares: Makkah Hotel to Jeddah Airport" intro="One price for the whole car; no extra charge for luggage or Zamzam." />
                <FareTable caption="Fixed fares per car from a Makkah hotel to Jeddah Airport" headers={['Car', 'Passengers', 'Fare, bags included']} rows={fareRows(['mak-jed'])} />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.
                </p>
            </Section>

            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    Leaving near the end of the season? The last departure date for Umrah visa holders is {UMRAH_1448.lastDeparture}; see{' '}
                    <Link href={EVENT_PATHS.hajjSeason} className={link}>Hajj season and Umrah 2027</Link>. More questions are answered in
                    the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section>
                <SectionHeading title="Book Your Ride to Jeddah Airport" />
                <CtaBox href={WHATSAPP} button="Book my airport ride">
                    Send your hotel, flight time, terminal and number of bags on WhatsApp or call {BUSINESS_PHONE.display}. We confirm the
                    car and the fixed fare in under 5 minutes, 24 hours a day on WhatsApp.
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
                title="Bags and Zamzam Ready? We Take You to Jeddah"
                text={`Send your flight and number of bags on WhatsApp or call ${BUSINESS_PHONE.display}. One fixed fare, bags included.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
