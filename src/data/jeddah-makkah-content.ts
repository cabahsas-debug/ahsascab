// Content for /services/jeddah-airport-transfer (Jeddah Airport to Makkah).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_PHONE } from '@/lib/contact';
import { DRIVERS, FARE_ROUTES, FARE_VEHICLES, type Fare, type FareVehicleId } from './home-content';

const fares = (id: string) => FARE_ROUTES.find((r) => r.id === id)!.fares;
const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const veh = (id: FareVehicleId) => FARE_VEHICLES.find((v) => v.id === id)!;

const toMakkah = fares('jed-mak');
const toAirport = fares('mak-jed');
export const P = {
    camry: num(toMakkah.camry),
    staria: num(toMakkah.staria),
    hiace: num(toMakkah.hiace),
    gmc: num(toMakkah.gmc),
    coaster: num(toMakkah.coaster),
};
export const RETURN = { camry: num(toAirport.camry), staria: num(toAirport.staria), gmc: num(toAirport.gmc) };
const usd = (sar: number) => Math.round(sar / 3.75);

export const QUICK_FACTS = [
    ['Route', 'Any Jeddah airport terminal to your Makkah hotel, or the reverse'],
    ['Distance', 'About 85 to 100 km by Highway 40'],
    ['Drive time', '1 to 1.5 hours, up to 2 hours at peak times'],
    ['Fixed fare', `From SAR ${P.camry} per car (Camry)`],
    ['Cars', 'Camry, Staria, Starex, GMC Yukon, Hiace, Coaster'],
    ['Payment', 'Cash or card after the ride'],
    ['Changes', 'Free on WhatsApp, no cancellation charge'],
    ['Booking', `WhatsApp ${BUSINESS_PHONE.display}, reply in under 5 minutes`],
];

export const BEST_OPTION = [
    ['Solo, one small bag, landing at Terminal 1', 'Train', 'Fast and cheap per seat'],
    ['Solo on the tightest budget', 'Bus', 'Lowest fare, but ends at Jarwal'],
    ['A couple with suitcases', `Camry, SAR ${P.camry}`, 'Door to door, no station change'],
    ['Family of 5 to 7', `Staria or Starex, SAR ${P.staria}`, 'One car, every bag fits'],
    ['Elders or wheelchair users', 'GMC Yukon or Staria', 'No stairs, no platforms'],
    ['Arriving in ihram', 'Any private car', 'Straight to the Haram area for Umrah'],
    ['Group of 8 or more', 'Hiace or Coaster', 'Everyone arrives together'],
];

export const FARE_TABLE = [
    ['Toyota Camry', String(veh('camry').maxPassengers), String(P.camry), String(usd(P.camry))],
    ['Hyundai Staria or Starex', String(veh('staria').maxPassengers), String(P.staria), String(usd(P.staria))],
    ['Toyota Hiace', String(veh('hiace').maxPassengers), String(P.hiace), String(usd(P.hiace))],
    ['GMC Yukon', String(veh('gmc').maxPassengers), String(P.gmc), String(usd(P.gmc))],
    ['Toyota Coaster', veh('coaster').seats, String(P.coaster), String(usd(P.coaster))],
];

export const CARS = [
    { title: 'Toyota Camry: Couples and Small Families', href: '/fleet/toyota-camry', text: `Seats ${veh('camry').maxPassengers} with ${veh('camry').maxBags} large suitcases in the boot. It suits a couple, or up to four adults travelling light. SAR ${P.camry}.` },
    { title: 'Hyundai Staria and Starex: Families of 5 to 7', href: '/fleet/hyundai-staria', text: `Both seat 7 with room for ${veh('staria').maxBags} to ${veh('starex').maxBags} suitcases. A family of 3 adults and 2 or 3 children belongs here, not in a sedan. The Staria has a high roof and sliding doors, so elders climb in easily. SAR ${P.staria}.` },
    { title: 'GMC Yukon: Elders and VIP Comfort', href: '/services/vip-transport', text: `Seats 7 with leather seats, strong air conditioning and a smooth ride. A good pick after a long flight from London, Houston or Toronto. SAR ${P.gmc}.` },
    { title: 'Toyota Hiace: Two Families, Up to 11 Passengers', href: '/fleet/toyota-hiace', text: `The Hiace takes ${veh('hiace').maxPassengers} people and a full load of bags. Reddit users who priced vans for 9 passengers found SAR 300 to be the going rate; our fixed fare is SAR ${P.hiace}.` },
    { title: 'Toyota Coaster: Umrah Groups of 17 to 21', href: '/fleet/toyota-coaster', text: `For mosque groups and travel agents. One vehicle, one schedule, one fare of SAR ${P.coaster} from arrivals to your group hotel.` },
];

