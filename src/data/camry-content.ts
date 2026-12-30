// Content for /fleet/toyota-camry. Fares come from the homepage rate list (FARE_ROUTES).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_PHONE } from '@/lib/contact';
import { DRIVERS, FARE_ROUTES, type Fare, type FareVehicleId } from './home-content';

const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const fare = (id: string, v: FareVehicleId = 'camry') => num(FARE_ROUTES.find((r) => r.id === id)!.fares[v]);
const usd = (sar: number) => Math.round(sar / 3.75);
const per = (sar: number, n: number) => (Number.isInteger(sar / n) ? `SAR ${sar / n}` : `about SAR ${Math.round(sar / n)}`);

export const C = {
    jedMak: fare('jed-mak'),
    makMad: fare('mak-mad'),
    makTrain: fare('mak-train'),
    madZiyarat: fare('mad-ziyarat'),
    madMadair: fare('mad-madair'),
    jedMad: fare('jed-mad'),
    hourly: fare('hourly'),
    stariaJedMak: fare('jed-mak', 'staria'),
    stariaMakMad: fare('mak-mad', 'staria'),
    gmcJedMak: fare('jed-mak', 'gmc'),
    gmcMakMad: fare('mak-mad', 'gmc'),
};

const ROUTES: [string, string][] = [
    ['Jeddah Airport to Makkah hotel', 'jed-mak'],
    ['Makkah hotel to Jeddah Airport', 'mak-jed'],
    ['Makkah hotel to Madinah hotel', 'mak-mad'],
    ['Madinah hotel to Makkah hotel', 'mad-mak'],
    ['Makkah hotel to Makkah Haramain station', 'mak-train'],
    ['Madinah Airport to Madinah hotel', 'madair-mad'],
    ['Madinah hotel to Madinah Airport', 'mad-madair'],
    ['Jeddah Airport to Madinah hotel', 'jed-mad'],
    ['Madinah hotel to Jeddah Airport', 'mad-jed'],
    ['Madinah Ziyarat: Quba, Uhud, Qiblatain', 'mad-ziyarat'],
];

/** Route name and Camry fare, also used for the schema offers. */
export const ROUTE_FARES = ROUTES.map(([name, id]) => ({ name, price: fare(id) }));
export const FARE_TABLE = [
    ...ROUTE_FARES.map((r) => [r.name, String(r.price), String(usd(r.price)), per(r.price, 4)]),
    ['Makkah by the hour', `from ${C.hourly} an hour`, `from ${usd(C.hourly)}`, '-'],
];
const allFares = ROUTE_FARES.map((r) => r.price);
export const FARE_MIN = Math.min(...allFares);
export const FARE_MAX = Math.max(...allFares);

export const QUICK_FACTS = [
    ['Passengers', 'Up to 4'],
    ['Large suitcases', '2 to 3, plus hand bags'],
    ['Fares from', `SAR ${C.madMadair} (Madinah hotel to Madinah Airport) to SAR ${C.jedMad} (Jeddah Airport to Madinah)`],
    ['Model', 'Toyota Camry, 2026 and 2027 model years as our fleet updates'],
    ['Engine', '2.5 litre, petrol or hybrid, automatic'],
    ['Best for', 'Couples, solo pilgrims, small families and trips inside Makkah'],
    ['Driver', 'Included, speaks Urdu, Arabic or English'],
    ['Payment', 'After the ride, cash or card'],
    ['Book', `WhatsApp ${BUSINESS_PHONE.display}`],
];

const tripLegs: [string, number][] = [
    ['Jeddah Airport to Makkah hotel', C.jedMak],
    ['Makkah hotel to Madinah hotel', C.makMad],
    ['Madinah Ziyarat', C.madZiyarat],
    ['Madinah hotel to Madinah Airport', C.madMadair],
];
export const TRIP_TOTAL = tripLegs.reduce((s, [, f]) => s + f, 0);
export const TRIP_TABLE = [...tripLegs.map(([leg, f]) => [leg, `SAR ${f}`]), ['Total', `SAR ${TRIP_TOTAL}`]];

export const GROUP_HEADERS = ['Travelling', `Jeddah Airport to Makkah (SAR ${C.jedMak})`, `Makkah to Madinah (SAR ${C.makMad})`, `Whole Umrah (SAR ${TRIP_TOTAL})`];
export const GROUP_SIZES = [1, 2, 3, 4].map((n) => {
    const each = (sar: number) => (n === 1 ? `SAR ${sar}` : `${per(sar, n)} each`);
    return [n === 1 ? '1 pilgrim' : `${n} people`, each(C.jedMak), each(C.makMad), each(TRIP_TOTAL)];
});

