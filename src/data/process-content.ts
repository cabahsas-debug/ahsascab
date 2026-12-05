// Content for /our-process (how an Ahsas Cab ride works).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_PHONE } from '@/lib/contact';
import { DRIVERS, FARE_ROUTES, type Fare, type FareVehicleId } from './home-content';

const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const fare = (id: string, v: FareVehicleId) => num(FARE_ROUTES.find((r) => r.id === id)!.fares[v]);

export const JED_MAK_CAMRY = fare('jed-mak', 'camry');

export const AT_A_GLANCE = [
    ['Time to book', 'About 5 minutes on WhatsApp'],
    ['Price', 'One fixed fare per car, in writing'],
    ['Driver details', 'Sent to you before the ride'],
    ['Payment', 'After the ride, cash or card'],
    ['Changes', 'Free, just send a message'],
];

export type ProcessStep = { name: string; text: string; points?: string[] };

export const STEPS: ProcessStep[] = [
    {
        name: 'You send one message',
        text: `Message us on WhatsApp or call ${BUSINESS_PHONE.display}. Tell us where and when: your flight number and terminal, or your hotel name, plus the number of passengers and bags. Our team reads WhatsApp around the clock, so a message sent at 2 am from Lahore or London still gets an answer.`,
    },
    {
        name: 'We send one fixed fare',
        text: `Within about 5 minutes, you get a fare for the whole car from our published rate list, for example SAR ${JED_MAK_CAMRY} in a Camry from Jeddah Airport to Makkah. We also suggest the right car for your group and bags, so four adults with Zamzam and five suitcases are not squeezed into a sedan.`,
    },
    {
        name: 'You confirm in writing',
        text: 'When you reply to accept, your booking is confirmed. Everything we agreed stays in the chat: route, date, time, car and fare. That written record protects you if anything is unclear later.',
    },
    {
        name: 'We link your ride in Nusuk, if needed',
        text: 'On a dedicated Umrah visa, your transport must be linked in Nusuk. If that applies to you, we ask for the passport details Nusuk needs, complete the link, and delete the details after your trip. On a tourist, visit or residence visa, you skip this step.',
    },
    {
        name: 'We assign your driver',
        text: "We choose a driver who knows your route and speaks your language: Urdu, Arabic or English. You receive the driver's name and number before the ride. For airport pickups, the driver adds your flight to his tracking so he knows your real landing time.",
    },
    {
        name: 'We meet you',
        text: 'Your driver meets you at the airport or at your hotel.',
        points: [
            'At the airport: your driver waits at the arrivals exit of Terminal 1, Terminal 4 or the Hajj and Umrah Terminal at Jeddah, or at Madinah Airport, and sends you his live location on WhatsApp.',
            'At your hotel: your driver comes to the lobby or the nearest open street. Near Masjid al Haram and Masjid an Nabawi, where police close roads at prayer times, he tells you exactly where to walk.',
        ],
    },
    {
        name: 'We drive you there',
        text: 'Your driver loads every bag, drives within the speed limits, and stops for prayer, washrooms or the Miqat at Dhul Hulayfah when you ask on long routes. The car carries only your group.',
    },
    {
        name: 'You arrive, then you pay',
        text: 'At your hotel or terminal door, the driver unloads your bags and you pay the agreed fare in cash or by card. Nothing was charged before, and nothing more is added now. If you have another leg, such as Makkah to Madinah, we confirm it before you say goodbye.',
    },
];

export const WHAT_TO_SEND = [
    ['Airport pickup', 'Flight number, airline, arrival terminal, date, hotel name'],
    ['Hotel to airport', 'Hotel name, flight time, terminal, date'],
    ['Makkah to Madinah or back', 'Both hotel names, preferred leaving time, any Miqat stop'],
    ['Ziyarat', 'Hotel name, date, places you want to visit'],
    ['Every trip', 'Number of adults and children, suitcases, Zamzam cartons, wheelchair or other needs'],
];

export const SAMPLE_MESSAGE =
    'Assalamu alaikum. Jeddah Airport to Makkah hotel. Flight SV 723, landing 2:10 am on 15 January, Terminal 1. Hotel: (your hotel name), Ajyad. 4 adults, 2 children, 5 suitcases. Need a child seat.';

