// Help centre posts (/help). These pages carry no structured data by request.
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_PHONE } from '@/lib/contact';
import { FARE_ROUTES, type Fare, type FareVehicleId } from './home-content';

const num = (f: Fare) => (typeof f === 'number' ? f : 0);
const fare = (id: string, v: FareVehicleId) => num(FARE_ROUTES.find((r) => r.id === id)!.fares[v]);

export const HELP_PATHS = {
    flightDelayed: '/help/flight-delayed-jeddah-airport',
    cantFindDriver: '/help/cant-find-driver-jeddah-airport',
    noSaudiSim: '/help/no-saudi-sim-jeddah-airport',
    overcharging: '/help/taxi-overcharging-jeddah-airport',
    luggage: '/help/too-much-luggage-umrah-taxi',
    haramRoads: '/help/haram-road-closures-makkah-hotel-pickup',
    nusuk: '/help/nusuk-transport-booking-problem',
    lateFlight: '/help/late-for-flight-makkah-jeddah-airport',
    groupFlights: '/help/group-different-flights-umrah-pickup',
    cancelChange: '/help/cancel-change-umrah-taxi-booking',
} as const;

export const HELP_POSTS = [
    {
        href: HELP_PATHS.flightDelayed,
        title: 'Flight Delayed at Jeddah Airport? What Happens to Your Umrah Taxi',
        summary: 'Your pickup moves with the real landing time, the fare stays the same and you pay after the ride.',
    },
    {
        href: HELP_PATHS.cantFindDriver,
        title: 'Can’t Find Your Driver at Jeddah Airport? Do This',
        summary: 'Stay at the arrivals exit, use the free airport WiFi and send a photo. Your driver comes to you.',
    },
    {
        href: HELP_PATHS.noSaudiSim,
        title: 'No Saudi SIM? How to Contact Your Driver at Jeddah Airport',
        summary: 'Use the free airport WiFi and WhatsApp messages, not calls, or buy a visitor SIM in the arrivals hall.',
    },
    {
        href: HELP_PATHS.overcharging,
        title: 'Taxi Overcharging at Jeddah Airport? How to Pay a Fair Fare',
        summary: 'Fair fares to Makkah, the TGA meter rule, warning signs at the exit and how to report on 19929.',
    },
    {
        href: HELP_PATHS.luggage,
        title: 'Too Much Luggage for Your Umrah Taxi? How to Fit Bags and Zamzam',
        summary: 'What fits each car, how to count your bags, Jeddah Airport bag rules and Zamzam limits.',
    },
    {
        href: HELP_PATHS.haramRoads,
        title: 'Roads Closed Near the Haram? How Hotel Pickups Work in Makkah',
        summary: 'When roads close at prayer times, where cars can stop in each area and when to book your pickup.',
    },
    {
        href: HELP_PATHS.nusuk,
        title: 'Nusuk Transport Booking Problem? How to Fix It Before You Fly',
        summary: 'The no booking, no visa rule, which transport legs to book, and how to fix the common errors.',
    },
    {
        href: HELP_PATHS.lateFlight,
        title: 'Late for Your Flight From Makkah? How to Reach Jeddah Airport in Time',
        summary: 'How much time you really need, when to leave your hotel, and what to do if you are running late now.',
    },
    {
        href: HELP_PATHS.groupFlights,
        title: 'Group Arriving on Different Flights? How to Plan One Umrah Pickup',
        summary: 'When to book one van or separate cars, real costs, and where the first group can wait.',
    },
    {
        href: HELP_PATHS.cancelChange,
        title: 'Plans Changed? How to Cancel or Change Your Umrah Taxi Booking',
        summary: 'Change or cancel with one WhatsApp message. No deposit, no cancellation charge, pay after the ride.',
    },
];

