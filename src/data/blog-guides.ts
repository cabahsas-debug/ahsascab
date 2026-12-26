/**
 * Blog guides built as full pages (src/app/(public)/blog/<slug>/page.tsx).
 * They carry no structured data. The blog index and the post sitemap read this list.
 */

export const BLOG_PATHS = {
    trainBusTaxi: '/blog/jeddah-airport-to-makkah-train-bus-or-taxi',
    landingJeddah: '/blog/landing-at-jeddah-airport-for-umrah',
    elderlyWheelchair: '/blog/jeddah-airport-to-makkah-elderly-parents-wheelchair',
} as const;

export const BLOG_AUTHOR = 'Usman';

export const BLOG_GUIDES_PUBLISHED = { iso: '2026-12-26', label: '26 December 2026' };

export interface BlogGuide {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    date: string;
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
        slug: slugOf(BLOG_PATHS.trainBusTaxi),
        title: 'Jeddah Airport to Makkah: Taxi vs Haramain Train vs Bus, Which Is Best?',
        excerpt: 'Haramain train, SAPTCO bus, airport taxi or a prebooked car? Real costs by group size, door to door times and which option suits your group.',
        category: 'Guide',
        date: BLOG_GUIDES_PUBLISHED.iso,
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
        date: BLOG_GUIDES_PUBLISHED.iso,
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
        date: BLOG_GUIDES_PUBLISHED.iso,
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
]);
