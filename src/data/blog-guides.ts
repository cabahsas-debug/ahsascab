/**
 * Blog guides built as full pages (src/app/(public)/blog/<slug>/page.tsx).
 * They carry no structured data. The blog index and the post sitemap read this list.
 */

export const BLOG_PATHS = {
    trainBusTaxi: '/blog/jeddah-airport-to-makkah-train-bus-or-taxi',
    landingJeddah: '/blog/landing-at-jeddah-airport-for-umrah',
    elderlyWheelchair: '/blog/jeddah-airport-to-makkah-elderly-parents-wheelchair',
    makkahMadinahTrain: '/blog/makkah-to-madinah-train-bus-or-taxi',
    abyarAliMiqat: '/blog/madinah-to-makkah-ihram-abyar-ali-miqat',
    daysItinerary: '/blog/how-many-days-in-makkah-and-madinah',
    landingMadinah: '/blog/landing-at-madinah-airport-for-umrah',
    leavingMadinah: '/blog/madinah-hotel-to-airport-departure-guide',
    whereToStayMadinah: '/blog/where-to-stay-in-madinah-hotel-areas-gates',
    leaveMakkahJeddah: '/blog/when-to-leave-makkah-for-jeddah-airport',
    jeddahZamzamLuggage: '/blog/jeddah-airport-zamzam-luggage-rules',
    jeddahStopover: '/blog/jeddah-stopover-before-flight-al-balad-corniche',
    jeddahMadinahOptions: '/blog/jeddah-airport-to-madinah-train-car-bus-or-flight',
    jeddahMadinahRoad: '/blog/jeddah-airport-to-madinah-by-road',
    madinahOrMakkahFirst: '/blog/madinah-first-or-makkah-first-umrah-route',
} as const;

export const BLOG_AUTHOR = 'Usman';

const DEC_26 = { iso: '2026-12-26', label: '26 December 2026' };
const DEC_27 = { iso: '2026-12-27', label: '27 December 2026' };
const DEC_28 = { iso: '2026-12-28', label: '28 December 2026' };
const DEC_29 = { iso: '2026-12-29', label: '29 December 2026' };
const DEC_30 = { iso: '2026-12-30', label: '30 December 2026' };

export interface BlogGuide {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    /** ISO date, used for sorting, the sitemap and <time>. */
    date: string;
    dateLabel: string;
    readTime: string;
    image: string;
    imageSize: { width: number; height: number };
    alt: string;
    author: string;
    tags: string[];
}

const slugOf = (path: string) => path.replace('/blog/', '');

