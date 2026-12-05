// Content for /feedback.
import type { FaqItem } from '@/components/services/ContentBlocks';
import { BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';

export const AT_A_GLANCE = [
    ['Quickest way', `WhatsApp ${BUSINESS_PHONE.display}`],
    ['Other ways', `Email ${BUSINESS_EMAIL}, call ${BUSINESS_PHONE.display}, or the form below`],
    ['Languages', 'Urdu, Arabic or English'],
    ['Reply time', 'We aim to reply within 24 hours'],
    ['Anonymous?', 'Yes, you can leave your name out'],
];

export const HELPS_MOST = [
    'Date and route, for example "15 January, Jeddah Airport to Makkah"',
    'Your name or booking phone number, if you are happy to share it',
    "Driver's name, if you remember it",
    'What went well, so we can thank the right person',
    'What went wrong, in a few lines, with photos if they help',
    'What you would like us to do, such as an apology, a call back or a change for next time',
];

export const SAMPLE_MESSAGES = [
    {
        lang: 'English',
        text: 'Assalamu alaikum. Ride on 15 January, Jeddah Airport to Makkah, driver Imran. He waited 2 hours for our late flight and helped my parents with the bags. JazakAllah khair.',
    },
    {
        lang: 'Urdu (Roman)',
        text: 'Assalamu alaikum. 18 January ko Makkah se Madinah gaye, driver Qasim. Gaari saaf thi, lekin hotel pickup 20 minute late hua. Agli dafa time ka khayal rakhein.',
    },
];

export const ROUTE_FEEDBACK = [
    ['Jeddah Airport to Makkah', 'Meeting at Terminal 1, Terminal 4 or the Hajj and Umrah Terminal, waiting after a late flight, drop near Ajyad or the Clock Tower'],
    ['Makkah hotel to Jeddah Airport', 'Pickup time, help with Zamzam and bags, reaching the right terminal on time'],
    ['Makkah to Madinah', 'Comfort on the highway, rest and prayer stops, the Miqat stop at Dhul Hulayfah'],
    ['Madinah Airport to hotel', 'Meeting at arrivals, drop inside King Faisal Road near Masjid an Nabawi'],
    ['Jeddah Airport to Madinah hotel', 'The long night drive, stops, arriving rested'],
    ['Ziyarat', "Time at Quba, Uhud, Qiblatain, Jabal al Nour and Arafat, and the driver's knowledge"],
];

export const AFTER_STEPS = [
    'We read it and find your trip from the date, route or phone number.',
    'We reply, usually within 24 hours, to thank you or to ask a question.',
    'We speak with the driver or team member involved.',
    'We put it right. If we got something wrong, we tell you what we will do, for example correcting a fare or changing how we plan pickups.',
    'We improve for everyone. Repeated feedback changes our process. For example, if several guests say a meeting point near the Haram is hard to find at prayer times, we change how our drivers explain it.',
];

export const URGENT = [
    ['Driver not at the meeting point', 'WhatsApp or call us at once with your location'],
    ['Wrong fare asked in the car', 'Show the fare in your WhatsApp confirmation, then message us. You only pay the agreed fare'],
    ['Forgot something in the car', 'Message us straight away with the date, route and item'],
    ['You feel unsafe', 'Ask the driver to stop in a busy public place, then call the police on 999 or the unified emergency number 911 where it works, and tell us'],
    ['A message asks for payment before your ride', 'It is not from us. We never ask for a deposit. Report the number to us'],
];

export const HELPFUL_REVIEW = [
    'Your route, such as Jeddah Airport to Makkah or Makkah to Madinah',
    'The car and group size, such as a Staria for a family of six',
    'Whether the fare matched what you agreed',
    'How the driver handled late flights, bags, elders or children',
    "Your driver's name, if you remember it",
];

export const FEEDBACK_FAQS: FaqItem[] = [
    { question: 'How do I complain about a driver?', answer: `Send the date, route and driver's name to WhatsApp ${BUSINESS_PHONE.display} or ${BUSINESS_EMAIL}. We reply, usually within 24 hours.` },
    { question: 'Can I give feedback without my name?', answer: 'Yes. Leave your name out of the form. If you want a reply, add a phone number or email.' },
    { question: 'Do you read Urdu messages?', answer: 'Yes. Write in Urdu, Arabic or English.' },
    { question: 'How do I thank my driver?', answer: "Tell us the driver's name and what they did. We pass every compliment on." },
];

export const RELATED = [
    { label: 'Our Process', href: '/our-process' },
    { label: 'Terms of Use', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Our routes and fares', href: '/routes' },
];
