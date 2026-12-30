// Content for /routes/makkah-to-jeddah-airport (Makkah Hotel to Jeddah Airport).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { DRIVERS, FARE_ROUTES, type Fare, type FareVehicleId } from './home-content';

const route = (id: string) => FARE_ROUTES.find((r) => r.id === id)!.fares;
const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const out = route('mak-jed');
const fare = (v: FareVehicleId) => num(out[v]);
const usd = (sar: number) => Math.round(sar / 3.75);

export const F = { camry: fare('camry'), staria: fare('staria'), starex: fare('starex'), hiace: fare('hiace'), gmc: fare('gmc'), coaster: fare('coaster') };
export const INBOUND_FROM = num(route('jed-mak').camry);
export const MADINAH_TO_AIRPORT = num(route('mad-madair').camry);

export const QUICK_FACTS = [
    ['Fare', `From SAR ${F.camry} per car (Camry), fixed`],
    ['Distance', 'About 100 km, hotel to terminal'],
    ['Drive time', 'About 1 hour 15 minutes to 1 hour 45 minutes'],
    ['Leave your hotel', 'About 5.5 to 6 hours before an international flight'],
    ['Pickup', 'Your hotel lobby or the nearest open drop point'],
    ['Terminals', 'Terminal 1, Terminal 4, Hajj and Umrah Terminal'],
    ['Payment', 'After the ride, cash or card'],
    ['Cancellation', 'Free'],
    ['Book', `WhatsApp ${BUSINESS_PHONE.display}, reply in under 5 minutes`],
];

const each = (sar: number, n: number) => `about SAR ${Math.round(sar / n)}`;
export const FARE_TABLE = [
    ['Toyota Camry', 'up to 4', String(F.camry), String(usd(F.camry)), each(F.camry, 4)],
    ['Hyundai Staria', 'up to 7', String(F.staria), String(usd(F.staria)), each(F.staria, 7)],
    ['Hyundai H1 Starex', 'up to 7', String(F.starex), String(usd(F.starex)), each(F.starex, 7)],
    ['Toyota Hiace', 'up to 11', String(F.hiace), String(usd(F.hiace)), each(F.hiace, 11)],
    ['GMC Yukon', 'up to 7', String(F.gmc), String(usd(F.gmc)), each(F.gmc, 7)],
    ['Toyota Coaster', '17 to 21', String(F.coaster), String(usd(F.coaster)), each(F.coaster, 20)],
];

export const DEPARTURE_TIMES = [
    ['06:00', '00:00 to 00:30', 'Quiet roads, but check in lines build early'],
    ['11:00', '05:00 to 05:30', 'Leave after Fajr'],
    ['16:00', '10:00 to 10:30, and no later than 10:00 on Friday', 'Roads near the Haram close before Jumuah'],
    ['21:00', '15:00 to 15:30', 'Leave before Maghrib traffic'],
    ['02:00', '20:00 to 20:30 the evening before', 'After Isha the city is busy, so start early'],
];

export const PICKUP_AREAS = [
    ['Clock Tower and Ajyad', 'Hotel vehicle entrance or the street behind it', 'About 1 hour 30 minutes', 'Roads near the Haram close at prayer times, so the driver may wait one street away'],
    ['Jabal Omar and Ibrahim Al Khalil Road', 'Hotel driveway on Ibrahim Al Khalil Road', 'About 1 hour 25 minutes', 'Quickest exit toward the Jeddah road through the tunnels'],
    ['Misfalah', 'Hotel door on the main road', 'About 1 hour 25 minutes', 'Busy after Isha, leave a little earlier at night'],
    ['Aziziyah', 'Hotel door', 'About 1 hour 30 minutes', 'Popular with Pakistani and Indian groups, wider streets, easy loading'],
    ['Al Shisha, Al Awali, Al Naseem', 'Hotel door', 'About 1 hour 30 minutes', 'Further from the Haram, simple pickups'],
    ['Kudai and Jarwal', 'Hotel door or main road', 'About 1 hour 20 minutes', 'Close to the ring roads leading west'],
];

export const ROUTE_STEPS = [
    'Leaving Makkah. From the central area, your driver takes the tunnels out toward the west of the city and joins the Makkah Jeddah Expressway.',
    'Al Shumaisi. About 20 minutes out you pass the Al Shumaisi area, near historic Hudaybiyah, where the Haram boundary ends.',
    'Into Jeddah. The expressway reaches the east of Jeddah, and the driver turns north onto the Haramain Road.',
    'King Abdulaziz International Airport. The airport sits in the north of Jeddah. Your driver follows the signs to your terminal.',
];

export const TIMELINE_16 = [
    ['08:30', 'Tawaf al Wada at the Haram, then a final prayer'],
    ['10:30', 'Back at the hotel, checkout, bags to the lobby'],
    ['11:00', 'Driver loads suitcases and Zamzam, you set off'],
    ['12:30', 'Drop at your terminal door'],
    ['12:45', 'Zamzam counter and airline check in'],
    ['13:45', 'Passport control and security'],
    ['15:15', 'Boarding'],
];

export const TERMINALS = [
    ['Terminal 1', 'Saudia and many full service international airlines', "Departures level, at your airline's door"],
    ['Terminal 4 (the old South Terminal)', 'International low cost airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air', 'Departures entrance, with links to Terminal 1'],
    ['Hajj and Umrah Terminal', 'Many pilgrim and charter flights, plus airlines moved from the North Terminal', "Your airline's hall number on the ticket"],
];

export const ARABIC = [
    ['Matar', 'مطار', 'Airport'],
    ['Al Mughadara', 'المغادرة', 'Departures'],
    ['Al Salah raqam', 'الصالة رقم', 'Terminal number'],
    ['Shanta', 'شنطة', 'Bag'],
    ['Ma Zamzam', 'ماء زمزم', 'Zamzam water'],
    ['Wagif hina', 'وقف هنا', 'Stop here'],
];