/** Shared airport fare table rows: car, passengers, then the fare for each route id. */
const CARS: [string, string, FareVehicleId][] = [
    ['Toyota Camry', 'Up to 4', 'camry'],
    ['Hyundai Staria or H1 Starex', 'Up to 7', 'staria'],
    ['GMC Yukon', 'Up to 7', 'gmc'],
    ['Toyota Hiace', 'Up to 11', 'hiace'],
    ['Toyota Coaster', '17 to 21', 'coaster'],
];
const CAR_LINKS: Record<FareVehicleId, string> = {
    camry: '/fleet/toyota-camry',
    staria: '/fleet/hyundai-staria',
    starex: '/fleet/hyundai-starex',
    gmc: '/services/vip-transport',
    hiace: '/fleet/toyota-hiace',
    coaster: '/fleet/toyota-coaster',
};
export const airportFares = (routeA: string, routeB: string) => fareRows([routeA, routeB]);
/** Fare rows per car for any list of route ids, from the homepage rate list. */
export const fareRows = (routes: string[], withTotal = false) =>
    CARS.map(([car, pax, v]) => {
        const cells = [pax, ...routes.map((r) => `SAR ${fare(r, v)}`)];
        if (withTotal) cells.push(`SAR ${routes.reduce((sum, r) => sum + fare(r, v), 0).toLocaleString('en-US')}`);
        return { car, href: CAR_LINKS[v], cells };
    });
export const rateFare = fare;

export const FREE_WAITING = 'free waiting at the airport while you clear immigration and collect your bags';

/* ---------- Flight delayed ---------- */

export const DELAY_QUICK = [
    ['Flight delayed before you board', 'Send the new time on WhatsApp', 'Move your pickup to the new landing time'],
    ['Delay announced after you board', 'Nothing, if we have your flight number', 'Follow the flight and adjust the pickup'],
    ['You land very late at night', 'Turn on airport WiFi and open WhatsApp', 'Driver calls you after landing'],
    ['Immigration or bags take long', 'Message “still inside”', 'Driver waits at arrivals'],
    ['Flight cancelled or rebooked', 'Send the new flight number', 'Rebook the ride, no cancellation charge'],
];

export const DELAY_LENGTH = [
    ['Under 1 hour', 'Nothing, if we have your flight number', 'Pickup moves with the landing time'],
    ['1 to 3 hours', 'One WhatsApp line with the new landing time', 'Pickup moves; fare stays the same'],
    ['Overnight or next day', 'The new date and flight number', 'We rebook the ride for the new day'],
    ['Missed connection', 'The new flight number, as soon as you have it', 'We switch the pickup to the new flight'],
    ['Diverted to another airport', 'The airport you landed at', 'We quote a ride from there at our fixed fares'],
];

export const BEFORE_YOU_FLY = [
    'Send your flight number, not just the time. A flight number lets your driver check the real landing time. A time alone goes out of date the moment the flight is late.',
    `Save our WhatsApp number in your phone: ${BUSINESS_PHONE.display}. Save your driver’s name and number too once we send them.`,
    'Download offline maps and your hotel address. If your phone has no signal at landing, you still have the hotel name to show.',
    'Tell us if you are a group on more than one flight. We plan the pickup around the last flight to land.',
];

export const WHEN_ANNOUNCED = [
    'At the departure airport: send the new departure or landing time on WhatsApp. One line is enough: “SV 0000 now lands 01:30.”',
    'During a connection: if you miss your connecting flight and get a new one, send the new flight number as soon as you have it. This is the one message that matters most, because the old flight number now shows the wrong plane.',
    'Already on board: do nothing. If we have your flight number, the delay shows on the flight tracker and your pickup moves with it.',
];

export const AFTER_LANDING = [
    'Connect to the airport WiFi, or turn on roaming, and open WhatsApp.',
    'Your driver calls you after landing. If you miss the call, reply on WhatsApp with where you are: “at immigration”, “at bags” or “walking out”.',
    'Walk out through the arrivals exit and look for your driver at the meeting point he shares.',
    'Check the driver’s name against the one we sent before you load your bags.',
];

export const DELAY_MESSAGE = 'Flight (number) delayed. New landing time (time) at Jeddah. (number) people, (number) suitcases. Going to (your hotel), Makkah.';

export const TERMINALS = [
    ['Terminal 1', 'Saudia and most full service international airlines'],
    ['Terminal 4', 'Low cost airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air, and flights moved from the old North Terminal since 17 October 2026'],
    ['Hajj and Umrah Terminal', 'Many Umrah charter and seasonal flights, and flights moved from the old North Terminal'],
];

export const DELAY_FARES = airportFares('jed-mak', 'jed-mad');

