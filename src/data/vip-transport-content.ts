// Content for /services/vip-transport (VIP Transport Saudi Arabia).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { FARE_ROUTES, FARE_VEHICLES, type Fare, type FareVehicleId } from './home-content';

const fares = (id: string) => FARE_ROUTES.find((r) => r.id === id)!.fares;
const vehicle = (id: FareVehicleId) => FARE_VEHICLES.find((v) => v.id === id)!;
const sar = (fare: Fare) => (typeof fare === 'number' ? `from ${fare}` : fare);
const ON_REQUEST = 'On WhatsApp';

export const QUOTE_TIME = '15 minutes';
export const HOURLY_FROM = fares('hourly').camry;
export const GMC_HOURLY_FROM = fares('hourly').gmc;

export const PRICE_VEHICLES: FareVehicleId[] = ['camry', 'gmc', 'staria'];
export const priceHeader = (id: FareVehicleId) => `${vehicle(id).name} (SAR)`;

const row = (service: string, fareId?: string) => [
    service,
    ...PRICE_VEHICLES.map((v) => (fareId ? sar(fares(fareId)[v]) : ON_REQUEST)),
];

export const PRICES = [
    row('Jeddah airport to Makkah hotel', 'jed-mak'),
    row('Makkah to Madinah, hotel to hotel', 'mak-mad'),
    row('Jeddah airport to Madinah hotel', 'jed-mad'),
    row('Hourly hire, per hour in one city', 'hourly'),
    row('Riyadh airport to city hotel'),
    row('Riyadh to Dammam or Al Khobar'),
];

export const AT_A_GLANCE = [
    ['Cities', 'Riyadh, Jeddah, Makkah, Madinah, Dammam, Al Khobar, Jubail, AlUla, Taif, Abha, Tabuk and NEOM'],
    ['Cars', FARE_VEHICLES.map((v) => (v.id === 'gmc' ? 'GMC Yukon' : v.id === 'camry' ? 'Toyota Camry' : v.id === 'hiace' ? 'Toyota Hiace' : v.id === 'coaster' ? 'Toyota Coaster' : `Hyundai ${v.name}`)).join(', ')],
    ['Response time', `Quote within ${QUOTE_TIME}, day or night`],
    ['Airport pickups', 'Flight tracked; your driver waits while you clear immigration'],
    ['Languages', 'Urdu, English and Arabic'],
];

export const TRIP_TYPES = [
    ['A PA, travel manager or event planner', 'Business and delegations', '#business', 'One contact, matching cars, a plan for every stop'],
    ['A pilgrim family', 'Umrah', '#umrah', 'Airport to hotel door, miqat stops, driver waits'],
    ['A visitor on a tourist eVisa', 'Tourism', '#tourism', 'One English speaking driver for AlUla, Riyadh and Jeddah'],
    ['Landing at a Saudi airport today', 'Airport meet and greet', '#airports', 'Name board, flight tracking, help with bags'],
];

export const LEVELS = [
    ['Car', 'Toyota Camry, Hyundai Staria', 'GMC Yukon'],
    ['Airport', 'Pickup at arrivals', 'Name board meet and greet, bag help, car at the nearest bay'],
    ['Driver', 'Licensed, English speaking', 'Senior chauffeur, dress code, guest briefing'],
    ['Extras', 'Cold water', 'Cold water, a standby car on request'],
    ['Best for', 'Staff travel, short transfers', 'Board members, government guests, events'],
];

const camry = vehicle('camry');
const gmc = vehicle('gmc');
const staria = vehicle('staria');
const starex = vehicle('starex');
const hiace = vehicle('hiace');
const coaster = vehicle('coaster');

export const FLEET = [
    ['GMC Yukon', String(gmc.maxPassengers), String(gmc.maxBags), 'VIP guests, families, Umrah, security teams'],
    ['Toyota Camry', String(camry.maxPassengers), String(camry.maxBags), 'Executives, staff travel, airport runs'],
    ['Hyundai Staria', String(staria.maxPassengers), String(staria.maxBags), 'Delegations, small groups, elderly guests'],
    ['Hyundai Starex', String(starex.maxPassengers), String(starex.maxBags), 'Families with many bags'],
    ['Toyota Hiace', String(hiace.maxPassengers), String(hiace.maxBags), 'Large families, teams'],
    ['Toyota Coaster', coaster.seats, String(coaster.maxBags), 'Umrah groups, conference shuttles'],
];

