// Content for /fleet/toyota-hiace. Fares come from the homepage rate list (FARE_ROUTES).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_PHONE } from '@/lib/contact';
import { DRIVERS, FARE_ROUTES, type Fare, type FareVehicleId } from './home-content';

const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const fare = (id: string, v: FareVehicleId = 'hiace') => num(FARE_ROUTES.find((r) => r.id === id)!.fares[v]);
const usd = (sar: number) => Math.round(sar / 3.75);
const per = (sar: number, n: number) => (Number.isInteger(sar / n) ? `SAR ${sar / n}` : `about SAR ${Math.round(sar / n)}`);

export const H = {
    jedMak: fare('jed-mak'),
    makMad: fare('mak-mad'),
    madJed: fare('mad-jed'),
    madZiyarat: fare('mad-ziyarat'),
    madMadair: fare('mad-madair'),
    jedMad: fare('jed-mad'),
    hourly: fare('hourly'),
    starexJedMak: fare('jed-mak', 'starex'),
    camryJedMak: fare('jed-mak', 'camry'),
    camryMakMad: fare('mak-mad', 'camry'),
    coasterJedMak: fare('jed-mak', 'coaster'),
    coasterMakMad: fare('mak-mad', 'coaster'),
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

/** Route name and Hiace fare, also used for the schema offers. */
export const ROUTE_FARES = ROUTES.map(([name, id]) => ({ name, price: fare(id) }));
export const FARE_TABLE = ROUTE_FARES.map((r) => [r.name, String(r.price), String(usd(r.price)), per(r.price, 11)]);
const allFares = ROUTE_FARES.map((r) => r.price);
export const FARE_MIN = Math.min(...allFares);
export const FARE_MAX = Math.max(...allFares);

export const QUICK_FACTS = [
    ['Passengers', 'Up to 11'],
    ['Large suitcases', 'About 10, plus hand bags'],
    ['Fares from', `SAR ${H.madMadair} (Madinah hotel to Madinah Airport) to SAR ${H.jedMad} (Jeddah Airport to Madinah)`],
    ['Model', 'Toyota Hiace commuter, 2026 and 2027 model years as our fleet updates'],
    ['Engine', '3.5 litre V6 petrol, automatic, rear wheel drive'],
    ['Best for', 'Extended families, mosque groups and small Umrah tours'],
    ['Driver', 'Included, speaks Urdu, Arabic or English'],
    ['Payment', 'After the ride, cash or card'],
    ['Book', `WhatsApp ${BUSINESS_PHONE.display}`],
];

const tripLegs: [string, number][] = [
    ['Jeddah Airport to Makkah hotel', H.jedMak],
    ['Makkah hotel to Madinah hotel', H.makMad],
    ['Madinah Ziyarat', H.madZiyarat],
    ['Madinah hotel to Madinah Airport', H.madMadair],
];
export const TRIP_TOTAL = tripLegs.reduce((s, [, f]) => s + f, 0);
const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
export const TRIP_TABLE = [...tripLegs.map(([leg, f]) => [leg, sar(f)]), ['Total', sar(TRIP_TOTAL)]];

export const GROUP_SIZES = [8, 9, 10, 11].map((n) => [`${n} people`, `${per(H.jedMak, n)} each`, `${per(TRIP_TOTAL, n)} each`]);
export const GROUP_HEADERS = ['Group size', `Jeddah Airport to Makkah (SAR ${H.jedMak})`, `Whole Umrah (${sar(TRIP_TOTAL)})`];

export const TRAIN_VS_VAN = [
    ['Jeddah Airport to Makkah', 'About SAR 40 to 70 a seat, about SAR 440 to 770 for eleven, plus taxis from the Makkah station in Al Rusayfah', `SAR ${H.jedMak}, hotel door`],
    ['Jeddah Airport to Madinah', 'About SAR 140 to 150 a seat, about SAR 1,540 to 1,650 for eleven, plus taxis from Madinah station', `SAR ${H.jedMad}, hotel door`],
];

export const SPECS = [
    ['Engine', '3.5 litre V6 petrol, 277 hp, 360 Nm'],
    ['Other engine sold in KSA', '2.8 litre turbo diesel, about 161 hp, 420 Nm'],
    ['Gearbox', 'Automatic'],
    ['Drive', 'Rear wheel drive'],
    ['Length', '5,915 mm'],
    ['Width', '1,950 mm'],
    ['Height', '2,280 mm (high roof)'],
    ['Fuel tank', '70 litres'],
    ['Seats', '13'],
    ['Passengers with Ahsas Cab', 'Up to 11'],
];

export const NUMBERS_MATTER = [
    'High roof, 2.28 metres tall. Most adults walk to the back seats with a slight bend instead of crawling. Elders find it far easier than climbing into an SUV.',
    'Almost 6 metres long. Seats for eleven and a luggage area behind the last row, so suitcases do not sit on laps.',
    '277 hp V6. A full van with eleven people and their bags still climbs the hills on the Makkah to Madinah highway without strain.',
    'Rear wheel drive. The engine drives the back wheels, which keeps a heavily loaded van steady.',
    'Rear air conditioning. Cool air reaches every row, which matters when Makkah passes 40°C in summer.',
    'Vehicle Stability Control. Helps keep a tall van steady on curves and in sudden braking.',
];

export const FIT_CHECK = [
    ['7 adults', '7', '7', 'Yes, with room to spare'],
    ['8 adults, 2 children', '8', '6', 'Yes'],
    ['11 adults', '10', '0', 'Yes, a full van'],
    ['11 adults going home', '11', '11', 'Tight. Book a second car or the Coaster'],
    ['6 adults with 2 wheelchairs', '6', '4', 'Yes, folded chairs go behind the last row'],
];

const cmp = (name: string, v: FareVehicleId, pax: string, bags: string, when: string, href: string) =>
    ({ name, href, row: [pax, bags, `SAR ${fare('jed-mak', v)}`, `SAR ${fare('mak-mad', v)}`, when] });
export const COMPARE = [
    cmp('Toyota Camry', 'camry', '4', '2 to 3', 'You are 1 to 4 with light bags', '/fleet/toyota-camry'),
    cmp('Hyundai H1 Starex', 'starex', '7', '6', 'You are 5 to 7', '/fleet/hyundai-starex'),
    cmp('Hyundai Staria 2026', 'staria', '7', '6', 'You are 5 to 7 and want the newest van', '/fleet/hyundai-staria'),
    cmp('GMC Yukon', 'gmc', '7', '6', 'You want a luxury SUV for elders or VIP guests', '/services/vip-transport'),
    cmp('Toyota Hiace', 'hiace', '11', '10', 'You are 8 to 11, or carry a lot of luggage', '/fleet/toyota-hiace'),
    cmp('Toyota Coaster', 'coaster', 'More than 11', 'Large group load', 'You are a full tour group', '/fleet/toyota-coaster'),
];

export const RIDE_TIMES = [
    ['Jeddah Airport to Makkah hotel', '100 km', '1 hour 15 minutes'],
    ['Makkah hotel to Jeddah Airport', '100 km', '1 hour 15 minutes, plus traffic near the Haram'],
    ['Makkah hotel to Madinah hotel', '450 km', '4 to 5 hours with one rest stop'],
    ['Jeddah Airport to Madinah hotel', '400 to 420 km', '4 to 5 hours'],
    ['Madinah Airport to Masjid an Nabawi area', '20 km', '25 to 30 minutes'],
];

export const PICKUP_POINTS = [
    ['Jeddah Airport: Terminal 1, Terminal 4, Hajj and Umrah Terminal', 'Arrivals exit, with the group leader on WhatsApp'],
    ['Ajyad, Clock Tower and Ibrahim Al Khalil Road', 'Hotel vehicle entrance, or the nearest open street at prayer times'],
    ['Misfalah', 'Nearest open street at prayer times'],
    ['Aziziyah, Kudai and Al Shisha', 'Usually the hotel door'],
    ['Masjid Aisha in Taneem', 'Mosque parking, for Ihram before another Umrah'],
    ['Makkah Haramain station, Al Rusayfah', 'Station drop off area'],
    ['Madinah Central Area inside King Faisal Road', 'Usually the hotel door'],
    ['Madinah Airport', 'Just outside arrivals'],
];

export const DRIVER_TIPS = [
    'Choose one group leader to share the flight number, hotel name and head count.',
    'Label every suitcase with the hotel name and a phone number.',
    'Load heavy suitcases first, flat on the floor, and Zamzam on top.',
    'Count heads before the van leaves the airport and every rest stop.',
    'In summer, ask the driver to run the air conditioning for a few minutes before the group boards.',
];

export const ARABIC = [
    ['Funduq', 'فندق', 'Hotel'],
    ['Shanta', 'شنطة', 'Bag'],
    ['Kam nafar?', 'كم نفر؟', 'How many people?'],
    ['Istiraha', 'استراحة', 'Rest stop'],
    ['Wagif hina', 'وقف هنا', 'Stop here'],
];

export const LEADER_CHECKLIST = [
    'Flight numbers and landing times for everyone, in case the group arrives on two flights.',
    'Hotel names in Makkah and Madinah, as written on the booking.',
    'Final head count, with children and elders noted.',
    'Suitcase count, Zamzam count and any wheelchairs or walkers.',
    'Nusuk booking details if the group travels on a dedicated Umrah visa.',
    'One phone number the driver can always reach.',
];

export const SAMPLE_MESSAGE = 'Hiace please. Jeddah Airport Terminal 1 to (your hotel), Ajyad, Makkah. 14 January, flight (number) landing 02:30. 10 people, 9 suitcases, 1 wheelchair.';

export const TRUST = [
    ['Serving pilgrims since', '2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Drivers', DRIVERS.join(', ')],
    ['Languages', 'Urdu, Arabic, English'],
    ['Price', 'Fixed per van, from our published rate list'],
    ['Payment', 'After the ride'],
    ['WhatsApp', 'Open 24/7, office 9 am to 10 pm'],
];

export const HIACE_FAQS: FaqItem[] = [
    { question: 'How many people fit in a Toyota Hiace?', answer: 'The Saudi Hiace Commuter has 13 seats. Ahsas Cab carries up to 11 passengers in it, so the group\'s luggage still fits.' },
    { question: 'How much luggage fits in a Hiace?', answer: 'About ten large suitcases plus hand bags with eleven people on board. With fewer people, more bags fit.' },
    { question: 'Is the Hiace good for Makkah to Madinah?', answer: `Yes. It costs SAR ${H.makMad} for the whole van, ${per(H.makMad, 11)} each for eleven, the drive takes 4 to 5 hours, and the driver stops for prayer and rest.` },
    { question: 'Is a Hiace cheaper than the Haramain train for a group?', answer: `Yes on most routes. From Jeddah Airport to Madinah, eleven economy train seats cost about SAR 1,518 or more, against SAR ${H.jedMad} for the Hiace to your hotel door.` },
    { question: 'Can a Hiace pick us up at Jeddah Airport Terminal 4?', answer: 'Yes. Your driver meets you at Terminal 1, Terminal 4 or the Hajj and Umrah Terminal. Send your flight number and he goes to the right one.' },
    { question: 'Is the Hiace safe for elderly pilgrims?', answer: 'Yes. The high roof lets elders walk in with a slight bend, the sliding door is wide, and folded wheelchairs fit behind the last row.' },
    { question: 'Can two families share one Hiace?', answer: 'Yes. The fare is for the van, not per seat, so two families can ride together and split it however they like. You pay once, after the ride.' },
    { question: 'How early should we book a Hiace?', answer: 'As soon as your flights are fixed, and earlier for Ramadan and school holidays. You pay nothing until the ride, and cancellation is free.' },
    { question: 'What if our group lands on two different flights?', answer: 'Tell us both flight numbers. We plan one Hiace for the later flight, or a Hiace and a car if the gap is long, and quote both options before you travel.' },
];

export const RELATED = [
    { label: 'Our fleet', href: '/fleet' },
    { label: 'Hyundai H1 Starex', href: '/fleet/hyundai-starex' },
    { label: 'Hyundai Staria 2026', href: '/fleet/hyundai-staria' },
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Our process', href: '/our-process' },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Track your booking', href: '/track-booking' },
    { label: 'Terms of use', href: '/terms' },
];
