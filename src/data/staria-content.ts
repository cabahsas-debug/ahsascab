// Content for /fleet/hyundai-staria. Fares come from the homepage rate list (FARE_ROUTES).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_PHONE } from '@/lib/contact';
import { DRIVERS, FARE_ROUTES, type Fare, type FareVehicleId } from './home-content';

const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const fare = (id: string, v: FareVehicleId = 'staria') => num(FARE_ROUTES.find((r) => r.id === id)!.fares[v]);
const usd = (sar: number) => Math.round(sar / 3.75);
const each7 = (sar: number) => `about SAR ${Math.round(sar / 7)}`;

export const S = {
    jedMak: fare('jed-mak'),
    makMad: fare('mak-mad'),
    madZiyarat: fare('mad-ziyarat'),
    madMadair: fare('mad-madair'),
    jedMad: fare('jed-mad'),
    hourly: fare('hourly'),
};

const ROUTES: [string, string][] = [
    ['Jeddah Airport to Makkah hotel', 'jed-mak'],
    ['Makkah hotel to Jeddah Airport', 'mak-jed'],
    ['Makkah hotel to Madinah hotel', 'mak-mad'],
    ['Madinah hotel to Makkah hotel', 'mad-mak'],
    ['Madinah Airport to Madinah hotel', 'madair-mad'],
    ['Madinah hotel to Madinah Airport', 'mad-madair'],
    ['Jeddah Airport to Madinah hotel', 'jed-mad'],
    ['Madinah hotel to Jeddah Airport', 'mad-jed'],
    ['Madinah Ziyarat: Quba, Uhud, Qiblatain', 'mad-ziyarat'],
];

/** Route name and Staria fare, also used for the schema offers. */
export const ROUTE_FARES = ROUTES.map(([name, id]) => ({ name, price: fare(id) }));
export const FARE_TABLE = ROUTE_FARES.map((r) => [r.name, String(r.price), String(usd(r.price)), each7(r.price)]);

const allFares = ROUTE_FARES.map((r) => r.price);
export const FARE_MIN = Math.min(...allFares);
export const FARE_MAX = Math.max(...allFares);

export const QUICK_FACTS = [
    ['Passengers', 'Up to 7'],
    ['Large suitcases', 'About 6, plus hand bags'],
    ['Fares from', `SAR ${S.madMadair} (Madinah hotel to Madinah Airport) to SAR ${S.jedMad} (Jeddah Airport to Madinah)`],
    ['Engine', '3.5 litre V6 petrol, 8 speed automatic'],
    ['Best for', 'Families of 5 to 7, elders, wheelchair users with a folding chair'],
    ['Driver', 'Included, speaks Urdu, Arabic or English'],
    ['Payment', 'After the ride, cash or card'],
    ['Book', `WhatsApp ${BUSINESS_PHONE.display}`],
];

const tripLegs: [string, number][] = [
    ['Jeddah Airport to Makkah hotel', S.jedMak],
    ['Makkah hotel to Madinah hotel', S.makMad],
    ['Madinah Ziyarat', S.madZiyarat],
    ['Madinah hotel to Madinah Airport', S.madMadair],
];
export const TRIP_TOTAL = tripLegs.reduce((s, [, f]) => s + f, 0);
export const TRIP_THREE_LEGS = S.jedMak + S.makMad + S.madMadair;
export const TRIP_TABLE = [...tripLegs.map(([leg, f]) => [leg, `SAR ${f}`]), ['Total', `SAR ${TRIP_TOTAL}`]];

export const SPECS = [
    ['Engine', '3.5 litre V6 petrol, about 268 to 272 hp'],
    ['Gearbox', '8 speed automatic, front wheel drive'],
    ['Length', '5,253 mm'],
    ['Width', '1,997 mm'],
    ['Height', '1,990 mm'],
    ['Wheelbase', '3,273 mm'],
    ['Seats in Saudi models', '7 or 9'],
    ['Passengers with Ahsas Cab', 'Up to 7'],
];

export const SIZE_POINTS = [
    'Long wheelbase, smoother ride. At over 3.2 metres between the wheels, the Staria rides more like a large car than a van. That matters on the 4 to 5 hour Makkah to Madinah highway.',
    'Tall cabin. At almost 2 metres high, adults can sit up straight and children can move between seats easily at a rest stop.',
    'Sliding doors on both sides. Elders step in without climbing, and nobody has to squeeze past a folded seat.',
    'Big windows. The low window line gives a wide view of the desert road and, as you arrive, of Mount Uhud in Madinah and the hills around Makkah.',
    'Strong air conditioning. Vents reach the rear rows, which matters when Makkah afternoons pass 40°C.',
];