export const FLEET_CARDS: { title: string; text: string; href?: string }[] = [
    { title: 'SUV: GMC Yukon', text: `The Yukon is the car most Saudi families and security teams ask for by name. It seats up to ${gmc.maxPassengers}, swallows Umrah bags and Zamzam cartons, and rides well on Highway 40 and the Makkah to Madinah road.` },
    { title: 'Executive Sedan: Toyota Camry', href: '/fleet/toyota-camry', text: 'Sedans suit one to three guests with light bags. The Camry keeps costs lower for staff travel and airport runs without losing comfort.' },
    { title: 'VIP Vans: Hyundai Staria and Starex', href: '/fleet/hyundai-staria', text: 'Sliding doors help elderly guests step in and out at a hotel entrance, and a team can talk on the way from the airport to a meeting.' },
    { title: 'Delegation Vehicles: Hiace and Coaster', href: '/fleet/toyota-coaster', text: 'For 20 or more people, one Coaster keeps the group together, and a separate van carries the bags so nobody waits at the hotel door. Reddit threads from families moving 21 people with 32 suitcases show why this matters on arrival day.' },
];

export const PICKUP_AREAS = [
    ['Riyadh', 'الرياض', 'Olaya, Al Malqa, Hittin, Diplomatic Quarter, Al Nakheel', 'Kingdom Centre, Al Faisaliah, KAFD, Ritz-Carlton'],
    ['Jeddah', 'جدة', 'Al Rawdah, Al Shati, Al Hamra, Obhur', 'Corniche, King Fahd Fountain, Tahlia Street'],
    ['Makkah', 'مكة المكرمة', 'Ajyad, Al Aziziyah, Kudai, Al Awali', 'Clock Tower, Ibrahim Al Khalil Street'],
    ['Madinah', 'المدينة المنورة', 'Markaziyah, Quba, Al Aziziyah', 'Masjid an Nabawi gates, Masjid Quba'],
    ['Eastern Province', 'الشرقية', 'Al Khobar, Dhahran, Dammam, Jubail', 'Khobar Corniche, Dhahran Expo area'],
    ['AlUla', 'العلا', 'Resorts, Old Town', 'Hegra, Elephant Rock, Maraya'],
];

export const WORDS = [
    ['Kabtin (كابتن)', 'Captain; what Saudis call the driver'],
    ['Sayyara VIP (سيارة VIP)', 'VIP car'],
    ["Sa'iq khas (سائق خاص)", 'Private driver'],
    ['Istiqbal (استقبال)', 'Meet and greet at arrivals'],
    ['Hayyakum (حياكم)', 'You are welcome; a common greeting'],
];

export const ARRIVAL_DAY = [
    ['Immigration and bags', 'About 1 hour', 'About 1 hour'],
    ['Wait for the vehicle', '1 to 1.5 hours while the bus fills', 'None; the driver is waiting'],
    ['Jeddah airport to Makkah', '1.5 to 2 hours', 'About 1 to 1.5 hours'],
    ['Hotel drop offs', 'Up to 2 hours of stops', 'Straight to your hotel'],
    ['Total after landing', 'About 5 to 6 hours', 'About 2 to 2.5 hours'],
];

export const CONVOY_STEPS = [
    'Route check: we drive the route at the same hour a day before to time each leg and find drop off points.',
    "Matching cars: same model and colour, numbered in order, with the principal's car marked for the protocol officer.",
    'Lead and standby cars: a lead car sets the pace, and a standby car follows in case of a flat tyre or a sudden change.',
    'Driver briefing: names, titles, seating order, phone numbers and the rule of no talking unless spoken to.',
    'Live updates: our coordinator stays in touch with every driver and updates your team on WhatsApp.',
    'After the visit: a short report of times and any issues for your file.',
];

