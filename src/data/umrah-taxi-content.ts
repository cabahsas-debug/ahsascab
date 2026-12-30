// Content for /umrah-taxi-service-saudi-arabia (Umrah Taxi Service in Saudi Arabia).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { FARE_ROUTES, type Fare, type FareVehicleId } from './home-content';

const route = (id: string) => FARE_ROUTES.find((r) => r.id === id)!.fares;
const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const f = (id: string, v: FareVehicleId) => num(route(id)[v]);

/** Column order used in the fare table. */
const COLS: FareVehicleId[] = ['camry', 'staria', 'starex', 'gmc', 'hiace', 'coaster'];
export const FARE_HEADERS = ['Route', 'Camry', 'Staria', 'Starex', 'GMC Yukon', 'Hiace', 'Coaster'];

const ROUTES: [string, string, string][] = [
    ['jed-mak', 'Jeddah Airport to Makkah hotel', '/services/jeddah-airport-transfer'],
    ['mak-jed', 'Makkah hotel to Jeddah Airport', '/routes/makkah-to-jeddah-airport'],
    ['mak-mad', 'Makkah hotel to Madinah hotel', '/services/makkah-madinah-taxi'],
    ['mad-mak', 'Madinah hotel to Makkah hotel', '/routes/madinah-to-makkah-taxi'],
    ['madair-mad', 'Madinah Airport to Madinah hotel', '/services/madinah-airport-transfer'],
    ['mad-madair', 'Madinah hotel to Madinah Airport', '/routes/madinah-hotel-to-airport'],
    ['jed-mad', 'Jeddah Airport to Madinah hotel', '/routes/jeddah-airport-to-madinah'],
    ['mad-jed', 'Madinah hotel to Jeddah Airport', '/routes/madinah-to-jeddah-taxi'],
    ['mad-ziyarat', 'Madinah Ziyarat', '/routes/madinah-ziyarat-taxi'],
];
export const FARE_ROWS = ROUTES.map(([id, label, href]) => ({ label, href, fares: COLS.map((v) => f(id, v)) }));

export const P = {
    jedMak: { camry: f('jed-mak', 'camry'), staria: f('jed-mak', 'staria'), hiace: f('jed-mak', 'hiace'), gmc: f('jed-mak', 'gmc'), coaster: f('jed-mak', 'coaster') },
    makMad: { camry: f('mak-mad', 'camry'), staria: f('mak-mad', 'staria'), hiace: f('mak-mad', 'hiace'), gmc: f('mak-mad', 'gmc'), coaster: f('mak-mad', 'coaster') },
    jedMad: f('jed-mad', 'camry'),
    makJed: f('mak-jed', 'camry'),
    madAir: f('madair-mad', 'camry'),
    madToAir: f('mad-madair', 'camry'),
    madZiyarat: f('mad-ziyarat', 'camry'),
    hourly: f('hourly', 'camry'),
    train: f('mak-train', 'camry'),
};

export const QUICK_FACTS = [
    ['Routes', 'Jeddah Airport, Makkah, Madinah, Madinah Airport, Ziyarat, Haramain station'],
    ['Fares from', `SAR ${P.jedMak.camry} Jeddah Airport to Makkah (Camry), SAR ${P.makMad.camry} Makkah to Madinah (Camry)`],
    ['Cars', 'Camry, Staria, Starex, GMC Yukon, Hiace, Coaster (1 to 21 passengers)'],
    ['Payment', 'After the ride, cash or card, nothing charged online'],
    ['Cancellation', 'No charge'],
    ['Languages', 'Urdu, Arabic, English'],
    ['Booking', `WhatsApp ${BUSINESS_PHONE.display}, open around the clock, reply in under 5 minutes`],
    ['Office', `${BUSINESS_ADDRESS_LINE}, open 9 am to 10 pm`],
];