export const TERMINALS = [
    ['Terminal 1', 'Saudia, most international airlines, flights from Pakistan, India, UK, US', 'Outside arrivals, at the big aquarium meeting point'],
    ['North Terminal', 'Some foreign and low cost airlines', 'Outside arrivals, near the green taxi line'],
    ['Hajj and Umrah Terminal', 'Umrah and Hajj charter flights', 'Outside arrivals, past the Quran sculpture, after Nusuk checks'],
];

export const T1_WALK = [
    'Collect your bags and pass customs.',
    'Walk out of arrivals. You will see a huge fish aquarium in the middle of the hall, with Al Baik on one side and Subway, Zain and STC kiosks nearby.',
    'Wait at the aquarium. Your driver calls you on WhatsApp and walks to you.',
    'He takes your trolley down the lifts to the ground floor, where cars and buses wait.',
];

export const DROP_AREAS = [
    ['Ibrahim Al Khalil Road', 'Clock Tower hotels, Swissotel, Pullman Zamzam area'],
    ['Ajyad and Jabal Omar', 'Jabal Omar Hyatt Regency and the Jabal Omar towers'],
    ['Misfalah', 'Mid range hotels about 1 km from the Haram'],
    ['Jarwal and Al Shubaikah', 'West side hotels near the bus station'],
    ['Aziziyah and Kudai', 'Budget and long stay hotels, shuttle to the Haram'],
    ['Al Jamiah and Al Awali', 'Family apartments further out'],
];

export const NIGHT_ARRIVAL = [
    ['2:30 am', 'Flight lands at Terminal 1, you message us "landed"'],
    ['2:30 to 3:30 am', 'Immigration and bags, the driver tracks your progress'],
    ['3:30 am', 'You meet the driver at the aquarium and walk to the car'],
    ['3:40 am', 'The car leaves on Highway 40'],
    ['About 4:45 am', 'Drop at your hotel near the Haram, in time to rest before Fajr'],
];

export const ARABIC = [
    ['Funduq', 'فندق', 'Hotel'],
    ['Al Haram', 'الحرم', 'The Grand Mosque area'],
    ['Kam al ujrah?', 'كم الأجرة؟', 'How much is the fare?'],
    ['Shanta', 'شنطة', 'Bag'],
    ['Wagif hina', 'وقف هنا', 'Stop here'],
    ['Matar', 'مطار', 'Airport'],
];

export const TRAIN_VS_CAR = [
    ['1 person', '40 to 70', '40 to 60', '80 to 130', `Camry, ${P.camry}`],
    ['2 people', '80 to 140', '40 to 60', '120 to 200', `Camry, ${P.camry}`],
    ['4 people', '160 to 280', '40 to 60', '200 to 340', `Camry, ${P.camry}`],
    ['6 people', '240 to 420', '80 to 120, two cars', '320 to 540', `Staria, ${P.staria}`],
];

export const BUS_NOTES = [
    'Departures are hours apart, roughly 8 a day with the first around 4 am, according to riders.',
    'The bus door has two or three steep steps and no lift, which is hard for elders and wheelchair users.',
    'Jarwal is over 1 km from hotels on Ibrahim Al Khalil Road, so plan a short taxi or a walk with your bags.',
    'Some Umrah visa holders are offered a free Nusuk shuttle. Reddit users report long waits and drops far from their hotel, so check the details first.',
];

export const COMPARE = [
    ['Price', `From SAR ${P.camry} per car, fixed`, 'About SAR 40 to 70 per seat, economy', 'About SAR 40 to 60 per seat', 'Changes with demand'],
    ['Time', '1 to 1.5 hours', 'About 54 minutes plus station transfer', 'About 1 hour 25 minutes plus wait', '1 to 1.5 hours plus wait for a car'],
    ['Pickup', 'Arrivals hall, any terminal', 'Terminal 1 only', 'Terminal 1 ground floor', 'Pickup zone outside'],
    ['Drop', 'Your hotel door', 'Al Rusaifah, about 6 km from the Haram', 'Jarwal bus station', 'Your hotel'],
    ['Luggage', 'Whatever fits the car', 'One suitcase up to 25 kg each', 'Hold luggage', 'Depends on car type'],
    ['Families and elders', 'Best fit', 'Platforms and trolleys', 'Steep bus steps', 'Large cars often scarce'],
    ['Price known before landing', 'Yes', 'Yes', 'Yes', 'No'],
];

