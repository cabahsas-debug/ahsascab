// Content for /services/airport-transfers (Airport Transfers Jeddah).
import { FARE_ROUTES, FARE_VEHICLES, type Fare, type FareVehicleId } from './home-content';
import type { FaqItem } from '@/components/services/ContentBlocks';

const fareOf = (id: string) => FARE_ROUTES.find((r) => r.id === id)!.fares;
const vehicle = (id: FareVehicleId) => FARE_VEHICLES.find((v) => v.id === id)!;

export const formatSar = (fare: Fare) => (typeof fare === 'number' ? `SAR ${fare}` : fare);

const toMakkah = fareOf('jed-mak');
const toMadinah = fareOf('jed-mad');
const toJeddahHotel = fareOf('jedair-jed');

export const PRICE_FROM_MAKKAH = toMakkah.camry;
export const PRICE_FROM_JEDDAH = toJeddahHotel.camry;
export const PRICE_HIGH = Math.max(
    ...[toMakkah, toMadinah, toJeddahHotel].flatMap((f) => Object.values(f)).filter((v): v is number => typeof v === 'number')
);

/** Vehicles shown as price columns, with seat counts from the shared fleet data. */
export const PRICE_VEHICLES: FareVehicleId[] = ['camry', 'staria', 'hiace', 'gmc'];
export const priceColumn = (id: FareVehicleId) => `${vehicle(id).name} (${vehicle(id).maxPassengers})`;

const ON_REQUEST = 'On WhatsApp';
const row = (route: string, distance: string, time: string, fares?: Record<FareVehicleId, Fare>) => ({
    route,
    distance,
    time,
    prices: PRICE_VEHICLES.map((v) => (fares ? formatSar(fares[v]) : ON_REQUEST)),
});

export const PRICE_ROWS = [
    row('Makkah, Haram area hotels', '90 to 100 km', '60 to 90 min', toMakkah),
    row('Makkah, Aziziyah and Shisha', '95 km', '70 to 90 min', toMakkah),
    row('Madinah hotels', 'about 400 to 420 km', '4 to 5 hours', toMadinah),
    row('Jeddah Corniche and Al Hamra', 'about 20 km', '25 to 35 min', toJeddahHotel),
    row('Al Balad (Old Jeddah)', 'about 25 km', '30 to 40 min', toJeddahHotel),
    row('Obhur resorts', 'about 30 km', '30 to 40 min', toJeddahHotel),
    row('King Abdullah Economic City (KAEC)', 'about 100 km', '70 to 80 min'),
    row('Taif', 'about 170 km', '2 to 2.5 hours'),
];

export const QUICK_FACTS = [
    { label: 'Jeddah airport to the Haram', value: '90 to 100 km', note: '60 to 90 minutes by road' },
    { label: 'Fixed price', value: `From SAR ${PRICE_FROM_MAKKAH}`, note: 'Per car to Makkah, not per person' },
    { label: 'Waiting', value: 'Flight tracking', note: 'Your driver waits while you clear immigration' },
    { label: 'Terminals', value: 'T1, T4, Hajj', note: 'Including the Hajj and Umrah Terminal' },
    { label: 'Hours', value: 'Open 24/7', note: 'Including late night arrivals' },
];

export const WHY_US = [
    {
        title: 'Why Pilgrims Choose Ahsas Cab for Umrah Transport',
        text: 'We are a licensed Saudi company with a local WhatsApp number, not an overseas booking site. Your price is fixed in writing before you travel. Our drivers know the hotel streets of Ajyad, Ibrahim al Khalil Road, Misfalah and Aziziyah, and the drop points the police allow near the Haram.',
    },
    {
        title: 'A Smooth Journey for Your Umrah Pilgrimage',
        text: 'Your driver helps load suitcases and Zamzam cartons. If you ask, he stops for prayer at a roadside masjid on the Jeddah to Makkah highway. When a hotel sits in a narrow lane the car cannot enter, he walks you to the door with your bags.',
    },
    {
        title: 'Free Waiting While You Clear Immigration',
        text: 'Immigration at Jeddah can take a while in peak season. Your driver waits while you clear it and collect your bags. If a very long delay would ever add a charge, we tell you on WhatsApp before it starts.',
    },
    {
        title: 'Flight Tracking for Late and Early Arrivals',
        text: 'You send your flight number once. We watch it live, so if your plane lands two hours late or 30 minutes early, your driver changes the pickup time on his own. You never need to call us from the baggage hall.',
    },
    {
        title: 'Professional Multilingual Drivers',
        text: 'Our drivers speak Urdu, English and Arabic, and some speak Indonesian. Each one holds a valid Saudi driving licence and a public transport permit, and wears a uniform with an ID card. Customers often mention our punctual drivers, safe driving and quick WhatsApp replies in their Google reviews.',
    },
];

