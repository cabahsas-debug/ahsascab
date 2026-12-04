// Content for /services/madinah-airport-transfer (Madinah Airport to Hotel).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_PHONE } from '@/lib/contact';
import { DRIVERS, FARE_ROUTES, FARE_VEHICLES, type Fare, type FareVehicleId } from './home-content';

const fares = (id: string) => FARE_ROUTES.find((r) => r.id === id)!.fares;
const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const veh = (id: FareVehicleId) => FARE_VEHICLES.find((v) => v.id === id)!;
const usd = (sar: number) => Math.round(sar / 3.75);

const arr = fares('madair-mad');
const dep = fares('mad-madair');
export const A = { camry: num(arr.camry), staria: num(arr.staria), hiace: num(arr.hiace), gmc: num(arr.gmc), coaster: num(arr.coaster) };
export const D = { camry: num(dep.camry), staria: num(dep.staria), hiace: num(dep.hiace), gmc: num(dep.gmc), coaster: num(dep.coaster) };

export const QUICK_FACTS = [
    ['Route', 'Madinah Airport (MED) to any hotel in Madinah, or the reverse'],
    ['Distance', 'About 22 km to Masjid an Nabawi'],
    ['Drive time', '25 to 30 minutes, up to 35 at prayer times'],
    ['Pricing', `From SAR ${A.camry} per car (Camry), fixed`],
    ['Cars', 'Camry, Staria, Starex, GMC Yukon, Hiace, Coaster'],
    ['Payment', 'Cash or card after the ride'],
    ['Changes', 'Free on WhatsApp, no cancellation charge'],
    ['Booking', `WhatsApp ${BUSINESS_PHONE.display}, reply in under 5 minutes`],
];

export const FARES = [
    ['Toyota Camry', String(veh('camry').maxPassengers), '100 to 170', `SAR ${A.camry} (about USD ${usd(A.camry)})`],
    ['Hyundai Staria or Starex', String(veh('staria').maxPassengers), '200 to 250', `SAR ${A.staria} (about USD ${usd(A.staria)})`],
    ['Toyota Hiace', String(veh('hiace').maxPassengers), '250 to 300', `SAR ${A.hiace} (about USD ${usd(A.hiace)})`],
    ['GMC Yukon', String(veh('gmc').maxPassengers), '250 to 320', `SAR ${A.gmc} (about USD ${usd(A.gmc)})`],
    ['Toyota Coaster', veh('coaster').seats, '450 and up', `SAR ${A.coaster} (about USD ${usd(A.coaster)})`],
];

const BUS = 11.5;
const per = (fare: number, n: number) => Math.round(fare / n);
const bus = (n: number) => Math.round(BUS * n);
export const GROUP_COST = [
    ['2 people', 'Camry', String(A.camry), String(per(A.camry, 2)), String(bus(2))],
    ['4 people', 'Camry', String(A.camry), String(per(A.camry, 4)), String(bus(4))],
    ['6 people', 'Staria', String(A.staria), String(per(A.staria, 6)), String(bus(6))],
    ['7 people', 'Staria or GMC', `${A.staria} to ${A.gmc}`, `${per(A.staria, 7)} to ${per(A.gmc, 7)}`, String(bus(7))],
    ['11 people', 'Hiace', String(A.hiace), String(per(A.hiace, 11)), String(bus(11))],
];

export const DRIVE_TIMES = [
    ['Late night', '20 to 25 minutes'],
    ['Normal day', '25 to 30 minutes'],
    ["Before Jumu'ah or Maghrib", 'Up to 35 minutes'],
    ['Ramadan evenings', 'Plan 40 minutes near the Haram'],
];