export const FIT_CHECK = [
    ['4 adults', '4', '4', 'Yes, with room to spare'],
    ['5 adults, 2 children', '5', '3', 'Yes'],
    ['6 adults', '6', '6', 'Yes, a full boot'],
    ['7 adults', '7', '7', 'Tight. Book a Hiace for the airport run home'],
    ['3 adults with a wheelchair', '3', '2', 'Yes, the folding chair goes in the back'],
];

export const SUITS = [
    'Families of five to seven, with parents, children and grandparents in one car.',
    'Elders and wheelchair users. A folding wheelchair fits, and the sliding doors make getting in easy.',
    "Two couples travelling together who want room for everyone's bags.",
    'Long routes such as Makkah to Madinah or Jeddah Airport to Madinah, where comfort matters for hours.',
    'Ziyarat days, when you get in and out many times at Quba, Uhud, Jabal al Nour or Arafat.',
];

const cmp = (name: string, v: FareVehicleId, pax: string, bags: string, when: string, href: string) =>
    ({ name, href, row: [pax, bags, `SAR ${fare('jed-mak', v)}`, `SAR ${fare('mak-mad', v)}`, when] });
export const COMPARE = [
    cmp('Toyota Camry', 'camry', '4', '2 to 3', 'You are 1 to 4 with light bags', '/fleet/toyota-camry'),
    cmp('Hyundai Staria 2026', 'staria', '7', '6', 'You are 5 to 7 and want comfort and space', '/fleet/hyundai-staria'),
    cmp('Hyundai H1 Starex', 'starex', '7', '6', 'You want 7 seats and care less about the newer model', '/fleet/hyundai-starex'),
    cmp('GMC Yukon', 'gmc', '7', '6', 'You want a luxury SUV for elders or VIP guests', '/services/vip-transport'),
    cmp('Toyota Hiace', 'hiace', '11', '10', 'You are 8 to 11, or have a lot of luggage', '/fleet/toyota-hiace'),
];
export const GMC_MAK_MAD = fare('mak-mad', 'gmc');

export const COMMON_TRIPS = [
    ['A family of six lands at Jeddah Terminal 1 at 3 am', 'Everyone and six suitcases in one car, children can sleep on the 80 minute drive to Ajyad'],
    ['Grandparents travelling with their children', 'Sliding doors, no high step, room for a folding wheelchair'],
    ['Two couples going from Makkah to Madinah', `Space to stretch on the 4 to 5 hour drive, and SAR ${S.makMad} shared by four is SAR ${S.makMad / 4} each`],
    ['A family doing Madinah Ziyarat in summer', 'Strong rear air conditioning and quick in and out at Quba, Uhud and Qiblatain'],
    ['Leaving Makkah on Friday for an afternoon flight', 'Big enough for bags and Zamzam, with a driver who plans around Jumuah road closures'],
];

export const DRIVER_TIPS = [
    'Put the heaviest suitcases in first, flat on the floor, and Zamzam cartons on top.',
    'Seat elders in the middle row, closest to the sliding door.',
    'Keep a small bag with water, medicines and documents by your seat, not in the boot.',
    'On the Madinah highway in summer, ask the driver to turn the rear air conditioning to full before you set off.',
];

export const TRUST = [
    ['Serving pilgrims since', '2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Drivers', DRIVERS.join(', ')],
    ['Languages', 'Urdu, Arabic, English'],
    ['Price', 'Fixed per car, from our published rate list'],
    ['Payment', 'After the ride'],
];

export const STARIA_FAQS: FaqItem[] = [
    { question: 'How many people fit in a Hyundai Staria?', answer: 'Saudi models come with 7 or 9 seats. Ahsas Cab carries up to 7 passengers in a Staria, so everyone has a full seat and the bags still fit.' },
    { question: 'How much luggage fits in a Staria?', answer: 'About six large suitcases plus hand bags. For more, book a Toyota Hiace.' },
    { question: 'Is the Staria good for the Makkah to Madinah trip?', answer: `Yes. Its long wheelbase and tall cabin make the 4 to 5 hour drive comfortable, and it costs SAR ${S.makMad} for the whole car.` },
    { question: 'Can a wheelchair fit in the Staria?', answer: 'A folding wheelchair fits. Tell us when you book, and the driver will help your passenger in and out.' },
    { question: 'Is the Staria the same price as the Starex?', answer: 'Yes, on every route. Ask for the Staria by name when you book.' },
    { question: 'Which Staria model will I get?', answer: 'We confirm the exact car in your booking message, so you know what will arrive before your ride.' },
];

export const RELATED = [
    { label: 'Our fleet', href: '/fleet' },
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Our process', href: '/our-process' },
];
