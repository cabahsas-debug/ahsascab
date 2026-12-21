import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import {
    AFTER_LANDING, BEFORE_YOU_FLY, DELAY_FAQS, DELAY_FARES, DELAY_LENGTH, DELAY_MESSAGE, DELAY_QUICK, DELAY_RELATED, FREE_WAITING, HELP_PATHS,
    TERMINALS, WHEN_ANNOUNCED,
} from '@/data/help-content';

const PATH = HELP_PATHS.flightDelayed;
const TITLE = 'Flight Delayed at Jeddah Airport? Your Taxi Still Waits';
const DESCRIPTION = `Flight delayed or landing late at Jeddah Airport? Your driver waits, the fare stays fixed and you pay after the ride. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, my flight to Jeddah is delayed. Flight number: , new landing time: , people: , hotel: ');

const TOC = [
    { id: 'what-to-do', label: 'What to do' },
    { id: 'late-night', label: 'Landing late at night' },
    { id: 'problems', label: 'Common problems' },
    { id: 'others', label: 'Other companies' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['flight delayed Jeddah Airport', 'late flight Jeddah taxi', 'Jeddah Airport night arrival taxi', 'Umrah taxi flight delay'],
        canonicalUrl: PATH,
    });
    return {
        ...meta,
        title: { absolute: TITLE },
        openGraph: { ...meta.openGraph, title: TITLE },
        twitter: { ...meta.twitter, title: TITLE },
    };
}

export default function FlightDelayedPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Flight Delayed at Jeddah Airport? What Happens to Your Umrah Taxi" crumb="Flight delayed at Jeddah Airport" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    Your flight to Jeddah was meant to land at 9 pm. Now the board says 1:30 am, you are in Ihram, and your family is tired.
                    The first worry for most pilgrims is simple: will the taxi still be there?
                </p>
                <ShortAnswer>
                    If you booked with Ahsas Cab and gave us your flight number, a delay does not cancel your ride. We plan the pickup around
                    the real landing time, not the time on your ticket. Your driver calls you after you land and meets you at arrivals. The fare
                    stays the same, you still pay after the ride, and if you need to cancel there is no charge.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, meeting Umrah flights at Jeddah since 2015. Airport facts checked
                    against official Saudi sources in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Your Delay at a Glance" />
                <DataTable caption="What happens when your flight is delayed" headers={['If this happens', 'What you do', 'What we do']} rows={DELAY_QUICK} stickyFirstColumn />
                <div className="mt-10">
                    <SubHeading>How Long Is Your Delay?</SubHeading>
                    <DataTable caption="What changes by length of delay" headers={['Delay', 'What to send us', 'What changes']} rows={DELAY_LENGTH} stickyFirstColumn />
                </div>
            </Section>

            {/* What to do */}
            <Section id="what-to-do">
                <SectionHeading title="What to Do When Your Flight to Jeddah Is Delayed" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Before You Fly</SubHeading>
                        <NumberedList items={BEFORE_YOU_FLY} />
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>When the Delay Is Announced</SubHeading>
                            <CheckList items={WHEN_ANNOUNCED} />
                        </div>
                        <div>
                            <SubHeading>After You Land</SubHeading>
                            <NumberedList items={AFTER_LANDING} />
                            <p className={`mt-4 ${prose}`}>
                                Avoid accepting rides from men who approach you inside the terminal. Licensed drivers at Jeddah have long
                                complained about unlicensed drivers who wait for flights and offer rides, and if something goes wrong there is no
                                way to trace them.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Copy This WhatsApp Message if Your Flight Is Late</SubHeading>
                    <MessageTemplate text={DELAY_MESSAGE} href={getWhatsAppLink(DELAY_MESSAGE)} />
                    <p className={`mt-4 ${prose}`}>
                        That one message gives your driver everything he needs. If you cannot see him when you walk out, stay at the arrivals
                        exit and send “I am at the exit” with a photo of the nearest sign. He comes to you. More tips in{' '}
                        <Link href={HELP_PATHS.cantFindDriver} className={link}>can’t find your driver at Jeddah Airport</Link>.
                    </p>
                </div>
            </Section>

            {/* Late night */}
            <Section id="late-night" tone="muted">
                <SectionHeading title="Landing Late at Night at Jeddah Airport" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Which Terminal You Land At</SubHeading>
                        <p className={`mb-4 ${prose}`}>King Abdulaziz International Airport has three arrival points for Umrah pilgrims:</p>
                        <DataTable caption="Jeddah Airport arrival terminals" headers={['Terminal', 'Who lands there']} rows={TERMINALS} stickyFirstColumn />
                        <p className={`mt-4 ${prose}`}>
                            Your ticket may not show the terminal. Send us the flight number and we confirm it before you land, so your driver
                            waits at the right exit.
                        </p>
                    </div>
                    <div className="space-y-5">
                        <Card>
                            <SubHeading>How Long Immigration and Bags Take</SubHeading>
                            <p className={prose}>
                                It depends on the season and how many flights land together. Saudi passport authorities have added electronic
                                gates at Jeddah and Madinah airports to speed up entry for Umrah pilgrims, so the wait is often shorter than it
                                used to be. In Ramadan and school holidays, plan for longer queues. Either way, you do not need to rush: message
                                your driver from inside and he waits at arrivals.
                            </p>
                        </Card>
                        <Card>
                            <SubHeading>Arriving in Ihram at Night</SubHeading>
                            <p className={prose}>
                                If Jeddah is your first stop, put on Ihram on the plane before the Miqat. The Ministry of Hajj and Umrah says
                                pilgrims arriving at Jeddah first must not wait until after landing. A late landing then has one good side: the
                                roads to Makkah are quieter at night, and the drive takes about 1 hour 15 minutes.
                            </p>
                            <p className={`mt-3 ${prose}`}>
                                Many pilgrims want to go straight to the Haram for Umrah. Tell your driver. He drops you as near the Haram as the
                                roads allow, and helps take your luggage to your hotel.
                            </p>
                        </Card>
                    </div>
                </div>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>On the Road to Makkah at Night</SubHeading>
                        <p className={prose}>
                            The drive from Jeddah Airport to Makkah follows the expressway east, about 100 km. Before you enter Makkah there is a
                            police checkpoint that checks entry permits, and it works at night too. Keep your passport and Umrah visa or Nusuk
                            card in your hand bag, not in the boot, so the stop takes a minute and not ten.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>At Your Hotel After Midnight</SubHeading>
                        <p className={prose}>
                            Your driver stops at the main entrance or the vehicle entrance. If you land close to Fajr, roads near the Clock
                            Tower in Ajyad and on Ibrahim Al Khalil Road may close for prayer, so your driver may stop at the nearest open street
                            and walk you to the door.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Problems */}
            <Section id="problems">
                <SectionHeading title="Common Delay Problems and How We Fix Them" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>You Missed Your Connection</SubHeading>
                        <p className={prose}>
                            This happens often. A pilgrim flying from Lahore through Dubai, or from London through Istanbul, misses the second
                            flight and the airline puts them on a later one. The old flight number now lands without them. Send the new flight
                            number on WhatsApp as soon as the airline gives it to you, and we move the pickup to that flight.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Your Flight Is Diverted to Madinah or Another City</SubHeading>
                        <p className={prose}>
                            If your plane lands in Madinah instead of Jeddah, tell us where you are. We can send a car from{' '}
                            <Link href="/services/madinah-airport-transfer" className={link}>Madinah Airport to your Madinah hotel</Link>, or
                            from <Link href="/services/makkah-madinah-taxi" className={link}>Madinah to Makkah</Link>, at our normal fixed
                            fares. You do not pay for the Jeddah ride that did not happen.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Your Bags Did Not Arrive</SubHeading>
                        <p className={prose}>
                            Report the missing bag at the airline’s baggage desk before you leave the hall, and keep the report number. Message
                            your driver that you are at the baggage desk. Many airlines deliver late bags to your hotel, so give the desk your
                            Makkah hotel name and phone.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Your Group Lands on Two Flights</SubHeading>
                        <p className={prose}>
                            Send both flight numbers. If the flights land close together, one van picks everyone up after the second flight. If
                            the gap is long, we can send a car for the first group and a second car for the later flight, and quote both options
                            before you travel.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>You Land During Prayer Time</SubHeading>
                        <p className={prose}>
                            If you land near Fajr or another prayer, the airport keeps working but roads near the Haram may close for a while.
                            Your driver plans the route and the drop point, and you can pray at the airport prayer rooms before you walk out.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Your Flight Is Cancelled</SubHeading>
                        <p className={prose}>
                            Send the new flight number when you have it. There is no cancellation charge, and no deposit was taken, so you lose
                            nothing.
                        </p>
                    </Card>
                </div>
                <div className="mt-8 max-w-3xl">
                    <Card>
                        <SubHeading>Your Flight Home From Jeddah Is Delayed</SubHeading>
                        <p className={prose}>
                            Delays also happen on the way out. Check your flight status before your{' '}
                            <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport</Link> pickup. If the
                            airline moves your flight by some hours, message us and we move the pickup, so your family waits at the hotel and not
                            in a crowded terminal. If the delay is announced after you reach the airport, stay with the airline, which handles
                            meals and rebooking for its own delays.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Others */}
            <Section id="others" tone="muted">
                <SectionHeading title="What Other Companies Do About Delays" />
                <div className="max-w-3xl space-y-4">
                    <p className={prose}>
                        Waiting rules differ a lot between companies. Some booking sites give one hour of free waiting after landing. Others
                        allow longer at the airport and then charge about SAR 50 for each extra hour. Some ask you to message the driver to
                        check if he is still free.
                    </p>
                    <p className={prose}>
                        Before you book any taxi, ask three questions: how long the driver waits after landing, whether waiting costs extra, and
                        what happens if the flight changes. With Ahsas Cab, the answers are on WhatsApp in writing before you fly: {FREE_WAITING},
                        no cancellation charge, and payment only after the ride. See our <Link href="/terms" className={link}>terms of use</Link>.
                    </p>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading
                    title="Fares and Payment When Your Flight Changes"
                    intro="A delay does not change your fare. These are our fixed fares per car from Jeddah Airport, the same at 2 pm or 2 am."
                />
                <FareTable
                    caption="Fixed fares per car from Jeddah Airport"
                    headers={['Car', 'Passengers', 'Jeddah Airport to Makkah hotel', 'Jeddah Airport to Madinah hotel']}
                    rows={DELAY_FARES}
                />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. You pay after the ride, in cash or by card. No deposit, and no cancellation charge.
                </p>
                <CtaBox href={WHATSAPP} button="Book for my flight">
                    Booking for a late flight? Send your flight number on WhatsApp and we confirm your driver and fixed fare in under 5 minutes.
                </CtaBox>
            </Section>

            {/* FAQ (visible only, no structured data) */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={DELAY_FAQS} />
            </Section>

            <RelatedLinks items={DELAY_RELATED} />

            <HelpFinalCta
                title="Book a Driver Who Follows Your Flight"
                text={`Send your flight number, hotel and number of people on WhatsApp or call ${BUSINESS_PHONE.display}. A fixed fare in under 5 minutes, a named driver before you fly, and payment only when you arrive.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