export const ON_YOUR_TERMS = [
    'Meet and greet: your driver waits in the arrivals hall with your name on a sign',
    'Child seats: ask when you book',
    'Wheelchair users: the Staria van fits a folded wheelchair',
    'Extra stops: a SIM card shop, a money exchange or a meal, on request',
];

export const STEPS = [
    { title: 'Book on WhatsApp.', text: 'Send your flight number, arrival date, hotel name and number of people. You get one fixed price for the whole car.' },
    { title: 'Get your driver details.', text: "Before you land, we send the driver's name, photo, car model and plate number." },
    { title: 'Clear immigration.', text: 'At the counters you give fingerprints and a photo, get your entry stamp, then collect your bags. Message us when you reach the baggage belt.' },
    { title: 'Meet and ride.', text: 'Your driver waits at your terminal exit with your name. He loads your bags, and the drive to the Haram area takes about 60 to 90 minutes.' },
];

export const TERMINALS = [
    {
        title: 'Terminal 1',
        arabic: 'مبنى الركاب 1',
        text: 'Terminal 1 handles most flights, including Saudia, flynas, flyadeal and most full service foreign airlines. It is huge, so after you leave the plane you may ride the airport train or walk 15 to 20 minutes to immigration.',
        meet: 'After baggage claim and customs, walk into the arrivals hall. Booked private cars wait to your left. Taxis, buses and the lifts down to the taxi rank are to the right. Look for your driver near the arrivals exit, or message him and he will walk to you. The Haramain train station is straight ahead, linked directly to Terminal 1.',
    },
    {
        title: 'Terminal 4 (opened September 2026)',
        text: 'Terminal 4 is the old South Terminal, rebuilt with room for up to 15 million passengers a year. Airlines began moving in on September 27, 2026, including Wizz Air, AJet, SalamAir, Fly Jinnah, Nesma, Akasa Air, SyrianAir, Pegasus, Azerbaijan Airlines and Tunisair.',
        meet: 'Your driver waits outside the T4 arrivals exit. Fly Jinnah and Akasa Air passengers from Pakistan and India often still head to the old terminals, so check your booking first.',
    },
    {
        title: 'Hajj and Umrah Terminal',
        arabic: 'صالة الحج والعمرة',
        text: 'This terminal sits under the famous white tent roof. It serves pilgrim charters and, since October 17, 2026, several airlines that left the North Terminal.',
        meet: "Outside arrivals, past the large Quran sculpture on the left, where the official taxis wait. Pilgrims travelling with a group must leave on their agent's bus, and Nusuk staff guide them there. If you travel on your own, send us your flight number and we confirm the exact pickup zone.",
    },
];

export const AIRPORT_WORDS = [
    ['Arrivals', 'القدوم', 'Arrival hall'],
    ['Terminal', 'مبنى الركاب / صالة', 'Terminal'],
    ['Hajj and Umrah Terminal', 'صالة الحج والعمرة', 'Hajj terminal'],
    ['Baggage claim', 'استلام الأمتعة', 'Saman wali belt'],
    ['Taxi', 'أجرة / تاكسي', 'Taxi'],
    ['Train', 'قطار الحرمين', 'Haramain train'],
];