export const BLOG_GUIDES: BlogGuide[] = [
    {
        slug: slugOf(BLOG_PATHS.jeddahMadinahOptions),
        title: 'Jeddah Airport to Madinah: Haramain Train vs Car vs Bus vs Flight, Which Is Best?',
        excerpt: 'Train from the airport, bus, a domestic flight or a car to your hotel? Real cost by group size, door to door time and the train luggage limit.',
        category: 'Guide',
        date: DEC_30.iso,
        dateLabel: DEC_30.label,
        readTime: '10 min read',
        image: '/images/real/staria-hotel-entrance.webp',
        imageSize: { width: 900, height: 1200 },
        alt: 'Ahsas Cab Hyundai Staria at a hotel entrance after the drive from Jeddah Airport',
        author: BLOG_AUTHOR,
        tags: ['Jeddah Airport', 'Madinah', 'Haramain Train', 'Airport Transfer'],
    },
    {
        slug: slugOf(BLOG_PATHS.jeddahMadinahRoad),
        title: 'Jeddah Airport to Madinah by Road: Distance, Drive Time, Stops and What to Expect',
        excerpt: 'About 410 km and 4 to 5 hours door to door: the route, prayer stops, night or day driving, a landing time planner and fares by car.',
        category: 'Travel Tips',
        date: DEC_30.iso,
        dateLabel: DEC_30.label,
        readTime: '10 min read',
        image: '/images/real/gmc-yukon-highway-petrol-stop.webp',
        imageSize: { width: 1000, height: 1333 },
        alt: 'Ahsas Cab GMC Yukon at a highway petrol stop on the road to Madinah',
        author: BLOG_AUTHOR,
        tags: ['Jeddah to Madinah', 'Road Trip', 'Drive Time', 'Umrah Taxi'],
    },
    {
        slug: slugOf(BLOG_PATHS.madinahOrMakkahFirst),
        title: 'Madinah First or Makkah First After Landing in Jeddah? Route Plans, Ihram and Costs',
        excerpt: 'Both plans side by side: when you wear Ihram, how tired you are for Umrah, time on the road and the full taxi cost for each car.',
        category: 'Guide',
        date: DEC_30.iso,
        dateLabel: DEC_30.label,
        readTime: '10 min read',
        image: '/images/real/staria-side.webp',
        imageSize: { width: 1400, height: 841 },
        alt: 'Ahsas Cab Hyundai Staria ready for the ride from Jeddah Airport to Madinah or Makkah',
        author: BLOG_AUTHOR,
        tags: ['Umrah Route', 'Madinah First', 'Makkah First', 'Ihram'],
    },
    {
        slug: slugOf(BLOG_PATHS.leaveMakkahJeddah),
        title: 'When to Leave Makkah for Jeddah Airport: Departure Time Guide by Flight, Terminal and Season',
        excerpt: 'The 4 to 6 hour airport window, the time to leave your Makkah hotel for each flight, terminal tips and how to plan around prayer times.',
        category: 'Guide',
        date: DEC_29.iso,
        dateLabel: DEC_29.label,
        readTime: '9 min read',
        image: '/images/real/hiace-front.webp',
        imageSize: { width: 1000, height: 1333 },
        alt: 'Ahsas Cab Toyota Hiace ready for a ride from a Makkah hotel to Jeddah Airport',
        author: BLOG_AUTHOR,
        tags: ['Jeddah Airport', 'Departure Time', 'Makkah to Jeddah', 'Umrah Travel'],
    },
    {
        slug: slugOf(BLOG_PATHS.jeddahZamzamLuggage),
        title: 'Flying Home From Jeddah After Umrah: Zamzam, Luggage and Check In Rules',
        excerpt: 'The Zamzam allowance, bags Jeddah Airport refuses, weight limits, a packing planner and check in steps, in plain words.',
        category: 'Travel Tips',
        date: DEC_29.iso,
        dateLabel: DEC_29.label,
        readTime: '10 min read',
        image: '/images/real/hiace-side.webp',
        imageSize: { width: 1400, height: 885 },
        alt: 'Ahsas Cab Toyota Hiace with room for suitcases and Zamzam on the way to Jeddah Airport',
        author: BLOG_AUTHOR,
        tags: ['Zamzam', 'Luggage Rules', 'Jeddah Airport', 'Check In'],
    },
    {
        slug: slugOf(BLOG_PATHS.jeddahStopover),
        title: 'A Few Hours in Jeddah Before Your Flight Home: Al Balad, the Corniche and a Makkah to Airport Plan',
        excerpt: 'Evening flight from Jeddah? When there is time, what to see in Al Balad and on the Corniche, sample plans and how to keep your bags in the car.',
        category: 'Travel Tips',
        date: DEC_29.iso,
        dateLabel: DEC_29.label,
        readTime: '9 min read',
        image: '/images/real/camry-makkah.webp',
        imageSize: { width: 900, height: 1200 },
        alt: 'Ahsas Cab Toyota Camry used for Makkah to Jeddah rides with sightseeing stops',
        author: BLOG_AUTHOR,
        tags: ['Jeddah', 'Al Balad', 'Corniche', 'Jeddah Stopover'],
    },
    {
        slug: slugOf(BLOG_PATHS.landingMadinah),
        title: 'Landing at Madinah Airport for Umrah: Step by Step to Your Hotel Near Masjid an Nabawi',
        excerpt: 'Immigration, bags, SIM, money, taxi fares and the short drive to Masjid an Nabawi, in the right order, with a plan for your first day in Madinah.',
        category: 'Guide',
        date: DEC_28.iso,
        dateLabel: DEC_28.label,
        readTime: '9 min read',
        image: '/images/real/staria-front.webp',
        imageSize: { width: 1400, height: 1359 },
        alt: 'Ahsas Cab Hyundai Staria ready to meet a family at Madinah Airport',
        author: BLOG_AUTHOR,
        tags: ['Madinah Airport', 'Umrah Arrival', 'Masjid an Nabawi', 'SIM Card'],
    },
    {
        slug: slugOf(BLOG_PATHS.leavingMadinah),
        title: 'Leaving Madinah: Hotel to Madinah Airport Departure Guide for Umrah Pilgrims',
        excerpt: 'When to leave your hotel, how to pack your bags and Zamzam, and what to expect at Madinah Airport on your last day in Madinah.',
        category: 'Travel Tips',
        date: DEC_28.iso,
        dateLabel: DEC_28.label,
        readTime: '9 min read',
        image: '/images/real/gmc-yukon-boot-suitcases.webp',
        imageSize: { width: 1000, height: 1379 },
        alt: 'Suitcases loaded in the boot of an Ahsas Cab GMC Yukon for the ride to the airport',
        author: BLOG_AUTHOR,
        tags: ['Madinah Airport', 'Umrah Departure', 'Zamzam', 'Airport Taxi'],
    },
    {
        slug: slugOf(BLOG_PATHS.whereToStayMadinah),
        title: 'Where to Stay in Madinah: Hotel Areas Near Masjid an Nabawi, Gates and Airport Transfers',
        excerpt: 'North or south of Masjid an Nabawi, the women’s gates, outer districts, how walking adds up over a day, and where your car can drop you.',
        category: 'Guide',
        date: DEC_28.iso,
        dateLabel: DEC_28.label,
        readTime: '10 min read',
        image: '/images/real/camry-hotel-wide.webp',
        imageSize: { width: 1400, height: 971 },
        alt: 'Ahsas Cab Toyota Camry dropping pilgrims at a hotel entrance',
        author: BLOG_AUTHOR,
        tags: ['Madinah Hotels', 'Masjid an Nabawi', 'Markaziyah', 'Hotel Transfer'],
    },
    {
        slug: slugOf(BLOG_PATHS.makkahMadinahTrain),
        title: 'Makkah to Madinah: Haramain Train vs Taxi vs Bus, Which Is Best?',
        excerpt: 'Train, bus or a car from hotel to hotel? Real cost by group size, door to door time, when to leave Makkah and which option suits your group.',
        category: 'Guide',
        date: DEC_27.iso,
        dateLabel: DEC_27.label,
        readTime: '9 min read',
        image: '/images/real/gmc-yukon-highway-petrol-stop.webp',
        imageSize: { width: 1000, height: 1333 },
        alt: 'Ahsas Cab GMC Yukon at a highway stop on the long drive between Makkah and Madinah',
        author: BLOG_AUTHOR,
        tags: ['Haramain Train', 'Makkah to Madinah', 'Intercity Bus', 'Umrah Taxi'],
    },
    {
        slug: slugOf(BLOG_PATHS.abyarAliMiqat),
        title: 'Madinah to Makkah for Umrah: Ihram at Masjid Dhul Hulayfah (Abyar Ali), Step by Step',
        excerpt: 'Where the Madinah Miqat is, what you find there, how long the stop takes and how to plan the day from your Madinah hotel to Umrah in Makkah.',
        category: 'Guide',
        date: DEC_27.iso,
        dateLabel: DEC_27.label,
        readTime: '9 min read',
        image: '/images/real/camry-hotel-entrance-night.webp',
        imageSize: { width: 1000, height: 1333 },
        alt: 'Ahsas Cab Toyota Camry at a hotel entrance, ready for an early pickup',
        author: BLOG_AUTHOR,
        tags: ['Abyar Ali', 'Miqat', 'Ihram', 'Madinah to Makkah'],
    },
    {
        slug: slugOf(BLOG_PATHS.daysItinerary),
        title: 'How Many Days in Makkah and Madinah? Umrah Itineraries for 7, 10 and 14 Days',
        excerpt: 'Simple night splits for 7, 10 and 14 day trips, Makkah first or Madinah first, sample itineraries and what every ride costs.',
        category: 'Travel Tips',
        date: DEC_27.iso,
        dateLabel: DEC_27.label,
        readTime: '10 min read',
        image: '/images/real/hiace-hotel-street.webp',
        imageSize: { width: 900, height: 675 },
        alt: 'Ahsas Cab Toyota Hiace outside a hotel, ready for a family Umrah trip',
        author: BLOG_AUTHOR,
        tags: ['Umrah Itinerary', 'Makkah', 'Madinah', 'Trip Planning'],
    },
    {
        slug: slugOf(BLOG_PATHS.trainBusTaxi),
        title: 'Jeddah Airport to Makkah: Taxi vs Haramain Train vs Bus, Which Is Best?',
        excerpt: 'Haramain train, SAPTCO bus, airport taxi or a prebooked car? Real costs by group size, door to door times and which option suits your group.',
        category: 'Guide',
        date: DEC_26.iso,
        dateLabel: DEC_26.label,
        readTime: '9 min read',
        image: '/images/real/camry-makkah.webp',
        imageSize: { width: 900, height: 1200 },
        alt: 'Ahsas Cab Toyota Camry used for Jeddah Airport to Makkah rides',
        author: BLOG_AUTHOR,
        tags: ['Haramain Train', 'SAPTCO Bus', 'Jeddah Airport', 'Makkah Taxi'],
    },
    {
        slug: slugOf(BLOG_PATHS.landingJeddah),
        title: 'Landing at Jeddah Airport for Umrah: Step by Step From the Plane to Your Makkah Hotel',
        excerpt: 'Ihram, immigration, bags, SIM, meeting your driver and the road to Makkah, in the right order, with a timeline to plan your Nusuk Umrah time.',
        category: 'Guide',
        date: DEC_26.iso,
        dateLabel: DEC_26.label,
        readTime: '10 min read',
        image: '/images/real/staria-hotel-entrance.webp',
        imageSize: { width: 900, height: 1200 },
        alt: 'Ahsas Cab Hyundai Staria at a Makkah hotel entrance after an airport pickup',
        author: BLOG_AUTHOR,
        tags: ['Jeddah Airport', 'Umrah Arrival', 'Ihram', 'Nusuk'],
    },
    {
        slug: slugOf(BLOG_PATHS.elderlyWheelchair),
        title: 'Jeddah Airport to Makkah With Elderly Parents or a Wheelchair: A Family Guide',
        excerpt: 'Airline wheelchair help, the right car, hotel areas, free Haram wheelchairs and Tanaqol carts for Tawaf and Sai, for families travelling with elders.',
        category: 'Accessibility',
        date: DEC_26.iso,
        dateLabel: DEC_26.label,
        readTime: '10 min read',
        image: '/images/real/staria-side.webp',
        imageSize: { width: 1400, height: 841 },
        alt: 'Hyundai Staria with a sliding side door, easy for elderly parents to get in',
        author: BLOG_AUTHOR,
        tags: ['Elderly Parents', 'Wheelchair', 'Accessible Umrah', 'Jeddah Airport'],
    },
];

/** Old posts that were replaced by a newer guide on the same topic (301 in next.config.ts). */
export const REPLACED_BLOG_SLUGS = new Set([
    'private-taxi-vs-haramain-train-umrah',
    'jeddah-airport-makkah-transport-guide',
    'tips-for-umrah-with-elderly-parents',
    'accessible-umrah-elderly-transport',
    'best-way-to-travel-between-makkah-and-madinah-complete-transport-guide',
    'makkah-to-madinah-road-trip-guide-2025',
    'best-3-city-umrah-itinerary-jeddah-makkah-madinah',
    'madinah-airport-pickup-and-drop-reliable-affordable-airport-transfer-service',
    'jeddah-to-madinah-transport-service-comfortable-hassle-free-travel',
    'jeddah-to-madinah-taxi',
]);
