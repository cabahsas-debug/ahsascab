// Content for /services/makkah-madinah-taxi (Makkah to Madinah Taxi).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_PHONE } from '@/lib/contact';
import { FARE_ROUTES, FARE_VEHICLES, type FareVehicleId } from './home-content';

const v = (id: FareVehicleId) => FARE_VEHICLES.find((x) => x.id === id)!;
export const JED_MAK_CAMRY = FARE_ROUTES.find((r) => r.id === 'jed-mak')!.fares.camry;

export const QUICK_FACTS = [
    ['Route', 'Your Makkah hotel to your Madinah hotel, or the reverse'],
    ['Distance', 'About 450 km'],
    ['Drive time', '4 to 5 hours, one stop for prayer and tea'],
    ['Pricing', 'One fixed price per car, not per person'],
    ['Cars', 'Camry, Staria, Starex, GMC Yukon, Hiace, Coaster'],
    ['Payment', 'Cash or card after the ride, no prepayment'],
    ['Changes', 'Free on WhatsApp, no cancellation charge'],
    ['Booking', `WhatsApp ${BUSINESS_PHONE.display}, reply in under 5 minutes`],
];

export const VEHICLES = [
    ['Toyota Camry', String(v('camry').maxPassengers), String(v('camry').maxBags), 'Couples, small families'],
    ['Hyundai Staria', String(v('staria').maxPassengers), String(v('staria').maxBags), 'Families of 5 to 7'],
    ['Hyundai Starex', String(v('starex').maxPassengers), String(v('starex').maxBags), 'Families with extra Zamzam cartons'],
    ['GMC Yukon', String(v('gmc').maxPassengers), String(v('gmc').maxBags), 'Elders, VIP guests, extra comfort'],
    ['Toyota Hiace', String(v('hiace').maxPassengers), String(v('hiace').maxBags), 'Two families together'],
    ['Toyota Coaster', v('coaster').seats, String(v('coaster').maxBags), 'Umrah groups'],
];

export const VEHICLE_CARDS = [
    { title: 'Toyota Camry: Couples and Small Families', href: '/fleet/toyota-camry', text: `The Camry fits ${v('camry').maxPassengers} passengers and ${v('camry').maxBags} large suitcases in the boot. It suits a couple or three adults travelling light. With 3 adults and 2 children you are 5 passengers, so book a Staria instead.` },
    { title: 'Hyundai Staria: The Family Favourite', href: '/fleet/hyundai-staria', text: 'The Staria seats 7 with a high roof and sliding doors, which makes it easy for elders to climb in. Vloggers who use it say it can feel tight for 7 large adults, so for 6 or more grown ups with big bags, look at the GMC or Hiace.' },
    { title: 'Hyundai Starex: Room for Luggage', href: '/fleet/hyundai-starex', text: 'The Starex also seats 7 and has a flat boot that takes suitcases plus Zamzam cartons from Makkah. Tell us your bag count when you book and we load the right car.' },
    { title: 'GMC Yukon: Comfort for Elders and VIP Guests', href: '/services/vip-transport', text: 'The GMC Yukon has leather seats, strong air conditioning and a smooth ride on long stretches. Market prices for a GMC on this route sit around SAR 800 to 1,100.' },
    { title: 'Toyota Hiace: Two Families, One Van', href: '/fleet/toyota-hiace', text: `The Hiace takes ${v('hiace').maxPassengers} passengers. Groups of 8 to ${v('hiace').maxPassengers} travel together and split one fare, which often works out cheaper per head than the train.` },
    { title: 'Toyota Coaster: Umrah Groups', href: '/fleet/toyota-coaster', text: 'The Coaster carries 17 to 21 people with a full luggage hold. Group leaders use it to keep everyone on one schedule from Makkah to Madinah.' },
];

const makMad = FARE_ROUTES.find((r) => r.id === 'mak-mad')!.fares;
const sar = (id: FareVehicleId) => `SAR ${makMad[id]}`;
export const MAK_MAD_FROM = makMad.camry;

export const FARES = [
    ['Camry', '400 to 460', sar('camry')],
    ['Staria or Starex', '550 to 600', sar('staria')],
    ['Hiace', '600 to 700', sar('hiace')],
    ['GMC Yukon', '800 to 1,100', sar('gmc')],
    ['Coaster', '1,150 to 1,200', sar('coaster')],
];

