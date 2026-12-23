import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows } from '@/data/help-content';

const PATH = HELP_PATHS.nusuk;
const TITLE = 'Nusuk Transport Booking Problem? Fix It Before You Fly';
const DESCRIPTION = `Umrah visa stuck on Nusuk transport? Learn the no booking, no visa rule, which legs to book and how to fix common errors. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I need Nusuk transport for my Umrah visa. People: , flights: , Makkah hotel and dates: , Madinah hotel and dates: ');
const MESSAGE = 'Nusuk transport needed. (Number) people, names as in passports attached. Flight (number) lands Jeddah (date, time). Hotel Makkah (name, dates), Madinah (name, dates). Return flight from (airport) on (date, time).';

const TOC = [
    { id: 'rule', label: 'How the rule works' },
    { id: 'problems', label: 'Common problems' },
    { id: 'book', label: 'How to book' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const QUICK = [
    ['Visa stuck, no transport in Nusuk', 'Book transport with a Nusuk approved provider and link it to your BRN'],
    ['Taxi booked outside Nusuk', 'It does not count for the visa; rebook through a Nusuk approved provider'],
    ['Transport dates do not match your flight or hotel', 'Ask the provider to correct the dates in Nusuk'],
    ['Names do not match your passport', 'Correct the names exactly as in the passport'],
    ['Flight changed after the visa', 'Update the transport booking with the new date and flight'],
    ['Not sure your provider is approved', 'Ask for their Nusuk registration and check it before paying anything'],
];

const TIMELINE = [
    ['6 weeks or more', 'Fix your travel dates and book flights'],
    ['4 to 6 weeks', 'Book Nusuk approved hotels in Makkah and Madinah'],
    ['3 to 4 weeks', 'Book every transport leg with a Nusuk approved provider and get the BRN'],
    ['2 to 3 weeks', 'Apply for or complete the visa with your agent or on Nusuk'],
    ['2 to 3 days', 'Check flight times, names and pickup points with your transport provider'],
];

const LEGS = [
    ['Airport to your first hotel (Jeddah or Madinah)', 'Yes'],
    ['Makkah to Madinah, or Madinah to Makkah', 'Yes, if you travel between the cities'],
    ['Last hotel to the departure airport', 'Yes'],
    ['Ziyarat and short rides inside a city', 'Check with your provider'],
];

const RED_FLAGS = [
    'They ask for full payment to a personal bank account or wallet.',
    'They cannot give a Nusuk registration or transport licence.',
    'They promise “Nusuk approved” but send no written confirmation of each leg.',
    'The price is far below the market for the same car and route.',
    'They ask for your Nusuk login or password. A real provider never needs it.',
];

const STEPS = [
    'Fix your flights and hotel first. Transport dates are built around them.',
    'List every leg. For most trips: airport to first hotel, Makkah to Madinah (or the reverse), and last hotel to the airport.',
    'Send your provider the details: full names as in passports, passport numbers if asked, flight numbers and times, hotel names and dates, number of people and bags.',
    'Confirm the booking is linked in Nusuk. Ask for written confirmation that each leg is registered and tied to your BRN.',
    'Check the details on the confirmation: dates, names, pickup and drop off points.',
    'Apply for or complete your visa with your agent or on Nusuk.',
    'Keep the confirmation on your phone and on paper for arrival.',
];

const DOCUMENTS = [
    ['Passport copies for every traveller', 'Names must match exactly'],
    ['Flight tickets', 'Pickup times and dates'],
    ['Hotel bookings in Makkah and Madinah', 'Drop off points and dates'],
    ['Booking Reference Number (BRN)', 'Links transport and hotel to your visa'],
    ['Transport confirmation', 'Proof of each linked leg'],
];

const LEG_IDS = ['jed-mak', 'mak-mad', 'mad-madair'];
const FARES = fareRows(LEG_IDS, true);

const FAQS: FaqItem[] = [
    { question: 'Do I need to book transport in Nusuk for an Umrah visa?', answer: 'Yes, for the 1448 season. An Umrah visa is not issued until your hotel and transport bookings are confirmed in the Nusuk system and linked to a Booking Reference Number.' },
    { question: 'Which transport legs do I need to book?', answer: 'Usually your airport transfer on arrival, any intercity ride such as Makkah to Madinah, and your transfer to the departure airport. Ask your provider which legs they register.' },
    { question: 'Can I use any taxi company for Nusuk?', answer: 'No. The booking must be made through a Nusuk approved provider so that it appears in the system. Ask for the provider’s Nusuk registration before you book.' },
    { question: 'What is a BRN in Nusuk?', answer: 'A Booking Reference Number. Nusuk creates it when your hotel and transport are booked, and it links those bookings to your visa application.' },
    { question: 'I am on a tourist visa. Do I need Nusuk transport?', answer: 'Every pilgrim needs Nusuk for this season. What you must book in advance can differ by visa type, so check with your agent or on Nusuk before you travel.' },
    { question: 'Who can help if my Nusuk booking has a problem?', answer: 'Your transport provider and agent first. You can also call the Ministry of Hajj and Umrah on 1966 inside Saudi Arabia or +966 920002814 from abroad.' },
    { question: 'How early should I book Nusuk transport?', answer: 'About three to four weeks before you fly is a safe plan, after your flights and hotels are fixed. Start earlier for Ramadan and school holidays.' },
    { question: 'Can I change my transport after the visa is issued?', answer: 'Yes, tell your provider as soon as plans change, such as a new flight or an extra night. Ask your agent whether anything must also be updated in Nusuk.' },
    { question: 'Is the Nusuk transport booking the same as the Umrah permit?', answer: 'No. The transport booking is part of the visa process. The Umrah permit is a separate permit in the Nusuk app that lets you perform Umrah at Masjid al Haram.' },
    { question: 'Should I share my Nusuk password with a transport company?', answer: 'Never. A real provider links your booking with your details and BRN, not your login.' },
];

const RELATED = [
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Flight delayed at Jeddah Airport?', href: HELP_PATHS.flightDelayed },
    { label: 'Group arriving on different flights', href: HELP_PATHS.groupFlights },
    { label: 'Cancel or change your Umrah taxi', href: HELP_PATHS.cancelChange },
    { label: 'Our process', href: '/our-process' },
    { label: 'Terms of use', href: '/terms' },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['Nusuk transport booking', 'Umrah visa transport requirement', 'Nusuk BRN transport', 'no booking no visa Umrah', 'Nusuk approved transport'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function NusukTransportPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Nusuk Transport Booking Problem? How to Fix It Before You Fly" crumb="Nusuk transport booking" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    Your flights are booked, your hotel is paid, and your agent says the Umrah visa is stuck. The reason: there is no
                    transport booking linked in Nusuk. Since the 2026 rule change, a missing transport booking can stop an Umrah visa, and
                    some pilgrims only find out a few days before they fly.
                </p>
                <ShortAnswer>
                    For the 1448 Umrah season, Saudi Arabia does not issue an Umrah visa until your hotel and ground transport are confirmed in
                    the Nusuk system. Your transport must be booked with a Nusuk approved provider, covering your airport transfer and any
                    intercity rides, such as Makkah to Madinah. The booking creates a Booking Reference Number (BRN) that is tied to your visa.
                    If something is missing or wrong, fix the transport booking first, then reapply or ask your agent to resubmit.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, serving pilgrims since 2015. Rules checked against Ministry of Hajj
                    and Umrah guidance and Saudi travel news in December 2026. Rules can change each season, so confirm with your agent or
                    Nusuk before you book.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Problems and Quick Fixes" />
                <DataTable caption="Nusuk transport problems and quick fixes" headers={['Problem', 'Quick fix']} rows={QUICK} stickyFirstColumn />
                <div className="mt-10">
                    <SubHeading>When to Book: A Simple Timeline</SubHeading>
                    <DataTable caption="When to book before you fly" headers={['Before you fly', 'What to do']} rows={TIMELINE} stickyFirstColumn />
                    <p className="mt-3 text-sm text-slate-500">
                        A suggested plan, not an official rule. In Ramadan and school holidays, start earlier, because hotels and vans fill up.
                    </p>
                </div>
            </Section>

            {/* Rule */}
            <Section id="rule">
                <SectionHeading title="How the Nusuk Transport Rule Works" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>No Booking, No Visa</SubHeading>
                        <p className={prose}>
                            For the 1448 season (2026 to 2027), the Ministry of Hajj and Umrah requires confirmed accommodation and transport
                            bookings before an Umrah visa is issued, and a full readiness submission before an entry permit is granted. Nusuk is
                            mandatory for every pilgrim, with no country based exemptions.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            When your hotel and transport are booked through Nusuk approved providers, the system creates a Booking Reference
                            Number (BRN). That number links your bookings to your visa application.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            There is also a second check. Before an entry permit is granted, pilgrims must complete a pre arrival readiness
                            submission in Nusuk with their travel details. So a correct transport booking matters twice: once for the visa, and
                            again for the entry permit.
                        </p>
                    </Card>
                    <div>
                        <SubHeading>Which Rides Must Be Booked</SubHeading>
                        <DataTable caption="Which rides must be booked in Nusuk" headers={['Ride', 'Usually needed in Nusuk?']} rows={LEGS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            So for a typical trip, <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to Makkah</Link>,{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah</Link> and{' '}
                            <Link href="/services/madinah-airport-transfer" className={link}>Madinah to the airport</Link>, you need three
                            transport legs booked and confirmed.
                        </p>
                    </div>
                </div>
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <Card>
                        <SubHeading>Which Visas This Applies To</SubHeading>
                        <p className={prose}>
                            For this season, pilgrims on tourist, transit, work and visit visas can also perform Umrah, but every pilgrim still
                            needs Nusuk. If you hold a dedicated Umrah visa, the hotel and transport bookings are a condition of the visa itself.
                            If you come on another visa, ask your agent or check Nusuk for what you must book before you travel, because the
                            requirements can differ by visa type and change during the season.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Visa Validity</SubHeading>
                        <p className={prose}>
                            The 1448 rules also shortened the Umrah entry visa validity to 30 days. Book your transport for dates that sit inside
                            that window, matching your flights and hotel nights.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Inside Saudi Arabia: Your Umrah Permit</SubHeading>
                        <p className={prose}>
                            The visa gets you into the country. To perform Umrah at Masjid al Haram you also need an Umrah permit in the Nusuk
                            app, and in Madinah a visit to the Rawdah needs its own Nusuk permit. Keep the app logged in on your phone, with
                            mobile data or hotel WiFi, and show the permit when asked. If you have no Saudi SIM, see{' '}
                            <Link href={HELP_PATHS.noSaudiSim} className={link}>how to get online without a Saudi SIM</Link>. Your transport
                            booking and your Umrah permit are separate, so check both.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Problems */}
            <Section id="problems" tone="muted">
                <SectionHeading title="Common Nusuk Transport Problems and How to Fix Them" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>1. You Booked a Taxi Outside Nusuk</SubHeading>
                        <p className={prose}>
                            A WhatsApp booking with a driver, or a ride booked on a general travel site, may be a real ride, but it does not
                            appear in Nusuk. For the visa, only transport booked through a Nusuk approved provider counts. Ask your transport
                            company directly: “Will this booking be linked in Nusuk to my BRN?” If the answer is not a clear yes, rebook.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>2. One Leg Is Missing</SubHeading>
                        <p className={prose}>
                            You booked the airport pickup but not Makkah to Madinah, or not the ride back to the airport. Check your Nusuk
                            booking lists every leg you will travel. Missing legs are easier to add before the visa than after.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>3. Dates or Flights Do Not Match</SubHeading>
                        <p className={prose}>
                            If your transport is booked for 14 January but your flight lands on 15 January, or your hotel starts a day later, the
                            booking may not line up with your visa application. Send your provider the exact flight numbers and hotel dates and
                            ask them to match the transport to both.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>4. Names Do Not Match the Passport</SubHeading>
                        <p className={prose}>
                            A missing middle name or a different spelling can cause problems when bookings are checked. Give your provider every
                            traveller’s full name exactly as it appears in the passport, including children.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>5. Your Flight Changed After the Visa</SubHeading>
                        <p className={prose}>
                            Airlines change schedules. If your flight moves, tell your transport provider straight away so the booking can be
                            updated, and check with your agent whether anything in Nusuk must be resubmitted. Our guide to{' '}
                            <Link href={HELP_PATHS.cancelChange} className={link}>changing or cancelling your Umrah taxi</Link> shows how we
                            handle it.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>6. Your Group Size Changed</SubHeading>
                        <p className={prose}>
                            If one person drops out or joins, the car size and the passenger list may need to change. A family of six booked in a{' '}
                            <Link href="/fleet/hyundai-staria" className={link}>7 seat van</Link> is fine; a family of nine needs a{' '}
                            <Link href="/fleet/toyota-hiace" className={link}>Toyota Hiace</Link>. Update the booking and the names together.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>7. You Are Not Sure Your Provider Is Approved</SubHeading>
                        <p className={prose}>
                            Before you pay any deposit, ask for the provider’s Nusuk registration and transport licence, and check that they can
                            link your booking to your BRN. If they cannot, find one that can.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>Red Flags of a Fake Nusuk Transport Offer</SubHeading>
                        <CheckList items={RED_FLAGS} />
                        <p className={`mt-4 ${prose}`}>
                            If you see any of these, stop and ask your agent, or call the Ministry helpline before you pay. More warning signs are
                            in our guide to <Link href={HELP_PATHS.overcharging} className={link}>avoiding taxi overcharging at Jeddah Airport</Link>.
                        </p>
                    </div>
                    <Card>
                        <SubHeading>Still Stuck?</SubHeading>
                        <p className={prose}>
                            Call the Ministry of Hajj and Umrah: <a href="tel:1966" className={link}>1966</a> inside Saudi Arabia, or{' '}
                            <a href="tel:+966920002814" className={link}>+966 920002814</a> from abroad. The helpline serves pilgrims in several
                            languages.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Book */}
            <Section id="book">
                <SectionHeading title="How to Book Transport That Counts in Nusuk" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Step by Step</SubHeading>
                        <NumberedList items={STEPS} />
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>Documents to Have Ready</SubHeading>
                            <DataTable caption="Documents to have ready" headers={['Document', 'Why']} rows={DOCUMENTS} stickyFirstColumn />
                        </div>
                        <Card>
                            <SubHeading>After You Arrive</SubHeading>
                            <p className={prose}>
                                Your driver meets you at arrivals for the booked leg. Keep your Nusuk confirmation handy, along with your passport
                                and visa, for the checkpoint before Makkah. If plans change during your stay, such as an extra night in Madinah,
                                tell your provider before the ride so the booking is updated. If your flight is late, see{' '}
                                <Link href={HELP_PATHS.flightDelayed} className={link}>what happens when your flight to Jeddah is delayed</Link>.
                            </p>
                        </Card>
                        <Card>
                            <SubHeading>Booking With Ahsas Cab</SubHeading>
                            <p className={prose}>
                                Send us your flights, hotels and passenger names on WhatsApp, and we confirm which legs we will register for you
                                and send the confirmation in writing. You can see how a booking runs on our{' '}
                                <Link href="/our-process" className={link}>our process</Link> page.
                            </p>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Fares for the Legs You Need"
                    intro="A typical Umrah needs three legs. These are our fixed fares per car, one way."
                />
                <FareTable
                    caption="Fixed fares for a typical three leg Umrah"
                    headers={['Car', 'Passengers', 'Jeddah Airport to Makkah hotel', 'Makkah to Madinah', 'Madinah hotel to Madinah Airport', 'Total for 3 legs']}
                    rows={FARES}
                />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list.</p>
                <CtaBox href={WHATSAPP} button="Confirm my legs">
                    Visa waiting on transport? Send your flights, hotels and names on WhatsApp and we confirm your legs in writing.
                </CtaBox>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Copy This WhatsApp Message</SubHeading>
                    <MessageTemplate text={MESSAGE} href={getWhatsAppLink(MESSAGE)} />
                </div>
            </Section>

            {/* FAQ (visible only, no structured data) */}
            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Get Your Transport Sorted Before You Fly"
                text={`Send your flights, hotels and passenger names on WhatsApp or call ${BUSINESS_PHONE.display}. We confirm each leg and the fixed fare in writing.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
