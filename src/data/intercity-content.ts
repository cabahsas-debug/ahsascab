// Content for /services/intercity-transfer (Intercity Travel Saudi Arabia).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { FARE_ROUTES, FARE_VEHICLES, type Fare, type FareVehicleId } from './home-content';

const fares = (id: string) => FARE_ROUTES.find((r) => r.id === id)!.fares;
const vehicle = (id: FareVehicleId) => FARE_VEHICLES.find((v) => v.id === id)!;

const sar = (fare: Fare) => (typeof fare === 'number' ? `SAR ${fare}` : fare);
const ON_REQUEST = 'On WhatsApp';

export const MAKKAH_MADINAH_FROM = fares('mak-mad').camry;
export const PRICE_VEHICLES: FareVehicleId[] = ['camry', 'staria', 'gmc', 'hiace'];
export const priceHeader = (id: FareVehicleId) => `${vehicle(id).name} (SAR)`;

const route = (name: string, km: string, time: string, fareId?: string) => ({
    name,
    km,
    time,
    prices: PRICE_VEHICLES.map((v) => (fareId ? sar(fares(fareId)[v]) : ON_REQUEST)),
});

export const ROUTES = [
    route('Jeddah to Makkah', '80', '1 h', 'jed-mak'),
    route('Makkah to Madinah', '450', '4.5 to 5 h', 'mak-mad'),
    route('Jeddah to Madinah', '420', '4 to 4.5 h', 'jed-mad'),
    route('Makkah to Taif', '90', '1.5 h'),
    route('Jeddah to Yanbu', '330', '3.5 h'),
    route('Madinah to AlUla', '330', '3.5 to 4 h'),
    route('Riyadh to Dammam or Al Khobar', '410 to 430', '4 to 4.5 h'),
    route('Riyadh to Buraydah (Qassim)', '330', '3.5 h'),
    route('Riyadh to Makkah', '870', '8.5 to 9 h'),
    route('Riyadh to Jeddah', '950', '9 to 10 h'),
    route('Taif to Abha', '560', '6 h'),
    route('Madinah to Tabuk', '680', '6.5 to 7 h'),
];

const maxGroup = Math.max(...FARE_VEHICLES.map((v) => v.maxPassengers));

export const HERO_FACTS = [
    'Cities we connect: Riyadh, Jeddah, Makkah, Madinah, Dammam, Al Khobar, Taif, Qassim, Hail, Yanbu, AlUla, Abha, Jizan, Tabuk and the NEOM area',
    'Cars: Toyota Camry, Hyundai Staria, GMC Yukon, Toyota Hiace and Toyota Coaster',
    'Booking: WhatsApp, open 24 hours a day',
    `Starting price: Makkah to Madinah from SAR ${MAKKAH_MADINAH_FROM}. Other routes get a fixed quote on WhatsApp`,
];

export const KEY_FACTS = [
    ['Which cities?', 'Any two cities in Saudi Arabia'],
    ['How is the price set?', 'One fixed SAR price for the whole car, agreed before pickup'],
    ['Makkah to Madinah by car', 'About 450 km, 4.5 to 5 hours, hotel to hotel'],
    ['Riyadh to Dammam by car', 'About 410 km, 4 to 4.5 hours, door to door'],
    ['Riyadh to Jeddah by car', 'About 950 km, 9 to 10 hours of driving'],
    ['Miqat stops', 'Abyar Ali from Madinah, Al Sail or Wadi Muharram from Riyadh and Taif'],
    ['Group size', `1 to ${maxGroup} passengers in one vehicle`],
    ['Who drives?', 'Licensed drivers who speak Urdu, English and Arabic'],
];