const each = (fare: number, n: number) => Math.round(fare / n);
export const PER_PERSON = [
    ['2 people', 'Camry', `SAR ${P.jedMak.camry}`, `SAR ${each(P.jedMak.camry, 2)}`],
    ['4 people', 'Camry', `SAR ${P.jedMak.camry}`, `SAR ${each(P.jedMak.camry, 4)}`],
    ['7 people', 'Staria', `SAR ${P.jedMak.staria}`, `about SAR ${each(P.jedMak.staria, 7)}`],
    ['11 people', 'Hiace', `SAR ${P.jedMak.hiace}`, `about SAR ${each(P.jedMak.hiace, 11)}`],
    ['20 people', 'Coaster', `SAR ${P.jedMak.coaster}`, `about SAR ${each(P.jedMak.coaster, 20)}`],
];

export const FIRST_NIGHT = [
    ['0 to 60 minutes', 'Immigration and fingerprints at Terminal 1, Terminal 4 or the Hajj and Umrah Terminal'],
    ['60 to 90 minutes', 'Collect bags, buy a SIM, switch on WhatsApp'],
    ['About 90 minutes', 'Your driver meets you at the arrivals exit with your name on his phone'],
    ['3 hours', 'You reach your hotel in Ajyad, Misfalah or Aziziyah'],
    ['Next', 'Rest, eat, then walk to the Haram for Tawaf when you feel ready'],
];

export const FLEET = [
    ['Toyota Camry', 'up to 4', '2 to 3', 'Couples, small families', `SAR ${P.jedMak.camry}`, '/fleet/toyota-camry'],
    ['Hyundai Staria', 'up to 7', '6', 'Families with children', `SAR ${P.jedMak.staria}`, '/fleet/hyundai-staria'],
    ['Hyundai H1 Starex', 'up to 7', '6', 'Families on a budget', `SAR ${f('jed-mak', 'starex')}`, '/fleet/hyundai-starex'],
    ['GMC Yukon', 'up to 7', '6', 'Elders, VIP guests, comfort', `SAR ${P.jedMak.gmc}`, '/services/vip-transport'],
    ['Toyota Hiace', 'up to 11', '10', 'Large families, small groups', `SAR ${P.jedMak.hiace}`, '/fleet/toyota-hiace'],
    ['Toyota Coaster', '17 to 21', '20 and more', 'Masjid groups, agents', `SAR ${P.jedMak.coaster}`, '/fleet/toyota-coaster'],
];

export const COMPARE = [
    ['Jeddah Airport to Makkah', `SAR ${P.jedMak.camry} per car`, 'About SAR 40 to 70 per person, economy', 'About SAR 35 per person', 'SAR 117 to 200 reported, airport taxis ask SAR 250 to 350'],
    ['Makkah to Madinah', `SAR ${P.makMad.camry} per car`, 'About SAR 145 to 190 per person, economy', 'SAR 50 to 110 per person', 'Rarely available'],
    ['Time, Makkah to Madinah', '4 to 5 hours', 'About 2 hours 20 minutes', '6 to 8 hours', 'Varies'],
    ['Door to door', 'Yes', 'No, station to station', 'No', 'Yes'],
    ['Large luggage', 'Yes', 'Limited', 'Yes', 'Depends on car'],
    ['Fixed price before you land', 'Yes', 'Yes', 'Yes', 'No'],
];

const sum = (ids: string[], v: FareVehicleId) => ids.reduce((t, id) => t + f(id, v), 0);
const PKG_COLS: FareVehicleId[] = ['camry', 'staria', 'hiace', 'gmc'];
const pkg = (name: string, legs: string, ids: string[]) => ({ name, legs, totals: PKG_COLS.map((v) => sum(ids, v)) });
export const PACKAGES = [
    pkg('Essential Umrah', 'Jeddah Airport to Makkah, Makkah to Madinah, Madinah hotel to Madinah Airport', ['jed-mak', 'mak-mad', 'mad-madair']),
    pkg('Umrah with Ziyarat', 'Essential Umrah plus Madinah Ziyarat', ['jed-mak', 'mak-mad', 'mad-madair', 'mad-ziyarat']),
    pkg('Fly Home From Jeddah', 'Jeddah Airport to Makkah, Makkah to Madinah, Madinah hotel to Jeddah Airport', ['jed-mak', 'mak-mad', 'mad-jed']),
];
export const PKG_HEADERS = ['Package', 'Legs included', 'Camry', 'Staria', 'Hiace', 'GMC Yukon'];
export const ESSENTIAL_CAMRY = PACKAGES[0].totals[0];
export const FAMILY_SAVER = PACKAGES[1].totals[2];

