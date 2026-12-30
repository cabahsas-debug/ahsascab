// Content for /services/hotel-transfers (Makkah & Madinah Hotel Transfer).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_PHONE } from '@/lib/contact';
import { FARE_ROUTES, type FareVehicleId } from './home-content';

const jedMak = FARE_ROUTES.find((r) => r.id === 'jed-mak')!.fares;
const hourly = FARE_ROUTES.find((r) => r.id === 'hourly')!.fares;
const num = (v: unknown) => (typeof v === 'number' ? v : 0);
const sar = (id: FareVehicleId) => `SAR ${num(jedMak[id])}`;

export const AIRPORT_FROM = num(jedMak.camry);
export const HOURLY_FROM = num(hourly.camry);
export const PRICE = { camry: num(jedMak.camry), staria: num(jedMak.staria), hiace: num(jedMak.hiace), gmc: num(jedMak.gmc), coaster: num(jedMak.coaster) };

export const KEY_FACTS = [
    ['Company', 'Ahsas Cab (إحساس الرحلات), driving Umrah pilgrims in Makkah since 2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Routes', 'Jeddah airport (KAIA), Madinah airport, Haramain stations, Makkah and Madinah hotels, Taif, Badr'],
    ['Price', `Fixed per car. Jeddah airport to Makkah hotel from SAR ${AIRPORT_FROM}; hourly hire from SAR ${HOURLY_FROM}`],
    ['Cars', 'Toyota Camry, Hyundai Staria, Hyundai Starex, GMC Yukon, Toyota Hiace, Toyota Coaster'],
    ['Booking', `WhatsApp or call ${BUSINESS_PHONE.display}; reply in under 5 minutes`],
    ['Hours', '24/7 support; office open daily 9 am to 10 pm'],
    ['Languages', 'Arabic, Urdu and English'],
    ['Payment', 'Cash or card after the trip, no prepayment, no cancellation charges'],
];

export const WHY_US = [
    { title: 'Fixed Price Per Car, Agreed Before You Land', text: 'You get one price for the whole car on WhatsApp. It covers tolls, luggage help and waiting time. It does not change for traffic, prayer stops or a late flight.' },
    { title: 'Licensed Drivers You Know by Name', text: "Under the Saudi Road Transport Law, unlicensed operators face fines of up to SR20,000, and touting for passengers inside the terminal is banned. We send the driver's name, phone number, car model and plate before pickup." },
    { title: 'We Know Where the Car Can Stop at Your Hotel', text: 'Some hotels, like the Clock Tower towers, have their own car entrance. Others sit on roads that close before each prayer. Tell us your hotel name and we tell you the real drop point and walking time.' },
    { title: 'Help With Bags, Zamzam and Wheelchairs', text: 'The driver loads and unloads every suitcase and Zamzam can. Child seats and space for a folding wheelchair are free on request.' },
];

export const TRANSFER_PICKER = [
    ['Landing at King Abdulaziz Airport, Jeddah', 'Airport to Makkah hotel', '/services/airport-transfers'],
    ['Landing at Prince Mohammad bin Abdulaziz Airport, Madinah', 'Airport to Madinah hotel', '/services/madinah-airport-transfer'],
    ['Moving between the two holy cities', 'Makkah hotel to Madinah hotel, or the reverse', '/services/makkah-madinah-taxi'],
    ['Arriving on the Haramain train', 'Station to hotel', '#types'],
    ['Staying in a shuttle area hotel', 'Hotel to Haram drop off at prayer times', '#makkah-hotels'],
    ['Visiting the historic sites', 'Ziyarah tour from your hotel', '/services/ziyarat-tours'],
];