export const INCLUDED = [
    'Included: driver, fuel, airport parking, flight tracking, waiting while you clear immigration, help with bags',
    'Extra: a very long wait after landing, an extra stop in Jeddah',
    'No hidden fees: the price on WhatsApp is the price you pay',
];

const camry = vehicle('camry');
const gmc = vehicle('gmc');
const staria = vehicle('staria');
const starex = vehicle('starex');
const hiace = vehicle('hiace');

export const VEHICLE_CARDS = [
    { title: 'Business Class Sedan: Toyota Camry or Hyundai Sonata', href: '/fleet/toyota-camry', image: '/images/fleet/camry.png', text: `Best for couples and small families. It fits up to ${camry.maxPassengers} passengers with ${camry.maxBags} large suitcases and 2 cabin bags.` },
    { title: 'First Class: GMC Yukon', href: '/services/vip-transport', image: '/images/fleet/gmc.png', text: `Best for VIP guests and business travellers heading to the Corniche or KAEC. It fits up to ${gmc.maxPassengers} passengers with ${gmc.maxBags} large suitcases.` },
    { title: 'Family Van: Hyundai Staria or Starex', href: '/fleet/hyundai-staria', image: '/images/fleet/staria.png', text: `Best for families with parents. It fits up to ${staria.maxPassengers} passengers with ${staria.maxBags} large suitcases (${starex.maxBags} in the Starex), or a folded wheelchair.` },
    { title: 'Group Van: Toyota Hiace', href: '/fleet/toyota-hiace', image: '/images/fleet/hiace.png', text: `Best for extended families and small Umrah groups. It fits up to ${hiace.maxPassengers} passengers with ${hiace.maxBags} large suitcases and Zamzam cartons.` },
    { title: 'Coaster Bus for Umrah Groups', href: '/fleet/toyota-coaster', image: '/images/fleet/coaster.png', text: 'Best for group leaders and travel agents. It fits 17 to 21 passengers with a luggage hold.' },
];

export const LUGGAGE_ROWS = [
    ['Camry or Sonata', String(camry.maxPassengers), String(camry.maxBags), '2', '2', 'No'],
    ['GMC Yukon', String(gmc.maxPassengers), String(gmc.maxBags), '4', '4', 'Folded'],
    ['Staria or Starex', String(staria.maxPassengers), `${staria.maxBags} to ${starex.maxBags}`, '5', '6', 'Folded'],
    ['Toyota Hiace', String(hiace.maxPassengers), String(hiace.maxBags), '10', '12', 'Yes'],
    ['Coaster', '21', '21', '20', '25', 'Yes'],
];

export const JEDDAH_AREAS = [
    'Corniche and Al Shati: sea view hotels near the King Fahd Fountain and the Floating Mosque',
    'Al Hamra and Al Andalus: business hotels in the consulate district, and the Red Sea Mall area further north',
    'Al Balad: heritage stays in the old coral stone quarter, a UNESCO World Heritage site',
    'Obhur: beach resorts north of the city, about 30 minutes from the airport',
    'Near the airport: for short stays before an early flight',
];

export const MAKKAH_AREAS = [
    'Abraj Al Bait (Clock Tower): our driver drops you at the closest point the traffic police allow',
    'Jabal Omar and Ibrahim al Khalil Road: drop at the hotel gate where access is open',
    'Ajyad and Misfalah: narrow streets, so the driver walks you to the door with your bags',
    'Aziziyah and Shisha: quieter hotels with easy car access',
];

export const UMRAH_TIPS = [
    { label: 'Ihram on the plane', text: 'If you fly in for Umrah, make your niyyah before your flight crosses the miqat. The crew announces it. The "Haram boundary" signs you see on the road later are not the miqat.' },
    { label: 'Group or alone', text: "Pilgrims travelling with an agent's group usually have to leave on the group bus, guided by Nusuk staff. If you came on your own, you are free to use a booked car." },
    { label: 'Family pickup', text: 'A relative can collect you in his own car. He should park in official airport parking and never carry paying strangers, because unlicensed airport transport carries a fine of up to SAR 5,000.' },
    { label: 'Late night landings', text: 'The Jeddah to Makkah highway is lit and busy at all hours. Your driver takes you to your hotel to rest, or straight to the Haram if you want to perform Umrah right away.' },
    { label: 'Heat', text: 'In summer it can be 45°C in Jeddah. Keep water and sunglasses in your hand luggage.' },
];

