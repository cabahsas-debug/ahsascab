// Content for /fleet/hyundai-starex. Fares come from the homepage rate list (FARE_ROUTES).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_PHONE } from '@/lib/contact';
import { DRIVERS, FARE_ROUTES, type Fare, type FareVehicleId } from './home-content';

const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const fare = (id: string, v: FareVehicleId = 'starex') => num(FARE_ROUTES.find((r) => r.id === id)!.fares[v]);
const usd = (sar: number) => Math.round(sar / 3.75);
const each7 = (sar: number) => `about SAR ${Math.round(sar / 7)}`;

export const X = {
    jedMak: fare('jed-mak'),
    makMad: fare('mak-mad'),
    madZiyarat: fare('mad-ziyarat'),
    madMadair: fare('mad-madair'),
    jedMad: fare('jed-mad'),
    hourly: fare('hourly'),
    hiaceJedMak: fare('jed-mak', 'hiace'),
    gmcMakMad: fare('mak-mad', 'gmc'),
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

/** Route name and Starex fare, also used for the schema offers. */
export const ROUTE_FARES = ROUTES.map(([name, id]) => ({ name, price: fare(id) }));
export const FARE_TABLE = ROUTE_FARES.map((r) => [r.name, String(r.price), String(usd(r.price)), each7(r.price)]);
const allFares = ROUTE_FARES.map((r) => r.price);
export const FARE_MIN = Math.min(...allFares);
export const FARE_MAX = Math.max(...allFares);

export const QUICK_FACTS = [
    ['Passengers', 'Up to 7'],
    ['Large suitcases', 'About 6, plus hand bags'],
    ['Fares from', `SAR ${X.madMadair} (Madinah hotel to Madinah Airport) to SAR ${X.jedMad} (Jeddah Airport to Madinah)`],
    ['Engine', '2.4 litre petrol, rear wheel drive'],
    ['Best for', 'Families of 5 to 7 who want space at a fair price'],
    ['Driver', 'Included, speaks Urdu, Arabic or English'],
    ['Payment', 'After the ride, cash or card'],
    ['Book', `WhatsApp ${BUSINESS_PHONE.display}`],
];

export const RIDE_TIMES = [
    ['Jeddah Airport to Makkah hotel', '100 km', '1 hour 15 minutes'],
    ['Makkah hotel to Jeddah Airport', '100 km', '1 hour 15 minutes, plus traffic near the Haram'],
    ['Makkah hotel to Madinah hotel', '450 km', '4 to 5 hours with one rest stop'],
    ['Jeddah Airport to Madinah hotel', '400 to 420 km', '4 to 5 hours'],
    ['Madinah Airport to Masjid an Nabawi area', '20 km', '25 to 30 minutes'],
];

const tripLegs: [string, number][] = [
    ['Jeddah Airport to Makkah hotel', X.jedMak],
    ['Makkah hotel to Madinah hotel', X.makMad],
    ['Madinah Ziyarat', X.madZiyarat],
    ['Madinah hotel to Madinah Airport', X.madMadair],
];
export const TRIP_TOTAL = tripLegs.reduce((s, [, f]) => s + f, 0);
export const TRIP_TABLE = [...tripLegs.map(([leg, f]) => [leg, `SAR ${f}`]), ['Total', `SAR ${TRIP_TOTAL}`]];

export const TRAIN_VS_VAN = [
    ['Jeddah Airport to Makkah', 'About SAR 40 to 70 a seat, about SAR 280 to 490 for seven, plus a taxi from the Makkah station in Al Rusayfah to your hotel', `SAR ${X.jedMak}, hotel door`],
    ['Jeddah Airport to Madinah', 'About SAR 140 to 150 a seat, about SAR 980 to 1,050 for seven, plus a taxi from Madinah station', `SAR ${X.jedMad}, hotel door`],
];

export const SPECS = [
    ['Engine', '2.4 litre petrol, 175 hp'],
    ['Drive', 'Rear wheel drive, automatic'],
    ['Length', '5,150 mm'],
    ['Width', '1,920 mm'],
    ['Height', '1,925 mm'],
    ['Wheelbase', '3,200 mm'],
    ['Fuel tank', '75 litres'],
    ['Rear comfort', 'Rear AC vents, folding rear seats'],
    ['Passengers with Ahsas Cab', 'Up to 7'],
];

export const NUMBERS_MATTER = [
    'Rear wheel drive. The engine drives the back wheels, which keeps the van steady when it is fully loaded with seven people, suitcases and Zamzam.',
    '3.2 metre wheelbase. A long base between the wheels gives a calmer ride on the 450 km highway between Makkah and Madinah.',
    'Rear AC vents. Cool air reaches the back rows, which matters when Makkah passes 40°C in summer.',
    'Folding rear seats. When a group has more bags than people, seats fold to make room.',
    'Big 75 litre tank. The van can cover the Makkah to Madinah trip with fewer fuel stops.',
];

export const FIT_CHECK = [
    ['4 adults', '4', '4', 'Yes, with room to spare'],
    ['5 adults, 2 children', '5', '3', 'Yes'],
    ['6 adults', '6', '6', 'Yes, a full boot'],
    ['7 adults', '7', '7', 'Tight. Book a Hiace for the airport run home'],
    ['3 adults with a wheelchair', '3', '2', 'Yes, the folding chair goes in the back'],
];

export const WHY = [
    'One van, the whole family. Grandparents, parents and children ride together, so nobody is split across two taxis at Jeddah arrivals at night.',
    `Fair price per person. At SAR ${X.jedMak} from Jeddah Airport to Makkah, seven people pay about SAR ${Math.round(X.jedMak / 7)} each, close to a bus seat but door to door.`,
    'Room for Umrah luggage. About six large suitcases fit, with space for prayer mats and gifts.',
    'Easy boarding. The wide sliding side door means elders step in without squeezing past a front seat.',
    'Proven on Umrah roads. Drivers in Makkah and Madinah have used the H1 for years on the airport, Ziyarat and highway routes.',
];

const cmp = (name: string, v: FareVehicleId, pax: string, bags: string, when: string, href: string) =>
    ({ name, href, row: [pax, bags, `SAR ${fare('jed-mak', v)}`, `SAR ${fare('mak-mad', v)}`, when] });
export const COMPARE = [
    cmp('Toyota Camry', 'camry', '4', '2 to 3', 'You are 1 to 4 with light bags', '/fleet/toyota-camry'),
    cmp('Hyundai H1 Starex', 'starex', '7', '6', 'You are 5 to 7 and want space at a fair price', '/fleet/hyundai-starex'),
    cmp('Hyundai Staria 2026', 'staria', '7', '6', 'You want the newest model with bigger windows', '/fleet/hyundai-staria'),
    cmp('GMC Yukon', 'gmc', '7', '6', 'You want a luxury SUV for elders or VIP guests', '/services/vip-transport'),
    cmp('Toyota Hiace', 'hiace', '11', '10', 'You are 8 to 11, or carry a lot of luggage', '/fleet/toyota-hiace'),
];

export const DRIVER_TIPS = [
    'Load the heaviest suitcases first, flat on the floor, and Zamzam cartons on top.',
    'Seat elders in the middle row, next to the sliding door.',
    'Keep water, medicines and documents in a small bag by your seat.',
    'In summer, ask the driver to turn the rear air conditioning to full before you set off.',
];

export const ARABIC = [
    ['Funduq', 'فندق', 'Hotel'],
    ['Shanta', 'شنطة', 'Bag'],
    ['Istiraha', 'استراحة', 'Rest stop'],
    ['Wagif hina', 'وقف هنا', 'Stop here'],
];

export const SAMPLE_MESSAGE = 'Starex please. Jeddah Airport Terminal 1 to (your hotel), Ajyad, Makkah. 14 January, flight (number) landing 02:30. 6 people, 5 suitcases.';

export const TRUST = [
    ['Serving pilgrims since', '2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Drivers', DRIVERS.join(', ')],
    ['Languages', 'Urdu, Arabic, English'],
    ['Price', 'Fixed per van, from our published rate list'],
    ['Payment', 'After the ride'],
];

export const STAREX_FAQS: FaqItem[] = [
    { question: 'How many people fit in a Hyundai H1 Starex?', answer: 'The Saudi H1 wagon has 9 seats. Ahsas Cab carries up to 7 passengers in it, so everyone has a full seat and the luggage still fits.' },
    { question: 'Is the H1 Starex the same as the Grand Starex?', answer: 'Yes. Hyundai sold the same van as the H1 in the Gulf and as the Grand Starex in some other countries.' },
    { question: 'How much luggage fits in a Starex?', answer: 'About six large suitcases plus hand bags. For more, book a Toyota Hiace.' },
    { question: 'Is the Starex good for Makkah to Madinah?', answer: `Yes. It costs SAR ${X.makMad} for the whole van, the drive takes 4 to 5 hours, and the driver stops for prayer and rest.` },
    { question: 'Is the Starex cheaper than the Staria?', answer: 'No, they cost the same on every route. The Staria is the newer model.' },
    { question: 'Can a Starex pick us up at Jeddah Airport Terminal 4?', answer: 'Yes. Your driver meets you at Terminal 1, Terminal 4 or the Hajj and Umrah Terminal. Send your flight number and he goes to the right one.' },
    { question: 'Is a Starex cheaper than the Haramain train for a family?', answer: `For seven people from Jeddah Airport to Madinah, yes: SAR ${X.jedMad} for the van against about SAR 970 or more in economy train seats. From Jeddah Airport to Makkah the cost is close, but the Starex takes you to your hotel door.` },
    { question: 'Can I book a Starex by the hour in Makkah?', answer: `Yes, from SAR ${X.hourly} an hour. Families use it for Ziyarat to Jabal al Nour, Jabal Thawr, Arafat, Muzdalifah and Mina, or to reach Masjid Aisha in Taneem to put on Ihram for another Umrah.` },
];

export const RELATED = [
    { label: 'Our fleet', href: '/fleet' },
    { label: 'Hyundai Staria 2026', href: '/fleet/hyundai-staria' },
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Our process', href: '/our-process' },
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Toyota Hiace', href: '/fleet/toyota-hiace' },
    { label: 'Track your booking', href: '/track-booking' },
    { label: 'Guest feedback', href: '/feedback' },
];