export const MAKKAH_HOTELS = [
    ['Clock Tower (Abraj Al Bait)', 'Fairmont, Swissotel, Pullman Zamzam, Movenpick Hajar', 'Tower drop off zone when open; Ibrahim Al Khalil side when closed', '2 to 10 minutes'],
    ['Jabal Omar', 'Hilton Suites, Conrad, Hyatt Regency, Address Jabal Omar', 'Hotel entrance off Ibrahim Al Khalil Road when open', '5 to 10 minutes'],
    ['Ibrahim Al Khalil Road, before the bridge', 'Mid range and economy towers', 'Roadside by the hotel', '10 to 20 minutes'],
    ['Misfalah', 'Economy hotels', 'Near the Misfalah bridge', '15 to 20 minutes'],
    ['Ajyad Street', 'Nawazi Towers and Ajyad Makarim area', 'Hotel door', 'Shuttle area; walk 20 to 30 minutes'],
    ['Kudai and Ibrahim Al Khalil after the bridge', 'Le Meridien Towers, Voco Makkah', 'Hotel door', 'Shuttle area; 1,400 m or more'],
    ['Al Aziziyah', 'Large shuttle hotels', 'Hotel door', '3 to 5 km; bus or car only'],
];

export const SHUTTLE_VS_CAR = [
    ['Wait in the lobby', '10 to 30 minutes, often until the bus is full', 'Car ready at your booked time'],
    ['Ride to the Haram', 'Fixed bus park, sometimes a second bus', 'Nearest open drop point'],
    ['Coming back', '20 to 30 minute wait at the Ajyad or Clock Tower bus park', 'Driver waits at an agreed landmark'],
    ['Round trip for one prayer', 'Up to 1.5 hours, as pilgrims report', 'About 30 to 45 minutes'],
    ['Best for', 'Young couples on a budget', 'Elders, families, Fajr and Jumuah'],
];

export const MADINAH_HOTELS = [
    ['Central area, north side', 'Anwar Al Madinah Movenpick, Pullman Zamzam Madinah, The Oberoi', 'Hotel entrance or King Faisal Road', '2 to 5 minutes'],
    ['Central area, south and west', 'Dar Al Taqwa, Dallah Taibah, hotels near Bab al Salam', 'Hotel entrance or King Faisal Road', '2 to 5 minutes'],
    ['Up to the Top 10 area, about 1 km out', 'Mid range towers', 'Hotel door', '10 to 15 minutes'],
    ['Qurban Road and Quba Road', 'Mid range hotels', 'Hotel door', '15 to 20 minutes'],
    ['Outer shuttle hotels', 'Ajyal Al Madinah, Sukoon, Duha Taiba', 'Hotel door', 'Hotel shuttle or car'],
];

export const FARE_HEADERS = ['Route', 'Distance', 'Time', 'Camry (4)', 'Staria or Starex (7)', 'GMC Yukon (7)', 'Hiace (11)', 'Coaster (17 to 21)', 'Market range reported'];
const Q = ['Quote', 'Quote', 'Quote', 'Quote', 'Quote'];
const H = [`Hourly from SAR ${HOURLY_FROM}`, 'Hourly', 'Hourly', 'Hourly', 'Quote'];
export const FARES = [
    ['Jeddah airport to Makkah hotel', 'about 100 km', '1 h 15 min', sar('camry'), sar('staria'), sar('gmc'), sar('hiace'), sar('coaster'), 'SAR 180 to 450 per car'],
    ['Makkah hotel to Jeddah airport', 'about 100 km', '1 h 15 min', ...Q, 'about SAR 250'],
    ['Makkah hotel to Madinah hotel', 'about 450 km', '4 h 30 min', ...Q, 'SAR 300 to 350 sedan, 400 to 500 van'],
    ['Madinah airport to Madinah hotel', 'about 20 km', '25 min', ...Q, 'SAR 150 to 200'],
    ['Madinah hotel to Jeddah airport', 'about 400 to 420 km', '4 h 15 min', ...Q, 'SAR 400 to 500'],
    ['Makkah hotel to Haramain station (Rusaifah)', '5 to 8 km', '15 min', ...H, 'about SAR 100'],
    ["Makkah hotel to Masjid al Ji'ranah and back", 'about 25 km each way', '1 h 30 min with waiting', ...H, 'about SAR 200'],
    ['Hotel to hotel in the same city', '2 to 10 km', '10 to 30 min', ...H, 'from SAR 50'],
];

