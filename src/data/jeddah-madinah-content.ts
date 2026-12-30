// Content for /routes/jeddah-airport-to-madinah (Jeddah Airport to Madinah hotel).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { DRIVERS, FARE_ROUTES, type Fare, type FareVehicleId } from './home-content';

const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const route = (id: string) => {
    const fares = FARE_ROUTES.find((r) => r.id === id)!.fares;
    return (v: FareVehicleId) => num(fares[v]);
};
const usd = (sar: number) => Math.round(sar / 3.75);
const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;

const jedMad = route('jed-mad');
const madJed = route('mad-jed');
const madZiyarat = route('mad-ziyarat');
const madMak = route('mad-mak');
const makJed = route('mak-jed');

export const F = { camry: jedMad('camry'), staria: jedMad('staria'), starex: jedMad('starex'), hiace: jedMad('hiace'), gmc: jedMad('gmc'), coaster: jedMad('coaster') };
export const BACK = { camry: madJed('camry'), staria: madJed('staria'), hiace: madJed('hiace') };
export const USD = { camry: usd(F.camry), hiace: usd(F.hiace) };

export const QUICK_FACTS = [
    ['Fare', `From SAR ${F.camry} per car (Camry), fixed`],
    ['Distance', 'About 400 to 420 km'],
    ['Drive time', 'About 4 to 5 hours with one rest stop'],
    ['Pickup', 'Arrivals exit at Terminal 1, Terminal 4 or the Hajj and Umrah Terminal'],
    ['Drop', 'Your hotel door in the Central Area or any Madinah district'],
    ['Cars', 'Camry, Staria, Starex, GMC Yukon, Hiace, Coaster'],
    ['Payment', 'After the ride, cash or card'],
    ['Cancellation', 'Free'],
    ['Book', `WhatsApp ${BUSINESS_PHONE.display}, reply in under 5 minutes`],
];

const each = (fare: number, n: number) => {
    const v = fare / n;
    return Number.isInteger(v) ? `SAR ${v}` : `about SAR ${Math.round(v)}`;
};
export const FARE_TABLE = [
    ['Toyota Camry', 'up to 4', String(F.camry), String(usd(F.camry)), each(F.camry, 4)],
    ['Hyundai Staria', 'up to 7', String(F.staria), String(usd(F.staria)), each(F.staria, 7)],
    ['Hyundai H1 Starex', 'up to 7', String(F.starex), String(usd(F.starex)), each(F.starex, 7)],
    ['Toyota Hiace', 'up to 11', String(F.hiace), String(usd(F.hiace)), each(F.hiace, 11)],
    ['GMC Yukon', 'up to 7', String(F.gmc), String(usd(F.gmc)), each(F.gmc, 7)],
    ['Toyota Coaster', '17 to 21', String(F.coaster), String(usd(F.coaster)), each(F.coaster, 20)],
];

export const TERMINALS = [
    ['Terminal 1', 'Saudia and many full service international airlines', 'Arrivals exit, by the meeting point we send you'],
    ['Terminal 4', 'International low cost airlines such as Wizz Air, AJet, SalamAir and Pegasus', 'Arrivals exit of Terminal 4'],
    ['Hajj and Umrah Terminal', 'Many pilgrim and charter flights', 'Your arrival hall exit'],
];

export const NIGHT_TIMELINE = [
    ['02:00', 'Your flight lands at Jeddah'],
    ['02:00 to 03:00', 'Passport control and fingerprints'],
    ['03:00 to 03:30', 'Bags, SIM card, WhatsApp on'],
    ['03:30', 'Your driver meets you at the arrivals exit'],
    ['About 05:30', 'Stop for Fajr and tea at a highway service station'],
    ['About 08:00', 'Arrive at your Madinah hotel'],
    ['Next', 'Rest, then walk to Masjid an Nabawi for Dhuhr'],
];

export const DROP_AREAS = [
    ['Central Area, north side', 'Hotel entrance on the service road', '2 to 10 minutes to the northern gates'],
    ['Central Area, south side', 'Hotel entrance or nearest open street', '2 to 10 minutes to the southern gates'],
    ['Outside King Faisal Road', 'Hotel door', '10 to 20 minutes, or a short taxi'],
    ['Quba Road area', 'Hotel door', 'Close to Masjid Quba, a taxi to the Haram'],
];

const legs = [
    ['Jeddah Airport to your Madinah hotel', jedMad],
    ['Madinah Ziyarat: Quba, Uhud, Qiblatain', madZiyarat],
    ['Madinah hotel to Makkah hotel, with a Miqat stop at Dhul Hulayfah', madMak],
    ['Makkah hotel to Jeddah Airport', makJed],
] as const;
const total = (v: FareVehicleId) => legs.reduce((s, [, f]) => s + f(v), 0);
export const TRIP_TOTAL = { camry: total('camry'), staria: total('staria'), hiace: total('hiace') };
export const TRIP_PLAN = [
    ...legs.map(([name, f]) => [name, sar(f('camry')), sar(f('staria')), sar(f('hiace'))]),
    ['Total', sar(TRIP_TOTAL.camry), sar(TRIP_TOTAL.staria), sar(TRIP_TOTAL.hiace)],
];

