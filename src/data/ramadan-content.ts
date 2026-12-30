// Content for /services/ramadan-transport (Ramadan Transport Makkah & Madinah).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { FARE_ROUTES, type FareVehicleId } from './home-content';

const jedMak = FARE_ROUTES.find((r) => r.id === 'jed-mak')!.fares;
const hourly = FARE_ROUTES.find((r) => r.id === 'hourly')!.fares;
const num = (v: unknown) => (typeof v === 'number' ? v : 0);

export const AIRPORT_FROM = num(jedMak.camry);
export const STARIA_AIRPORT = num(jedMak.staria);
export const HOURLY_FROM = num(hourly.camry);

export const KEY_FACTS = [
    ['Company', 'Ahsas Cab (إحساس الرحلات), driving Umrah pilgrims in Makkah since 2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Service area', 'Makkah, Madinah, Jeddah, Taif and the miqat points'],
    ['Expected Ramadan 2027 dates', '8 February to 8 March 2027, Eid about 9 March (moon sighting decides)'],
    ['Most booked routes', 'Jeddah airport to Makkah, Makkah to Madinah, Madinah airport to the Haram'],
    ['Price', `Fixed per car, not per person. Jeddah airport to Makkah from SAR ${AIRPORT_FROM}; hourly hire from SAR ${HOURLY_FROM}`],
    ['Cars', 'Toyota Camry, Hyundai Staria, Hyundai Starex, GMC Yukon, Toyota Hiace, Toyota Coaster'],
    ['Hours', '24/7 support; office open daily 9 am to 10 pm'],
    ['Languages', 'Arabic, Urdu and English'],
    ['Payment', 'Cash or card, no prepayment, no cancellation charges'],
    ['Booking', `WhatsApp or call ${BUSINESS_PHONE.display}; reply in under 5 minutes`],
];

export const TRIP_PICKER = [
    ['Landing at King Abdulaziz Airport (Terminal 1, North Terminal or Terminal 4)', 'Airport pickup to your Makkah hotel', 'Jeddah airport to Makkah', '/services/jeddah-airport-transfer'],
    ['Staying in Makkah and going to Taraweeh or Qiyam', 'Hotel to Haram drop off and pickup', 'Haram drop offs', '/services/hotel-transfers'],
    ['Moving between the two holy cities', 'Private intercity car', 'Makkah to Madinah taxi', '/services/makkah-madinah-taxi'],
    ['Landing at Prince Mohammad bin Abdulaziz Airport', 'Madinah airport pickup', 'Madinah airport transfer', '/services/madinah-airport-transfer'],
    ['Visiting the historic sites', 'Short Ziyarah tour after Fajr', 'Ziyarah tours', '/services/ziyarat-tours'],
    ['Leading a mosque or agency group', 'Hiace or Coaster', 'Group transport', '/fleet/toyota-coaster'],
];

export const KEY_DATES = [
    ['Sun 7 Feb 2027', 'First Taraweeh night', 'Airport arrivals peak; book your Jeddah pickup early'],
    ['Mon 8 Feb 2027', '1st fast', 'Roads quiet in the morning, heavy before Maghrib'],
    ['19 to 22 Feb 2027', 'Founding Day weekend', 'Local families drive to Makkah; extra traffic on the Jeddah road'],
    ['About 27 Feb 2027', 'Night of the 21st, start of the last ten nights', 'Our busiest week; cars sell out first'],
    ['About 5 to 6 Mar 2027', '27th night', 'Biggest crowd of the year around the Haram'],
    ['Tue 9 Mar 2027', 'Eid al Fitr', 'Departures from Makkah and Madinah all at once'],
];

export const MAKKAH_DROPS = [
    ['Ibrahim Al Khalil Road, near Jabal Omar', 'Walk, when the road is open', 'About 5 to 10 minutes'],
    ['Misfalah bridge (kubri al Misfalah)', 'Walk through Misfalah', 'About 15 to 20 minutes'],
    ['Ajyad, near the Clock Tower side', 'Walk, often closed near prayer times', 'About 5 to 15 minutes'],
    ['Kudai bus parking', 'Haram shuttle bus', 'About 15 to 25 minutes including the wait'],
    ['Al Aziziyah hotels', 'Shuttle bus or car to the closest open point', '20 to 40 minutes at peak'],
];