export const TRANSFER_TYPES = [
    { title: 'Local Hotel to Hotel Moves in the Same City', text: 'Many families switch from a shuttle hotel to a walking distance hotel halfway through the trip. We move you and your bags between hotels in Makkah or Madinah at a set time, usually after Dhuhr when roads are lighter.' },
    { title: 'Hotel to the Haram Area in Makkah', text: 'For shuttle area hotels in Al Aziziyah, Kudai or Ajyad Street, we drop you at the closest open point before each prayer and collect you at an agreed landmark after it.' },
    { title: 'Hotel to Masjid an Nabawi in Madinah', text: 'Short rides from outer hotels to King Faisal Road, timed so elders reach the Rawdah slot or the prayer without rushing.' },
    { title: 'Hotel to the Haramain Train Station', text: 'The Makkah station is in Rusaifah, a few kilometres from the Haram, and the Madinah station sits outside the central area. We meet the train you are on and take you straight to the hotel.' },
    { title: 'Airport to Hotel and Hotel to Airport', text: 'Meet and greet at King Abdulaziz International Airport in Jeddah (Terminal 1, North Terminal or Hajj Terminal) and at Madinah airport, with flight tracking and free waiting.', href: '/services/airport-transfers', link: 'Jeddah airport terminal guide' },
    { title: 'Hotel to Ziyarah Tours', text: "Makkah: Jabal al Nour (Cave Hira), Jabal Thawr, Mina, Muzdalifah, Arafat and Masjid al Ji'ranah. Madinah: Quba, Masjid al Qiblatain, Mount Uhud and the Seven Mosques. Tours take 2 to 3 hours from your hotel door.", href: '/services/ziyarat-tours', link: 'Ziyarat places in Makkah' },
    { title: 'Shopping and Restaurant Trips', text: 'Rides to Abraj Al Bait mall, Bin Dawood supermarkets, the Madinah dates market or a late dinner after Isha, with the driver waiting while you shop.' },
];

export const CAR_VS_TRAIN = [
    ['Door to door', 'Yes, hotel to hotel', 'No, station to station', 'No, bus stand to bus stand'],
    ['Time', '4 to 5 hours', 'About 2 h 20 min on the train, plus taxis at each end', '6.5 to 7 hours'],
    ['Cost for a family of 5', 'One fixed price per car', 'About SAR 172 to 200 per seat, plus about SAR 100 per taxi at each end', 'About SAR 25 to 60 per seat'],
    ['Luggage', 'All bags and Zamzam', 'Size limits per seat', 'Limited'],
    ['Stops for prayer or ihram', 'Anywhere you ask', 'No', 'Fixed stops only'],
    ['Departure time', 'You choose', 'Timetable, sells out in peak season', 'Fixed, often morning or mid afternoon'],
];

export const FAMILY_COST = [
    ['Main fare', '5 seats at about SAR 172 to 200 = SAR 860 to 1,000', 'One car, market price SAR 400 to 500'],
    ['Taxi from hotel to Rusaifah station', 'about SAR 100', 'Included'],
    ['Taxi from Madinah station to hotel', 'about SAR 100', 'Included'],
    ['Total', 'about SAR 1,060 to 1,200', 'about SAR 400 to 500'],
    ['Bags carried for you', 'No', 'Yes'],
];

export const ROUTE_CARDS = [
    { title: 'Jeddah Airport (KAIA) and Makkah Hotels', text: 'King Abdulaziz International Airport has several terminals. Most international flights use Terminal 1, while many Umrah charters and some airlines use the North Terminal or the Hajj Terminal. Send us your flight number and we meet you at the right one. The drive to Makkah is about 100 km, roughly 1 hour 15 minutes, and you pass the Makkah boundary gate on the Jeddah to Makkah expressway.' },
    { title: 'Makkah and Madinah Hotels', text: 'The main intercity route, covered in full above, with an Abyar Ali stop on the way south and an optional Badr route.' },
    { title: 'Madinah Airport and Madinah Hotels', text: "Prince Mohammad bin Abdulaziz Airport is about 25 minutes from the central area. Many families fly into Madinah first, visit the Prophet's Mosque, then travel to Makkah once, which saves one long road trip." },
    { title: 'Taif and Jeddah City Hotels to Makkah', text: 'From Taif, we take the Al Hada road down to Makkah, about 90 km, and stop at Qarn al Manazil in Al Sail if you need to enter ihram. From Jeddah city hotels on the Corniche or in Al Balad, Makkah is about 80 km. We also take bookings from Riyadh and Dammam on request.' },
];