export const LUGGAGE = [
    ['Toyota Camry', 'up to 4', '2 to 3 suitcases and 2 Zamzam cartons', `SAR ${F.camry}`, '/fleet/toyota-camry'],
    ['Hyundai Staria or Starex', 'up to 7', '6 suitcases and Zamzam for each person', `SAR ${F.staria}`, '/fleet/hyundai-staria'],
    ['Toyota Hiace', 'up to 11', '10 suitcases and Zamzam for each person', `SAR ${F.hiace}`, '/fleet/toyota-hiace'],
    ['GMC Yukon', 'up to 7', '6 suitcases, extra comfort for elders', `SAR ${F.gmc}`, '/services/vip-transport'],
    ['Toyota Coaster', '17 to 21', 'Full group luggage', `SAR ${F.coaster}`, '/fleet/toyota-coaster'],
];

export const TIPS = [
    'Weigh bags at the hotel. Ask reception for a luggage scale, or carry a small hand scale. Overweight fees at the airport cost far more than a repack.',
    'Keep one small bag for the cabin with medicines, chargers and a change of clothes.',
    'Photograph your Zamzam receipt if you buy at the airport, in case the counter asks.',
    "Share the trip. Send your driver's name and number to family at home and to your group leader.",
];

export const COMPARE = [
    ['Price', `SAR ${F.camry} per car`, 'About SAR 40 to 70 per person, economy', 'About SAR 120 to 200 reported', 'About SAR 35 per person reported'],
    ['Hotel pickup', 'Yes, at your lobby', 'No, you travel to Makkah station in Al Rusayfah', 'Yes, if the app can reach your street', 'No'],
    ['Time on the move', 'About 1 hour 30 minutes', '35 to 50 minutes on the train, plus the ride to the station and waiting', 'About 1 hour 30 minutes', '1 hour 30 minutes or more with stops'],
    ['Drop point', 'Your terminal door', 'The airport train station', 'Your terminal', 'A set airport stop'],
    ['Zamzam and big bags', 'Easy', 'Hard on escalators and trains', 'Depends on the car', 'Hard'],
    ['Price fixed in advance', 'Yes', 'Yes', 'No, surge pricing', 'Yes'],
];

export const CHECKLIST = [
    'Tawaf al Wada done, with time for a final prayer.',
    'Hotel checkout confirmed. Most Makkah hotels check out around noon, so ask for a late checkout if your flight is at night.',
    'Passport, boarding pass and Nusuk permit in your hand bag.',
    'Zamzam plan decided: buy in Makkah or at the airport.',
    'Pickup time confirmed on WhatsApp the night before.',
    'Wheelchair requested from your airline if a parent needs one at the airport.',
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

export const CAR_PHOTOS = [
    { src: '/images/real/gmc-yukon-boot-suitcases.webp', alt: 'Suitcases loaded in the boot of an Ahsas Cab GMC Yukon outside a hotel', caption: 'GMC Yukon boot with family suitcases' },
    { src: '/images/real/camry-makkah.webp', alt: 'Ahsas Cab Toyota Camry on a road in Makkah', caption: 'Toyota Camry, up to 4 people' },
    { src: '/images/real/staria-hotel-entrance.webp', alt: 'Ahsas Cab Hyundai Staria parked at a hotel entrance', caption: 'Hyundai Staria, up to 7 people' },
    { src: '/images/real/hiace-hotel-street.webp', alt: 'Ahsas Cab Toyota Hiace parked outside hotels', caption: 'Toyota Hiace, up to 11 people' },
];

export const DRIVER_PHOTOS = ['/images/drivers/driver-1.webp', '/images/drivers/driver-2.webp', '/images/drivers/driver-3.webp', '/images/drivers/driver-4.webp'];

export const OTHER_ROUTES = [
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah to Madinah taxi, hotel to hotel', href: '/services/makkah-madinah-taxi' },
    { label: 'Madinah Airport to hotel taxi', href: '/services/madinah-airport-transfer' },
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Track your booking', href: '/track-booking' },
];

export const MJ_FAQS: FaqItem[] = [
    { question: 'How far is Jeddah Airport from Makkah?', answer: 'About 100 km from a hotel near the Haram to the airport terminals, roughly 1 hour 15 minutes to 1 hour 45 minutes by car.' },
    { question: 'How many hours before my flight should I leave Makkah?', answer: 'About 5.5 to 6 hours before an international flight, so you reach the airport about 4 hours ahead, and 3 hours 30 minutes before a domestic one. On Friday, leave before the roads close for Jumuah.' },
    { question: 'Is the fare per person or per car?', answer: `Per car. Four people in a Camry pay SAR ${F.camry} together, about SAR ${Math.round(F.camry / 4)} each.` },
    { question: 'Can you pick me up at night?', answer: 'Yes. WhatsApp bookings are answered around the clock, and drivers run airport trips at all hours, including 1 am pickups for early flights.' },
    { question: 'Will the driver help with Zamzam and suitcases?', answer: 'Yes. Your driver loads and unloads every bag and stops at your terminal door, close to the Zamzam counter.' },
    { question: 'Can I stop on the way?', answer: 'Yes, for a short prayer or washroom stop at a petrol station. Tell the driver when you set off.' },
    { question: 'Do you also go to Madinah Airport?', answer: `Yes. If you fly home from Madinah, a Camry from your Madinah hotel to Madinah Airport costs SAR ${MADINAH_TO_AIRPORT}.` },
    { question: 'How do I pay?', answer: 'After the ride, in cash or by card. We never ask for a deposit.' },
];