export const TRAIN_VS_CAR = [
    ['Jeddah Airport to Makkah, 2 people', 'About SAR 80 to 140, plus a taxi from the Makkah station in Al Rusayfah', `SAR ${C.jedMak}, hotel door`],
    ['Jeddah Airport to Makkah, 4 people', 'About SAR 160 to 280, plus a taxi from the station', `SAR ${C.jedMak}, hotel door`],
    ['Jeddah Airport to Madinah, 2 people', 'About SAR 280 to 300, plus a taxi from Madinah station', `SAR ${C.jedMad}, hotel door`],
    ['Jeddah Airport to Madinah, 4 people', 'About SAR 560 to 600, plus a taxi from Madinah station', `SAR ${C.jedMad}, hotel door`],
];

export const SPECS = [
    ['Engine', '2.5 litre, 4 cylinder', '2.5 litre, 4 cylinder, plus electric motor'],
    ['Power', '201 hp, 240 Nm (Grande)', '226 hp combined (LE HEV)'],
    ['Gearbox', '8 speed automatic', 'E CVT automatic'],
    ['Drive', 'Front wheel drive', 'Front wheel drive'],
    ['Fuel tank', '-', '50 litres'],
    ['Fuel use', '-', 'about 4.5 litres per 100 km'],
    ['Seats', '5', '5'],
    ['Passengers with Ahsas Cab', 'Up to 4', 'Up to 4'],
];

export const NUMBERS_MATTER = [
    "Quiet hybrid at low speed. In Makkah's stop and go traffic near the Haram, the hybrid often runs on its electric motor, so the cabin stays quiet after a long Tawaf.",
    'About 4.5 litres per 100 km. A Camry hybrid can drive Makkah to Madinah and back on about one tank, so fewer fuel stops on the 450 km road.',
    'Front wheel drive and a low floor. Easy to step in and out for elders, with no climb as in an SUV or van.',
    'Five seats, four passengers. We keep the front seat for one adult and the back for up to three, so nobody sits on luggage.',
    'Real boot, not a van. Two large suitcases and a cabin bag fit in the boot, with a third large case if the bags are soft.',
];

export const RELIABLE = [
    "A car with a long record. The Camry is the default large sedan in the Kingdom, and Toyota's dealer network keeps parts and service close by in Makkah, Jeddah and Madinah.",
    'The fare in writing. You get one fixed price on WhatsApp before the ride, from our published rate list, with no meter and no bargaining at the airport.',
    "A named driver. You receive the driver's name and number before pickup, so you know who to look for at arrivals.",
    'Pay after you arrive. No deposit and free cancellation, so you never pay for a ride that did not happen.',
    'A local office. Our office is in Al Jamiah, Makkah, open 9 am to 10 pm, and WhatsApp is answered 24/7.',
];

export const SUITS = [
    ['1 pilgrim', '1 to 2', 'Yes, plenty of room'],
    ['A couple', '2', 'Yes'],
    ['3 adults', '3', 'Yes'],
    ['4 adults', '2 to 3', 'Yes, a full boot'],
    ['4 adults going home with Zamzam', '4 plus 4 Zamzam bottles', 'Tight. Book a Staria or Starex'],
    ['5 or more', 'any', 'No. Book a Staria, Starex or Hiace'],
];

const cmp = (name: string, v: FareVehicleId, pax: string, bags: string, when: string, href: string) =>
    ({ name, href, row: [pax, bags, `SAR ${fare('jed-mak', v)}`, `SAR ${fare('mak-mad', v)}`, when] });
export const COMPARE = [
    cmp('Toyota Camry', 'camry', '4', '2 to 3', 'You are 1 to 4 with light bags', '/fleet/toyota-camry'),
    cmp('Hyundai Staria 2026', 'staria', '7', '6', 'You are 5 to 7, or 4 with lots of bags', '/fleet/hyundai-staria'),
    cmp('Hyundai H1 Starex', 'starex', '7', '6', 'You are 5 to 7', '/fleet/hyundai-starex'),
    cmp('GMC Yukon', 'gmc', '7', '6', 'You want a luxury SUV', '/services/vip-transport'),
    cmp('Toyota Hiace', 'hiace', '11', '10', 'You are 8 to 11', '/fleet/toyota-hiace'),
];

export const RIDE_TIMES = [
    ['Jeddah Airport to Makkah hotel', '100 km', '1 hour 15 minutes'],
    ['Makkah hotel to Jeddah Airport', '100 km', '1 hour 15 minutes, plus traffic near the Haram'],
    ['Makkah hotel to Haramain station, Al Rusayfah', 'in the city', '15 to 25 minutes'],
    ['Makkah hotel to Masjid Aisha, Taneem', 'about 7 km from the Haram', '15 to 20 minutes'],
    ['Makkah hotel to Madinah hotel', '450 km', '4 to 5 hours with one rest stop'],
];

