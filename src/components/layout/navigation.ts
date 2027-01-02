import { UMRAH_TAXI_HUB } from '@/lib/site-paths';
import { BLOG_PATHS } from '@/data/blog-guides';

export interface NavLink {
    href: string;
    label: string;
    children?: {
        href: string;
        label: string;
    }[];
}

export const navigationLinks: NavLink[] = [
    { href: '/', label: 'Home' },
    {
        href: '/routes',
        label: 'Routes',
        children: [
            { href: '/services/makkah-madinah-taxi', label: 'Makkah ⇄ Madinah' },
            { href: '/services/jeddah-airport-transfer', label: 'Jeddah Airport ⇄ Makkah' },
            { href: '/services/madinah-airport-transfer', label: 'Madinah Airport ⇄ Hotel' },
            { href: '/services/intercity-transfer', label: 'Jeddah Airport ⇄ Madinah' },
            { href: '/services/ziyarat-tours', label: 'Ziyarat Tours (City Tours)' },
        ]
    },
    {
        href: UMRAH_TAXI_HUB,
        label: 'Services',
        children: [
            { href: '/services/ramadan-transport', label: 'Ramadan 2026 Transport' },
            { href: '/services/airport-transfers', label: 'Airport Transfer (General)' },
            { href: '/services/intercity-transfer', label: 'Intercity Transfer' },
            { href: '/services/hotel-transfers', label: 'Hotel Transfer' },
            { href: '/track-booking', label: 'Track Booking' },
        ]
    },
    {
        href: '/fleet',
        label: 'Fleet',
        children: [
            { href: '/services/vip-transport', label: 'GMC Yukon XL' },
            { href: '/fleet/hyundai-staria', label: 'Hyundai Staria' },
            { href: '/fleet/hyundai-starex', label: 'Hyundai H1 Starex' },
            { href: '/fleet/toyota-hiace', label: 'Toyota Hiace' },
            { href: '/fleet/toyota-camry', label: 'Toyota Camry' },
        ]
    },
    {
        href: '/blog',
        label: 'Blog',
        children: [
            { href: '/blog', label: 'All Blog Posts' },
            { href: BLOG_PATHS.trainBusTaxi, label: 'Jeddah Airport to Makkah: Train, Bus or Taxi' },
            { href: BLOG_PATHS.landingJeddah, label: 'Landing at Jeddah Airport for Umrah' },
            { href: BLOG_PATHS.elderlyWheelchair, label: 'Umrah With Elderly Parents' },
            { href: BLOG_PATHS.makkahMadinahTrain, label: 'Makkah to Madinah: Train, Bus or Taxi' },
            { href: BLOG_PATHS.abyarAliMiqat, label: 'Madinah to Makkah: Ihram at Abyar Ali' },
            { href: BLOG_PATHS.daysItinerary, label: 'How Many Days in Makkah and Madinah' },
            { href: BLOG_PATHS.landingMadinah, label: 'Landing at Madinah Airport for Umrah' },
            { href: BLOG_PATHS.leavingMadinah, label: 'Madinah Hotel to Airport: Departure Guide' },
            { href: BLOG_PATHS.whereToStayMadinah, label: 'Where to Stay in Madinah' },
            { href: BLOG_PATHS.leaveMakkahJeddah, label: 'When to Leave Makkah for Jeddah Airport' },
            { href: BLOG_PATHS.jeddahZamzamLuggage, label: 'Jeddah Airport Zamzam and Luggage Rules' },
            { href: BLOG_PATHS.jeddahStopover, label: 'A Few Hours in Jeddah Before Your Flight' },
            { href: BLOG_PATHS.jeddahMadinahOptions, label: 'Jeddah Airport to Madinah: Train, Car, Bus or Flight' },
            { href: BLOG_PATHS.jeddahMadinahRoad, label: 'Jeddah Airport to Madinah by Road' },
            { href: BLOG_PATHS.madinahOrMakkahFirst, label: 'Madinah First or Makkah First?' },
            { href: BLOG_PATHS.bookUmrahTaxi, label: 'How to Book an Umrah Taxi' },
            { href: BLOG_PATHS.taxiVsApps, label: 'Umrah Taxi vs Uber and Careem' },
            { href: BLOG_PATHS.transportPlan, label: 'Complete Umrah Transport Plan' },
            { href: BLOG_PATHS.camryPeopleBags, label: 'Camry for Umrah: People and Bags' },
            { href: BLOG_PATHS.camryOrStaria, label: 'Camry or Staria for Umrah?' },
            { href: BLOG_PATHS.umrahForTwo, label: 'Umrah for Two: Camry or Train' },
            { href: BLOG_PATHS.stariaPeopleBags, label: 'Staria for Umrah: People and Bags' },
            { href: BLOG_PATHS.stariaOrHiace, label: 'Staria or Hiace for Umrah?' },
            { href: BLOG_PATHS.stariaOrStarex, label: 'Staria or H1 Starex for Umrah?' },
            { href: '/help', label: 'Travel Problems and Help' },
            { href: '/events', label: 'Ramadan, Eid and Hajj Season' },
        ]
    },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact us' },
];