export const VISA_DATES = [
    ['31 May 2026', 'Umrah visas reopened for the season'],
    ['9 March 2027', 'Last day an Umrah visa is issued'],
    ['23 March 2027', 'Last day to enter Saudi Arabia on an Umrah visa'],
    ['7 April 2027', 'Every Umrah visa holder must leave'],
];

export const STEPS = [
    'Send both locations. The hotel names, or the airport terminal and hotel, for example "KAIA North Terminal to Swissotel Makkah".',
    'Choose the date and time. Give your flight or train number and we time the pickup to it.',
    'Tell us how many people and bags. Include suitcases, hand bags, Zamzam cans, a wheelchair or a child seat.',
    'Get your fixed price quote. One price per car, with the drop point and walking time for your hotel.',
    "Receive your driver's details. Name, phone, car model and plate number before pickup.",
    'Meet at the hotel entrance or access point. At the airport the driver waits at arrivals with your name on a sign. At a hotel he waits at the lobby or the nearest point cars are allowed.',
    'Travel directly. No shared stops and no detours, only the prayer or ihram stops you ask for.',
];

export const ARRIVAL_DAY = [
    ['Flight lands', 'Driver tracks the flight and waits at arrivals with a name sign'],
    ['About 45 minutes later', 'Immigration done; bags and 2 Zamzam cans loaded into a Staria'],
    ['On the road, about 1 hour 15 minutes', 'Jeddah to Makkah expressway, past the Makkah gate'],
    ['Arrival', 'Drop at the Clock Tower drop off zone, or Ibrahim Al Khalil side if closed'],
    ['Same night', 'Family rests, then walks 5 minutes to the Haram for Umrah at their Nusuk slot'],
];

export const WORDS = [
    ['Al Haram', 'The Grand Mosque in Makkah'],
    ['Al Markaziyah', 'The central area around Masjid an Nabawi'],
    ['Kubri', 'Bridge, as in Kubri al Misfalah'],
    ['Mawqif', 'Car park or bus stop'],
    ['Bab', 'Gate, as in Bab al Salam or Bab King Fahd'],
    ['Miqat', 'The point where you enter ihram, like Abyar Ali'],
];

export const INCLUDES = [
    { title: 'Door to Door Service, as Close as the Roads Allow', text: 'We take you to your hotel entrance whenever the police have the road open, and to the nearest open point when they do not.' },
    { title: 'Luggage Assistance and Zamzam Space', text: 'The driver lifts every bag in and out, and when the car cannot reach your door, he helps carry them to the hotel, even if you are already in ihram. Tell us about Zamzam cans so we send a car with room for them.' },
    { title: 'Fixed Price, Agreed Upfront', text: 'The price on WhatsApp is the price you pay, including tolls, parking and the SAR 90 terminal charge where it applies.' },
    { title: 'Any Hotel, Any Area', text: 'Clock Tower, Jabal Omar, Ajyad, Misfalah, Kudai, Al Aziziyah, the Madinah central area, Quba Road and shuttle hotels outside the ring road.' },
    { title: 'Driver Confirmed in Advance', text: 'You know who is coming, in which car, before the day of travel.' },
    { title: 'Free Waiting Time and Flight Tracking', text: 'We track your flight. After you land, your driver calls you and meets you at arrivals, and a late flight costs you nothing extra.' },
    { title: 'Secure Payment and 24 Hour Support', text: `Pay cash or card after the trip, your choice, with no prepayment. Our WhatsApp line ${BUSINESS_PHONE.display} answers day and night, including during Ramadan and Eid.` },
];

export const FLEET = [
    ['Toyota Camry', '4', 'Couples and small families', sar('camry'), '/fleet/toyota-camry'],
    ['Hyundai Staria', '7', 'Families of 5 to 7', sar('staria'), '/fleet/hyundai-staria'],
    ['Hyundai Starex', '7, takes a few more on request', 'Families with children', sar('starex'), '/fleet/hyundai-starex'],
    ['Toyota Hiace', '11', 'Large families of up to 11 with full luggage', sar('hiace'), '/fleet/toyota-hiace'],
    ['GMC Yukon', '7', 'Families wanting more comfort on the Madinah road', sar('gmc'), '/services/vip-transport'],
    ['Toyota Coaster', '17 to 21', 'Mosque groups and agencies', sar('coaster'), '/fleet/toyota-coaster'],
];

