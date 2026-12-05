// Content for /privacy. Update PRIVACY_UPDATED (and the sitemap lastmod) whenever this policy changes.
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';

export const PRIVACY_UPDATED = { iso: '2026-12-05', label: '5 December 2026' };

const CONTACT = `WhatsApp or call ${BUSINESS_PHONE.display}, or email ${BUSINESS_EMAIL}`;

export const AT_A_GLANCE = [
    ['What we collect', 'Only what a ride needs: name, phone, flight, hotel, passengers and bags'],
    ['Passport details', 'Only when your Umrah visa ride must be linked in Nusuk, deleted after your trip'],
    ['Selling data', 'Never'],
    ['Card numbers', 'Not stored by us'],
    ['Your rights', 'See, correct, delete and withdraw consent, answered within 30 days'],
    ['Questions', CONTACT],
];

export const WHO_WE_ARE = [
    ['Business name', 'Ahsas Cab (Ahsas Alrihlat)'],
    ['Address', `${BUSINESS_ADDRESS_LINE}, Saudi Arabia`],
    ['Phone and WhatsApp', BUSINESS_PHONE.display],
    ['Email', BUSINESS_EMAIL],
    ['Website', 'ahsascab.com'],
];

export const COVERS = [
    'visit ahsascab.com or use our booking tracking page,',
    'book or ask about a ride by WhatsApp, phone, email or our website,',
    'ride with one of our drivers,',
    'book on behalf of someone else, such as parents, a family or a pilgrim group.',
];

export const COLLECT = [
    ['Contact details', 'Name, phone or WhatsApp number, email', 'You, when you book'],
    ['Trip details', 'Flight number, arrival terminal, pickup and drop addresses, hotel name, dates, times, number of passengers and bags', 'You, when you book'],
    ['Special requests', 'Wheelchair, child seat, a stop at the Miqat or Masjid Quba', 'You, if you tell us'],
    ['Passport and visa details', 'Name as on passport, passport number, nationality, visa type', 'You, only when your ride must be linked in Nusuk for a dedicated Umrah visa'],
    ['Payment details', 'Amount paid, cash or card, date', "The ride. Card payments go through the card machine's bank, and we do not keep your full card number"],
    ['Messages', 'WhatsApp chats, calls and emails with our team', 'You'],
    ['Trip records', 'Driver name, car, pickup time, completed or cancelled', 'Our booking system'],
    ['Website data', 'Pages visited, device and browser type, approximate location from your IP address', 'Your browser, through cookies and similar tools'],
];

const RIDE = 'To carry out the ride you asked for';
export const USES = [
    ["Quote a fare, confirm your booking and send you your driver's name and number", RIDE],
    ['Track your flight so the driver waits if you land late', RIDE],
    ['Share your pickup details with your driver', RIDE],
    ['Link your rides in Nusuk when your Umrah visa needs it', 'To meet Saudi Hajj and Umrah rules'],
    ['Keep payment and trip records', 'To meet tax, accounting and transport rules'],
    ['Answer questions and handle complaints', 'To carry out the ride and look after you'],
    ['Improve our website and service', 'Our legitimate interest in running a good business, never for sensitive data'],
    ['Send you offers or news', 'Only if you agree, and you can stop at any time'],
];

export const SHARING = [
    ['Your driver', 'Your name, phone, flight, pickup and drop points, passengers and bags', 'To pick you up and drive you'],
    ['Nusuk and the Ministry of Hajj and Umrah', 'Passport and trip details', 'Only when your dedicated Umrah visa needs the ride linked in Nusuk'],
    ['Saudi authorities', 'The details the law requires', 'When the Transport General Authority, the police or a court asks us under Saudi law'],
    ['WhatsApp (Meta)', 'Your chats with us', 'WhatsApp is how most guests book. Its own privacy policy also applies'],
    ['Payment provider', 'Card payment details', 'To process card payments taken in the car'],
    ['Website and email providers', 'Website visits and emails', 'To host our website and email'],
    ['Your group leader or agent', 'Booking status', 'Only if they made the booking for you'],
];

export const RETENTION = [
    ['Booking and trip details', '12 months after your last ride, then deleted'],
    ['Passport and visa details', 'Until your Nusuk link is done and your trip ends, then deleted'],
    ['Payment and accounting records', 'As long as Saudi tax and accounting rules require'],
    ['WhatsApp chats', '12 months, unless we need them for an open complaint'],
    ['Website analytics', '26 months'],
];

export const SECURITY = [
    'Only our booking team and your own driver can see your booking.',
    'Drivers see your trip details only for the rides they are given.',
    'Our phones and accounts are protected with passwords and screen locks.',
    "Passport copies are not kept in drivers' phones after the Nusuk link is done.",
    'If a data breach could harm you, we will inform SDAIA and, where needed, you, as the PDPL requires.',
];

export const RIGHTS = [
    'Know what data we hold about you and why.',
    'Get a copy of your data.',
    'Correct data that is wrong or out of date.',
    'Ask us to delete data we no longer need.',
    'Withdraw your consent at any time, for example to stop offers.',
];

export const PRIVACY_FAQS: FaqItem[] = [
    { question: 'Why do you need my flight number?', answer: 'So your driver can track your flight and wait if you land late. We do not use it for anything else.' },
    { question: 'Why do you sometimes ask for my passport details?', answer: 'On a dedicated Umrah visa, your rides must be linked in Nusuk, and Nusuk needs your passport details. We ask only in that case and delete them after your trip.' },
    { question: 'Can I book without sharing my email?', answer: 'Yes. A name, a WhatsApp number and your trip details are enough to book a ride.' },
    { question: 'Do my drivers keep my number?', answer: 'Drivers use your number only for your ride. Please tell us if a driver ever contacts you for any other reason.' },
];

export const RELATED = [
    { label: 'Terms and conditions', href: '/terms' },
    { label: 'Track your booking', href: '/track-booking' },
    { label: 'Contact Ahsas Cab', href: '/contact' },
    { label: 'Our routes and fares', href: '/routes' },
    { label: 'Cookie preferences', href: '/cookie-preferences' },
];
