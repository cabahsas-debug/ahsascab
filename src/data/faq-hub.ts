/**
 * FAQ hub content (/faq). Visible only: the page carries no FAQ structured data.
 * Fares are read from the homepage rate list, so they change with it.
 */
import { BUSINESS_PHONE } from '@/lib/contact';
import { FARE_ROUTES, type FareVehicleId } from '@/data/home-content';
import { HELP_PATHS } from '@/data/help-content';
import { EVENT_PATHS, UMRAH_1448 } from '@/data/events-content';
import { BLOG_PATHS } from '@/data/blog-guides';

export const FAQ_PATH = '/faq';
export const FAQ_UPDATED = { iso: '2026-12-27', label: '27 December 2026' };

const fare = (route: string, v: FareVehicleId) => {
    const value = FARE_ROUTES.find((r) => r.id === route)?.fares[v];
    if (typeof value !== 'number') throw new Error(`Missing fare ${route}/${v}`);
    return value;
};

/** "Camry SAR 200, Staria or Starex SAR 250, … and Coaster SAR 550" for one route. */
const allCars = (route: string) =>
    `Camry SAR ${fare(route, 'camry')}, Staria or Starex SAR ${fare(route, 'staria')}, Hiace SAR ${fare(route, 'hiace')}, GMC Yukon SAR ${fare(route, 'gmc')} and Coaster SAR ${fare(route, 'coaster')}`;

export interface HubLink {
    label: string;
    href: string;
}

export interface HubFaq {
    q: string;
    a: string;
    see?: HubLink[];
}

export interface HubTopic {
    id: string;
    title: string;
    faqs: HubFaq[];
    more?: HubLink[];
}

const L = (label: string, href: string): HubLink => ({ label, href });

export const FARE_TABLE_ROUTES: [string, string][] = [
    ['Jeddah Airport to Makkah', 'jed-mak'],
    ['Makkah to Jeddah Airport', 'mak-jed'],
    ['Makkah to or from Madinah', 'mak-mad'],
    ['Madinah Airport to hotel', 'madair-mad'],
    ['Madinah hotel to Madinah Airport', 'mad-madair'],
    ['Madinah Ziyarat', 'mad-ziyarat'],
    ['Jeddah Airport to Madinah', 'jed-mad'],
    ['Madinah to Jeddah Airport', 'mad-jed'],
];
export const FARE_TABLE_CARS: [string, FareVehicleId][] = [
    ['Camry, 4', 'camry'],
    ['Staria or Starex, 7', 'staria'],
    ['Hiace, 11', 'hiace'],
    ['GMC Yukon, 7', 'gmc'],
    ['Coaster, 17 to 21', 'coaster'],
];
export const fareTableRows = () => FARE_TABLE_ROUTES.map(([label, id]) => [label, ...FARE_TABLE_CARS.map(([, v]) => `SAR ${fare(id, v)}`)]);
export const HOURLY_FROM = fare('hourly', 'camry');
export const STATION_RIDE = fare('mak-train', 'camry');

export const QUICK_ANSWERS = [
    ['Do I pay in advance?', 'No, pay after the ride, cash or card (Q2, Q3)'],
    ['Is there a cancellation charge?', 'No (Q4)'],
    ['Per person or per car?', 'Per car, bags included (Q11, Q82)'],
    ['Jeddah Airport to Makkah?', `From SAR ${fare('jed-mak', 'camry')} in a Camry (Q12)`],
    ['Makkah to Madinah?', `From SAR ${fare('mak-mad', 'camry')} in a Camry, about 4.5 to 5 hours (Q14, Q41)`],
    ['How do I meet my driver?', 'The driver calls you after landing (Q21)'],
    ['No Saudi SIM?', 'Use airport WiFi and WhatsApp messages (Q24)'],
    ['Where is Ihram from Madinah?', 'Abyar Ali, about 14 km from Masjid an Nabawi (Q63)'],
    ['How long can I stay?', 'Up to 90 days after entry; enter within 30 days of the visa (Q71)'],
    ['Last Umrah departure this season?', `${UMRAH_1448.lastDeparture} (Q74)`],
];