export const DELAY_FAQS: FaqItem[] = [
    { question: 'Will my taxi wait if my flight to Jeddah is delayed?', answer: 'Yes. If you booked with Ahsas Cab and gave your flight number, your pickup moves to the real landing time. Your driver calls you after you land.' },
    { question: 'Do I pay extra if my flight lands late at night?', answer: 'No. Our fares are fixed per car and do not change for night arrivals or delays.' },
    { question: 'What should I do if I miss my connecting flight?', answer: 'Send the new flight number on WhatsApp as soon as you have it. We move your pickup to the new flight.' },
    { question: 'What if my phone has no Saudi SIM?', answer: 'Use the airport WiFi or roaming to open WhatsApp. Your driver’s name and number reach you before you fly, so you can also show them to staff at the arrivals exit.' },
    { question: 'Can I cancel if my flight is cancelled?', answer: 'Yes, at no charge. We take no deposit, so there is nothing to refund.' },
    { question: 'Can the driver take me straight to the Haram for Umrah?', answer: 'Yes. Tell your driver. He drops you as near the Haram as the roads allow and helps take your luggage to your hotel.' },
    { question: 'What if my flight home from Jeddah is delayed?', answer: 'Message us the new departure time before your pickup and we move the ride from your Makkah hotel. The fare stays the same.' },
    { question: 'Do I need my visa on the road to Makkah at night?', answer: 'Yes. A police checkpoint before Makkah checks entry permits at all hours. Keep your passport and Umrah visa or Nusuk card in your hand bag.' },
    { question: 'What if my flight lands in Madinah instead of Jeddah?', answer: 'Tell us where you landed. We can take you from Madinah Airport to your hotel or on to Makkah at our fixed fares, and you pay nothing for the Jeddah ride.' },
];

export const DELAY_RELATED = [
    { label: 'Can’t find your driver at the airport?', href: HELP_PATHS.cantFindDriver },
    { label: 'Contact your driver without a Saudi SIM', href: HELP_PATHS.noSaudiSim },
    { label: 'Avoid taxi overcharging at Jeddah Airport', href: HELP_PATHS.overcharging },
    { label: 'Group arriving on different flights', href: HELP_PATHS.groupFlights },
    { label: 'Late for your flight from Makkah', href: HELP_PATHS.lateFlight },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
    { label: 'Track your booking', href: '/track-booking' },
    { label: 'Terms of use', href: '/terms' },
];

/* ---------- Can't find your driver ---------- */

export const FIND_QUICK = [
    ['No mobile signal', 'Use the free Jeddah Airport WiFi and WhatsApp your driver'],
    ['You do not know where you are', 'Send a photo of the nearest sign or landmark'],
    ['Driver at a different terminal', 'Send your flight number; we confirm the terminal'],
    ['Too many people at the exit', 'Stand still at one spot and send it; he comes to you'],
    ['Someone offers you a ride', 'Say no, and check the driver’s name we sent you'],
    ['Still no contact after 15 minutes', `Call or WhatsApp ${BUSINESS_PHONE.display}`],
];

export const FIFTEEN_MINUTES = [
    ['Minute 0', 'Stop just outside the arrivals exit. Stay there.'],
    ['Minute 1', 'Connect to WiFi and send “Out of arrivals” with a photo of the nearest sign'],
    ['Minute 2 to 5', 'Answer your driver’s call or WhatsApp, and describe what you can see'],
    ['Minute 5 to 10', 'Share your live location on WhatsApp, and call his number if he has not reached you'],
    ['Minute 10 to 15', 'Call or WhatsApp us; our team reaches your driver and tells you where he is'],
    ['Any time', 'Say no to anyone who offers you a ride'],
];

export const FIND_BEFORE_LANDING = [
    `Save two numbers in your phone: your driver’s number, which we send before you fly, and our WhatsApp ${BUSINESS_PHONE.display}.`,
    'Write down your driver’s name and car. If your phone dies, you can still show the name to airport staff.',
    'Tell us your flight number. It tells us your terminal, so your driver waits at the right exit.',
    'Choose one person to stay on the phone if you travel as a family or group. Two people calling at once often means the driver reaches neither.',
];

export const FIND_AFTER_LANDING = [
    'Turn off flight mode. If you have no Saudi SIM or roaming, connect to the airport WiFi, which King Abdulaziz International Airport offers free in its terminals.',
    'Send one WhatsApp message: “Landed. At immigration.” Your driver now knows you are inside.',
    'Your driver calls you after you land. Answer, or reply on WhatsApp if the hall is too loud to talk.',
];

