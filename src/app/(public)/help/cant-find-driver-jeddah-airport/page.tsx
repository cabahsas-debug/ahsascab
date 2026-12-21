import type { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc } from '@/components/services/ContentBlocks';
import { FareTable, HelpFinalCta, HelpHeader, MessageTemplate, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import {
    AT_THE_EXIT, EXIT_MESSAGE, FIFTEEN_MINUTES, FIND_AFTER_LANDING, FIND_BEFORE_LANDING, FIND_FAQS, FIND_FARES, FIND_QUICK, FIND_RELATED, HELP_PATHS,
    PICKUP_PLACES, REAL_DRIVER, STILL_CANT, WHY_MISSED,
} from '@/data/help-content';

const PATH = HELP_PATHS.cantFindDriver;
const TITLE = 'Can’t Find Your Driver at Jeddah Airport? Do This';
const DESCRIPTION = 'Can’t find your driver at Jeddah or Madinah Airport? Stay at the exit, use free WiFi, send a photo. Your Ahsas Cab driver calls you on landing.';
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, I have landed and cannot find my driver. Airport and terminal: , where I am standing: , people: ');

const TOC = [
    { id: 'steps', label: 'Step by step' },
    { id: 'why', label: 'Why it happens' },
    { id: 'other-places', label: 'Madinah, hotels, trains' },
    { id: 'real-driver', label: 'Check your driver' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['cant find driver Jeddah Airport', 'Jeddah Airport meeting point', 'Jeddah Airport arrivals driver', 'Madinah Airport driver pickup'],
        canonicalUrl: PATH,
    });
    return {
        ...meta,
        title: { absolute: TITLE },
        openGraph: { ...meta.openGraph, title: TITLE },
        twitter: { ...meta.twitter, title: TITLE },
    };
}