export const DISTANCES = [
    ['Jeddah Airport to Masjid al Haram', 'About 85 to 100 km', 'About 1 to 1.5 hours'],
    ['Makkah to Madinah', 'About 450 km', 'About 4.5 to 5 hours'],
    ['Madinah Airport to Masjid an Nabawi', 'Around 20 km', 'A short drive'],
    ['Masjid an Nabawi to Abyar Ali Miqat', 'About 14 km', 'A short drive'],
    ['Masjid an Nabawi to Madinah train station', 'About 9 to 13 km', 'A short drive'],
    ['Makkah train station (Al Rusaifah) to the Haram', 'A few km', 'A short drive'],
];

export const HUB_TOPICS: HubTopic[] = [
    {
        id: 'booking',
        title: 'Booking and Payment',
        faqs: [
            { q: 'How do I book an Umrah taxi with Ahsas Cab?', a: `Send your route, date, time, number of people and bags on WhatsApp at ${BUSINESS_PHONE.display}. We reply in under 5 minutes with the car and the fixed fare.` },
            { q: 'Do I have to pay in advance?', a: 'No. There is no prepayment and no deposit. You pay after the ride.' },
            { q: 'How can I pay?', a: 'In cash or by card, whichever you prefer, after the ride.' },
            { q: 'Is there a cancellation charge?', a: 'No. We do not charge anything to cancel or change a booking. Just message us as early as you can.', see: [L('cancel or change your Umrah taxi', HELP_PATHS.cancelChange)] },
            { q: 'How early should I book?', a: 'As soon as your flights and hotels are fixed. In Ramadan, the winter holidays and the first weeks of a new season, book earlier because demand is high.' },
            { q: 'Can I book on the same day?', a: 'Yes, message us and we will tell you which car is free. Booking ahead is still safer in busy seasons.' },
            { q: 'Can I book all my rides at once?', a: 'Yes. Send your whole plan in one message, for example airport to Makkah, Makkah to Madinah, Ziyarat and the airport drop, and we confirm every ride and fare together.' },
            { q: 'What information do you need from me?', a: 'Your pickup and drop points, date and time, flight number for airport rides, number of people, number of bags and any wheelchair.' },
            { q: 'What are your office hours?', a: 'Our office in Al Jamiah, Makkah, is open from 9 am to 10 pm every day. WhatsApp support runs 24 hours.' },
            { q: 'Which languages do you speak?', a: 'Urdu, Arabic and English.' },
        ],
        more: [L('our process', '/our-process'), L('terms of use', '/terms')],
    },
    {
        id: 'fares',
        title: 'Fares and Prices',
        faqs: [
            { q: 'Are your fares per person or per car?', a: 'Per car. One fixed price covers everyone in the car, with their bags.' },
            { q: 'How much is a taxi from Jeddah Airport to Makkah?', a: `${allCars('jed-mak')}.`, see: [L('Jeddah Airport to Makkah', '/services/jeddah-airport-transfer')] },
            { q: 'How much is a taxi from Makkah to Jeddah Airport?', a: `${allCars('mak-jed')}.`, see: [L('Makkah hotel to Jeddah Airport', '/routes/makkah-to-jeddah-airport')] },
            { q: 'How much is a taxi from Makkah to Madinah?', a: `${allCars('mak-mad')}. The same fares apply from Madinah to Makkah.`, see: [L('Makkah to Madinah taxi', '/services/makkah-madinah-taxi')] },
            { q: 'How much is a taxi from Madinah Airport to my hotel?', a: `${allCars('madair-mad')}.`, see: [L('Madinah Airport to hotel', '/services/madinah-airport-transfer')] },
            { q: 'How much is a ride from my Madinah hotel to Madinah Airport?', a: `${allCars('mad-madair')}.` },
            { q: 'How much is Jeddah Airport to a Madinah hotel?', a: `${allCars('jed-mad')}. From Madinah back to Jeddah Airport: ${allCars('mad-jed')}.`, see: [L('Jeddah Airport to Madinah hotel', '/routes/jeddah-airport-to-madinah')] },
            { q: 'How much is Madinah Ziyarat?', a: `${allCars('mad-ziyarat')}.`, see: [L('Madinah Ziyarat', '/services/ziyarat-tours')] },
            { q: 'Do you rent cars by the hour?', a: `Yes. Hourly hire starts from SAR ${HOURLY_FROM}, useful for Makkah Ziyarat, shopping or rides to and from the Haram area.` },
            { q: 'Do your fares go up in Ramadan or at night?', a: 'Our published fares are fixed, and the fare we confirm on WhatsApp is the fare you pay after the ride. Ask us for the fare for your date when you book.' },
        ],
        more: [L('how many days in Makkah and Madinah, with every ride added up', BLOG_PATHS.daysItinerary)],
    },
    {
        id: 'jeddah-airport',
        title: 'Jeddah Airport Arrivals',
        faqs: [
            { q: 'How do I meet my driver at Jeddah Airport?', a: 'After you land, the driver calls you and agrees a meeting point at the arrivals exit of your terminal, then helps you with your bags.', see: [L('can’t find your driver at Jeddah Airport?', HELP_PATHS.cantFindDriver)] },
            { q: 'Which terminal will I land at?', a: 'Check your ticket. Terminal 1 serves Saudia and many international airlines, Terminal 4 serves low cost airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air, and the Hajj and Umrah Terminal handles many pilgrim flights in season. Tell us your terminal when you book.' },
            { q: 'What if my flight is delayed?', a: 'Send us the new time when you can, and we adjust the pickup.', see: [L('flight delayed at Jeddah Airport', HELP_PATHS.flightDelayed)] },
            { q: 'I have no Saudi SIM. How do I contact my driver?', a: 'Connect to the airport’s free WiFi and message us on WhatsApp. WhatsApp messages and voice notes work in Saudi Arabia, but WhatsApp calls are restricted.', see: [L('no Saudi SIM?', HELP_PATHS.noSaudiSim)] },
            { q: 'Can I buy a SIM card at Jeddah Airport?', a: 'Yes. STC, Mobily and Zain counters are in the arrivals hall. You need your passport and a fingerprint, and prices are similar to city shops.' },
            { q: 'How long does immigration take?', a: 'It depends on the season and how many flights land at once. In busy periods allow 30 to 90 minutes. E gates are being used to speed up Umrah entry.' },
            { q: 'How far is Makkah from Jeddah Airport?', a: 'About 85 to 100 km, about 1 to 1.5 hours by car.' },
            { q: 'Is the Haramain train better than a taxi from Jeddah Airport?', a: 'For one person with a light bag, often yes, at around SAR 40 to 70 a seat plus a station ride. For three or more people, a car is usually cheaper and goes door to door.', see: [L('train, bus or taxi from Jeddah Airport', BLOG_PATHS.trainBusTaxi)] },
            { q: 'How do I avoid being overcharged at the airport?', a: 'Book before you fly or use a licensed taxi with the meter running. If a driver refuses the meter, the trip should be free, and you can complain on 19929.', see: [L('taxi overcharging at Jeddah Airport', HELP_PATHS.overcharging)] },
            { q: 'What should I do first after landing?', a: 'Clear immigration, collect your bags, connect to WiFi or buy a SIM, then meet your driver.', see: [L('landing at Jeddah Airport for Umrah', BLOG_PATHS.landingJeddah)] },
        ],
        more: [L('Jeddah Airport to Makkah taxi', '/services/jeddah-airport-transfer'), L('airport transfers', '/services/airport-transfers')],
    },
    {
        id: 'makkah',
        title: 'Makkah Hotels and the Haram',
        faqs: [
            { q: 'Can the taxi drop me at my hotel door near the Haram?', a: 'Often, but not always. Some hotels near the Haram are inside a pedestrian zone, so the car stops at the nearest open road and the driver helps carry your luggage to the hotel.', see: [L('roads closed near the Haram', HELP_PATHS.haramRoads)] },
            { q: 'Will the driver help pilgrims in Ihram?', a: 'Yes. Our drivers drop pilgrims in Ihram as close to the Haram as the roads allow and help take their bags to the hotel.' },
            { q: 'Which hotel areas are closest to the Haram?', a: 'The Clock Tower area and Ajyad are next to the Haram, Ibrahim Al Khalil Road is a short walk, and Aziziyah and Misfalah are further out with lower prices.' },
            { q: 'How do I get from a far hotel to the Haram every day?', a: `By hotel shuttle, the Makkah Bus network, a taxi, or our hourly hire from SAR ${HOURLY_FROM}.` },
            { q: 'How much is a ride from my Makkah hotel to the Haramain station?', a: `A Camry is SAR ${STATION_RIDE}. Ask us for the fare in a bigger car.` },
            { q: 'Do you offer Makkah Ziyarat?', a: `Yes, by the hour, from SAR ${HOURLY_FROM}. A typical morning covers Jabal al Nour, Jabal Thawr, Mina, Muzdalifah and Arafat.` },
            { q: 'Can you take me to Masjid Aisha for a second Umrah?', a: 'Yes. Masjid Aisha at Taneem is the nearest place outside the Haram boundary to enter Ihram. Message us with your hotel and time for the fare.' },
            { q: 'When is the Haram least crowded?', a: 'Usually late at night and in the hours after Fajr. Ramadan, especially the last ten nights, is the busiest time of the year.' },
            { q: 'Are there free wheelchairs at Masjid al Haram?', a: 'Yes, at gates such as King Abdulaziz Gate and Ajyad Gate. Electric carts for Tawaf and Sai are paid, from about SAR 57.50, and booked on the Tanaqol app.' },
            { q: 'Can you pick me up from the Haram area after prayers?', a: 'Roads near the Haram are crowded or closed after big prayers, so we agree a pickup point on an open road nearby. Tell us your hotel and the time you need.' },
        ],
        more: [L('Ziyarat places in Makkah', '/blog/ziyarat-places-in-makkah'), L('Makkah and Madinah hotel transfers', '/services/hotel-transfers')],
    },
    {
        id: 'makkah-madinah',
        title: 'Makkah to Madinah and Other Cities',
        faqs: [
            { q: 'How long is the drive from Makkah to Madinah?', a: 'About 4.5 to 5 hours for about 450 km, from your Makkah hotel to your Madinah hotel.' },
            { q: 'Is the train or a taxi better from Makkah to Madinah?', a: 'The train is about 2 hours 20 minutes between stations, at around SAR 145 to 190 a seat. For two or more people, a car is usually cheaper and goes hotel to hotel.', see: [L('Makkah to Madinah: train, bus or taxi?', BLOG_PATHS.makkahMadinahTrain)] },
            { q: 'Is there a bus from Makkah to Madinah?', a: 'Yes. Operators such as SAPTCO and Darb Alwatan run buses from bus stations, taking about 5.5 hours or more, at around SAR 130 to 170 a seat.' },
            { q: 'Can the car stop on the way to Madinah?', a: 'Short stops for the toilet or prayer can be discussed when you book. Tell us in your booking message.' },
            { q: 'What time should I leave Makkah for Madinah?', a: 'A good plan is to leave after Fajr, around 6:00, to reach Madinah by about 10:30 to 11:00, in time for Dhuhr. Check prayer times for your date.' },
            { q: 'Do you go from Jeddah Airport straight to Madinah?', a: `Yes, from SAR ${fare('jed-mad', 'camry')} in a Camry, with a drop at your Madinah hotel door.`, see: [L('Jeddah Airport to Madinah hotel', '/routes/jeddah-airport-to-madinah')] },
            { q: 'Do you drive to other cities such as Taif or Riyadh?', a: 'We run intercity rides across Saudi Arabia. Send your route and date on WhatsApp for the fare.', see: [L('intercity transfers', '/services/intercity-transfer')] },
            { q: 'Can I go from Madinah straight to Jeddah Airport for my flight?', a: `Yes. Madinah to Jeddah Airport starts from SAR ${fare('mad-jed', 'camry')} in a Camry. The drive is about 4.5 hours, so leave early enough for it and for airport check in.` },
            { q: 'Is the Makkah to Madinah road safe at night?', a: 'It is a major highway and our drivers know it well. Some families prefer daytime travel for comfort, especially with children and elders.' },
            { q: 'How many days should I spend in each city?', a: 'A simple split is a little more time in Makkah: 4 and 3 nights for a week, 6 and 4 for 10 days, or 8 and 6 for two weeks.', see: [L('how many days in Makkah and Madinah', BLOG_PATHS.daysItinerary)] },
        ],
        more: [L('Makkah to Madinah taxi', '/services/makkah-madinah-taxi')],
    },
    {
        id: 'madinah',
        title: 'Madinah',
        faqs: [
            { q: 'How far is Madinah Airport from Masjid an Nabawi?', a: 'Prince Mohammad bin Abdulaziz Airport is around 20 km from the central area, a short drive to most hotels near the mosque.' },
            { q: 'What is the official taxi fare at Madinah Airport?', a: `Official airport taxis charge about SAR 75 for up to 5 people and SAR 90 for up to 7. Our fixed fare is SAR ${fare('madair-mad', 'camry')} in a Camry, booked before you land with help for your bags.` },
            { q: 'Which places are included in Madinah Ziyarat?', a: 'A typical Ziyarat covers Masjid Quba, Mount Uhud and the Martyrs of Uhud, and Masjid al Qiblatain, among other sites. Tell us what you want to see when you book.' },
            { q: 'How long does Madinah Ziyarat take?', a: 'Usually a few hours in the morning. Mornings are cooler and calmer.' },
            { q: 'How far is the Madinah train station from Masjid an Nabawi?', a: 'About 9 to 13 km. The station is in Al Hadra, so you need a taxi or bus to your hotel.' },
            { q: 'Do I need a permit for the Rawdah?', a: 'Yes. The Rawdah in Masjid an Nabawi needs its own Nusuk permit, separate from your Umrah permit. Book early, because slots can fill weeks ahead.' },
            { q: 'Where do pilgrims usually stay in Madinah?', a: 'Most stay in the central area around Masjid an Nabawi, so they can walk to every prayer.' },
            { q: 'Are there wheelchairs at Masjid an Nabawi?', a: 'Yes. The mosque has wheelchairs, electric carts and priority paths for elders, with a free cart loan service at exits 309 and 343.' },
            { q: 'Is Madinah open during Hajj season?', a: 'Yes. Madinah stays open to visitors through Hajj and Eid al Adha, even when Makkah is closed to Umrah visitors.' },
            { q: 'Is it cold in Madinah in winter?', a: 'Nights can drop to around 15°C in December and January, so pack a light jacket or shawl, especially for Fajr.' },
        ],
        more: [L('Madinah Airport to hotel', '/services/madinah-airport-transfer'), L('Madinah Ziyarat', '/services/ziyarat-tours')],
    },
    {
        id: 'ihram-nusuk',
        title: 'Ihram, Miqat and Nusuk',
        faqs: [
            { q: 'Where do I enter Ihram if I fly into Jeddah?', a: 'On the plane, before it crosses the Miqat. The Ministry of Hajj and Umrah says pilgrims arriving first at Jeddah must not wait until after landing.' },
            { q: 'Which Miqat does my flight from Pakistan cross?', a: 'Flights from Pakistan usually cross Yalamlam or Qarn al Manazil. Follow the crew’s announcement, and enter Ihram earlier if you are unsure.' },
            { q: 'Where is the Miqat for people coming from Madinah?', a: 'At Dhul Hulayfah, also called Abyar Ali or Bir Ali, about 14 km from Masjid an Nabawi on the road to Makkah.', see: [L('Ihram at Abyar Ali', BLOG_PATHS.abyarAliMiqat)] },
            { q: 'Is the Abyar Ali Miqat open at night?', a: 'Yes, Masjid Dhul Hulayfah is open around the clock, with restrooms, wudu areas and Ihram changing areas.' },
            { q: 'Can the taxi stop at the Miqat?', a: 'Yes, tell us when you book that you want to stop at Abyar Ali on the way from Madinah to Makkah, and the driver plans for it.' },
            { q: 'I am taking the train from Madinah. Where do I enter Ihram?', a: 'Wear Ihram before you board, and make your intention when the train passes the Miqat, shortly after leaving Madinah. The train does not stop at the Miqat.' },
            { q: 'What is a Nusuk permit?', a: 'A digital time slot in the Nusuk app that lets you perform Umrah at Masjid al Haram. Every pilgrim needs one, whatever visa they hold.' },
            { q: 'When should I book my Nusuk Umrah time after landing?', a: 'At least 3 hours after landing in quiet periods, and 5 hours or more in busy seasons, so you have time for immigration, bags, the drive and check in.' },
            { q: 'My transport booking does not show in Nusuk. What do I do?', a: 'Under the Nusuk rules, transport and hotel must be booked through approved providers and linked to your Booking Reference Number.', see: [L('Nusuk transport booking problem?', HELP_PATHS.nusuk)] },
            { q: 'Can I do a second Umrah during my stay?', a: 'Yes. Pilgrims usually go to Masjid Aisha at Taneem to enter Ihram. Each Umrah needs its own Nusuk permit, so check availability in the app.' },
        ],
        more: [L('landing at Jeddah Airport for Umrah', BLOG_PATHS.landingJeddah)],
    },
    {
        id: 'visas-seasons',
        title: 'Visas and Seasons',
        faqs: [
            { q: 'How long is a Umrah visa valid?', a: 'You must enter Saudi Arabia within 30 days of the visa being issued. After you arrive, you can stay up to 90 days.' },
            { q: 'Is there a multiple entry Umrah visa?', a: 'Yes. A one year multiple entry Umrah visa allows several trips with up to 90 days of stay in total. Each trip still needs its own Nusuk booking and permit.' },
            { q: 'Can I do Umrah on a tourist visa?', a: 'Yes, holders of other visas, including tourist visas, can perform Umrah outside the Hajj pause, with a Nusuk Umrah permit.' },
            { q: 'When does the 1448 Umrah season end?', a: `The last Umrah visa is issued on ${UMRAH_1448.lastVisa}, the last entry is ${UMRAH_1448.lastEntry}, and pilgrims must leave by ${UMRAH_1448.lastDeparture}.` },
            { q: 'Can I do Umrah during Hajj season?', a: 'Most visitors cannot. In 2026, Umrah permits on Nusuk were paused from 18 April to 31 May, and Makkah was limited to Hajj permit holders.', see: [L('Hajj season and Umrah 2027', EVENT_PATHS.hajjSeason)] },
            { q: 'When does the next Umrah season open?', a: 'Usually on 14 and 15 Dhul Hijjah, about two weeks after Eid al Adha. For 2027 that is expected around 20 and 21 May, once the Ministry confirms it.', see: [L('Umrah season opening', EVENT_PATHS.seasonOpening)] },
            { q: 'When is Ramadan 2027?', a: 'Ramadan 1448 is expected to begin around 8 February 2027, with Eid al Fitr expected around 9 March 2027, subject to the moon sighting.', see: [L('Ramadan Umrah transport', EVENT_PATHS.ramadan)] },
            { q: 'Is Ramadan the busiest time for Umrah?', a: 'Yes, especially the last ten nights. Book hotels and rides early, and plan longer travel times around the Haram.' },
            { q: 'What is the best season for weather?', a: 'December to February. Makkah days are around 29 to 31°C and nights around 18 to 19°C.' },
            { q: 'Is summer Umrah very hot?', a: 'Yes. In summer, afternoon temperatures in Makkah often pass 40°C. Plan Tawaf at night or after Fajr, and travel between cities in an air conditioned car.' },
        ],
        more: [L('last 10 nights of Ramadan', EVENT_PATHS.lastTenNights), L('Eid ul Fitr in Makkah and Madinah', EVENT_PATHS.eid)],
    },
    {
        id: 'luggage-families',
        title: 'Luggage, Families and Elders',
        faqs: [
            { q: 'How many bags fit in each car?', a: 'It depends on the size of the bags and the number of people, so we match the car to your bags. Tell us how many people and bags you have, and we send a car with room for all of them.' },
            { q: 'Do you charge extra for luggage?', a: 'No. The fare is one price for the whole car, bags included.' },
            { q: 'I have too much luggage. What should I do?', a: 'Tell us when you book and we send a bigger car, such as a Staria, Hiace or Coaster.', see: [L('too much luggage for your Umrah taxi?', HELP_PATHS.luggage)] },
            { q: 'Can I take Zamzam water home?', a: 'On flights from Jeddah, Zamzam is usually allowed as one factory sealed 5 litre bottle, checked in separately. Some airlines allow it only for Umrah or Hajj visa holders, so check your airline.' },
            { q: 'Which bags are not allowed at Jeddah Airport?', a: 'Jeddah Airport does not accept bags tied with rope, wrapped in cloth, round or irregular bags, cloth luggage, bags with long straps or overweight bags. Pack in proper suitcases.' },
            { q: 'Do you carry wheelchairs?', a: 'Yes, at no extra charge. Tell us about the wheelchair when you book so we send a car with enough room. A folding wheelchair takes about the space of one large suitcase.' },
            { q: 'Which car is best for elderly parents?', a: 'A Hyundai Staria is a good choice: the sliding door and high roof make it easy to get in. A GMC Yukon gives the most comfortable ride.', see: [L('Jeddah Airport to Makkah with elderly parents', BLOG_PATHS.elderlyWheelchair)] },
            { q: 'How do I get wheelchair help at Jeddah Airport?', a: 'Ask your airline when you book, ideally at least 48 hours before the flight. Airport wheelchair service is arranged through the airline.' },
            { q: 'Our group lands on different flights. Can you help?', a: 'Yes. We can plan one pickup or several, depending on the timing.', see: [L('group arriving on different flights', HELP_PATHS.groupFlights)] },
            { q: 'Can a big family travel in one car?', a: 'Yes. A Staria or Starex takes up to 7, a Hiace up to 11 and a Coaster 17 to 21, all at one fixed fare per car.' },
        ],
        more: [L('Toyota Hiace for groups', '/fleet/toyota-hiace'), L('Hyundai H1 Starex', '/fleet/hyundai-starex')],
    },
    {
        id: 'cars-drivers',
        title: 'Cars, Drivers and Safety',
        faqs: [
            { q: 'Which cars do you have?', a: 'Toyota Camry for up to 4, Hyundai Staria and H1 Starex for up to 7, GMC Yukon for up to 7, Toyota Hiace for up to 11, and Toyota Coaster for 17 to 21 passengers.' },
            { q: 'Camry or Staria: which should I choose?', a: 'A Camry suits up to 4 people with normal bags. A Staria suits families of 5 to 7 or anyone with many bags, a pram or a wheelchair.', see: [L('Toyota Camry', '/fleet/toyota-camry'), L('Hyundai Staria', '/fleet/hyundai-staria')] },
            { q: 'Do you have VIP cars?', a: 'Yes. The GMC Yukon is our most comfortable car for families and guests who want extra space.', see: [L('VIP transport', '/services/vip-transport')] },
            { q: 'Do you have buses for big groups?', a: 'Yes. The Toyota Hiace takes up to 11 and the Toyota Coaster 17 to 21 passengers, with one fixed fare for the whole vehicle.', see: [L('Toyota Hiace', '/fleet/toyota-hiace')] },
            { q: 'Who are your drivers?', a: 'Our drivers include Imran Cheema, Hasham Cheema, Qasim Cheema, Sheraz and Rashed Khan. They speak Urdu, Arabic and English and know the Makkah, Madinah and Jeddah roads well.' },
            { q: 'Can I book a ride for someone else?', a: 'Yes. Send the traveller’s name, phone number, flight and hotel on WhatsApp. The driver contacts them directly, and they pay after the ride.' },
            { q: 'How can I tell if an airport taxi is official?', a: 'Official taxis in Saudi Arabia are licensed and use a meter, and the national Taxi app is run by Takamol. Unlicensed passenger transport is fined SAR 5,000, so avoid drivers who approach you inside the terminal.' },
            { q: 'How do I complain about a taxi?', a: 'You can complain to the Transport General Authority on 19929 or at tga.gov.sa. For an Ahsas Cab ride, message us directly on WhatsApp and we will sort it out.' },
            { q: 'Can I track my booking?', a: 'Yes. Use our Track Booking guest portal to follow your journey, or message us on WhatsApp.', see: [L('Track Booking', '/track-booking')] },
            { q: 'How do I share feedback about my ride?', a: 'We welcome it. Use our feedback page or send a message on WhatsApp.', see: [L('feedback page', '/feedback')] },
        ],
        more: [L('Umrah taxi service in Saudi Arabia', '/umrah-taxi-service-saudi-arabia'), L('our homepage', '/')],
    },
];

export const FAQ_COUNT = HUB_TOPICS.reduce((n, t) => n + t.faqs.length, 0);
