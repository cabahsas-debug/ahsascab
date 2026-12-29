import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { constructMetadata } from '@/lib/metadata';
import { BUSINESS_PHONE } from '@/lib/contact';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { Card, CheckList, DataTable, Section, SectionHeading, SubHeading } from '@/components/home/sections/ui';
import { CtaBox, FaqList, NumberedList, PageToc, type FaqItem } from '@/components/services/ContentBlocks';
import { AboutAhsasCab, HelpFinalCta, HelpHeader, MessageTemplate, PostedBy, RelatedLinks, ShortAnswer, helpLink as link, helpProse as prose } from '@/components/help/HelpParts';
import { rateFare } from '@/data/help-content';
import { FAQ_PATH } from '@/data/faq-hub';
import { BLOG_AUTHOR, BLOG_GUIDES, BLOG_PATHS } from '@/data/blog-guides';

const PATH = BLOG_PATHS.jeddahStopover;
const GUIDE = BLOG_GUIDES.find((g) => `/blog/${g.slug}` === PATH)!;
const TITLE = 'A Few Hours in Jeddah Before Your Flight After Umrah';
const HOURLY = rateFare('hourly', 'camry');
const DESCRIPTION = `Evening flight from Jeddah? See Al Balad, the Corniche and the Floating Mosque on the way from Makkah, bags in the car. WhatsApp ${BUSINESS_PHONE.display}.`;
const WHATSAPP = getWhatsAppLink('Assalamu alaikum, Makkah to Jeddah Airport with a stopover. Flight time and date: , terminal: , places to see: , hotel: , people: , bags: ');
const MESSAGE = 'Makkah to Jeddah Airport with a stopover. Flight (number) at (time) on (date), terminal (number). Want to see (Al Balad, Corniche, Floating Mosque). Hotel: (name). (Number) people, (number) bags.';

const TOC = [
    { id: 'time', label: 'Is there time?' },
    { id: 'see', label: 'What to see' },
    { id: 'plans', label: 'Sample plans' },
    { id: 'tips', label: 'Practical tips' },
    { id: 'fares', label: 'Fares' },
    { id: 'faq', label: 'FAQ' },
];

const KEY_FACTS = [
    'Al Balad: Jeddah’s historic district, a UNESCO World Heritage site, with coral stone houses and carved wooden rawasheen balconies.',
    'Corniche: a 30 km Red Sea waterfront.',
    'King Fahd Fountain: 312 metres, the world’s tallest; best seen lit up between Maghrib and Isha.',
    'Al Rahma Mosque: the Floating Mosque on the North Corniche, which seems to float at high tide.',
    'Airport rule: reach Jeddah Airport at least 4 hours, and not more than 6 hours, before your flight.',
];

const PLANNER = [
    ['17:00', '13:00', 'About 11:00', 'None; go straight to the airport'],
    ['21:00', '17:00', 'About 12:00', '2.5 to 3 hours'],
    ['23:00', '19:00', 'About 13:00', '3.5 to 4 hours'],
    ['02:00, after midnight', '22:00', 'About 15:00', '4.5 to 5 hours, including Maghrib and Isha on the Corniche'],
];

const WHEN_NOT = [
    'Your flight leaves in the morning or early afternoon.',
    'You are travelling with very tired elders or small children who need rest.',
    'It is Ramadan, Eid or the end of the Umrah season, when roads and the airport are busiest.',
    'You still need to finish shopping or packing in Makkah.',
];

const AL_BALAD_SIGHTS = [
    'Jeddah Old Gate, which marks the entrance to the historic district.',
    'Nasseef House, one of the best known historic houses.',
    'Al Shafi’i Mosque, often described as the oldest mosque in Jeddah, dating back to around the 13th century.',
];

const PLACES = [
    ['Al Balad', '1.5 to 2 hours', 'Afternoon, after Asr when it is cooler'],
    ['Corniche walk', '30 to 60 minutes', 'Late afternoon'],
    ['Al Rahma Mosque', '30 minutes', 'Sunset, for Maghrib'],
    ['King Fahd Fountain', '15 to 30 minutes', 'Between Maghrib and Isha'],
];