export const TRAIN_VS_CAR = [
    ['2 people', '290 to 380', 'Taxi to Al Rusaifah station and from Madinah station', 'Camry, 400 to 460'],
    ['4 people', '580 to 760', 'Two station rides, one bag each', 'Camry, 400 to 460'],
    ['5 people', '725 to 950', 'Two station rides, often two cars each time', 'Staria, 550 to 600'],
    ['7 people', '1,015 to 1,330', 'Two station rides in two cars', 'Staria or GMC, 550 to 1,100'],
    ['11 people', '1,595 to 2,090', 'Group transfers at both stations', 'Hiace, 600 to 700'],
];

export const STANDS = [
    'Ibrahim Al Khalil Road, in front of Emaar Grand, with the Clock Tower ahead',
    'Behind Dar Al Tawheed, opposite gate 79',
    'The car park over the Misfalah bridge, about 1 km from the Haram',
    'Jarwal, reached by a small rahhal van for 1 riyal from under the bridge',
    'Near Injam Hotel and on the Masjid al Jinn side',
];

export const SHARED_VS_PRIVATE = [
    ['Price', 'SAR 40 to 60 per seat, higher in Ramadan', 'One fixed price per car'],
    ['Pickup', 'Street stand near the Haram', 'Your hotel lobby'],
    ['Drop', 'Stand near Masjid Bilal', 'Your Madinah hotel door'],
    ['Wait', '1 to 5 hours until all seats fill', 'Leaves at your chosen time'],
    ['Couples', 'Often told to pay for the whole car anyway', 'Same car, same price'],
    ['Luggage', 'Space shared with strangers', 'Whole boot is yours'],
    ['Driver details', 'None before you arrive', 'Sent the day before'],
];

export const PICKUP_DROP = [
    ['Ibrahim Al Khalil Road and the Clock Tower hotels', 'Central Area north, near King Fahd Gate'],
    ['Ajyad and Jabal Omar', 'Central Area, near Masjid Bilal'],
    ['Misfalah and Kudai', 'King Fahd Road and Sultana Street'],
    ['Jarwal and Al Shubaikah', 'Quba Road and the area around Masjid Quba'],
    ['Aziziyah and Al Jamiah', 'Hotels near Uhud and Sayed al Shuhada'],
    ['Al Taneem and Al Awali', 'Prince Mohammad bin Abdulaziz Airport'],
];

export const ARABIC_WORDS = [
    ['Funduq', 'فندق', 'Hotel'],
    ['Kam al ujrah?', 'كم الأجرة؟', 'How much is the fare?'],
    ['Wassilni ila al funduq', 'وصلني إلى الفندق', 'Take me to the hotel'],
    ['Wagif hina', 'وقف هنا', 'Stop here'],
    ['Shanta', 'شنطة', 'Bag'],
    ['Al Miqat', 'الميقات', 'The ihram point'],
];

export const MIQAT_STEPS = [
    'The driver collects you from your Madinah hotel at the agreed time.',
    'About 20 minutes later you reach Abyar Ali. Men change into ihram in the washrooms, women make their intention in modest clothes.',
    "You pray two rak'ahs in the mosque and make your niyyah for Umrah.",
    'The driver waits, then drives you straight to your Makkah hotel so you can begin tawaf.',
];

export const MODES = [
    ['Time on the move', '4 to 5 hours', 'About 2 hours 15 minutes', '5.5 to 6 hours'],
    ['Price', 'One fare per car', 'About SAR 145 to 190 economy per seat', 'About SAR 30 to 170 per seat, by class'],
    ['Start point', 'Your Makkah hotel', 'Makkah station, Al Rusaifah, about 6 km from the Haram', 'Jarwal or Al Haram bus station'],
    ['End point', 'Your Madinah hotel', 'Madinah station, about 9 km from the city centre', 'Madinah bus station'],
    ['Luggage', 'Whatever fits the car', 'One suitcase up to 25 kg plus one hand bag', 'Hold luggage, limits vary'],
    ['Extra rides needed', 'None', 'Two, one at each end', 'Usually one in Madinah'],
];

export const WHY_US = [
    'Same price in any language. Vloggers warn that street quotes jump from about SAR 50 to 100 or more when drivers hear English. Our price is written down on WhatsApp in Arabic, Urdu or English, and it stays the same.',
    'No waiting for seats to fill. The car leaves when you are ready, not when four strangers turn up.',
    'Driver details the day before. You get the name, car model, plate and phone number the evening before you travel.',
    'Pay after the ride. Cash or card, no deposit, no cancellation charge.',
    'Local office. Our office is on Ibn Abi Al Mukhtar Street in Al Jamiah, Makkah, open 9 am to 10 pm with WhatsApp support 24 hours a day.',
];