export default function CantFindDriverPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title="Can’t Find Your Driver at Jeddah Airport? Do This" crumb="Can’t find your driver" whatsapp={WHATSAPP}>
                <p className={`text-base md:text-lg ${prose}`}>
                    You walk out of arrivals at Jeddah with your suitcases, your family behind you, and a wall of people holding signs and
                    calling out “Makkah, Makkah.” Your driver is somewhere in that crowd, but you cannot see him. This happens to many first
                    time pilgrims, and it takes about five minutes to fix if you know what to do.
                </p>
                <ShortAnswer>
                    Do not leave the arrivals exit and do not take a ride from anyone who approaches you. Connect to the free airport WiFi, open
                    WhatsApp and send your driver your terminal and a photo of the nearest sign. With Ahsas Cab, your driver calls you after you
                    land and walks you to the car, so you never have to search the car park alone.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, meeting pilgrims at Jeddah and Madinah airports since 2015. Airport
                    facts checked against official airport and Saudi sources in December 2026.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Find Your Driver in 15 Minutes" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Quick Fixes</SubHeading>
                        <DataTable caption="Quick fixes when you cannot find your driver" headers={['Problem', 'Quick fix']} rows={FIND_QUICK} stickyFirstColumn />
                    </div>
                    <div>
                        <SubHeading>The 15 Minute Plan</SubHeading>
                        <DataTable caption="The 15 minute plan" headers={['Time after you walk out', 'What to do']} rows={FIFTEEN_MINUTES} stickyFirstColumn />
                    </div>
                </div>
            </Section>

            {/* Steps */}
            <Section id="steps">
                <SectionHeading title="How to Find Your Driver, Step by Step" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div className="space-y-8">
                        <div>
                            <SubHeading>Before You Land</SubHeading>
                            <NumberedList items={FIND_BEFORE_LANDING} />
                        </div>
                        <div>
                            <SubHeading>Right After Landing</SubHeading>
                            <NumberedList items={FIND_AFTER_LANDING} />
                        </div>
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>At the Arrivals Exit</SubHeading>
                            <NumberedList items={AT_THE_EXIT} />
                        </div>
                        <div>
                            <SubHeading>If You Still Cannot Find Him</SubHeading>
                            <CheckList items={STILL_CANT} />
                        </div>
                    </div>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Share Your Live Location</SubHeading>
                        <p className={prose}>
                            The fastest way for a driver to find you in a crowd is your live location. In WhatsApp, open your chat with the
                            driver, tap the attach button, choose Location and then Share live location for 15 minutes. He sees you move on the
                            map and walks straight to you.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>If Your Driver Does Not Come at All</SubHeading>
                        <p className={prose}>
                            It is rare, but a car can break down or get stuck in traffic near the airport. If that happens, we tell you straight
                            away and send another driver, or, if no car can reach you soon, we tell you so plainly. You can then take an official
                            airport taxi, and you owe us nothing, because we never take payment before the ride.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Why */}
            <Section id="why" tone="muted">
                <SectionHeading title="Why Pilgrims Miss Their Driver at Jeddah" />
                <div className="grid gap-5 md:grid-cols-2">
                    {WHY_MISSED.map((w) => (
                        <Card key={w.title}>
                            <SubHeading>{w.title}</SubHeading>
                            <p className={prose}>{w.text}</p>
                        </Card>
                    ))}
                </div>
                <p className={`mt-6 ${prose}`}>
                    Running late as well? Read <Link href={HELP_PATHS.flightDelayed} className={link}>flight delayed at Jeddah Airport</Link>.
                </p>
            </Section>

            {/* Other places */}
            <Section id="other-places">
                <SectionHeading title="Same Problem at Madinah Airport, Hotels and Train Stations" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>At Madinah Airport</SubHeading>
                        <p className={prose}>
                            Prince Mohammad bin Abdulaziz International Airport is smaller than Jeddah, so meeting your driver is usually quicker.
                            Walk out of the arrivals hall and stop just outside the exit doors. Your driver calls you after landing, the same as in
                            Jeddah.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            The airport warns passengers to use only licensed taxis and limousines, not unauthorised private cars. If you ever
                            lose your booked ride, the official taxi desk posts its fares: about SAR 75 to the Central Haram Area for up to five
                            passengers, or SAR 90 for up to seven.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>At Your Makkah Hotel</SubHeading>
                        <p className={prose}>
                            Finding the driver at the hotel is harder than at the airport, because roads near the Haram close at prayer times.
                            Near the Clock Tower in Ajyad, on Ibrahim Al Khalil Road and in Misfalah, your driver may wait at the hotel&apos;s
                            vehicle entrance or the nearest open street. Big hotel complexes have several towers and entrances, so tell us the
                            exact tower and door. In Aziziyah, Kudai and Al Shisha, he usually stops at the main door.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>At the Haramain Train Stations</SubHeading>
                        <p className={prose}>
                            If you take the train and book us from the station, tell us the train number and your coach. At the Makkah station in
                            Al Rusayfah and at Madinah station, your driver waits at the drop off area outside the main exit and calls you when
                            your train arrives.
                        </p>
                        <p className={`mt-3 ${prose}`}>
                            At Jeddah Airport, the Haramain station is built into the Terminal 1 complex, and you can walk to it indoors from
                            arrivals by following the train signs. If you booked a ride from the Makkah station instead, your driver meets you
                            at the other end in Al Rusayfah.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <SubHeading>Where Your Driver Waits</SubHeading>
                    <DataTable caption="Where your driver waits and what to send" headers={['Pickup place', 'Where your driver waits', 'What to send us']} rows={PICKUP_PLACES} stickyFirstColumn />
                </div>
            </Section>

            {/* Real driver */}
            <Section id="real-driver" tone="muted">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <SectionHeading title="How to Know It Is Your Real Driver" intro="Before you hand over a bag or get in, check three things:" />
                        <NumberedList items={REAL_DRIVER} />
                        <p className={`mt-4 ${prose}`}>If any of the three does not match, step back and call us. No real driver will mind you checking.</p>
                    </div>
                    <div>
                        <SubHeading>Copy This WhatsApp Message at the Exit</SubHeading>
                        <MessageTemplate text={EXIT_MESSAGE} href={getWhatsAppLink(EXIT_MESSAGE)} />
                    </div>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading
                    title="Fixed Fares From the Airport"
                    intro="If you have not booked yet, these are our fixed fares per car. The driver calls you after landing and meets you at the exit."
                />
                <FareTable
                    caption="Fixed fares per car from the airport"
                    headers={['Car', 'Passengers', 'Jeddah Airport to Makkah hotel', 'Madinah Airport to Madinah hotel']}
                    rows={FIND_FARES}
                />
                <p className="mt-3 text-sm text-slate-500">
                    Source: Ahsas Cab rate list. Pay after the ride, in cash or by card. No deposit and no cancellation charge.
                </p>
                <CtaBox href={WHATSAPP} button="Get my driver’s name">
                    Landing soon? Send your flight number on WhatsApp and get your driver’s name and fixed fare in under 5 minutes.
                </CtaBox>
            </Section>

            {/* FAQ (visible only, no structured data) */}
            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FIND_FAQS} />
            </Section>

            <RelatedLinks items={FIND_RELATED} />

            <HelpFinalCta
                title="Book a Driver Who Calls You on Landing"
                text={`Send your flight number, hotel and number of people on WhatsApp or call ${BUSINESS_PHONE.display}. A fixed fare in under 5 minutes, your driver’s name before you fly, and payment only when you arrive.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