export const WHY_US = [
    {
        title: 'Door to Door Between Any Two Saudi Cities',
        paras: [
            'Buses and trains stop at stations. The SAT coach leaves from its bus terminals, the East train leaves from the Riyadh SAR station, and the Haramain train stops at Al Sulaymaniyah in Jeddah. From each one you still need a taxi, with your bags, to reach home or your hotel.',
            'We come to you instead. That can be an office tower on King Fahd Road in Olaya, a villa in Al Rawdah, a hotel on Ibrahim Al Khalil Road in Makkah, or Terminal 1 at King Abdulaziz International Airport. We drop you at the exact gate you need.',
        ],
    },
    {
        title: 'Your Route, Your Stops, Your Timing',
        paras: [
            'You choose when the car leaves. Many families leave right after Fajr to beat the heat. Business travellers often leave after Isha and sleep on the way.',
            'You can also add stops. Pray two rakaat at Masjid Quba before leaving Madinah, drop a cousin in Al Majmaah on the way to Qassim, or buy rose water at a farm in Taif. Tell us when you book and we plan the timing around it.',
        ],
    },
    {
        title: 'Comfort Built for Long Saudi Highways',
        paras: [
            'Summer days in Riyadh and the Eastern Province often pass 45°C, so every car runs strong air conditioning and carries cold water. Seats recline, and the boot is sized for real family luggage, not one small bag.',
            'Our drivers keep to the posted limits. On highways such as Riyadh to Taif, Riyadh to Qassim and Makkah to Madinah, cars may drive up to 140 km/h while buses are held to 100 km/h, according to the Saudi Gazette. That gap is one reason a car often arrives well ahead of the coach.',
        ],
    },
    {
        title: 'Licensed Drivers Who Know Every Highway',
        paras: [
            'Carrying paying passengers without a licence is illegal in Saudi Arabia. The Transport General Authority (TGA) fines unlicensed operators up to SR20,000 and can impound the vehicle, as reported by the Saudi Gazette. Every Ahsas Cab driver is licensed.',
            'Our captains know Highway 40, Highway 15 and Highway 65 by heart. They know which stations have clean washrooms, where the checkpoints sit, and which road to take when a sandstorm rolls in. They speak Urdu, English and Arabic.',
        ],
    },
];

export const RIDERS = [
    'Umrah and Ziyarah guests: Jeddah airport to Makkah, then on to Madinah, with miqat stops and bags handled for them',
    'Families living in Saudi Arabia: weekend runs from Riyadh to Al Khobar, Eid visits to relatives in Qassim, and summer trips to Taif and Abha',
    'Expats from Pakistan, India, Bangladesh and Egypt: trips between Al Batha in Riyadh, Al Aziziyah in Makkah and Jeddah, without waiting for a shared car to fill',
    'Business travellers: day trips from Riyadh to Dhahran, Jubail and Buraydah for site visits and meetings',
    'Tourists on an eVisa: AlUla, Al Soudah in Abha, Al Balad in Jeddah and the Taif rose farms',
    'People moving cities: a Hiace for the family and the bags on moving day, with one booking',
];

export const STEPS = [
    {
        title: 'Share Your Route and Comfort Needs',
        text: 'Send us your pickup point, drop off point, date and time on WhatsApp. Add the number of passengers, the number of large bags, and any stops you want, such as a miqat or a meal break. If you are coming off a flight, send the flight number too.',
    },
    {
        title: 'Get a Fixed Quote With Nothing Hidden',
        text: 'We reply with one price in SAR for the whole car, not per seat. Fuel and the driver are included. The price you accept is the price you pay, even if the road is slow.',
    },
    {
        title: 'Meet Your Driver at Your Door',
        text: "We send your captain's name, phone number and car plate on WhatsApp the evening before. The driver calls you about 15 minutes before pickup and helps load the bags.",
    },
    {
        title: 'Enjoy the Ride With Planned Rest Stops',
        text: 'Sit back, sleep or work. On trips over three hours we stop at a highway station for prayer, the washroom and food. Ask for an extra stop any time; the driver will pull over at the next safe place.',
    },
];

export const PICKUP_TABLE = [
    ['Riyadh', 'الرياض', 'Olaya, Al Malqa, Al Nakheel, Al Batha, Al Rawdah', 'Kingdom Centre, KAFD, King Khalid International Airport'],
    ['Jeddah', 'جدة', 'Al Rawdah, Al Hamra, Obhur, Al Balad, Al Safa', 'Tahlia Street, the Corniche, King Abdulaziz International Airport'],
    ['Makkah', 'مكة المكرمة', 'Ajyad, Al Aziziyah, Kudai, Al Shisha, Al Awali', 'Clock Tower, Ibrahim Al Khalil Road, Haramain station in Al Rusaifah'],
    ['Madinah', 'المدينة المنورة', 'Markaziyah, Quba, Al Aziziyah, Al Iskan', 'Masjid an Nabawi, Masjid Quba, Prince Mohammad bin Abdulaziz Airport'],
    ['Dammam and Al Khobar', 'الدمام والخبر', 'Al Faisaliyah, Al Shati, Al Rakah, Al Ulaya', 'Khobar Corniche, Dhahran, King Fahd International Airport'],
    ['Taif', 'الطائف', 'Al Shafa, Al Hada, Shihar, city centre', 'Al Rudaf Park, Taif rose farms, Taif airport'],
    ['Qassim', 'القصيم', 'Buraydah, Unaizah, Ar Rass', 'Buraydah date market, Qassim airport'],
];