export const CARS = [
    { title: 'Toyota Camry: Couples and Small Families', href: '/fleet/toyota-camry', text: `Seats ${veh('camry').maxPassengers} with ${veh('camry').maxBags} large suitcases. Right for a couple or a small family travelling light. SAR ${A.camry}.` },
    { title: 'Hyundai Staria and Starex: Families of 5 to 7', href: '/fleet/hyundai-staria', text: `Both seat 7 with room for ${veh('staria').maxBags} to ${veh('starex').maxBags} suitcases. A couple with 3 children and 6 bags, or 4 adults and 2 children with 7 to 8 bags, belong here. Sliding doors and a high roof help elders climb in. SAR ${A.staria}.` },
    { title: 'GMC Yukon: Elders and VIP Comfort', href: '/services/vip-transport', text: `Seats 7 in leather seats with strong air conditioning. A calm ride after a long flight from London, Houston or Toronto. SAR ${A.gmc}.` },
    { title: 'Toyota Hiace: Two Families, Up to 11 Passengers', href: '/fleet/toyota-hiace', text: `Two families sharing one fare, or a small mosque group, with every bag on board. SAR ${A.hiace}.` },
    { title: 'Toyota Coaster: Umrah Groups', href: '/fleet/toyota-coaster', text: `Carries 17 to 21 people and a full luggage hold. Group leaders keep everyone on one schedule from arrivals to the hotel. SAR ${A.coaster}.` },
    { title: 'Business and Corporate Travellers', href: '/services/vip-transport', text: 'Visiting Madinah for work, for the Islamic University or for a conference? Book a Camry or GMC with a receipt on request.' },
];

export const ARRIVAL_WALK = [
    'Give your fingerprints at immigration and answer a few simple questions: where you came from, how long you stay and whether you came for Umrah.',
    'Collect your bags and walk out of arrivals.',
    'Message us "landed" on WhatsApp. Your driver calls you and walks to you outside arrivals.',
    'He takes your trolley to the car park, where green airport taxis and private cars wait in separate lanes.',
];

export const DROP_ZONES = [
    ['Central Area north', 'Hotels facing the north plaza', 'King Fahd Gate side'],
    ['Central Area south', 'Hotels near the south courtyard', 'Near Jannat al Baqi to the east'],
    ['King Fahd Road', 'Large hotels and the airport bus stop', 'Outside gates 333 and 334'],
    ['Sultana Street', 'Mid range hotels and shops', 'Short taxi or walk to the Masjid'],
    ['King Abdullah Road', 'Newer hotels further out', '10 to 15 minutes by car'],
    ['Quba Road', 'Hotels near Masjid Quba', 'Quba Mosque for Saturday visits'],
    ['Uhud and Sayed al Shuhada', 'Quiet hotels north of the city', "Mount Uhud and the martyrs' graves"],
    ['Al Aqeeq side', 'Budget and family hotels', 'Airport road side of the city'],
];

export const FIRST_HOUR = [
    'Tell family you arrived. Hotel lobbies in the Central Area have good Wi Fi. Ask reception for the password and send a WhatsApp before anything else.',
    'Skip the SIM queue for now. Group hotels can have hundreds waiting for SIM cards. Pilgrims say the line is short after Isha or the next morning.',
    'Leave your key card at reception if you share a room, so your roommates can get in while you are at the Masjid.',
    "On a Friday, go early. Some gates close as the Masjid fills. Pilgrims go 2 to 2.5 hours before Jumu'ah, and the courtyard tiles get very hot by midday.",
    'Book your Rawdah slot on Nusuk. Pilgrims report entering through a gate near Bab Bilal and waiting in groups, with the full visit taking up to 3 hours.',
];

export const ARABIC = [
    ['Funduq', 'فندق', 'Hotel'],
    ['Al Haram', 'الحرم', 'The Masjid area'],
    ['Bawwaba raqam', 'بوابة رقم', 'Gate number'],
    ['Kam al ujrah?', 'كم الأجرة؟', 'How much is the fare?'],
    ['Wagif hina', 'وقف هنا', 'Stop here'],
    ['Matar', 'مطار', 'Airport'],
];

export const TIPS = [
    'Keep passports, visas and your hotel booking in your hand bag, not in the boot.',
    'Wear light clothes and carry water. Madinah afternoons in summer pass 45°C and the marble outside the Masjid gets very hot.',
    'If your agent has not confirmed the hotel name, tell us "Central Area" and send the name as soon as you know it.',
    "Share the driver's name and number with family at home before you land.",
];