export const MADINAH_DROPS = [
    ['King Faisal Road (first ring road), west side', 'Bab al Salam, the gate closest to the Rawdah', 'About 5 to 10 minutes on foot'],
    ['King Faisal Road, north side', 'Hotels facing the north plaza', 'About 5 to 10 minutes on foot'],
    ['Central area underground parking', 'The plazas around the mosque', 'About 5 minutes, often full after Asr'],
    ['Quba Road', 'Quba Mosque, about 3.5 km south', '10 minutes by car, longer after Taraweeh'],
];

const VEH: FareVehicleId[] = ['camry', 'staria', 'gmc', 'hiace', 'coaster'];
export const ROUTE_HEADERS = ['Route', 'Distance', 'Normal time', 'Ramadan peak time', 'Camry (1 to 4)', 'Staria or Starex (5 to 7)', 'GMC Yukon (5 to 7)', 'Hiace (up to 11)', 'Coaster (17 to 21)'];
const quote = (first: string) => [first, 'Quote', 'Quote', 'Quote', 'Quote'];
const hourlyRow = [`Hourly from SAR ${HOURLY_FROM}`, 'Hourly', 'Hourly', 'Hourly', 'Hourly'];
export const ROUTES = [
    ['Jeddah airport (KAIA) to Makkah hotel', 'about 100 km', '1 h 15 min', 'up to 2 h before iftar', ...VEH.map((v) => `SAR ${num(jedMak[v])}`)],
    ['Makkah to Madinah', 'about 450 km', '4 h 30 min', '5 h 30 min', ...quote('Quote on WhatsApp')],
    ['Madinah airport to Masjid an Nabawi hotels', 'about 20 km', '25 min', '45 min', ...quote('Quote')],
    ['Madinah to Jeddah airport', 'about 400 to 420 km', '4 h 15 min', '5 h', ...quote('Quote')],
    ['Makkah hotel to Haram drop point', '2 to 10 km', '10 to 20 min', '30 to 60 min', ...hourlyRow],
    ['Makkah to Taif', 'about 90 km via Al Hada', '1 h 30 min', '2 h', ...quote('Quote')],
    ['Makkah Ziyarah (Hira, Thawr, Mina, Arafat)', 'city loop', '2 to 3 h', '3 h', ...hourlyRow],
];

export const PRAYER_PLANNER = [
    ['After Fajr to 10 am', 'Empty', 'Makkah to Madinah, Ziyarah', 'Best window while fasting; you arrive before the heat'],
    ['10 am to Asr', 'Light', 'Airport pickups, hotel moves', 'Good for families with children'],
    ['Asr to Maghrib', 'Very heavy', 'Short trips only', 'Avoid entering central Makkah; iftar can catch you on the road'],
    ['Maghrib to Isha', 'Calm for 30 min, then busy', 'Iftar then a short ride', 'We stop for iftar with water and dates'],
    ['After Taraweeh to midnight', 'Heavy near the Haram', 'Hotel to Haram and back', 'Allow double the normal time'],
    ['Midnight to suhoor', 'Moderate', 'Arrivals, Madinah trips', 'Good for night owls; driver is rested and on shift'],
];

export const FAMILY_POINTS = [
    'Child seats on request, free. Saudi traffic rules require child seats for young children, and children under 10 must sit in the back. The fine is 300 to 500 riyals, and we would rather your child be safe than sorry.',
    'Wheelchair space. Our vans carry a folding wheelchair in the boot, and the driver helps your parent in and out.',
    'Women and children first. For mixed family groups, we can send a driver who waits outside while the ladies settle in, and we never seat a stranger with your family.',
    'No rushing. Elders walk slowly in crowds. We add 15 minutes to every Haram drop off so nobody misses the prayer.',
];

export const MODE_COMPARE = [
    ['Makkah to Madinah time', '4 h 30 min door to door', 'Not for this route', 'About 2 h 20 min station to station'],
    ['Door to door', 'Yes, to the closest open drop point', 'No, fixed stops', 'No, Rusaifah and Madinah stations'],
    ['Luggage', 'All bags and Zamzam', 'Hand bags only', 'Size limits per seat'],
    ['Ramadan availability', 'Book ahead, fixed price', 'Runs often, standing at peak', 'Sells out near the last ten nights'],
    ['Stops for iftar or prayer', 'Yes, anywhere', 'No', 'No'],
    ['Best for', 'Families, elders, groups with bags', 'Solo pilgrims staying near a stop', 'Couples with light bags'],
];

