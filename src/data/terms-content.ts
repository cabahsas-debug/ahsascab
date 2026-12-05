// Content for /terms. Update TERMS_UPDATED (and the sitemap lastmod) whenever these terms change.
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_PHONE } from '@/lib/contact';

export const TERMS_UPDATED = { iso: '2026-12-05', label: '5 December 2026' };

export const AT_A_GLANCE = [
    ['How to book', `WhatsApp or call ${BUSINESS_PHONE.display}`],
    ['Price', 'One fixed price per car, confirmed in writing before the ride'],
    ['When you pay', 'After the ride, cash or card. No deposit'],
    ['Cancelling', 'Free, just send a message'],
    ['Flight delays', 'Your driver tracks your flight and waits'],
    ['Law', 'Laws of the Kingdom of Saudi Arabia'],
];

export const BOOKING_STEPS = [
    'Send your details on WhatsApp or by phone: pickup and drop points, date, time or flight number, number of passengers and bags, and any special needs.',
    'Get your confirmation. Your booking is confirmed when we send you a written fare and pickup time on WhatsApp.',
    'Check your details. Please read the confirmation and tell us at once if anything is wrong, such as the hotel name, terminal or date.',
    "Receive your driver's details before the ride.",
];

export const FARES = [
    'Fares are per car, not per person, in Saudi riyals.',
    'The fare in your written confirmation is the fare you pay. It does not change because of traffic or a delayed flight.',
    'The fare can change only if you change the booking, for example a bigger car, extra stops, another address or extra waiting beyond what we agreed. We tell you the new fare before the ride.',
    'Fares on our website are a guide. Peak dates such as the last ten nights of Ramadan and the Hajj season may be priced differently, and we confirm them in writing.',
];

export const PAYMENT = [
    'You pay after the ride, at your destination.',
    'We accept cash and card.',
    'We never ask for a deposit, advance payment or bank transfer before a ride.',
    'Please ask for a receipt if you need one. Group leaders can ask for one receipt for the whole group.',
];

export const CHANGES = [
    'You can change or cancel your booking free of charge by sending us a message.',
    'Please tell us as early as you can, so another pilgrim can use the car.',
    'No show: if you are not at the pickup point and do not reply to our messages or calls after the waiting time confirmed with your booking, the driver may leave and the booking ends.',
    'If we must cancel because of a road closure, an order from the authorities or an emergency, we tell you at once and help you find another way to travel. You pay nothing for a ride we did not provide.',
];

export const PICKUP = [
    'Airport pickups. Your driver tracks your flight number and waits at the arrivals exit, even if your flight is late.',
    'Hotel and city pickups. Please be in the lobby or at the agreed point at the pickup time. The driver waits for the free waiting time confirmed with your booking.',
    'Closed roads near the Haram. Around Masjid al Haram and Masjid an Nabawi, police close some streets at prayer times. If your hotel street is closed, the driver will meet you at the nearest open point and tell you where on WhatsApp.',
];

export const PASSENGERS = [
    'The number of passengers may not be more than the seats in the car you booked. A Camry seats up to 4, a Staria, Starex or GMC Yukon up to 7, a Hiace up to 11, and a Coaster up to 21.',
    'Everyone must wear a seat belt, as Saudi traffic law requires.',
    'Please tell us the ages of children when you book. Child seats are given on request where available.',
    'Passengers who need a wheelchair or extra help should tell us when booking, so we send a suitable car.',
];

export const CAR_TABLE = [
    ['Toyota Camry', '4', '2 to 3'],
    ['Hyundai Staria or H1 Starex', '7', '6'],
    ['GMC Yukon', '7', '6'],
    ['Toyota Hiace', '11', '10'],
    ['Toyota Coaster', '21', 'Full group luggage'],
];

export const LUGGAGE = [
    'Please tell us how many suitcases and Zamzam cartons you have, so we send a car with enough space.',
    'If your luggage does not fit the car you booked, we may need to change to a bigger car at its own fare, which we confirm with you first.',
    'You are responsible for your own bags, passports, money and valuables. Please check the car before you leave it.',
    'We do not carry anything that is illegal in Saudi Arabia, dangerous, or that the driver reasonably believes is unsafe.',
];

export const BEHAVIOUR = [
    'No smoking or vaping in our cars.',
    'Please treat drivers and other passengers with respect. Our drivers will treat you the same way.',
    'The driver may stop the ride if a passenger acts in a way that is unsafe, abusive or against Saudi law.',
    'Any damage or heavy cleaning caused on purpose by a passenger may be charged at the real cost, which we explain to you first.',
];

export const DOCUMENTS = [
    'You are responsible for having a valid visa, Umrah permit, Nusuk booking and any other document your trip needs.',
    'On a dedicated Umrah visa, your rides may need to be linked in Nusuk. Please give us correct passport details when we ask, so the link can be made.',
    'We follow Saudi law and cannot carry anyone into Makkah during the Hajj season without the required permit.',
    'If a checkpoint refuses entry because of missing documents, the fare for the distance already driven is still due.',
];

export const WEBSITE_USE = [
    'You may read, print and share our pages for personal travel planning.',
    'The text, route guides, fare tables, photos and logo on ahsascab.com belong to Ahsas Cab. Please do not copy them to another website or use them for business without our written permission.',
    'Do not misuse the website, for example by sending false bookings, trying to break its security, or copying it with automated tools.',
    'Do not use our name, logo or phone numbers to advertise rides that are not ours.',
];

export const TERMS_FAQS: FaqItem[] = [
    { question: 'Do I have to pay before my ride?', answer: 'No. You pay after the ride, in cash or by card. We never ask for a deposit.' },
    { question: 'Can I cancel for free?', answer: 'Yes. Send us a message as early as you can.' },
    { question: 'What if my flight is late?', answer: 'Your driver tracks your flight and waits at arrivals. The fare does not change.' },
    { question: 'Who is responsible for my Umrah permit and visa?', answer: 'You are. We help link your rides in Nusuk when your Umrah visa needs it.' },
    { question: 'Can I add a stop on the way?', answer: 'Prayer, washroom and Miqat stops are included on long routes. Other stops must be agreed when you book.' },
];

export const RELATED = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Disclaimer', href: '/disclaimer' },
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