export const REGIONS = [
    {
        title: 'From Riyadh: Dammam, Al Khobar, Jeddah, Qassim and Hail',
        paras: [
            'Riyadh to the Eastern Province is a busy run. We pick up in Olaya, Al Malqa or near King Khalid International Airport and take Highway 40 east to Dammam, Dhahran or the Al Khobar Corniche. Heading north, Highway 65 runs through Al Majmaah to Buraydah and on to Hail.',
            'The long run west to Jeddah is about 950 km. Most families leave before sunrise and stop once at Al Quwayiyah or Zalim for a full meal.',
        ],
    },
    {
        title: 'From Jeddah and Makkah: Madinah, Taif, Yanbu and AlUla',
        paras: [
            'We collect from Tahlia Street, the Corniche, Al Balad or any Makkah hotel from Ajyad to Al Aziziyah. The road to Madinah is Highway 15 inland or Highway 5 along the coast, which also leads to Yanbu.',
            'For AlUla, most guests go via Madinah. Allow a full day and see Hegra the next morning.',
        ],
    },
    {
        title: 'South and Mountain Routes: Taif, Abha, Khamis Mushait and Jizan',
        paras: [
            'The climb to Taif from Makkah goes up the Al Hada road with its tight bends and baboons at the lookouts. Further south, the road to Abha and Khamis Mushait runs along the Sarawat mountains. From Abha, Jizan on the Red Sea coast is about three hours away. No passenger train serves any of these cities, so a car is the simplest way in.',
        ],
    },
    {
        title: 'North Routes: Tabuk, NEOM and AlUla',
        paras: [
            'Tabuk sits about 680 km north of Madinah. From Tabuk the road continues to the NEOM area and the Red Sea coast. We share the exact pickup time a day ahead, and some project gates need a visitor pass, so tell us your drop point when you book.',
        ],
    },
];

export const ROAD_WORDS = [
    ['Miqat (ميقات)', 'The point where pilgrims enter Ihram'],
    ['Abyar Ali (أبيار علي)', 'The miqat on the Madinah side'],
    ['Al Sail (السيل)', 'The miqat on the Riyadh and Taif side'],
    ['Kabtin (كابتن)', 'What Saudis call the driver: captain'],
    ['Mahattah (محطة)', 'Highway fuel and rest station'],
    ['Iqama (إقامة)', 'Residence ID card for people living in Saudi Arabia'],
];

export const MODES = [
    ['Private car', 'Any two cities', 'Yes', 'As many as the car holds', 'Families, groups, pilgrims, cities with no train'],
    ['Train (SAR and Haramain)', 'Three lines only', 'No, station to station', 'Limited per ticket', 'Solo travellers near a station'],
    ['Coach (SAPTCO and SAT)', 'Most large cities', 'No, terminal to terminal', 'One or two bags', 'Lowest fare per seat'],
    ['Domestic flight', 'Cities with airports', 'No, plus airport time', 'Paid by weight', 'Riyadh to Jeddah, Riyadh to Abha'],
];

export const FAMILY_EXAMPLE = [
    ['Hotel to station', 'Taxi to Al Rusaifah station, about 20 minutes', 'Car waits at the hotel door'],
    ['Before departure', 'Arrive 30 to 45 minutes early, load bags', 'None'],
    ['Main trip', 'About 2 hours 15 minutes', 'About 4.5 to 5 hours with a miqat or meal stop'],
    ['Station to hotel', 'Taxi or two in Madinah, about 20 minutes', 'Dropped at the hotel lobby'],
    ['Bag handling', 'Four times', 'Twice'],
    ['Total', 'About 3.5 to 4 hours, two taxis, five tickets', 'About 4.5 to 5 hours, one fixed fare'],
];

const camry = vehicle('camry');
const staria = vehicle('staria');
const gmc = vehicle('gmc');
const hiace = vehicle('hiace');
const coaster = vehicle('coaster');

export const FLEET_TABLE = [
    ['Toyota Camry', `Up to ${camry.maxPassengers}`, String(camry.maxBags), '2', 'Couples, solo business trips'],
    ['Hyundai Staria', `Up to ${staria.maxPassengers}`, String(staria.maxBags), '6', 'Families with luggage'],
    ['GMC Yukon', `Up to ${gmc.maxPassengers}`, String(gmc.maxBags), '6', 'VIP guests, company leaders'],
    ['Toyota Hiace', `Up to ${hiace.maxPassengers}`, String(hiace.maxBags), '12', 'Large families, Umrah groups'],
    ['Toyota Coaster', coaster.seats, String(coaster.maxBags), '25', 'Work crews, school and tour groups'],
];