export const AT_THE_EXIT = [
    'Stop just outside the exit doors. This is where most drivers and family members wait. Do not walk out to the road or the car park.',
    'Send your exact spot. A photo of the nearest sign, door number or shop name works best. At Terminal 1, the large aquarium in the arrivals area is a landmark every driver knows.',
    'Stay in one place. If you keep moving, he keeps missing you. He comes to you.',
    'Match the name. Before you hand over a bag, check that his name matches the one we sent.',
];

export const STILL_CANT = [
    'After 10 minutes: call your driver directly. If he does not answer, he is usually driving round from the car park or the holding area.',
    'After 15 minutes: call or WhatsApp us. Our team reaches the driver and tells you exactly where he is.',
    'Never go off with a stranger who says he is “from your company.” A real Ahsas Cab driver knows your name, your hotel and your number of passengers.',
];

export const WHY_MISSED = [
    {
        title: '1. You Landed at a Different Terminal',
        text: 'Jeddah Airport has three arrival points for Umrah flights: Terminal 1, Terminal 4 and the Hajj and Umrah Terminal. Since 17 October 2026, flights that used the old North Terminal moved to Terminal 4 and the Hajj and Umrah Terminal. Old booking emails and some apps may still say “North Terminal.” Always send us your flight number, not the terminal written on an old ticket.',
    },
    {
        title: '2. You Came Out of a Different Exit',
        text: 'Terminal 1 is a large building on several levels, with arrivals on the lower floors. App ride guides send passengers from baggage claim towards the aquarium and then down the escalators to the taxi door, while private drivers and families often wait near the main arrivals exit. If you followed the taxi signs, you may be one floor away from your driver. Send a photo and he finds you.',
    },
    {
        title: '3. No Signal, No WiFi, Flat Battery',
        text: 'This causes many missed pickups. Charge your phone on the plane, connect to the airport WiFi before you leave the baggage hall, and keep a paper note with your driver’s name, his number and your hotel. If WiFi does not work for you, the arrivals hall at Terminal 1 has counters selling Saudi SIM cards and currency exchange. Buying a SIM takes a few minutes with your passport, and it solves the problem for your whole stay.',
    },
    {
        title: '4. The Crowd at the Exit',
        text: 'In Ramadan and on busy nights, the arrivals area fills with families, hotel staff and agents from Umrah companies meeting groups. On the busiest days, name boards are sometimes not allowed in the crowd, and drivers wait just outside or in the car park. That is why our drivers call you instead of relying on a sign.',
    },
    {
        title: '5. Someone Else Reaches You First',
        text: 'Men offering “special prices” to Makkah approach pilgrims near the exits. Some say they were sent by your company. Licensed drivers in Jeddah have long complained about unlicensed drivers who wait for flights and offer rides, and if something goes wrong, there is no way to trace them. Check the name before you go anywhere.',
    },
    {
        title: '6. Your Group Split Up',
        text: 'One person waits for a late bag while the rest walk out. The driver meets half the group and waits for the other half without knowing they are still inside. Keep the group together until everyone has their bags, and let the one person on the phone tell the driver when all of you are out.',
    },
];

export const PICKUP_PLACES = [
    ['Jeddah Airport, Terminal 1', 'Near the arrivals exit, or he walks in to meet you', 'Flight number, then a photo at the exit'],
    ['Jeddah Airport, Terminal 4 or Hajj and Umrah Terminal', 'Outside the arrivals exit', 'Flight number, then a photo at the exit'],
    ['Madinah Airport', 'Just outside arrivals', 'Flight number'],
    ['Makkah hotel near the Haram', 'Vehicle entrance or nearest open street', 'Hotel name, tower and door'],
    ['Makkah hotel in Aziziyah, Kudai or Al Shisha', 'Main door', 'Hotel name'],
    ['Haramain station', 'Drop off area outside the main exit', 'Train number and coach'],
];

export const REAL_DRIVER = [
    'His name matches the name we sent you on WhatsApp.',
    'He knows your details: your name, your hotel and how many of you are travelling.',
    'The car matches the type you booked, such as a Camry, Staria or Hiace.',
];

export const EXIT_MESSAGE = 'Out of arrivals at Terminal (number), (Jeddah or Madinah). Standing at (sign, door or shop name). (Number) people, (number) bags. Photo attached.';

export const FIND_FARES = airportFares('jed-mak', 'madair-mad');