export const CHECK_ANY_COMPANY = [
    'Ask for the TGA licence number and the Commercial Registration number, and check that the company name matches the invoice.',
    'Ask for the model and a photo of the actual car, not a stock image.',
    'Ask who pays if the car breaks down, and whether a standby car is included.',
    'Read Google reviews with dates and routes, not undated first names.',
    'Ask for the cancellation policy in writing before you pay.',
];

export const STEPS = [
    'Send your programme: dates, pickup and drop off points, flight numbers, number of passengers and bags, and the car you prefer.',
    `Get a fixed quote: we reply within ${QUOTE_TIME} with one price in SAR and the car model.`,
    'Receive driver details: name, phone number and plate on WhatsApp the evening before.',
    'Ride: the driver arrives 15 minutes early and calls your coordinator when the guest is in the car.',
];

export const TERMS = [
    ['Lead time', 'One day ahead for most trips; several days ahead for delegations, the last ten nights of Ramadan and Eid'],
    ['Payment', 'No prepayment for regular trips: pay on the day in cash or by card. Delegation and multi day terms are agreed in writing'],
    ['Cancellation', 'Free. Message us as early as you can'],
    ['Flight delays', 'We track the flight and move the pickup at no extra cost'],
    ['Changes on the day', 'Free when the car and driver are still available'],
];

export const SERVICES = [
    { text: 'Makkah and Madinah hotel transfers with real drop points and walking times', href: '/services/hotel-transfers' },
    { text: 'Ramadan transport with prayer timed pickups', href: '/services/ramadan-transport' },
    { text: 'Jeddah airport transfers to Makkah, Madinah and city hotels', href: '/services/airport-transfers' },
    { text: 'Intercity travel across Saudi Arabia', href: '/services/intercity-transfer' },
    { text: 'Makkah to Madinah car service', href: '/routes/makkah-to-madinah-taxi' },
    { text: 'Ziyarat tours in Makkah and Madinah', href: '/services/ziyarat-tours' },
    { text: 'Hourly hire with a driver', href: '/routes/hourly-rental-makkah-madinah' },
];

export const VIP_FAQS: FaqItem[] = [
    { question: "What's the difference between a private transfer and an executive transfer?", answer: 'A private transfer means the car is yours alone. An executive transfer adds a higher class of car, meet and greet with a name board, flight tracking and a senior chauffeur.' },
    { question: 'How much does a car with a driver cost?', answer: `Hourly hire starts from SAR ${HOURLY_FROM} per hour in a Camry and SAR ${GMC_HOURLY_FROM} in a GMC Yukon. Jeddah airport to a Makkah hotel starts from SAR ${fares('jed-mak').camry}. The quote is fixed before pickup.` },
    { question: 'Do your drivers sign an NDA?', answer: 'Yes. All drivers sign a confidentiality agreement, and a guest specific NDA is available on request.' },
    { question: 'Can you supply matching cars for a delegation convoy?', answer: 'Yes. Same model and colour, a lead car and a standby car, all briefed on seating order and protocol.' },
    { question: 'Do you offer corporate accounts?', answer: 'Yes. Your company gets one contact for every booking. Ask us about invoicing when you send your first programme.' },
    { question: 'Can the driver wait while we perform Umrah?', answer: 'Yes, on day trips and hotel changes. Tell us when you book and we include the waiting time in your fixed price.' },
    { question: 'Can my parents and baby travel in the same car as me?', answer: 'Yes. A private car keeps your whole family together, with a child seat fitted on request and stops whenever you need them.' },
    { question: 'Do you cover AlUla, NEOM and the Red Sea resorts?', answer: 'Yes. We run multi day hires with one driver, and we plan around Hegra tour slots and project gate passes.' },
    { question: 'How far ahead should I book for Ramadan and Eid?', answer: 'Several days ahead for the last ten nights of Ramadan and Eid, and about a week ahead for delegations.' },
    { question: 'Is a taxi app enough from Jeddah airport at night?', answer: 'For two people with light bags, often yes. For five or more people, elderly parents or many suitcases, a booked van avoids queues, a second car and haggling at 2 am.' },
];