const ORDER = [
    'Makkah to Al Balad, in central Jeddah.',
    'Al Balad north along the Corniche.',
    'Al Rahma Mosque on the North Corniche, for Maghrib.',
    'King Fahd Fountain views from the northern Corniche.',
    'On to King Abdulaziz International Airport.',
];

const MORE_PLACES = [
    'Jeddah Waterfront, a newer stretch of the Corniche with walkways and family areas.',
    'The Corniche sculptures, open air artworks displayed along about 7 km of the seafront.',
    'Red Sea Mall, for last minute shopping in air conditioning.',
];

const ENERGY = [
    ['Tired after Umrah', 'Al Rahma Mosque for Maghrib, then the airport', 'About 1 hour'],
    ['Fine, want a little', 'Corniche walk, Maghrib at Al Rahma, the fountain', 'About 2 hours'],
    ['Ready to explore', 'Al Balad, then the Corniche, Al Rahma and the fountain', '3.5 to 4 hours'],
];

const PLAN_23 = [
    ['13:00', 'Leave your Makkah hotel after Dhuhr, bags in the car'],
    ['14:15', 'Arrive in Al Balad; walk the old lanes and souq'],
    ['Asr time', 'Pray Asr in Al Balad'],
    ['16:30', 'Drive to the North Corniche'],
    ['Before Maghrib', 'Walk the Corniche, then Maghrib at Al Rahma Mosque'],
    ['After Maghrib', 'See King Fahd Fountain lit up; quick dinner'],
    ['18:15 to 18:30', 'Drive to the airport'],
    ['19:00', 'Reach Jeddah Airport, 4 hours before your flight'],
];

const FARES = [
    [
        'Makkah hotel straight to Jeddah Airport',
        `SAR ${rateFare('mak-jed', 'camry')}`,
        `SAR ${rateFare('mak-jed', 'staria')}`,
        `SAR ${rateFare('mak-jed', 'hiace')}`,
    ],
    ['Makkah to Jeddah with sightseeing stops, then the airport', 'Ask us for a fixed price', 'Ask us for a fixed price', 'Ask us for a fixed price'],
];

const AFTER_MESSAGE = [
    'We reply in under 5 minutes with a route for your flight time and a fixed price.',
    'We confirm the pickup time at your Makkah hotel on WhatsApp.',
    'The driver takes you from stop to stop, then to the right airport terminal.',
    'You pay after the ride, in cash or by card.',
];

const FAQS: FaqItem[] = [
    { question: 'Can I visit Jeddah on the way to the airport after Umrah?', answer: 'Yes, if your flight leaves in the evening or at night. With a flight after about 21:00, you can often fit 3 to 4 hours in the city and still reach the airport 4 hours before departure.' },
    { question: 'What is Al Balad in Jeddah?', answer: 'Jeddah’s historic old town, a UNESCO World Heritage site, known for coral stone houses with carved wooden rawasheen balconies, old souqs, Nasseef House and Al Shafi’i Mosque.' },
    { question: 'Where is the Floating Mosque in Jeddah?', answer: 'Al Rahma Mosque is on the North Corniche, built over the water so it appears to float at high tide. It is a lovely place for Maghrib.' },
    { question: 'How tall is King Fahd Fountain?', answer: 'Its jet reaches up to 312 metres, the tallest of its kind in the world. It is best seen lit up between Maghrib and Isha.' },
    { question: 'What do I do with my luggage while sightseeing?', answer: 'Keep it in the car. With a car by the hour, your bags stay with the car and the driver takes you on to the airport.' },
    { question: 'How long from Jeddah city to the airport?', answer: 'Around 30 to 45 minutes, depending on where you are and the traffic. Leave more time on Thursday and Friday evenings.' },
    { question: 'Are Al Balad shops open in the afternoon?', answer: 'Opening times vary by shop. Some small shops in Saudi Arabia close for a few hours in the early afternoon and reopen later, so the late afternoon and evening are usually livelier. Check locally on the day.' },
    { question: 'Is a Jeddah stopover good for families?', answer: 'Yes, if your flight is late enough. The Corniche has family areas and walking paths, and the Floating Mosque is an easy short visit. Keep the plan short with small children or elders.' },
    { question: 'Which order should I visit the places in?', answer: 'South to north: Al Balad first, then the Corniche, Al Rahma Mosque and the fountain, then the airport, which is to the north. That way you never drive back on yourself.' },
];

