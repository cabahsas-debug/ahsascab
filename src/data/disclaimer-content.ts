// Content for /disclaimer. Update DISCLAIMER_UPDATED (and the sitemap lastmod) whenever this page changes.
import type { FaqItem } from '@/components/services/ContentBlocks';

export const DISCLAIMER_UPDATED = { iso: '2026-12-05', label: '5 December 2026' };

export const AT_A_GLANCE = [
    ['Fares on the website', 'A guide. Your confirmed WhatsApp quote is the final price'],
    ['Travel times and distances', 'Estimates. Traffic, prayer closures and checkpoints can change them'],
    ['Government rules', 'Nusuk, visa, airport and Zamzam rules come from Saudi authorities and airlines, and can change'],
    ['Religious guidance', 'General information only. Ask your scholar for rulings'],
    ['Other websites', 'We link to them for help, but we do not control them'],
];

export const FARE_POINTS = [
    'Your confirmed quote is final. The fare we confirm in writing on WhatsApp for your booking is the price you pay, even if the website changes later.',
    'Special dates. Fares for the last ten nights of Ramadan, the Hajj season and other peak dates may differ from the website. We always confirm them before you book.',
    'Changes to a booking. Extra stops, a bigger car, more waiting time or a different address can change the fare. We tell you the new price before the ride.',
    'Currency. Prices are in Saudi riyals. Any amounts shown in US dollars or other currencies are rough guides only.',
    "Other companies' prices. Market prices, train fares, bus fares and booking site prices on our pages come from public sources and pilgrim reports. They may be out of date, and we do not guarantee them.",
];

export const DELAY_CAUSES = [
    'traffic near Masjid al Haram and Masjid an Nabawi, especially around prayer times and Jumuah,',
    'road closures and security checkpoints set by Saudi authorities,',
    'weather, such as sandstorms or heavy rain,',
    'peak seasons, such as Ramadan, Hajj and school holidays,',
    'delays at the airport, including immigration and baggage.',
];

export const RULE_TOPICS = [
    'Nusuk registration and transport bookings for Umrah visas,',
    'Umrah permits and time slots,',
    'Jeddah Airport terminals, including the move of airlines to Terminal 4,',
    'Zamzam water and baggage rules,',
    'Haramain High Speed Railway fares and timetables.',
];

export const SOURCES = [
    ['Umrah visas, Nusuk and permits', 'Ministry of Hajj and Umrah and the Nusuk platform'],
    ['Taxi licensing', 'Transport General Authority'],
    ['Jeddah Airport terminals', 'King Abdulaziz International Airport and Jeddah Airports Company'],
    ['Train fares and times', 'Haramain High Speed Railway (sar.hhr.sa)'],
    ['Zamzam and baggage', 'Your airline and the airport'],
    ['Pilgrim numbers', 'General Authority for Statistics (GASTAT)'],
];

export const OUTSIDE_CONTROL = [
    'road closures, checkpoints or traffic orders from Saudi authorities,',
    'flight delays, cancellations or terminal changes made by airlines or the airport,',
    'extreme weather,',
    'wrong or late details given at booking, such as a wrong hotel name, flight number or terminal.',
];

export const DISCLAIMER_FAQS: FaqItem[] = [
    { question: 'Is the fare on the website guaranteed?', answer: 'The website fare is a guide. The fare we confirm in writing on WhatsApp for your booking is the one you pay.' },
    { question: 'Are the Nusuk and airport rules on your site always up to date?', answer: 'We update them often, but authorities and airlines can change rules at short notice. Always confirm with the official source before you travel.' },
    { question: 'Is your Ihram and Miqat advice a religious ruling?', answer: 'No. It is general travel information. Please ask a qualified scholar about your rites.' },
    { question: 'What if my flight is delayed and I miss my pickup?', answer: 'Your driver tracks your flight for airport pickups. For anything else, message us on WhatsApp and we will rearrange your ride.' },
];

export const RELATED = [
    { label: 'Terms and Conditions', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Our routes and fares', href: '/routes' },
    { label: 'Track your booking', href: '/track-booking' },
];

export const ROUTE_GUIDES = [
    { label: 'Jeddah Airport to Makkah taxi', href: '/services/jeddah-airport-transfer' },
    { label: 'Makkah hotel to Jeddah Airport taxi', href: '/routes/makkah-to-jeddah-airport' },
    { label: 'Makkah to Madinah taxi', href: '/services/makkah-madinah-taxi' },
    { label: 'Madinah Airport to hotel taxi', href: '/services/madinah-airport-transfer' },
    { label: 'Jeddah Airport to Madinah hotel taxi', href: '/routes/jeddah-airport-to-madinah' },
    { label: 'Umrah taxi service in Saudi Arabia', href: '/umrah-taxi-service-saudi-arabia' },
];