export const TRUST = [
    ['Years serving pilgrims', 'Since 2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Price', 'Fixed per car, published rate list'],
    ['Payment', 'After the ride, no deposit'],
    ['Cancellation', 'Free'],
    ['Contact', `Call or WhatsApp ${BUSINESS_PHONE.display}, ${BUSINESS_EMAIL}`],
];

export const TIPS = [
    'Keep documents in your hand bag. Passport, visa, Nusuk permit and hotel booking should not go in the boot.',
    'Land, then rest. If you arrive in the morning, reach the hotel, eat and start Tawaf before the midday heat, or wait until after Asr.',
    'Know your hotel entrance. Near the Haram, police close some roads at prayer times. Hotels on Ibrahim Al Khalil Road and in Ajyad may need a short walk from the nearest open drop point.',
    'Get a SIM at the airport. STC and Mobily have counters in the arrivals hall, so your driver can reach you.',
    'Carry small notes. Riyals for water and Zamzam on the road are handy.',
    "Share the trip. Send your driver's name and number to family at home.",
];

export const ARABIC = [
    ['Funduq', 'فندق', 'Hotel'],
    ['Al Haram', 'الحرم', 'The Grand Mosque area'],
    ['Bawwaba raqam', 'بوابة رقم', 'Gate number'],
    ['Kam al ujrah?', 'كم الأجرة؟', 'How much is the fare?'],
    ['Wagif hina', 'وقف هنا', 'Stop here'],
    ['Matar', 'مطار', 'Airport'],
];

export const LEG_GUIDES = [
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi, hotel to hotel', href: '/services/makkah-madinah-taxi' },
    { label: 'Madinah Airport to hotel taxi', href: '/services/madinah-airport-transfer' },
    { label: 'Makkah Ziyarat by private car', href: '/services/ziyarat-tours' },
    { label: 'Makkah and Madinah hotel transfers', href: '/services/hotel-transfers' },
    { label: 'Ramadan transport', href: '/services/ramadan-transport' },
    { label: 'Intercity travel across Saudi Arabia', href: '/services/intercity-transfer' },
    { label: 'VIP transport with GMC Yukons', href: '/services/vip-transport' },
    { label: 'Track your booking', href: '/track-booking' },
];

export const UMRAH_FAQS: FaqItem[] = [
    { question: 'How much is a taxi from Makkah to Madinah?', answer: `SAR ${P.makMad.camry} for a Camry, SAR ${P.makMad.staria} for a Staria or Starex, SAR ${P.makMad.hiace} for a Hiace and SAR ${P.makMad.gmc} for a GMC Yukon or Coaster. The fare is per car, hotel to hotel, and the drive takes 4 to 5 hours.` },
    { question: 'Is the fare per person or per car?', answer: `Per car. Four people in a Camry from Jeddah Airport to Makkah pay SAR ${P.jedMak.camry} together, about SAR ${each(P.jedMak.camry, 4)} each.` },
    { question: 'Can I use Uber or Careem from Jeddah Airport?', answer: 'On a tourist or residence visa, yes. Pilgrims report SAR 117 to 200 to Makkah. On a dedicated Umrah visa, your arrival ride should match the Nusuk transport booking linked to your visa.' },
    { question: 'How long is the drive from Jeddah Airport to Makkah?', answer: 'About 1 hour 20 minutes to 1 hour 30 minutes to your hotel, depending on traffic near the Haram.' },
    { question: 'What happens if my flight is late?', answer: 'Your driver tracks your flight number and waits at arrivals. You do not need to call. Switch on your phone after immigration and check WhatsApp.' },
    { question: 'Is a private taxi safe for women and elderly parents?', answer: "Yes. You know the driver's name and number before you land, the car carries only your group, and the driver helps with bags and wheelchairs." },
    { question: 'Do you go to Riyadh or Taif?', answer: 'Yes, on request. Send your pickup point and dates on WhatsApp for one fixed price.' },
    { question: 'How do I pay?', answer: 'After the ride, in cash or by card. We never ask for a deposit.' },
];