export const FLEET_CARDS = [
    { title: `Sedan: Toyota Camry for Up to ${camry.maxPassengers} Travellers`, href: '/fleet/toyota-camry', text: 'The Camry is the quiet, low cost choice for small groups. It suits a business day trip from Riyadh to Al Khobar or a couple heading from Jeddah to Taif.' },
    { title: `Family Van: Hyundai Staria for up to ${staria.maxPassengers}`, href: '/fleet/hyundai-staria', text: 'Families who travel between cities with us book the Staria more than any other vehicle. Its sliding doors make it easy for grandparents and small children, and the rear seats fold for extra bags.' },
    { title: 'Luxury SUV: GMC Yukon for VIP and Business Trips', href: '/services/vip-transport', text: 'The Yukon gives more legroom and a higher ride for long desert roads. Companies book it to move guests from King Khalid International Airport to meetings in Dammam or Jubail.' },
    { title: 'Group Van and Minibus: Toyota Hiace and Coaster', href: '/fleet/toyota-coaster', text: 'One Hiace or Coaster keeps a whole group together with one driver and one price. Umrah groups use it from Jeddah airport to Makkah, and project crews use it for weekly runs between cities.' },
];

export const BOOKING_RULES = [
    ['Payment', 'No deposit. You pay on the day, in cash or by card'],
    ['Cancellation and changes', 'Free. Message us as early as you can'],
    ['Waiting at pickup', 'Your driver waits; the car never leaves without you'],
    ['Flight delays', 'We track your flight and move the pickup time at no extra cost'],
    ['Stops', 'Prayer and rest stops are free'],
];

export const SERVICES = [
    { text: 'Makkah and Madinah hotel transfers with real drop points and walking times', href: '/services/hotel-transfers' },
    { text: 'Ramadan transport with prayer timed pickups', href: '/services/ramadan-transport' },
    { text: 'All our taxi services in Makkah', href: '/' },
    { text: 'VIP transport with licensed chauffeurs for executives and families', href: '/services/vip-transport' },
    { text: 'Jeddah airport transfers to Makkah, Madinah and city hotels', href: '/services/airport-transfers' },
    { text: 'Makkah to Madinah car service with the Abyar Ali miqat stop', href: '/routes/makkah-to-madinah-taxi' },
    { text: 'Ziyarat tours in Makkah and Madinah', href: '/services/ziyarat-tours' },
    { text: 'Hourly hire with a driver for shopping, meetings and family visits', href: '/routes/hourly-rental-makkah-madinah' },
    { text: 'Group and staff transport with Hiace and Coaster', href: '/fleet/toyota-coaster' },
];

export const INTERCITY_FAQS: FaqItem[] = [
    { question: 'How much does a private car between Saudi cities cost?', answer: `It depends on the route, the car size and the date. A Camry from Makkah to Madinah starts at SAR ${MAKKAH_MADINAH_FROM}; for other routes such as Riyadh to Dammam, send your route on WhatsApp for a fixed quote. The quote covers the whole car, and it stays fixed once you confirm.` },
    { question: 'How long is Riyadh to Jeddah by road?', answer: 'About 950 km, or 9 to 10 hours of driving. With prayer and meal stops, plan for 11 to 12 hours, or split the trip with a night in Taif.' },
    { question: 'How do I get from Jeddah to Madinah?', answer: 'You have four choices: the Haramain train, a SAPTCO or SAT coach, a flight, or a private car. From the airport station, the train reaches Madinah in about 1 hour 45 minutes, per the Pilgrim Experience Program. By car it takes 4 to 4.5 hours, but you go from your door to your hotel with all your bags.' },
    { question: 'What is public transport like between Saudi cities?', answer: 'There are three train lines, a national coach network, and domestic flights between the main airports. Cities off the rail map, such as Taif, Abha, AlUla and Tabuk, are easiest to reach by car.' },
    { question: 'Can tourists travel between Saudi cities?', answer: 'Yes. Tourist eVisas have been on offer since September 2019, and visitors move freely between cities. Non Muslims may not enter Makkah, as Discover Saudi notes, so we route trips like Jeddah to Taif around the city.' },
    { question: 'Can I perform Umrah on a tourist or visit visa?', answer: 'Yes. Since October 2025, holders of any visa type can perform Umrah, according to the Express Tribune citing the Ministry of Hajj and Umrah. Book your Nusuk permit first, then book your car.' },
    { question: 'How many bags and Zamzam cartons can I bring?', answer: `A Camry takes ${camry.maxBags} large suitcases. A Staria takes ${staria.maxBags} and a GMC ${gmc.maxBags}, and a Hiace takes about ${hiace.maxBags}. Share your bag count and we will match the car.` },
    { question: 'Can a group of 10 or more travel together?', answer: 'Yes. A Hiace or Coaster carries the whole group and the luggage, with one driver and one price.' },
    { question: 'Do you offer return trips?', answer: 'Yes. Book both ways at once and we hold the same car for your return.' },
    { question: 'Do you drive at night?', answer: 'Yes, 24 hours a day. In summer, night and early morning trips are cooler and the roads are quieter.' },
];
