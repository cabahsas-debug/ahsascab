// Content for /about and /contact (business facts come from lib/contact and home-content).
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_PHONE } from '@/lib/contact';
import { FARE_ROUTES } from './home-content';

const from = (id: string) => FARE_ROUTES.find((r) => r.id === id)!.fares.camry;

export const FOUNDED_YEAR = 2015;

export const SERVICES = [
    { title: 'Jeddah Airport Transfers', href: '/services/airport-transfers', text: 'Your driver meets you at Terminal 1, Terminal 4 or the Hajj Terminal and takes you to your hotel in Makkah, Madinah or Jeddah.' },
    { title: 'Makkah Ziyarat Tours', href: '/services/ziyarat-tours', text: 'A 3 to 4 hour morning loop of Jabal al Nour, Mina, Arafat and Thawr, with a driver who explains each site.' },
    { title: 'Makkah to Madinah Taxi', href: '/routes/makkah-to-madinah-taxi', text: 'Hotel to hotel between the two Holy Cities, about 4.5 to 5 hours, with stops for prayer and rest.' },
    { title: 'Hotel Transfers', href: '/services/hotel-transfers', text: 'Short rides between hotels, train stations and the Haram area, planned around the drop points police allow.' },
    { title: 'Intercity Transfers', href: '/services/intercity-transfer', text: 'Private cars and vans between Jeddah, Makkah, Madinah and Taif for families and groups.' },
    { title: 'Ramadan Transport', href: '/services/ramadan-transport', text: 'Advance bookings for the busiest weeks of the year, with pickups planned around Iftar and Taraweeh.' },
];

export const PROMISES = [
    'One fixed price for the whole car, sent in writing on WhatsApp before you travel',
    'No prepayment: you pay on arrival, in cash or by card',
    'Free changes and cancellation, so plans can move with your flight',
    'Flight tracking on every airport pickup',
    'Drivers who speak Urdu, English and Arabic',
    'A vehicle chosen by your number of passengers and bags',
];

export const VALUES = [
    { title: 'Safety first', text: 'Licensed drivers, maintained vehicles and calm driving on the highway, day or night.' },
    { title: 'On time', text: 'We plan around flights, prayer times and Haram traffic, so you never wait in the heat.' },
    { title: 'Honest prices', text: 'The price on WhatsApp is the price you pay. No meter, no extra charges at the hotel door.' },
    { title: 'Respect for pilgrims', text: 'Every passenger is a guest of Allah. We help with bags, parents and wheelchairs without being asked.' },
];

export const QUOTE_CHECKLIST = [
    'Your pickup point: flight number, hotel name or train arrival',
    'Your drop off: hotel name in Makkah, Madinah or Jeddah',
    'Date and time',
    'Number of passengers and large suitcases',
    'Any needs: child seat, wheelchair, extra stop',
];

export const CONTACT_HOURS = [
    ['WhatsApp bookings', '24 hours, every day', 'Usually a reply within 5 minutes'],
    ['Phone', '24 hours, every day', `Call ${BUSINESS_PHONE.display}`],
    ['Office visits', 'Daily, 9 AM to 10 PM', 'Al Jamiah, Makkah'],
    ['Email', 'Any time', 'For group quotes and invoices'],
];

export const POPULAR_ROUTES = [
    { label: 'Jeddah Airport to Makkah', href: '/routes/jeddah-airport-to-makkah', price: from('jed-mak') },
    { label: 'Makkah to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport', price: from('mak-jed') },
    { label: 'Makkah to Madinah', href: '/routes/makkah-to-madinah-taxi', price: from('mak-mad') },
    { label: 'Jeddah Airport to Madinah', href: '/routes/jeddah-airport-to-madinah', price: from('jed-mad') },
    { label: 'Makkah Ziyarat Tour', href: '/routes/makkah-ziyarat-taxi', price: from('mak-ziyarat') },
    { label: 'Madinah Ziyarat Tour', href: '/routes/madinah-ziyarat-taxi', price: from('mad-ziyarat') },
];

export const CONTACT_FAQS: FaqItem[] = [
    { question: 'What is the fastest way to book?', answer: `WhatsApp ${BUSINESS_PHONE.display}. Send your pickup, drop off, date and number of people, and we reply with one fixed price, usually within 5 minutes.` },
    { question: 'Do I have to pay in advance?', answer: 'No. You pay on arrival, in cash or by card, and we never ask for card details on WhatsApp.' },
    { question: 'Can I cancel or change my booking?', answer: 'Yes, at no cost. Please message us as early as you can, so we can give the car to another family.' },
    { question: 'Do you answer at night?', answer: 'Yes. WhatsApp and phone bookings are open 24 hours, including late airport arrivals and rides after Fajr.' },
    { question: 'Which languages do you speak?', answer: 'Urdu, English and Arabic. Tell us your language when you book and we send a driver who speaks it.' },
    { question: 'Where is your office?', answer: `${BUSINESS_ADDRESS_LINE}. It is open daily from 9 AM to 10 PM.` },
];