export const FIND_FAQS: FaqItem[] = [
    { question: 'Where does my Ahsas Cab driver meet me at Jeddah Airport?', answer: 'Near the arrivals exit of your terminal. He calls you after you land and guides you to the meeting spot, so you do not need to search for a sign.' },
    { question: 'What if I have no Saudi SIM?', answer: 'Jeddah Airport has free WiFi. Connect before you leave the baggage hall and use WhatsApp to call or message your driver.' },
    { question: 'What if my phone battery dies?', answer: `Stay at the arrivals exit. Ask any airport staff member or another pilgrim to call your driver’s number from your paper note, or our line ${BUSINESS_PHONE.display}.` },
    { question: 'Someone says he is my driver but his name is different. What do I do?', answer: 'Do not go with him. Call the driver’s number we sent you, or call us. A real Ahsas Cab driver knows your name and hotel.' },
    { question: 'How long will my driver wait if he cannot find me?', answer: 'He keeps calling and waits at the airport until you are found. Waiting is free, and we never charge for cancelling.' },
    { question: 'Can the driver come inside to the arrivals hall?', answer: 'At busy times drivers may not be able to stand inside. He meets you just outside the exit doors or walks you from there to the car.' },
    { question: 'What if my driver does not show up?', answer: 'Call or WhatsApp us. We send another driver, or tell you honestly if no car can reach you soon. You pay nothing, because we take no deposit.' },
    { question: 'Can I buy a SIM card at Jeddah Airport?', answer: 'Yes. The Terminal 1 arrivals hall has SIM card counters. You need your passport, and it takes a few minutes.' },
    { question: 'Should I share my live location with the driver?', answer: 'Yes. WhatsApp live location is the fastest way for him to find you in a crowd. Share it for 15 minutes from the arrivals exit.' },
];

export const FIND_RELATED = [
    { label: 'Flight delayed at Jeddah Airport?', href: HELP_PATHS.flightDelayed },
    { label: 'Contact your driver without a Saudi SIM', href: HELP_PATHS.noSaudiSim },
    { label: 'Avoid taxi overcharging at Jeddah Airport', href: HELP_PATHS.overcharging },
    { label: 'Roads closed near the Haram?', href: HELP_PATHS.haramRoads },
    { label: 'Group arriving on different flights', href: HELP_PATHS.groupFlights },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Track your booking', href: '/track-booking' },
    { label: 'Our process', href: '/our-process' },
];

/* ---------- No Saudi SIM ---------- */

export const SIM_OPTIONS = [
    ['Free airport WiFi', 'Free', '1 minute', 'Messaging your driver on landing'],
    ['Roaming on your home SIM', 'Set by your home operator, often high', 'None', 'Short trips, if your plan includes Saudi Arabia'],
    ['Travel eSIM, bought at home', 'Varies by provider', 'Before you fly', 'Data from the moment you land'],
    ['Saudi visitor SIM at the airport', 'From about SAR 35 to over SAR 400, by package', 'A few minutes, with passport and fingerprint', 'A Saudi number for your whole stay'],
    ['Borrow a phone', 'Free', '1 minute', 'When your battery dies'],
];

export const SIM_WHO = [
    ['A solo pilgrim on a short trip', 'Airport WiFi to meet your driver, then a Saudi visitor SIM if you need data in the city'],
    ['A family', 'One adult with an eSIM or Saudi SIM as the family contact; everyone else on hotel WiFi'],
    ['An elderly parent with a basic phone', 'A Saudi SIM for normal calls, and the driver’s number written on paper'],
    ['A group leader', 'A Saudi SIM, shared with us as the group contact before you fly'],
    ['Landing very late at night', 'Airport WiFi first; the SIM kiosks can wait until you need them'],
];

export const SIM_NEEDS = ['Your passport', 'Your Umrah visa details', 'A fingerprint, which the staff take for biometric registration'];

export const SIM_CHECKLIST = [
    `Save our number ${BUSINESS_PHONE.display} in your contacts, for WhatsApp and calls.`,
    'Save your driver’s name and number when we send them, and send him one “Salam” so the chat is open.',
    'Write the driver’s name, his number and your hotel name on paper, in case your phone dies.',
    'Decide your plan: airport WiFi, roaming, eSIM or a Saudi SIM on arrival.',
    'If you choose an eSIM, install it at home and test that it shows in your settings.',
    'Download offline Google Maps for Jeddah, Makkah and Madinah.',
    'Save your hotel address in Arabic and English as a photo.',
    'Charge your phone and a power bank fully before the flight.',
];