export const RULES = [
    ['Waiting at the airport', 'Driver calls you after landing; flight delays cost nothing extra'],
    ['Waiting at a hotel', 'Driver waits at the lobby or nearest open point at the booked time'],
    ['Cancellation', 'No cancellation charges at all; just tell us on WhatsApp'],
    ['Payment', 'Cash or card after the trip, no prepayment'],
    ['Luggage', 'Tell us every bag and Zamzam can; we size the car to fit'],
    ['More than one hotel stop', 'Arranged case by case when you book'],
    ['Prayer, ihram and rest stops', 'Free'],
    ['Road closures', 'Driver uses the nearest open point and tells you the walking time'],
];

export const TRUST = [
    ['Do you have a Saudi office and phone number?', `${BUSINESS_ADDRESS_LINE}; ${BUSINESS_PHONE.display}`],
    ['How long have you been driving pilgrims?', 'Since 2015'],
    ['Is the price in writing before I travel?', 'Yes, on WhatsApp'],
    ['Will I know my driver before pickup?', 'Yes, name, phone, car and plate'],
    ['Do I pay in advance?', 'No. Cash or card after the trip, and no cancellation charges'],
];

export const SERVICES = [
    { label: 'Jeddah airport to Makkah hotel', href: '/services/airport-transfers', text: 'the driver calls you after landing and meets you at Terminal 1, the North Terminal or the Hajj Terminal.' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi', text: 'the Makkah hotel to Madinah hotel transfer, with an Abyar Ali or Badr stop on request.' },
    { label: 'Madinah airport transfer', href: '/services/madinah-airport-transfer', text: 'to any hotel in the central area or on Quba Road.' },
    { label: 'Ziyarah tours', href: '/services/ziyarat-tours', text: `Makkah and Madinah historic sites from your hotel door, hourly from SAR ${HOURLY_FROM}.` },
    { label: 'Ramadan transport', href: '/services/ramadan-transport', text: 'prayer timed Haram drop offs and last ten nights pickups.' },
    { label: 'Group transport', href: '/fleet/toyota-coaster', text: 'Hiace for 11 and Coaster for 17 to 21.' },
];

export const HOTEL_FAQS: FaqItem[] = [
    { question: 'Is the price per person or per car?', answer: 'Per car. One fixed price covers everyone in the vehicle, plus tolls, luggage help and waiting time.' },
    { question: 'Will the driver help with luggage?', answer: 'Yes. He loads and unloads every bag and Zamzam can, and carries them to your hotel door where the road allows.' },
    { question: 'Can I use Uber or Careem from Jeddah airport to Makkah?', answer: 'Yes, ride apps work in Jeddah, Makkah and Madinah. Fares rise with demand, and pickup can be hard with several suitcases.' },
    { question: 'Can we stop for prayer or food on the way to Madinah?', answer: 'Yes, at highway mosques and rest areas, at no extra cost.' },
    { question: 'Do you pick up from shuttle hotels in Al Aziziyah or Kudai?', answer: 'Yes, from any hotel in Makkah or Madinah, including outer shuttle hotels.' },
    { question: 'Can you take us from a Madinah hotel to the Makkah Haram and back the same day?', answer: 'Yes, but it is a long day of 9 to 10 hours on the road. We stop at Abyar Ali for ihram, wait while you perform Umrah, and drive you back.' },
    { question: 'Do your drivers speak English or Urdu?', answer: 'Yes. Our team speaks Arabic, Urdu and English, on the road and on WhatsApp.' },
    { question: 'How early should I book in Ramadan or the winter holidays?', answer: '2 to 4 weeks ahead, and 4 to 6 weeks for the last ten nights of Ramadan.' },
    { question: 'Can you transport 12 people with 12 suitcases?', answer: 'Yes. A Hiace seats 11, so a group of 12 with 12 suitcases goes in one Coaster, which seats 17 to 21.' },
    { question: 'Can I book for my parents while I stay at home?', answer: "Yes. Many bookings come from sons and daughters abroad. You get the driver's details and a message when your parents reach the hotel." },
];