export const COMPARISON = [
    ['Airport taxi (metered)', 'SAR 150 to 250 per car', 'Yes', 'No', 'Travellers who land without a booking'],
    ['Uber or Careem', 'Changes with demand', 'Yes', 'No', 'Light travellers with a Saudi SIM'],
    ['Haramain train plus taxi', 'Train ticket plus a taxi from Makkah station', 'No', 'No', 'Solo travellers with small bags'],
    ['SAPTCO bus', 'About SAR 40 per person', 'No', 'No', 'Budget solo travellers'],
    ['Private transfer', `From SAR ${PRICE_FROM_MAKKAH} per car, fixed`, 'Yes', 'Yes', 'Families, groups, night arrivals'],
];

export const OUR_SERVICES = [
    { text: 'Makkah and Madinah hotel transfers with real drop points and walking times', href: '/services/hotel-transfers' },
    { text: 'Ramadan transport with prayer timed pickups', href: '/services/ramadan-transport' },
    { text: 'All our taxi services in Makkah', href: '/' },
    { text: 'VIP transport with GMC Yukons and licensed chauffeurs', href: '/services/vip-transport' },
    { text: 'Jeddah airport pickups and drop offs at all terminals' },
    { text: 'Jeddah airport to Makkah transfers and Makkah hotel to airport returns', href: '/services/jeddah-airport-transfer' },
    { text: 'Jeddah airport to Madinah, Taif and KAEC', href: '/routes/jeddah-airport-to-madinah' },
    { text: 'Makkah to Madinah intercity transfers', href: '/services/makkah-madinah-taxi' },
    { text: 'Makkah and Madinah ziyarat tours', href: '/services/ziyarat-tours' },
    { text: 'Corporate accounts with monthly invoices' },
];

export const AIRPORT_FAQS: FaqItem[] = [
    { question: 'How far is Jeddah airport from Makkah?', answer: 'About 90 to 100 km by road to the Haram area. The drive takes 60 to 90 minutes, and longer near prayer times.' },
    { question: 'Which terminal will I land at in Jeddah?', answer: 'Most flights use Terminal 1. Some foreign airlines now use Terminal 4, and pilgrim flights often use the Hajj and Umrah Terminal. Check your ticket, or send us your flight number.' },
    { question: 'How much is a transfer from Jeddah airport to Makkah?', answer: `From SAR ${PRICE_FROM_MAKKAH} per car with us, fixed in advance. Metered airport taxis usually charge SAR 150 to 250.` },
    { question: 'What if my flight is delayed?', answer: 'We track your flight and move the pickup time. Your driver waits while you clear immigration and collect your bags.' },
    { question: 'Is Uber or Careem allowed at Jeddah airport?', answer: 'Yes, through the app, from the marked pickup zones outside Terminal 1. Prices change with demand and big cars cost more.' },
    { question: 'Is the Haramain train better than a car for families?', answer: 'The train is fast, about 45 minutes to Makkah station. Families with heavy bags still need a taxi from Al Rusaifah to the hotel, so a van to the hotel door is often easier.' },
    { question: 'Can a relative pick me up from Jeddah airport?', answer: 'Yes, in his own car, if he parks in official parking and does not carry paying passengers.' },
    { question: 'Do you have child seats and vans for big families?', answer: `Yes. Ask for a child seat when you book, and choose a Staria for ${staria.maxPassengers} people or a Hiace for up to ${hiace.maxPassengers}.` },
    { question: 'Can I pay in cash or by card?', answer: 'Yes, cash or card. You pay at the end of the trip, never in advance to a stranger.' },
    { question: 'What is your cancellation policy?', answer: 'Cancellation and changes are free. Please message us on WhatsApp as early as you can, so we can give the car to another family.' },
];