export const PICKUP_POINTS = [
    ['Ajyad, Clock Tower and Ibrahim Al Khalil Road', 'Hotel vehicle entrance, or the nearest open street at prayer times'],
    ['Misfalah', 'Nearest open street at prayer times'],
    ['Aziziyah, Kudai and Al Shisha', 'Usually the hotel door'],
    ['Masjid Aisha in Taneem', 'Mosque parking, for Ihram'],
    ['Haramain station, Al Rusayfah', 'Station drop off area'],
    ['Jeddah Airport: Terminal 1, Terminal 4, Hajj and Umrah Terminal', 'Arrivals exit'],
];

export const HOURLY_PLACES = [
    'Masjid Aisha in Taneem, to put on Ihram for another Umrah.',
    'Jabal al Nour, where the Cave of Hira is.',
    'Jabal Thawr, the mountain of the cave of the Hijrah.',
    'Arafat, Muzdalifah and Mina, the sites of Hajj.',
    `The Haramain station in Al Rusayfah, SAR ${C.makTrain} one way from your hotel, if you take the train to Madinah.`,
];

export const DRIVER_TIPS = [
    'Pack in two medium suitcases rather than one oversized case; they fit the boot better.',
    'Keep Ihram, water, medicines and passports in a small bag on your lap.',
    'Tell us if anyone needs the front seat for knee or back pain.',
    'For Masjid Aisha, ask your driver which time of day has the lightest traffic.',
];

export const ARABIC = [
    ['Funduq', 'فندق', 'Hotel'],
    ['Al Haram', 'الحرم', 'The Grand Mosque'],
    ['Masjid Aisha', 'مسجد عائشة', 'The Taneem Miqat mosque'],
    ['Wagif hina', 'وقف هنا', 'Stop here'],
];

export const SAMPLE_MESSAGE = 'Camry please. Jeddah Airport Terminal 1 to (your hotel), Aziziyah, Makkah. 14 January, flight (number) landing 02:30. 3 people, 3 suitcases.';

export const TRUST = [
    ['Serving pilgrims since', '2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Drivers', DRIVERS.join(', ')],
    ['Languages', 'Urdu, Arabic, English'],
    ['Price', 'Fixed per car, from our published rate list'],
    ['Payment', 'After the ride'],
    ['WhatsApp', 'Open 24/7, office 9 am to 10 pm'],
];

export const CAMRY_FAQS: FaqItem[] = [
    { question: 'How many people fit in a Toyota Camry taxi?', answer: 'Up to four passengers: one in front and three in the back, with two or three large suitcases in the boot.' },
    { question: 'How much is a Camry taxi from Makkah to Madinah?', answer: `SAR ${C.makMad} for the whole car with Ahsas Cab, ${per(C.makMad, 4)} each for four people. The drive takes 4 to 5 hours with a rest stop.` },
    { question: 'Is the Camry cheaper than the Haramain train?', answer: 'For one or two people, usually no. For four people with luggage, the Camry costs less or about the same and takes you from hotel door to hotel door.' },
    { question: 'Is your Camry a hybrid?', answer: 'Our fleet includes 2026 Camry models and we add 2027 models as we renew cars. Ask on WhatsApp if you want a hybrid and we tell you what is free for your date.' },
    { question: 'Can I book a Camry by the hour in Makkah?', answer: `Yes, from SAR ${C.hourly} an hour, for Masjid Aisha in Taneem, Jabal al Nour, Jabal Thawr, Arafat, Muzdalifah and Mina.` },
    { question: 'Can a Camry take me to the Haramain station?', answer: `Yes. From your Makkah hotel to the station in Al Rusayfah costs SAR ${C.makTrain}.` },
    { question: 'Is a Camry good for elderly pilgrims?', answer: 'Yes. It sits low, so elders step in without climbing, and the front seat can be kept for anyone with knee or back pain. Tell us when you book.' },
    { question: 'Can a couple book a Camry for the whole Umrah?', answer: `Yes. Jeddah Airport to Makkah, Makkah to Madinah, Madinah Ziyarat and the Madinah airport run cost SAR ${TRIP_TOTAL} in total, SAR ${TRIP_TOTAL / 2} each for two.` },
    { question: 'Can I book a Camry for a night arrival at Jeddah?', answer: "Yes. Send your flight number on WhatsApp before you fly. WhatsApp is answered 24/7, and your driver's name and number reach you before you land." },
];

export const RELATED = [
    { label: 'Our fleet', href: '/fleet' },
    { label: 'Hyundai Staria 2026', href: '/fleet/hyundai-staria' },
    { label: 'Hyundai H1 Starex', href: '/fleet/hyundai-starex' },
    { label: 'Toyota Hiace', href: '/fleet/toyota-hiace' },
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Our process', href: '/our-process' },
    { label: 'Terms of use', href: '/terms' },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Track your booking', href: '/track-booking' },
    { label: 'Guest feedback', href: '/feedback' },
];