const FARE_EXAMPLES: [string, string][] = [
    ['Jeddah Airport to Makkah hotel', 'jed-mak'],
    ['Makkah hotel to Jeddah Airport', 'mak-jed'],
    ['Makkah hotel to Madinah hotel', 'mak-mad'],
    ['Madinah Airport to Madinah hotel', 'madair-mad'],
    ['Jeddah Airport to Madinah hotel', 'jed-mad'],
];
export const FARE_TABLE = FARE_EXAMPLES.map(([name, id]) => [name, `SAR ${fare(id, 'camry')}`, `SAR ${fare(id, 'staria')}`, `SAR ${fare(id, 'hiace')}`]);

export const MEETING_POINTS = [
    ['Jeddah Airport, Terminal 1', 'Arrivals exit, live location sent on WhatsApp'],
    ['Jeddah Airport, Terminal 4', 'Terminal 4 arrivals exit'],
    ['Jeddah Airport, Hajj and Umrah Terminal', 'Exit of your arrival hall'],
    ['Madinah Airport', 'Arrivals exit, short walk to the car park'],
    ['Makkah hotels in Ajyad, Jabal Omar, Misfalah', 'Hotel driveway or nearest open street near the Clock Tower'],
    ['Makkah hotels in Aziziyah, Kudai, Al Shisha', 'Hotel door'],
    ['Madinah hotels in the Central Area', 'Hotel entrance inside King Faisal Road, or nearest open street at prayer times'],
];

export const ARRIVAL_DAY = [
    ['Day before', 'Driver name and number already in your WhatsApp'],
    ['02:00', 'Flight lands, your driver sees the real landing time'],
    ['02:00 to 03:30', 'Immigration and bags, driver waits at arrivals'],
    ['03:30', 'Driver sends live location, you meet at the exit'],
    ['About 05:00', 'Arrive at your Makkah hotel, pay after the ride'],
];

export const DEPARTURE_DAY = [
    ['Night before', 'We confirm pickup time and meeting point'],
    ['11:00', 'Driver at your hotel lobby or nearest open street'],
    ['12:30', 'Drop at your terminal door, pay after the ride'],
];

export const BEHIND_THE_SCENES = [
    'Fares come from one published rate list, so two families on the same route pay the same price.',
    `Drivers are assigned by route and language. ${DRIVERS.slice(0, -1).join(', ')} and ${DRIVERS[DRIVERS.length - 1]} drive the Jeddah, Makkah and Madinah routes every week.`,
    'Cars are kept clean and air conditioned, and are checked before long highway trips such as Makkah to Madinah.',
];

export const PLAN_CHANGES = [
    ['Your flight is late', 'The driver tracks it and waits. The fare stays the same'],
    ['Your airline moves terminal', 'Tell us the flight number, we check it and meet you at the right building'],
    ['You need to cancel', 'Send a message. No charge'],
    ['You need a bigger car', 'We tell you the new fare before the ride'],
    ['A road is closed by the authorities', 'We find the nearest open route or point and keep you updated'],
];

export const WORRIES = [
    ['"The price will change"', 'Fixed fare per car, in writing, paid only after the ride'],
    ['"Nobody will be there"', 'Named driver, flight tracking, live location at arrivals'],
    ['"I can\'t speak Arabic"', 'Drivers who speak Urdu, Arabic and English'],
    ['"My Umrah visa needs Nusuk"', 'We link your rides in Nusuk when your visa needs it'],
    ['"What if plans change?"', 'Free changes and cancellations by message'],
];

export const PROCESS_FAQS: FaqItem[] = [
    { question: 'How long does it take to book?', answer: 'About 5 minutes on WhatsApp, at any hour.' },
    { question: "When do I get my driver's details?", answer: 'Before your ride. For airport pickups, you have them before you fly.' },
    { question: 'Do I pay anything before the ride?', answer: 'No. You pay after the ride, in cash or by card.' },
    { question: 'What if I land at night?', answer: 'Your driver tracks your flight and waits at arrivals, whatever the hour.' },
    { question: 'Can I book several legs at once?', answer: 'Yes. Send every leg in one message, from airport arrival to your final airport drop, and we confirm each one in writing.' },
];

export const RELATED = [
    { label: 'Our routes and fares', href: '/routes' },
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Terms of Use', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
];