export const TRUST_TABLE = [
    ['In business since', '2015'],
    ['Office', BUSINESS_ADDRESS_LINE],
    ['Hours', 'Office 9 am to 10 pm, WhatsApp 24/7'],
    ['Languages', 'Urdu, Arabic, English'],
    ['Drivers', DRIVERS.join(', ')],
    ['Payment', 'Cash or card after the ride'],
    ['Cancellation', 'Free'],
];

export const ARRIVAL_TIPS = [
    'Keep passports, visas and your hotel booking in your hand bag. Police check papers at the Makkah entry point.',
    'Charge your phone on the plane so the driver can reach you at arrivals.',
    'Bring sunglasses and a cap. Jeddah can reach 45°C in summer and Makkah can be hotter.',
    'Eat lightly before the drive, especially if you plan to begin Umrah soon after.',
    'Note the name and number we send you, and share them with family at home.',
];

export const OTHER_ROUTES = [
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi', text: 'Hotel to hotel, with an Abyar Ali ihram stop on the way back' },
    { label: 'Makkah hotel transfers', href: '/services/hotel-transfers', text: 'Hotel to hotel inside Makkah' },
    { label: 'Jeddah city to Makkah', href: '/services/intercity-transfer', text: 'Hotels and homes in Jeddah to your Makkah hotel' },
    { label: 'Makkah Ziyarat', href: '/services/ziyarat-tours', text: 'Jabal Al Nour, Jabal Thawr, Mina, Arafat and Muzdalifah' },
    { label: 'Taif and Badr Ziyarat', href: '/routes/makkah-to-taif-taxi', text: 'Day trips with a driver who waits' },
    { label: 'Jeddah airport to KAEC', href: '/services/airport-transfers', text: 'King Abdullah Economic City transfers' },
];

export const JM_FAQS: FaqItem[] = [
    { question: 'How much is a taxi from Jeddah Airport to Makkah?', answer: `With Ahsas Cab, SAR ${P.camry} for a Camry, SAR ${P.staria} for a Staria or Starex, SAR ${P.hiace} for a Hiace, SAR ${P.gmc} for a GMC Yukon and SAR ${P.coaster} for a Coaster. Prices are per car, paid after the ride.` },
    { question: 'How far is Jeddah Airport from Makkah?', answer: 'About 85 to 100 km by Highway 40, depending on your terminal and hotel.' },
    { question: 'How long is the drive?', answer: 'Usually 1 to 1.5 hours, up to 2 hours at prayer times, on Fridays and in Ramadan.' },
    { question: 'Is there a train from the airport to Makkah?', answer: 'Yes, from the Terminal 1 station. It takes about 54 minutes to Makkah station in Al Rusaifah, about 6 km from the Haram.' },
    { question: 'Is there a bus from King Abdulaziz Airport to Makkah?', answer: 'Yes. Northwest Bus runs from the Terminal 1 ground floor to Jarwal bus station for about SAR 40 to 60.' },
    { question: 'What is the cheapest way?', answer: 'The bus for one person. From 3 people up, one private car often costs less than train tickets plus a station taxi.' },
    { question: 'Can I go straight to the Haram in ihram?', answer: 'Yes. The driver drops you at your hotel or as close to the Haram as traffic allows, so you can begin Umrah.' },
    { question: 'Is it safe to travel from the airport to Makkah at night?', answer: 'Yes. Night roads are quieter and the trip is often under an hour. You get the driver\'s details before you land.' },
    { question: 'What if my flight is delayed?', answer: 'We track your flight and the driver waits at no extra cost.' },
    { question: 'Can a 3 adult, 2 child family fit in a sedan?', answer: `No. That is 5 passengers, and a Camry takes 4. Book a Staria for SAR ${P.staria}.` },
    { question: 'Do I pay in advance?', answer: 'No. Pay cash or card after the ride.' },
    { question: 'Can I cancel or change my booking?', answer: 'Yes, free on WhatsApp.' },
    { question: 'How early should I leave Makkah for my flight?', answer: 'About 5.5 to 6 hours before an international departure, so you reach Jeddah Airport about 4 hours ahead.' },
    { question: 'Do your drivers speak Urdu?', answer: 'Yes. Our drivers speak Urdu, Arabic and English.' },
];
