import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';

const PATH = HELP_PATHS.overcharging;
const TITLE = 'Taxi Overcharging at Jeddah Airport? Pay a Fair Fare';
const DESCRIPTION = `Avoid taxi overcharging at Jeddah Airport: fair fares to Makkah, TGA meter rules and how to report on 19929. Fixed fare rides from SAR ${rateFare('jed-mak', 'camry')}, pay after.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I want a fixed fare from Jeddah Airport. Route: , date: , flight number: , people: , bags: ');

const camryJM = rateFare('jed-mak', 'camry');
const vanJM = rateFare('jed-mak', 'staria');
const camryMJ = rateFare('mak-jed', 'camry');
const vanMJ = rateFare('mak-jed', 'staria');

const TOC = [
    { id: 'fair-fare', label: 'Fair fares' },
    { id: 'how', label: 'How it happens' },
    { id: 'options', label: 'Fair options' },
    { id: 'overcharged', label: 'If you are overcharged' },
    { id: 'fixed', label: 'Our fixed fares' },
    { id: 'faq', label: 'FAQ' },
];

const FAIR = [
    ['Jeddah Airport to Makkah hotel, sedan', 'SAR 180 to 300', 'More than SAR 350 for a sedan'],
    ['Jeddah Airport to Makkah hotel, 7 seat van', 'SAR 250 to 400', 'Price quoted per person'],
    ['Jeddah Airport to Madinah hotel, sedan', 'SAR 400 to 500', 'More than SAR 600 for a sedan'],
    ['Haramain train, Jeddah Airport to Makkah', 'About SAR 40 to 70 a seat, economy', 'Buy only at the station or in the official app'],
];

const BY_GROUP = [
    ['1 to 2 people', 'Sedan', 'SAR 180 to 300', 'SAR 150 each for two'],
    ['3 to 4 people', 'Sedan', 'SAR 180 to 300', 'SAR 75 each for four'],
    ['5 to 7 people', '7 seat van', 'SAR 250 to 400', 'SAR 57 each for seven'],
    ['8 to 11 people', 'Hiace', 'SAR 300 to 500', 'SAR 45 each for eleven'],
];

const WARNINGS = [
    ['Someone takes your trolley without asking', '“No thank you, I have a driver,” and take it back'],
    ['A price per person', '“For the whole car?”'],
    ['“The meter is broken”', 'Choose another licensed taxi'],
    ['He wants cash before the ride', 'Do not pay before you arrive'],
    ['He will not say the full price', 'Walk away'],
];

const OPTIONS = [
    ['Official green taxi', 'Agree before you load bags', 'Yes', 'Sometimes'],
    ['Uber or Careem', 'Shown in the app', 'Yes', 'No'],
    ['Haramain train', 'About SAR 200 to 350 for five, plus a taxi from the station', 'No', 'No'],
    ['Ahsas Cab, Staria or Starex', `SAR ${vanJM} for the whole van`, 'Yes', 'No'],
    ['Unlicensed driver at the exit', 'Whatever he says', 'Maybe', 'Always'],
];

const OVERCHARGED = [
    'Stay calm and do not argue on the road. Reach your hotel first.',
    'Note the car number. Take a photo of the number plate and, if you can, the taxi’s ID card or the app screen.',
    'Ask what the price includes. If the driver adds charges that were not agreed, ask him to show them.',
    'Check the meter rule. If a licensed taxi has a meter and the driver did not switch it on, the TGA says you are entitled to a free trip.',
    'Ask your hotel reception for help. Hotel staff in Makkah and Madinah speak Arabic and can talk to the driver for you.',
    'Report it to the TGA. Call the unified number 19929, use the website tga.gov.sa, or contact the TGA customer care account on X. You can also report a taxi that has no card payment device.',
];

const PHRASES = [
    ['Kam al ujra?', 'كم الأجرة؟', 'How much is the fare?'],
    ['Lil sayyara kulliha?', 'للسيارة كلها؟', 'For the whole car?'],
    ['Shaghghil al addad', 'شغل العداد', 'Turn on the meter'],
    ['La, shukran', 'لا، شكراً', 'No, thank you'],
];

const PROMISES = [
    'One price for the whole car, from our published rate list, never per person.',
    'The fare in writing on WhatsApp before you fly, with nothing added at the hotel for luggage, night travel or the Haram area.',
    'A named driver who contacts you after landing, so nobody else needs to approach you.',
    'Pay after the ride, in cash or by card. No deposit and no cancellation charge.',
];

const FAQS: FaqItem[] = [
    { question: 'How much should a taxi from Jeddah Airport to Makkah cost?', answer: `A private sedan for the whole car usually costs about SAR 180 to 300 with a licensed company. With Ahsas Cab, a Camry costs SAR ${camryJM} and a 7 seat van SAR ${vanJM}, fixed.` },
    { question: 'Is it safe to take a ride from someone who approaches me at the airport?', answer: 'No. The Transport General Authority warns visitors against these rides, because the drivers are unlicensed. Use the official taxi rank, a licensed app, the train, or a booked ride.' },
    { question: 'What happens if the taxi driver does not turn on the meter?', answer: 'Under TGA rules, if a licensed taxi with a meter does not switch it on, you are entitled to a free trip. You can report it on 19929.' },
    { question: 'How do I report taxi overcharging in Saudi Arabia?', answer: 'Call the TGA unified number 19929, use tga.gov.sa, or contact the TGA customer care account on X. Note the car number first.' },
    { question: 'Do Umrah taxis charge per person or per car?', answer: 'Licensed Umrah transport companies usually charge per car. If someone quotes a price per person, ask for the whole car price before you agree.' },
    { question: 'Are prices higher in Ramadan?', answer: 'Street prices often rise in busy seasons. Our fixed fares are the same all year, from our published rate list.' },
    { question: 'Can I pay by card in a Saudi taxi?', answer: 'Licensed taxis are expected to have a card payment device, and you can report a taxi without one on 19929. With Ahsas Cab you can pay in cash or by card after the ride.' },
    { question: 'Where is the official taxi rank at Jeddah Airport?', answer: 'At Terminal 1, follow the signs past the aquarium and down the escalators to the taxi door. At Terminal 4 and the Hajj and Umrah Terminal, it is outside the arrivals exit. Licensed public taxis are green.' },
    { question: 'How do I avoid overcharging on the way back to the airport?', answer: `Book your ride from your Makkah hotel a day ahead at a fixed fare. With Ahsas Cab, a Camry costs SAR ${camryMJ} and a 7 seat van SAR ${vanMJ} from a Makkah hotel to Jeddah Airport.` },
];

const RELATED = [
    { label: 'Can’t find your driver at the airport?', href: HELP_PATHS.cantFindDriver },
    { label: 'No Saudi SIM? Reach your driver', href: HELP_PATHS.noSaudiSim },
    { label: 'Flight delayed at Jeddah Airport?', href: HELP_PATHS.flightDelayed },
    { label: 'Too much luggage for your taxi?', href: HELP_PATHS.luggage },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Terms of use', href: '/terms' },
    { label: 'Late for your flight from Makkah', href: HELP_PATHS.lateFlight },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['taxi overcharging Jeddah Airport', 'Jeddah Airport taxi fare to Makkah', 'TGA taxi meter rule', 'report taxi Saudi Arabia 19929'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function OverchargingPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Taxi Overcharging at Jeddah Airport? How to Pay a Fair Fare" crumb="Taxi overcharging" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    You walk out of arrivals tired, in Ihram, with your family and six suitcases. A man steps up, takes your trolley handle
                    and says “Makkah, only 600.” Another says 500 per person. You have no idea what is fair, and saying no feels awkward. This
                    is how some pilgrims end up paying double on their first ride in Saudi Arabia.
                </p>
                <ShortAnswer>
                    Never accept a ride from someone who approaches you inside the terminal. Use the official taxi rank outside arrivals, a
                    licensed ride hailing app, the Haramain train, or a ride you booked before you flew with a fixed fare in writing. If a
                    licensed taxi has a meter, Saudi rules say it must be switched on from the start, and if it is not, you are entitled to a
                    free trip. You can report overcharging to the TGA on 19929.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, serving pilgrims since 2015. Rules checked against the Transport
                    General Authority (TGA) and Saudi news sources in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            {/* Fair fare */}
            <Section id="fair-fare" tone="muted">
                <SectionHeading title="What Is a Fair Fare From Jeddah Airport?" />
                <DataTable caption="Fair fares from Jeddah Airport" headers={['Ride', 'Fair private fare, whole car (about)', 'Red flag']} rows={FAIR} stickyFirstColumn />
                <p className="mt-3 text-sm text-slate-500">
                    Ranges based on published fixed fares from licensed Umrah transport companies, including our own, checked in December 2026.
                </p>
                <div className="mt-10">
                    <SubHeading>Fair Fare Check by Group Size, Jeddah Airport to Makkah</SubHeading>
                    <DataTable caption="Fair fare by group size" headers={['Your group', 'Right car', 'Fair price for the whole car (about)', 'If quoted per person, it should not be more than']} rows={BY_GROUP} stickyFirstColumn />
                    <p className={`mt-4 ${prose}`}>
                        If a quote per person, multiplied by your group, is far above the whole car range, you are being overcharged. For a
                        family of five to seven, a <Link href="/fleet/hyundai-staria" className={link}>Hyundai Staria</Link> or{' '}
                        <Link href="/fleet/hyundai-starex" className={link}>H1 Starex</Link> is the right size; for eight to eleven, a{' '}
                        <Link href="/fleet/toyota-hiace" className={link}>Toyota Hiace</Link>.
                    </p>
                </div>
            </Section>

            {/* How it happens */}
            <Section id="how">
                <SectionHeading title="How Overcharging Happens at Jeddah Airport" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>1. Unlicensed Drivers at the Exit</SubHeading>
                        <p className={prose}>
                            When you reach the arrivals area or the taxi stand, men may approach you offering a ride. The Transport General
                            Authority warns visitors not to take these rides, because they are unlicensed people using private cars. Carrying
                            passengers without a permit can bring a fine of SAR 5,000 for the driver, and authorities run regular campaigns at
                            airports against illegal solicitation. For you, the risk is simple: no fixed price, no record of the trip, and no one
                            to call if something goes wrong.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            Since October 2025, the TGA has tougher rules for drivers who break taxi regulations, with fines and, for non Saudi
                            drivers, deportation. The rules exist to protect passengers like you, so do not feel bad about refusing a ride or
                            reporting one. If you have booked, read <Link href={HELP_PATHS.cantFindDriver} className={link}>how to find your
                            booked driver at Jeddah Airport</Link> so you never need a stranger’s offer.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>2. A Price per Person, Not per Car</SubHeading>
                        <p className={prose}>
                            A quote of “SAR 100 each” sounds small until you multiply it by six. Most licensed Umrah transport companies price
                            the whole car, not each seat. Always ask: “Is that for the whole car?”
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>3. No Meter and No Agreed Fare</SubHeading>
                        <p className={prose}>
                            A licensed taxi with a meter must switch it on at the start of the trip. Where there is no meter, the fare should be
                            agreed before your bags go in the boot. Once the suitcases are loaded, many pilgrims feel they cannot say no.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>4. Surprise Extras at the Hotel</SubHeading>
                        <p className={prose}>
                            An unclear quote at the airport can become a higher price at the hotel door: extra for luggage, for night travel, for
                            the “Haram area”, or for waiting while you collected your bags. A fixed fare in writing includes all of these. If you
                            carry a lot of bags, see <Link href={HELP_PATHS.luggage} className={link}>which car fits your luggage and Zamzam</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>5. Peak Season Pricing</SubHeading>
                        <p className={prose}>
                            In Ramadan and school holidays, demand rises and street prices rise with it. Pre booked fixed fares from a licensed
                            company stay the same; prices quoted on the spot do not. Our <Link href="/services/ramadan-transport" className={link}>Ramadan
                            transport</Link> fares come from the same rate list.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>6. The Ride Home From Makkah</SubHeading>
                        <p className={prose}>
                            Overcharging does not only happen on arrival. After a prayer at the Haram, when thousands of people leave at once,
                            cars waiting near the hotels may quote high prices to Jeddah Airport, knowing you have a flight to catch. Book your{' '}
                            <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport ride</Link> a day ahead
                            at a fixed fare, so the price is settled before the rush. Roads near the Haram also close at prayer times, so read{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>how hotel pickups work near the Haram</Link>.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Warning Signs and What to Say</SubHeading>
                    <DataTable caption="Warning signs and what to say or do" headers={['Warning sign', 'What to say or do']} rows={WARNINGS} stickyFirstColumn />
                </div>
            </Section>

            {/* Options */}
            <Section id="options" tone="muted">
                <SectionHeading title="Your Fair Options From Jeddah Airport" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Official Airport Taxi</SubHeading>
                        <p className={prose}>
                            Licensed public taxis wait at the official rank outside arrivals, and they are green. Follow the taxi signs, not the
                            men calling out to you. Confirm the fare to your Makkah hotel before you load bags, or ask for the meter where the car
                            has one. You can also book a public taxi through the national “Taxi” app run by Takamol, a unified platform for
                            licensed public taxis across Saudi Arabia.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            At Terminal 1, app ride guides direct passengers from baggage claim past the large aquarium and down the escalators to
                            the taxi door and the ride hailing area. At Terminal 4 and the Hajj and Umrah Terminal, the rank is outside the
                            arrivals exit. If someone tries to lead you away from these signed areas, do not follow.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Ride Hailing Apps</SubHeading>
                        <p className={prose}>
                            Uber and Careem are licensed and show the price before you confirm. Follow the app’s pickup directions for your
                            terminal. For a family with many suitcases, check the car size, because the app may send a small sedan. If your phone
                            has no data, see <Link href={HELP_PATHS.noSaudiSim} className={link}>how to get online without a Saudi SIM</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Haramain Train</SubHeading>
                        <p className={prose}>
                            From the station inside the Terminal 1 complex, the economy fare to Makkah is about SAR 40 to 70 a seat, depending on the date. It is cheap for
                            one or two people with light bags. You then need a second ride from the Makkah station in Al Rusayfah to your hotel.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>A Ride Booked Before You Fly</SubHeading>
                        <p className={prose}>
                            A licensed Umrah transport company gives you the fare in writing, the driver’s name and number, and a pickup at
                            arrivals. Nobody bargains with you at the exit. Our <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah
                            Airport to Makkah taxi</Link> works this way, from SAR {camryJM} for the whole car.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Compare the Options for a Family of Five</SubHeading>
                    <DataTable caption="Options compared for a family of five to Makkah" headers={['Option', 'Price for a family of 5 to Makkah (about)', 'Door to door?', 'Bargaining?']} rows={OPTIONS} stickyFirstColumn />
                </div>
            </Section>

            {/* Overcharged */}
            <Section id="overcharged">
                <SectionHeading title="What to Do If You Are Overcharged" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <NumberedList items={OVERCHARGED} />
                    <div className="space-y-8">
                        <Card>
                            <SubHeading>The Same Rules in Makkah and Madinah</SubHeading>
                            <p className={prose}>
                                The TGA rules apply across Saudi Arabia, not only at the airport. In Makkah, short rides between hotels, the Haram
                                and the Haramain station in Al Rusayfah are another place where prices can be unclear, so agree the fare before you
                                get in. At Madinah Airport, official taxi fares to the Central Haram Area are posted, about SAR 75 for up to five
                                passengers and SAR 90 for up to seven. Use those numbers to check any quote, or book our{' '}
                                <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to hotel taxi</Link> at a fixed fare.
                            </p>
                        </Card>
                        <div>
                            <SubHeading>Phrases That Help</SubHeading>
                            <DataTable
                                caption="Arabic phrases that help with taxi fares"
                                headers={['Say this', 'Arabic', 'Meaning']}
                                rows={PHRASES.map(([say, ar, mean]) => [say, <span key="ar" lang="ar" dir="rtl" className="text-lg">{ar}</span>, mean])}
                                stickyFirstColumn
                            />
                        </div>
                    </div>
                </div>
            </Section>

            {/* Fixed fares */}
            <Section id="fixed" tone="muted">
                <SectionHeading
                    title="Ahsas Cab: One Fixed Fare, in Writing, Before You Fly"
                    intro="We built our service around the problems on this page:"
                />
                <CheckList items={PROMISES} />
                <div className="mt-8">
                    <FareTable
                        caption="Ahsas Cab fixed fares per car"
                        headers={['Car', 'Passengers', 'Jeddah Airport to Makkah hotel', 'Jeddah Airport to Madinah hotel', 'Makkah to Madinah']}
                        rows={fareRows(['jed-mak', 'jed-mad', 'mak-mad'])}
                    />
                    <p className="mt-3 text-sm text-slate-500">
                        Source: Ahsas Cab rate list. The Makkah to Madinah ride is covered on our{' '}
                        <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah taxi</Link> page.
                    </p>
                </div>
                <CtaBox href={WHATSAPP} button="Get my fixed fare">
                    Want the price before you land? Send your route and group size on WhatsApp and get your fixed fare in under 5 minutes.
                </CtaBox>
            </Section>

            {/* FAQ (visible only, no structured data) */}
            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Book a Fixed Fare Ride"
                text={`Send your route, date and group size on WhatsApp or call ${BUSINESS_PHONE.display}. A fixed fare in writing in under 5 minutes, a named driver, and payment only when you arrive.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