export const SIM_MESSAGE = 'Salam. Landed at Jeddah, Terminal (number). No Saudi SIM, on airport WiFi. Please message, not call. (Number) people, (number) bags.';

export const SIM_WHERE = [
    ['Jeddah Airport arrivals', 'Airport WiFi, WhatsApp text or voice note'],
    ['Madinah Airport arrivals', 'Airport WiFi or a Saudi SIM from the arrivals kiosks'],
    ['Your hotel room', 'Hotel WiFi, WhatsApp text'],
    ['Near the Haram', 'Saudi SIM or eSIM data, or a pre agreed time and gate'],
    ['On the highway to Madinah', 'Your driver is beside you; no signal needed'],
];

export const SIM_HOW_WE = [
    'Before you fly: we confirm your ride, fixed fare, driver’s name and number on WhatsApp.',
    'On landing: your driver contacts you. If you tell us you have no Saudi SIM, he messages and sends voice notes instead of calling.',
    'At the exit: send a photo of the nearest sign and he walks to you.',
    'If you cannot reach him: our team reaches him for you, on WhatsApp 24/7 or on the phone from 9 am to 10 pm.',
    'After the ride: you pay in cash or by card. No deposit, no cancellation charge.',
];

export const SIM_FARES = airportFares('jed-mak', 'madair-mad').filter((r) => r.car !== 'Toyota Coaster');

export const SIM_FAQS: FaqItem[] = [
    { question: 'Can I contact my driver at Jeddah Airport without a Saudi SIM?', answer: 'Yes. Connect to the free airport WiFi and send a WhatsApp text or voice note. Your driver replies the same way.' },
    { question: 'Do WhatsApp calls work in Saudi Arabia?', answer: 'WhatsApp messages, voice notes, photos and location sharing work. WhatsApp voice and video calls are restricted and may not connect, so use messages or a normal phone call.' },
    { question: 'Where can I buy a SIM card at Jeddah Airport?', answer: 'In the arrivals hall, just after customs. STC, Mobily and Zain have kiosks next to each other. Bring your passport and visa details; staff take a fingerprint for registration.' },
    { question: 'Is a SIM card cheaper outside the airport?', answer: 'No. Visitor SIM prices at the airport are the same as in city shops, so buying on arrival costs you nothing extra.' },
    { question: 'Will a travel eSIM change my WhatsApp number?', answer: 'No. A travel eSIM is usually data only. Your home SIM and your WhatsApp number stay the same.' },
    { question: 'What if my phone has no battery when I land?', answer: `Use the paper note with your driver’s number and ask airport staff or another pilgrim to make one short call. Or call us on ${BUSINESS_PHONE.display}.` },
    { question: 'Can I buy a SIM card at Madinah Airport?', answer: 'Yes. STC, Mobily and Zain have counters in the arrivals area at Madinah Airport, with the same passport and fingerprint registration as in Jeddah.' },
    { question: 'Do I need mobile data for the Nusuk app?', answer: 'Yes. The Nusuk app needs internet to book and show permits, such as a visit to the Rawdah. Hotel WiFi works, but a SIM or eSIM lets you use it anywhere.' },
    { question: 'Can my elderly parent use a Saudi SIM in a basic phone?', answer: 'Yes. A visitor SIM works in any unlocked phone with a SIM slot. It gives a Saudi number, so drivers and family can reach them on a normal call.' },
];

export const SIM_RELATED = [
    { label: 'Can’t find your driver at the airport?', href: HELP_PATHS.cantFindDriver },
    { label: 'Flight delayed at Jeddah Airport?', href: HELP_PATHS.flightDelayed },
    { label: 'Avoid taxi overcharging at Jeddah Airport', href: HELP_PATHS.overcharging },
    { label: 'Group arriving on different flights', href: HELP_PATHS.groupFlights },
    { label: 'Jeddah Airport to Makkah', href: '/services/jeddah-airport-transfer' },
    { label: 'Madinah Airport to hotel', href: '/services/madinah-airport-transfer' },
    { label: 'Makkah hotel to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Jeddah Airport to Madinah hotel', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Track your booking', href: '/track-booking' },
    { label: 'Our process', href: '/our-process' },
];
