import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { HELP_PATHS, fareRows, rateFare } from '@/data/help-content';

const PATH = HELP_PATHS.cancelChange;
const TITLE = 'Cancel or Change Your Umrah Taxi? No Fee, One Message';
const DESCRIPTION = `Plans changed? Change or cancel your Umrah taxi with one WhatsApp message. No deposit, no cancellation charge, pay after the ride. ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I want to change my booking. Name: , original route and date: , what changed: ');
const CHANGE_MESSAGE = 'Change to booking. Name: (name). Original: (route) on (date). New: (new date or time, flight number, hotel, people or bags). Please confirm the car and fare.';
const CANCEL_MESSAGE = 'Cancel booking. Name: (name). Route: (route) on (date).';

const jm = (v: Parameters<typeof rateFare>[1]) => rateFare('jed-mak', v);
const camryTrain = rateFare('mak-train', 'camry');
const camryHourly = rateFare('hourly', 'camry');

const TOC = [
    { id: 'common', label: 'Common changes' },
    { id: 'how', label: 'How to change' },
    { id: 'others', label: 'Other sites vs us' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const QUICK = [
    ['New flight time, same day', 'New flight number and time', 'Same fare'],
    ['New date', 'New date and flight', 'Same fare'],
    ['Different hotel, same city', 'New hotel name', 'Same fare in most cases'],
    ['More people or more bags', 'New head count and bag count', 'May need a bigger car; new fare sent first'],
    ['Fewer people', 'New head count', 'We can move you to a smaller car if you want, at its lower fare'],
    ['An extra stop', 'Where and why', 'Quoted case by case'],
    ['Cancel the ride', 'Your name and booking date', 'No charge'],
];

const diff = (a: number, b: number) => (b > a ? `SAR ${b - a} more` : b < a ? `SAR ${a - b} less` : 'No change');
const EXAMPLES = [
    ['Family of 4 becomes 7', `Camry, SAR ${jm('camry')}`, `Staria or Starex, SAR ${jm('staria')}`, diff(jm('camry'), jm('staria'))],
    ['Group of 7 becomes 4', `Staria, SAR ${jm('staria')}`, `Camry, SAR ${jm('camry')}, if you choose to move`, diff(jm('staria'), jm('camry'))],
    ['Group of 7 becomes 10', `Staria, SAR ${jm('staria')}`, `Hiace, SAR ${jm('hiace')}`, diff(jm('staria'), jm('hiace'))],
    ['Group of 11 becomes 8', `Hiace, SAR ${jm('hiace')}`, `Hiace, SAR ${jm('hiace')}`, 'No change'],
    ['Flight moved by a day', 'Same car', 'Same car', 'No change'],
    ['Ride cancelled', 'Any car', 'Nothing', 'Nothing to pay'],
];

const DURING_STAY = [
    'One more night in Makkah: move your Makkah to Madinah ride to the next day.',
    `Taking the train instead: cancel your Makkah to Madinah ride at no charge, and book a ride to the Haramain station in Al Rusayfah, SAR ${camryTrain} in a Camry, if you want one.`,
    `Adding Ziyarat or Masjid Aisha: add an hourly ride in Makkah, from SAR ${camryHourly} an hour, or a Madinah Ziyarat to Quba, Uhud and Qiblatain.`,
    'Someone feels unwell: cancel or move the ride. Your health comes first, and there is no charge.',
];

const HOW_STEPS = [
    `Open the same WhatsApp chat you used to book, at ${BUSINESS_PHONE.display}, so we can see your booking.`,
    'Send one clear message with your name, the original date and route, and what has changed.',
    'Wait for our written confirmation. We reply with the updated booking, the car and the fixed fare, usually in under 5 minutes.',
    'Check the details: date, time, pickup point, number of people and bags.',
    'Keep the confirmation on your phone for the day of the ride.',
];

const WHEN_TELL = [
    ['New flight or date', 'As soon as the airline confirms it'],
    ['More people or bags', 'At least a day before, so we can arrange a bigger car'],
    ['New hotel', 'As soon as you know, with the tower and entrance if near the Haram'],
    ['Cancel', 'Any time; earlier helps us free the car for another family'],
    ['Change on the day', 'Message straight away; we do our best with the cars free at that time'],
];

const COMPARE = [
    ['Pay when?', 'When you book', 'Card on file', 'After the ride'],
    ['Free cancellation until', 'About 24 hours before', 'About 1 hour before', 'Any time'],
    ['Change flight or date', 'Often means cancel and rebook', 'New reservation', 'One WhatsApp message'],
    ['Refund wait', 'Days, to your card', 'Varies', 'None needed; nothing was paid'],
    ['Bigger car for more people', 'New booking at a new price', 'New reservation', 'Same booking, new fare sent first'],
];

const ASK = [
    'Do I pay before or after the ride?',
    'Until when can I cancel for free?',
    'If my flight changes, is it a change or a new booking?',
    'If we need a bigger car, what does it cost?',
    'Will you confirm every change in writing?',
];

const FAQS: FaqItem[] = [
    { question: 'Can I cancel my Umrah taxi for free?', answer: 'Yes, with Ahsas Cab there is no cancellation charge at any time. We take no deposit, so there is nothing to refund.' },
    { question: 'How do I change my pickup time if my flight changes?', answer: 'Send the new flight number on WhatsApp. We move your pickup to the new time and confirm it in writing.' },
    { question: 'Does the fare change if I change the date?', answer: 'No, not for the same route and car. The fare changes only if you need a different car or route.' },
    { question: 'What if more people join our trip?', answer: 'Send the new head count and bag count. If the car no longer fits, we move you to a bigger one and send its fixed fare before you agree.' },
    { question: 'Can I change my booking on the day?', answer: 'Yes. Message us straight away. We do our best with the cars free at that time, and confirm what we can.' },
    { question: 'Do I need to update Nusuk if my ride changes?', answer: 'If your rides are linked in Nusuk for an Umrah visa, a change to flights, dates or group size may need an update there too. Tell us and your agent early.' },
    { question: 'What if the airline cancels my flight?', answer: 'The airline handles your ticket and any refund. Send us the new flight and we move your ride at no charge.' },
    { question: 'Can I switch to the Haramain train instead of my booked taxi?', answer: `Yes. Cancel the ride at no charge, and book a ride to the station if you need one. From a Makkah hotel to the Haramain station in Al Rusayfah, a Camry costs SAR ${camryTrain}.` },
    { question: 'Can I upgrade to a GMC Yukon?', answer: 'Yes, if one is free on your date. We send the GMC Yukon fare first, and you decide.' },
];

const RELATED = [
    { label: 'Terms of use', href: '/terms' },
    { label: 'Our process', href: '/our-process' },
    { label: 'Flight delayed at Jeddah Airport?', href: HELP_PATHS.flightDelayed },
    { label: 'Group arriving on different flights', href: HELP_PATHS.groupFlights },
    { label: 'Nusuk transport booking problem?', href: HELP_PATHS.nusuk },
    { label: 'Late for your flight from Makkah?', href: HELP_PATHS.lateFlight },
    { label: 'Too much luggage for your taxi?', href: HELP_PATHS.luggage },
    { label: 'Track your booking', href: '/track-booking' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Toyota Hiace for groups', href: '/fleet/toyota-hiace' },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['cancel Umrah taxi', 'change Umrah taxi booking', 'free cancellation Umrah transport', 'change airport pickup Jeddah'],
        canonicalUrl: PATH,
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function CancelChangePage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Plans Changed? How to Cancel or Change Your Umrah Taxi Booking" crumb="Cancel or change" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    The airline moved your flight by a day. Or your hotel in Madinah changed. Or your aunt has decided to join, and now you
                    are seven, not four. Umrah plans change all the time, and the worry is always the same: will changing the taxi cost me
                    money, or will I lose what I paid?
                </p>
                <ShortAnswer>
                    With Ahsas Cab, you can change or cancel your ride at no charge. We take no deposit and you pay only after the ride, so
                    there is never anything to refund. Send the change on WhatsApp as early as you can, with your booking details and the new
                    information. If the change needs a bigger car or a different route, we send the new fixed fare before you agree. If your
                    ride is linked in Nusuk for an Umrah visa, tell us early so the booking can be updated too.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, serving pilgrims since 2015. Policies from our own{' '}
                    <Link href="/terms" className={link}>terms of use</Link>; other companies’ policies checked on their booking pages in
                    December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="What Changed, and What Happens to the Fare" />
                <DataTable caption="What happens to the fare when plans change" headers={['What changed', 'What to send us', 'What happens to the fare']} rows={QUICK} stickyFirstColumn />
                <div className="mt-10">
                    <SubHeading>Will a Change Cost You Money? Real Examples</SubHeading>
                    <p className={`mb-4 ${prose}`}>
                        <Link href="/services/jeddah-airport-transfer" className={link}>Jeddah Airport to a Makkah hotel</Link>, fixed fares per car.
                    </p>
                    <DataTable caption="Real examples of booking changes" headers={['Your change', 'Before', 'After', 'Difference']} rows={EXAMPLES} stickyFirstColumn />
                </div>
            </Section>

            {/* Common */}
            <Section id="common">
                <SectionHeading title="The Most Common Changes, and How We Handle Them" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Your Flight Changed</SubHeading>
                        <p className={prose}>
                            Airlines often move flights by a few hours, and sometimes by a day. Send us the new flight number as soon as the
                            airline tells you. For an airport pickup, we plan around the real landing time, as our guide to{' '}
                            <Link href={HELP_PATHS.flightDelayed} className={link}>flight delays at Jeddah Airport</Link> explains. For a ride to
                            the airport, we work out a new pickup time from your hotel, leaving enough time for check in. See{' '}
                            <Link href={HELP_PATHS.lateFlight} className={link}>late for your flight from Makkah</Link> for how much time you need.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Your Dates Changed</SubHeading>
                        <p className={prose}>
                            An extra night in Makkah or one less in Madinah changes the date of your{' '}
                            <Link href="/services/makkah-madinah-taxi" className={link}>Makkah to Madinah ride</Link>. Tell us the new date and we
                            move the booking. The fare for the same route and car stays the same.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Your Hotel Changed</SubHeading>
                        <p className={prose}>
                            If you move to a different hotel in the same city, send us the new hotel name and, if it is near the Haram, its tower
                            and vehicle entrance. Moving from Aziziyah to Ajyad, for example, can change the best pickup time because of{' '}
                            <Link href={HELP_PATHS.haramRoads} className={link}>road closures near the Haram</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>More People or More Bags</SubHeading>
                        <p className={prose}>
                            This is the change that matters most, because the car may no longer fit. Four people in a{' '}
                            <Link href="/fleet/toyota-camry" className={link}>Camry</Link> is fine; seven people need a{' '}
                            <Link href="/fleet/hyundai-staria" className={link}>Staria</Link>,{' '}
                            <Link href="/fleet/hyundai-starex" className={link}>Starex</Link> or{' '}
                            <Link href="/fleet/toyota-hiace" className={link}>Hiace</Link>. Send the new head count and bag count, and we confirm the
                            right car and its fare before the day. See <Link href={HELP_PATHS.luggage} className={link}>too much luggage for your taxi</Link>.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Fewer People</SubHeading>
                        <p className={prose}>
                            If someone cannot travel, you can keep the same car or move to a smaller one at its lower fare. Tell us which you prefer.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>An Extra Stop</SubHeading>
                        <p className={prose}>
                            Customers usually go to one hotel, but some want a stop on the way, such as a second hotel or a Ziyarat site. We
                            discuss extra stops case by case and quote them before the ride.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>You Want to Cancel</SubHeading>
                        <p className={prose}>
                            Send one WhatsApp message with your name and the booking date. There is no cancellation charge, and because we take no
                            deposit, there is nothing to refund.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>When the Airline Changes Your Plans</SubHeading>
                        <p className={prose}>
                            If the airline cancels or moves your flight, any refund or new ticket comes from the airline, not from us. Our part is
                            simple: send us the new flight and we move your ride. If you are stuck in Makkah for an extra night, check your visa
                            dates and Nusuk booking with your agent.
                        </p>
                    </Card>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Changes During Your Stay</SubHeading>
                    <p className={`mb-3 ${prose}`}>Plans also change once you are in Saudi Arabia. A few examples:</p>
                    <CheckList items={DURING_STAY} />
                    <p className={`mt-3 ${prose}`}>
                        For Ziyarat days, see our <Link href="/services/ziyarat-tours" className={link}>Ziyarat tours</Link>.
                    </p>
                </div>
            </Section>

            {/* How */}
            <Section id="how" tone="muted">
                <SectionHeading title="How to Change or Cancel, Step by Step" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <NumberedList items={HOW_STEPS} />
                        <p className={`mt-4 ${prose}`}>
                            You can also follow your ride on our <Link href="/track-booking" className={link}>track your booking</Link> page.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <div>
                            <SubHeading>Copy This WhatsApp Message</SubHeading>
                            <MessageTemplate text={CHANGE_MESSAGE} href={getWhatsAppLink(CHANGE_MESSAGE)} />
                        </div>
                        <div>
                            <SubHeading>To Cancel</SubHeading>
                            <MessageTemplate text={CANCEL_MESSAGE} href={getWhatsAppLink(CANCEL_MESSAGE)} />
                        </div>
                    </div>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div>
                        <SubHeading>When to Tell Us</SubHeading>
                        <DataTable caption="When to tell us about a change" headers={['Change', 'Best time to tell us']} rows={WHEN_TELL} stickyFirstColumn />
                    </div>
                    <Card>
                        <SubHeading>If Your Ride Is Linked in Nusuk</SubHeading>
                        <p className={prose}>
                            If you travel on an Umrah visa and your rides are booked in Nusuk, a change to your flight, dates or group can also
                            need an update to the Nusuk booking. Tell us and your agent early. See our guide to{' '}
                            <Link href={HELP_PATHS.nusuk} className={link}>Nusuk transport booking problems</Link>, and if your group lands on
                            more than one flight, read <Link href={HELP_PATHS.groupFlights} className={link}>how to plan a group on different
                            flights</Link>.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Others */}
            <Section id="others">
                <SectionHeading
                    title="What Other Booking Sites Do, and What We Do"
                    intro="Cancellation rules vary a lot. On large booking sites, many Umrah transfers are prepaid, with free cancellation only up to 24 hours before the start time, and a full refund only if you cancel at least 24 hours ahead. App rides booked in advance can often be cancelled for free until one hour before pickup. After those limits, you may lose some or all of what you paid."
                />
                <DataTable caption="Booking sites, app reservations and Ahsas Cab compared" headers={['Point', 'Typical prepaid booking site', 'Typical app reservation', 'Ahsas Cab']} rows={COMPARE} stickyFirstColumn />
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Before You Book Any Umrah Taxi, Ask These Questions</SubHeading>
                    <NumberedList items={ASK} />
                    <p className={`mt-4 ${prose}`}>
                        If a company cannot answer these clearly, think twice before you pay a deposit. Our guide to{' '}
                        <Link href={HELP_PATHS.overcharging} className={link}>avoiding taxi overcharging</Link> lists more warning signs.
                    </p>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares" tone="muted">
                <SectionHeading
                    title="Fixed Fares If You Change Your Car"
                    intro="If your group grows or shrinks, these are the fares you move between. One price for the whole car, one way."
                />
                <FareTable
                    caption="Fixed fares per car"
                    headers={['Car', 'Passengers', 'Jeddah Airport to Makkah hotel', 'Makkah to Madinah', 'Makkah hotel to Jeddah Airport']}
                    rows={fareRows(['jed-mak', 'mak-mad', 'mak-jed'])}
                />
                <p className="mt-3 text-sm text-slate-500">Source: Ahsas Cab rate list. Pay after the ride, in cash or by card.</p>
                <CtaBox href={WHATSAPP} button="Change my booking">
                    Need to change a booking? Message us on WhatsApp with your name, route and the change.
                </CtaBox>
            </Section>

            {/* FAQ (visible only, no structured data) */}
            <Section id="faq">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
            </Section>

            <RelatedLinks items={RELATED} />

            <HelpFinalCta
                title="Change or Cancel in One Message"
                text={`WhatsApp or call ${BUSINESS_PHONE.display}. One message to change or cancel, a written confirmation in under 5 minutes, and payment only after the ride.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