const RELATED = [
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'When to leave Makkah for Jeddah Airport', href: BLOG_PATHS.leaveMakkahJeddah },
    { label: 'Jeddah Airport Zamzam and luggage rules', href: BLOG_PATHS.jeddahZamzamLuggage },
    { label: 'Airport transfers in Jeddah', href: '/services/airport-transfers' },
    { label: 'Intercity travel in Saudi Arabia', href: '/services/intercity-transfer' },
    { label: 'Makkah Ziyarat places', href: '/services/ziyarat-tours' },
    { label: 'Ahsas Cab FAQ', href: FAQ_PATH },
];

export async function generateMetadata(): Promise<Metadata> {
    const meta = await constructMetadata({
        title: TITLE,
        description: DESCRIPTION,
        keywords: ['things to do in Jeddah before flight', 'Jeddah stopover after Umrah', 'Al Balad Jeddah', 'Floating Mosque Jeddah', 'King Fahd Fountain', 'Makkah to Jeddah sightseeing'],
        canonicalUrl: PATH,
        image: GUIDE.image,
        type: 'article',
    });
    return { ...meta, title: { absolute: TITLE }, openGraph: { ...meta.openGraph, title: TITLE }, twitter: { ...meta.twitter, title: TITLE } };
}

export default function JeddahStopoverPage() {
    return (
        <main className="overflow-x-hidden bg-white font-sans">
            <HelpHeader title={GUIDE.title} crumb="A Few Hours in Jeddah" whatsapp={WHATSAPP}>
                <PostedBy author={BLOG_AUTHOR} iso={GUIDE.date} label={GUIDE.dateLabel} />
                <p className={`text-base md:text-lg ${prose}`}>
                    If your flight home leaves Jeddah in the evening or at night, you may have a few free hours after checking out of your
                    Makkah hotel. Instead of waiting at the airport, you can see a little of Jeddah: the old coral stone houses of Al Balad,
                    the Red Sea Corniche, and the Floating Mosque at sunset, with your bags safe in the car. This guide shows when there is
                    time, what to see and how to plan the route from Makkah to the airport; for a direct ride, see{' '}
                    <Link href="/routes/makkah-to-jeddah-airport" className={link}>Makkah hotel to Jeddah Airport</Link>.
                </p>
                <ShortAnswer>
                    If your international flight leaves Jeddah after about 21:00, you can often fit 3 to 4 hours in the city. Leave Makkah
                    around midday, spend the afternoon in Al Balad, the UNESCO listed old town, then drive to the North Corniche for Maghrib
                    near Al Rahma, the Floating Mosque, and see the 312 metre King Fahd Fountain lit up. Reach the airport 4 hours before your
                    flight. With a car by the hour, your bags stay in the car the whole time.
                </ShortAnswer>
                <p className="text-sm text-slate-500">
                    Written by the Ahsas Cab team in Al Jamiah, Makkah, driving pilgrims between Makkah and Jeddah since 2015. Facts checked in
                    December 2026. Opening times of shops and sites can change; check locally on the day.
                </p>
            </HelpHeader>

            <PageToc items={TOC} />

            <Section tone="muted">
                <SectionHeading title="Key Facts" />
                <CheckList items={KEY_FACTS} />
            </Section>

            {/* Is there time */}
            <Section id="time">
                <SectionHeading title="Is There Time? A Quick Planner" />
                <p className={`mb-6 max-w-3xl ${prose}`}>
                    Start from your flight time, take away 4 hours for the airport, then see how much time is left after the drive from
                    Makkah. These are our working estimates for a normal day.
                </p>
                <DataTable
                    caption="Free time in Jeddah by flight time"
                    headers={['Flight leaves', 'Reach the airport by', 'Leave your Makkah hotel', 'Free time in Jeddah, about']}
                    rows={PLANNER}
                    stickyFirstColumn
                />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    The free time assumes about 1 to 1.5 hours from Makkah to central Jeddah and around 30 to 45 minutes from the city to the
                    airport, depending on traffic. On Thursday and Friday evenings, and in busy seasons, Jeddah traffic is heavier, so leave
                    more margin.
                </p>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>When Not to Do It</SubHeading>
                    <CheckList items={WHEN_NOT} />
                    <p className={`mt-4 ${prose}`}>
                        In those cases, follow <Link href={BLOG_PATHS.leaveMakkahJeddah} className={link}>when to leave Makkah for Jeddah
                        Airport</Link> and go straight to the airport.
                    </p>
                </div>
            </Section>

            {/* What to see */}
            <Section id="see" tone="muted">
                <SectionHeading title="What to See" />
                <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>Al Balad, the Historic Old Town</SubHeading>
                        <p className={prose}>
                            Al Balad is Jeddah’s historic district and a UNESCO World Heritage site. Its narrow lanes are lined with coral stone
                            houses topped with carved wooden balconies called rawasheen, and old souqs where you can buy dates, perfume oils and
                            gifts. Places to look for:
                        </p>
                        <div className="mt-4">
                            <CheckList items={AL_BALAD_SIGHTS} />
                        </div>
                        <p className={`mt-4 ${prose}`}>Walking is the best way to see Al Balad. Wear comfortable shoes, and plan for 1.5 to 2 hours.</p>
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
                        <SubHeading>The Corniche</SubHeading>
                        <p className={prose}>
                            The Jeddah Corniche runs for about 30 km along the Red Sea, with walking paths, sculptures, family picnic areas and
                            places to eat. It is a good place to stretch your legs before a long flight.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Al Rahma Mosque, the Floating Mosque</SubHeading>
                        <p className={prose}>
                            Al Rahma Mosque stands on the North Corniche, built out over the water so that it appears to float at high tide. Its
                            white walls and blue dome look especially beautiful at sunrise and sunset, which makes it a lovely place to pray
                            Maghrib before your flight.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>King Fahd Fountain</SubHeading>
                        <p className={prose}>
                            King Fahd Fountain shoots water up to 312 metres, the tallest fountain of its kind in the world. It can be seen from
                            much of the city and is best seen lit up from the northern Corniche between Maghrib and Isha. Stand upwind, as the
                            wind carries the spray.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>A Quick Meal</SubHeading>
                        <p className={prose}>
                            Some visitors try Al Baik, a well known Saudi fried chicken chain with many branches in Jeddah, or eat at the cafes
                            and restaurants on the Corniche and around Al Balad.
                        </p>
                    </Card>
                </div>
                <div className="mt-10">
                    <DataTable caption="Time to allow at each Jeddah stop" headers={['Place', 'Time to allow', 'Best time']} rows={PLACES} stickyFirstColumn />
                </div>
                <div className="mt-10 grid gap-10 lg:grid-cols-2">
                    <div>
                        <SubHeading>The Best Order: South to North</SubHeading>
                        <p className={`mb-4 ${prose}`}>
                            Al Balad is in the historic centre, while the North Corniche, Al Rahma Mosque and the airport all lie to the north.
                            Visiting in that order means you never drive back on yourself, and each stop brings you closer to the airport.
                        </p>
                        <NumberedList items={ORDER} />
                    </div>
                    <div className="space-y-8">
                        <div>
                            <SubHeading>Other Places if You Have Time</SubHeading>
                            <CheckList items={MORE_PLACES} />
                        </div>
                        <div>
                            <SubHeading>Choose by Your Energy</SubHeading>
                            <DataTable caption="Choose a Jeddah plan by your energy" headers={['You feel', 'Do this', 'Time']} rows={ENERGY} stickyFirstColumn />
                        </div>
                    </div>
                </div>
            </Section>

            {/* Sample plans */}
            <Section id="plans">
                <SectionHeading title="Sample Plans" />
                <SubHeading>Flight at 23:00: a 4 Hour Jeddah Afternoon</SubHeading>
                <DataTable caption="Sample plan for a 23:00 flight" headers={['Time', 'Plan']} rows={PLAN_23} stickyFirstColumn />
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Flight at 21:00: a Short Version</SubHeading>
                        <p className={prose}>
                            Skip Al Balad or keep it to one hour, then go to the Corniche for Maghrib at Al Rahma Mosque and drive to the airport
                            straight after.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Flight After Midnight: a Relaxed Evening</SubHeading>
                        <p className={prose}>
                            Leave Makkah around 15:00, spend late afternoon in Al Balad, pray Maghrib on the Corniche, have dinner, see the
                            fountain after Isha, and reach the airport by about 22:00 for a 02:00 flight.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Tips */}
            <Section id="tips" tone="muted">
                <SectionHeading title="Practical Tips" />
                <div className="grid gap-5 md:grid-cols-2">
                    <Card>
                        <SubHeading>Your Bags Stay in the Car</SubHeading>
                        <p className={prose}>
                            With our car by the hour, your suitcases and Zamzam stay in the locked car while you visit, and the driver takes you
                            on to the airport. You do not need to carry anything except a small bag.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Prayer Times</SubHeading>
                        <p className={prose}>
                            Check prayer times for your date in a prayer app. Al Balad has historic mosques, and Al Rahma Mosque on the Corniche
                            is a beautiful place for Maghrib.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Dress and Conduct</SubHeading>
                        <p className={prose}>
                            After Umrah you are out of Ihram. Wear modest, comfortable clothes and good walking shoes, and keep your passport and
                            boarding details in your hand bag.
                        </p>
                    </Card>
                    <Card>
                        <SubHeading>Weather</SubHeading>
                        <p className={prose}>Jeddah is humid by the sea. In summer, keep outdoor time for after Asr; in winter, afternoons are pleasant.</p>
                    </Card>
                </div>
                <div className="mt-10 max-w-3xl">
                    <SubHeading>Do Not Cut It Close</SubHeading>
                    <p className={prose}>
                        If traffic builds up or you feel tired, skip a stop and go to the airport. Reaching the airport 4 hours before your
                        flight always comes first. See <Link href={BLOG_PATHS.jeddahZamzamLuggage} className={link}>Jeddah Airport Zamzam and
                        luggage rules</Link> before you leave Makkah.
                    </p>
                </div>
            </Section>

            {/* Fares */}
            <Section id="fares">
                <SectionHeading title="Fares" intro="One price for the whole car, from our published rate list." />
                <DataTable
                    caption="Fares for Makkah to Jeddah Airport, direct or with stops"
                    headers={['Ride', 'Camry, up to 4', 'Staria or Starex, up to 7', 'Hiace, up to 11']}
                    rows={FARES}
                    stickyFirstColumn
                />
                <p className={`mt-4 max-w-3xl ${prose}`}>
                    Hourly hire starts from SAR {HOURLY}. For a Jeddah stopover, send your flight time and the places you want to see, and we
                    confirm one fixed price for the whole trip before you travel. Pay after the ride, in cash or by card. No deposit and no
                    cancellation charge. For other cities, see{' '}
                    <Link href="/services/intercity-transfer" className={link}>intercity travel in Saudi Arabia</Link> and{' '}
                    <Link href="/services/airport-transfers" className={link}>airport transfers in Jeddah</Link>.
                </p>
            </Section>

            <Section id="faq" tone="muted">
                <SectionHeading center title="Frequently Asked Questions" />
                <FaqList items={FAQS} />
                <p className={`mx-auto mt-6 max-w-3xl ${prose}`}>
                    More questions are answered in the <Link href={FAQ_PATH} className={link}>Ahsas Cab FAQ</Link>.
                </p>
            </Section>

            <Section>
                <SectionHeading title="Book Your Jeddah Stopover and Airport Ride" />
                <CtaBox href={WHATSAPP} button="Plan my stopover">
                    Send your Makkah hotel, flight time and the places you want to see on WhatsApp or call {BUSINESS_PHONE.display}. We plan
                    the route and confirm a fixed price in under 5 minutes, 24 hours a day on WhatsApp.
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
                title="See Jeddah, Then Fly Home on Time"
                text={`Send your flight time on WhatsApp or call ${BUSINESS_PHONE.display}. We plan the stops and the airport drop for you.`}
                whatsapp={WHATSAPP}
            />
        </main>
    );
}