export const COMPARE = [
    ['Price', `From SAR ${A.camry} per car, fixed`, 'SAR 11.50 per person', 'About SAR 50 to 90', 'Changes with demand'],
    ['Time', '25 to 30 minutes', 'About 25 minutes plus wait', '25 to 30 minutes', '25 to 30 minutes plus wait'],
    ['Drop', 'Your hotel door', 'Masjid an Nabawi stop', 'Your hotel', 'Your hotel'],
    ['Payment', 'Cash or card after the ride', 'Card only', 'Cash or card', 'In app'],
    ['Luggage', 'Whatever fits the car', 'What you can carry', 'Sedan boot', 'About 3 cases in XL'],
    ['Families and elders', 'Best fit', 'Steps and a walk', 'Small cars', 'Large cars scarce'],
    ['Price known before landing', 'Yes', 'Yes', 'No', 'Estimate only'],
];

export const TRUST = [
    ['In business since', '2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Hours', 'Office 9 am to 10 pm, WhatsApp 24/7'],
    ['Languages', 'Urdu, Arabic, English'],
    ['Drivers', DRIVERS.join(', ')],
    ['Payment', 'Cash or card after the ride'],
    ['Cancellation', 'Free'],
];

export const NEXT_JOURNEY = [
    { label: 'Madinah Ziyarat', href: '/routes/madinah-ziyarat-taxi', text: 'Masjid Quba, Masjid al Qiblatain, Mount Uhud and Sayed al Shuhada, the Seven Mosques, Dar Al Madinah Museum' },
    { label: 'Madinah to Makkah taxi', href: '/services/makkah-madinah-taxi', text: 'Hotel to hotel in about 4 to 5 hours, with the Abyar Ali ihram stop' },
    { label: 'Madinah Airport (MED) to Makkah hotels', href: '/routes/madinah-airport-to-makkah', text: 'Straight from arrivals to Makkah, with the Abyar Ali stop' },
    { label: 'Madinah to Jeddah airport', href: '/routes/madinah-to-jeddah-taxi', text: 'Hotel lobby to departures for flights home' },
    { label: 'Yanbu cruise port', href: '/services/intercity-transfer', text: 'To and from Madinah hotels' },
];

export const MED_FAQS: FaqItem[] = [
    { question: 'How much is a taxi from Madinah airport to a hotel near Masjid an Nabawi?', answer: `With Ahsas Cab, SAR ${A.camry} for a Camry, SAR ${A.staria} for a Staria or Starex, SAR ${A.gmc} for a GMC Yukon or Hiace and SAR ${A.coaster} for a Coaster, per car, paid after the ride.` },
    { question: 'How far is Madinah airport from the Haram?', answer: 'About 22 km, roughly 25 to 30 minutes by car.' },
    { question: 'Is there a bus from Madinah airport to the hotel?', answer: 'Route 400 runs 24 hours between the airport and Masjid an Nabawi for about SAR 11.50, card only. It stops at the Masjid area, not at your hotel.' },
    { question: 'Where does the airport bus stop?', answer: 'Outside door 5 at arrivals, according to pilgrims. In the city, it stops on King Fahd Road near gates 333 and 334.' },
    { question: 'Can I get a taxi at 2 or 3 am?', answer: 'Yes. Our WhatsApp is open 24 hours and the driver waits through immigration. Route 400 also runs all night.' },
    { question: 'Which car for 3 adults and 2 children?', answer: 'A Staria or Starex. That is 5 passengers, and a Camry takes 4.' },
    { question: 'What if my flight is late?', answer: 'We follow your flight and the driver waits at no extra cost.' },
    { question: 'Do I pay in advance?', answer: 'No. Pay cash or card after the ride.' },
    { question: 'Can I cancel or change?', answer: 'Yes, free on WhatsApp.' },
    { question: 'Is Uber available at Madinah airport?', answer: 'Yes. Prices change with demand, and UberXL takes about 3 suitcases.' },
    { question: 'How early should I leave my hotel for my flight?', answer: 'About 3.5 to 4 hours before an international departure.' },
    { question: 'Can I buy Zamzam at Madinah airport?', answer: 'Yes, one bottle per passport for about SAR 11.50 to 12.50.' },
    { question: 'Do your drivers speak Urdu?', answer: 'Yes. Our drivers speak Urdu, Arabic and English.' },
];