export const ODD_NIGHT_STEPS = [
    'Leave early. We drop you after Asr, before the roads close for Maghrib, so you break your fast inside the Haram.',
    'Agree a meeting point. Phones stop working well in big crowds. We fix one landmark, such as a gate number or the Misfalah bridge, and a time.',
    'Wait after Qiyam. The driver waits at the agreed point after Tahajjud. Waiting time is in the price.',
    'Rest between nights. On even nights we keep trips short so you save your strength for the next odd night.',
];

export const NIGHT_27_PLAN = [
    ['After Asr, about 4:15 pm', 'Driver collects the family at the hotel door'],
    ['About 4:45 pm', 'Drop at the closest open point; police close the inner roads soon after'],
    ['Maghrib, about 6:30 pm', 'Iftar inside the Haram with dates and Zamzam'],
    ['Isha, Taraweeh and Qiyam', 'The family stays in the Haram; the car waits outside the closed zone'],
    ['After Tahajjud and suhoor', 'Driver meets them at the agreed landmark'],
    ['Before Fajr', 'Back at the hotel to rest'],
];

export const FLEET = [
    ['Toyota Camry', '4', 'Couples, small families, Haram drop offs', `SAR ${num(jedMak.camry)}`, '/fleet/toyota-camry'],
    ['Hyundai Staria', '7', 'Families of 5 to 7', `SAR ${num(jedMak.staria)}`, '/fleet/hyundai-staria'],
    ['Hyundai Starex', '7, takes a few more on request', 'Families with children', `SAR ${num(jedMak.starex)}`, '/fleet/hyundai-starex'],
    ['Toyota Hiace', '11', 'Extended families, small groups', `SAR ${num(jedMak.hiace)}`, '/fleet/toyota-hiace'],
    ['GMC Yukon', '7', 'Families wanting more comfort on the Madinah road', `SAR ${num(jedMak.gmc)}`, '/services/vip-transport'],
    ['Toyota Coaster', '17 to 21', 'Umrah groups, mosque and agency groups', `SAR ${num(jedMak.coaster)}`, '/fleet/toyota-coaster'],
];

export const PROMISES = [
    ['A driver agrees a "fixed price" at the airport, then asks for double at the hotel', 'Your price is in writing on WhatsApp before you travel, and it never changes'],
    ['Hotels are sold as "100 m from the Haram" and turn out to be 600 m', 'We tell you the real drop point and the real walking time'],
    ['The car comes late because the driver broke his fast first', 'Drivers on iftar shifts eat before the shift or with you on the road'],
    ['No one answers the phone after Taraweeh', 'Our WhatsApp line is staffed 24 hours in Ramadan'],
    ['The moon changes the date and the booking is lost', 'Free date change by one day for moon sighting'],
];

export const FAMILY_BUDGET = [
    ['Jeddah airport to Makkah hotel', `SAR ${STARIA_AIRPORT}`],
    ['Makkah Ziyarah tour, about 3 hours', `Hourly, from SAR ${HOURLY_FROM} an hour`],
    ['Haram drop offs on the odd nights', `Hourly, from SAR ${HOURLY_FROM} an hour`],
    ['Makkah to Madinah', 'Fixed quote on WhatsApp'],
    ['Madinah Ziyarah (Quba, Qiblatain, Uhud)', `Hourly, from SAR ${HOURLY_FROM} an hour`],
    ['Madinah hotel to Madinah airport', 'Fixed quote on WhatsApp'],
];

export const BOOK_STEPS = [
    'Send your plan. Flight number, arrival date, hotel name in Makkah and Madinah, number of people and bags.',
    'Get your quote. We reply with the car, the fixed price per car and the drop points we will use.',
    'Confirm. No deposit and no prepayment. Your booking is held as soon as you say yes.',
    'Meet your driver. After you land, the driver calls you and meets you at arrivals. In Makkah, he collects you from the hotel door.',
    'Ride and pay. Pay in cash or by card after the trip, whichever you prefer.',
];