export const CARS = [
    ['Toyota Camry', 'up to 4', '2 to 3', 'Couples, small families with light bags', `SAR ${F.camry}`, '/fleet/toyota-camry'],
    ['Hyundai Staria', 'up to 7', '6', 'Families who want space and sliding doors', `SAR ${F.staria}`, '/fleet/hyundai-staria'],
    ['Hyundai H1 Starex', 'up to 7', '6', 'Families on a budget', `SAR ${F.starex}`, '/fleet/hyundai-starex'],
    ['Toyota Hiace', 'up to 11', '10', 'Large families, small groups, heavy luggage', `SAR ${F.hiace}`, '/fleet/toyota-hiace'],
    ['GMC Yukon', 'up to 7', '6', 'Elders and guests who want the smoothest ride', `SAR ${F.gmc}`, '/services/vip-transport'],
    ['Toyota Coaster', '17 to 21', 'Full group luggage', 'Masjid groups and Umrah agents', `SAR ${F.coaster}`, '/fleet/toyota-coaster'],
];

export const COMPARE = [
    ['Starts at', 'Your arrivals exit', 'Airport station at Terminal 1', 'Jeddah Train Station, not the airport', 'A new check in at Jeddah'],
    ['Price', `SAR ${F.camry} per car`, 'From about SAR 140 to 150 per person, economy', 'From about SAR 68 per person, plus a ride to the station', 'Varies by date'],
    ['Time on the move', '4 to 5 hours', 'About 2 hours', 'About 5 hours 24 minutes', 'About 1 hour in the air'],
    ['Ends at', 'Your hotel door', 'Madinah station, then a taxi to your hotel', 'Madinah bus stop', 'Madinah Airport, then a taxi'],
    ['Big luggage', 'Easy', 'Limited allowance', 'Yes', 'Airline allowance'],
    ['Night arrivals', 'Any hour', 'Only scheduled trains', 'Only scheduled buses', 'Only scheduled flights'],
];

export const CAR_VS_TRAIN = [
    ['1 person', `SAR ${F.camry} (Camry)`, 'SAR 140 to 150, plus a taxi in Madinah', 'Train'],
    ['2 people', `SAR ${F.camry} (Camry)`, 'SAR 280 to 300, plus a taxi', 'About equal once you add the taxi'],
    ['4 people', `SAR ${F.camry} (Camry)`, 'SAR 560 to 600, plus a taxi', 'Car'],
    ['7 people', `SAR ${F.staria} (Staria)`, 'SAR 980 to 1,050, plus two taxis', 'Car'],
    ['11 people', `SAR ${F.hiace} (Hiace)`, 'SAR 1,540 to 1,650, plus taxis', 'Car'],
];

export const FAMILY_NOTES = [
    'Elders and wheelchairs. A folding wheelchair fits in the Staria, GMC and Hiace. The driver helps your parent in and out at the airport and at the hotel.',
    'Children. Tell us their ages when you book so we can plan the right car and enough space for car seats.',
    "Women travelling in a group. You get the driver's name and number before landing. The car carries only your group.",
    'Sleep on the way. Pick a car with a spare seat or two, so tired passengers can stretch out.',
];

export const TIPS = [
    'Keep documents in your hand bag, not in the boot: passport, visa, hotel booking and Nusuk permit.',
    'Carry water and a light snack for the first hour, before the first service station.',
    'Charge your phone on the plane, so family at home can follow your trip.',
    'Check in early. Many Madinah hotels allow early check in if you ask ahead. Message your hotel with your expected arrival time.',
];

export const ARABIC = [
    ['Funduq', 'فندق', 'Hotel'],
    ['Al Masjid an Nabawi', 'المسجد النبوي', "The Prophet's Mosque"],
    ['Istiraha', 'استراحة', 'Rest stop'],
    ['Hammam', 'حمام', 'Washroom'],
    ['Wagif hina', 'وقف هنا', 'Stop here'],
];

export const TRUST = [
    ['Serving pilgrims since', '2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Drivers', DRIVERS.join(', ')],
    ['Languages', 'Urdu, Arabic, English'],
    ['Price', 'Fixed per car, from our published rate list'],
    ['Payment', 'After the ride'],
    ['Contact', `Call or WhatsApp ${BUSINESS_PHONE.display}, ${BUSINESS_EMAIL}`],
];

export const OTHER_ROUTES = [
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi, hotel to hotel', href: '/services/makkah-madinah-taxi' },
    { label: 'Madinah Airport to hotel taxi', href: '/services/madinah-airport-transfer' },
    { label: 'Makkah hotel to Jeddah Airport taxi', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Track your booking', href: '/track-booking' },
];

export const JMD_FAQS: FaqItem[] = [
    { question: 'How far is Madinah from Jeddah Airport?', answer: 'About 400 to 420 km. By car it takes about 4 to 5 hours to a hotel near Masjid an Nabawi, including one rest stop.' },
    { question: 'Is the fare per person or per car?', answer: `Per car. Four people in a Camry pay SAR ${F.camry} together, SAR ${F.camry / 4} each.` },
    { question: 'Can I go straight to Madinah after landing at night?', answer: 'Yes. Drivers meet flights at any hour, and WhatsApp bookings are answered around the clock.' },
    { question: 'Do I need to wear Ihram if I go to Madinah first?', answer: 'Not if your plan is Madinah first. You can make Ihram at Dhul Hulayfah when you later leave Madinah for Makkah. If you plan Umrah straight from Jeddah, wear Ihram on the plane.' },
    { question: 'Will we stop on the way?', answer: 'Yes. Your driver stops at a highway service station for prayer, washrooms and tea, and more often if you ask.' },
    { question: 'Can I book the return from Madinah to Jeddah Airport?', answer: `Yes. A Camry from your Madinah hotel to Jeddah Airport costs SAR ${BACK.camry}, a Staria SAR ${BACK.staria} and a Hiace SAR ${BACK.hiace}.` },
    { question: 'How do I pay?', answer: 'After the ride, at your hotel, in cash or by card. We never ask for a deposit.' },
];