export const AT_A_GLANCE = [
    ['In business since', '2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Hours', 'Office 9 am to 10 pm, WhatsApp 24/7'],
    ['Languages', 'Arabic, Urdu, English'],
    ['Payment', 'Cash or card after the ride'],
    ['Cancellation', 'Free'],
];

export const ROAD_TIPS = [
    'Keep passports and visas in your hand bag, not in the boot. There are police checkpoints on the roads into Makkah and Madinah.',
    'Leave after Fajr in summer. Afternoon heat on the open road can pass 45°C.',
    'Pack water, dates and a light snack for each passenger.',
    'Going to Makkah, keep your ihram in the hand bag so you can change at Abyar Ali without unloading the boot.',
    'Charge your phone before leaving so the driver can reach you at both ends.',
];

export const SCAM_TIPS = [
    'Use the green and white licensed taxis or a booked company.',
    'Agree on the full price before the car moves.',
    'Check that the car matches the one you were shown. Reddit users report being shown one car and sent another.',
    'In a metered taxi, the TGA requires the driver to switch the meter on (Gulf News).',
    'Take a photo of the plate before you get in.',
];

export const OTHER_ROUTES = [
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer', text: `Arrivals pickup to your Makkah hotel, from SAR ${JED_MAK_CAMRY} in a Camry` },
    { label: 'Makkah to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport', text: 'Hotel lobby to departures' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer', text: 'Arrivals pickup to the Central Area' },
    { label: 'Jeddah to Madinah', href: '/routes/jeddah-airport-to-madinah', text: 'Airport or city to your Madinah hotel' },
    { label: 'Makkah hotel transfers', href: '/services/hotel-transfers', text: 'Hotel to hotel inside Makkah' },
    { label: 'Ziyarat in Makkah and Madinah', href: '/services/ziyarat-tours', text: 'Jabal Al Nour, Jabal Thawr, Quba, Uhud and more' },
];

export const MM_FAQS: FaqItem[] = [
    { question: 'How much is a taxi from Makkah to Madinah?', answer: `Pilgrims report SAR 400 to 600 for a private car on normal days, more for a GMC or Coaster. Ours is fixed per car, from SAR ${makMad.camry} in a Camry and SAR ${makMad.staria} in a Staria, confirmed on WhatsApp before you travel.` },
    { question: 'How long is the taxi ride from Makkah to Madinah?', answer: 'About 4 to 5 hours for 450 km, including one stop for prayer and food.' },
    { question: 'What time does the taxi leave?', answer: 'Whenever you choose. The car is booked for you, so there is no timetable. Most pilgrims leave after Fajr.' },
    { question: 'Do I pay in advance?', answer: 'No. Pay cash or card after the ride.' },
    { question: 'Can I cancel or change my booking?', answer: 'Yes, on WhatsApp, with no charge.' },
    { question: 'Is a sedan enough for 3 adults and 2 children?', answer: 'No. That is 5 passengers, and a Camry takes 4. Book a Staria or Starex.' },
    { question: 'Which car fits 3 people and 2 suitcases?', answer: 'A Camry. With more bags or Zamzam cartons, choose a Staria.' },
    { question: 'Does the taxi stop at Abyar Ali for ihram?', answer: 'Yes, on the way from Madinah to Makkah, at no extra cost.' },
    { question: 'Will the driver drop me at my hotel or at a stand?', answer: 'At your hotel door in Madinah. Shared taxis drop at the stand near Masjid Bilal.' },
    { question: 'Is the taxi cheaper than the Haramain train?', answer: 'For one person, no. For a family of three or more, one car often costs about the same as the tickets plus two station rides.' },
    { question: 'Can I stop at Badr on the way?', answer: 'Yes. Ask when you book, as it adds a few hours.' },
    { question: 'Do your drivers speak Urdu or English?', answer: 'Yes. Our team speaks Arabic, Urdu and English.' },
    { question: 'Is it safe to book a driver from a WhatsApp group?', answer: 'Only if the company is licensed and you can check its office. Unlicensed transport is fined in Saudi Arabia, and you have no one to call if things go wrong.' },
    { question: 'What if my flight or plans change?', answer: 'Message us and we move the pickup time. There is no change fee.' },
];