export const WORDS = [
    ['Ramadan Kareem', 'The common Ramadan greeting; reply "Allahu Akram"'],
    ['Al Haram', 'The Grand Mosque in Makkah'],
    ['Kubri', 'Bridge, as in Kubri al Misfalah'],
    ['Mawqif', 'Car park or stop'],
    ['Bab', 'Gate, as in Bab al Salam or Bab King Fahd'],
    ["Bi'd al Taraweeh", 'After Taraweeh, the most common pickup time'],
];

export const TRUST_QA = [
    ['Does the company name on the receipt match the business?', 'Yes, every receipt shows Ahsas Cab (إحساس الرحلات)'],
    ['Is the price in writing?', 'Yes, on WhatsApp before you travel'],
    ['What happens if my flight is late?', 'The driver tracks it and calls you after you land, at no extra cost'],
    ['Do I have to pay in advance?', 'No. Cash or card after the trip, and no cancellation charges'],
];

export const AT_A_GLANCE = [
    ['Driving pilgrims since', '2015, more than ten Ramadan seasons'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Office hours', 'Daily, 9 am to 10 pm'],
    ['Support', `24/7 on WhatsApp ${BUSINESS_PHONE.display}`],
    ['Phone', BUSINESS_PHONE.display],
    ['Email', BUSINESS_EMAIL],
    ['Reply time', 'Under 5 minutes'],
    ['Languages', 'Arabic, Urdu and English'],
];

export const SERVICES = [
    { label: 'Jeddah airport to Makkah', href: '/services/airport-transfers', text: 'the driver calls you after landing and meets you at KAIA arrivals, Terminal 1, the North Terminal or Terminal 4.' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi', text: 'door to door, with a prayer stop on the way.' },
    { label: 'Madinah airport transfers', href: '/services/madinah-airport-transfer', text: 'Prince Mohammad bin Abdulaziz Airport to the hotels around Masjid an Nabawi.' },
    { label: 'Haram drop offs', href: '/services/hotel-transfers', text: 'hotel to the closest open point, with pickup after Taraweeh or Qiyam.' },
    { label: 'Ziyarah tours', href: '/services/ziyarat-tours', text: 'Makkah and Madinah, short tours planned for fasting days.' },
    { label: 'Group and Coaster hire', href: '/fleet/toyota-coaster', text: '17 to 21 seat Coasters for mosque groups, agencies and large families.' },
    { label: 'Taif and Badr day trips', href: '/routes/makkah-to-taif-taxi', text: 'optional, best before or after Ramadan.' },
];

export const RAMADAN_FAQS: FaqItem[] = [
    { question: 'Do you work 24 hours in Ramadan?', answer: 'Yes. Our drivers work in shifts, so someone is on the road after Taraweeh, through Qiyam and before suhoor.' },
    { question: 'Can you pick us up after Taraweeh?', answer: 'Yes. This is our most booked time. We agree a gate or landmark and the driver waits there.' },
    { question: 'What if my flight lands right at iftar?', answer: 'The driver tracks your flight, calls you after you land and waits at no charge. The driver brings water and dates so you can break your fast in the car.' },
    { question: 'Do you take us to Ziyarah while we are fasting?', answer: 'Yes, short tours after Fajr or after Taraweeh. Longer trips to Taif and Badr are optional extras.' },
    { question: 'Can I pay in cash or by card?', answer: 'Cash or card, your choice. There is no prepayment; you pay after the trip.' },
    { question: "Do you go to Masjid al Ji'ranah for a second Umrah?", answer: 'Yes, daily, and the driver waits while you enter ihram.' },
    { question: 'Is the price per person or per car?', answer: `Per car. A family of five in one Staria pays one fixed price, SAR ${STARIA_AIRPORT} from Jeddah airport to Makkah.` },
    { question: 'Can a woman travel alone with your driver?', answer: "Yes. Women travel with us often. You get the driver's name, photo and plate number before pickup, and our office follows the trip." },
    { question: 'Do your drivers speak English or Urdu?', answer: 'Yes. Our team speaks Arabic, Urdu and English, on the road and on WhatsApp.' },
    { question: 'What if the start of Ramadan or Eid moves by a day?', answer: 'We move your booking by one day at no charge.' },
    { question: 'Can you carry Zamzam water cans?', answer: 'Yes. Tell us how many so we send a car with enough boot space.' },
    { question: 'What is your cancellation policy?', answer: 'There are no cancellation charges at all. Just tell us on WhatsApp.' },
];
