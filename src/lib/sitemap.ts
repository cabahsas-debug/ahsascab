import pricingData from '@/data/pricing.json';
import { staticBlogPosts } from '@/data/blog-posts';
import { blogService } from '@/services/blogService';
import { BLOG_GUIDES, REPLACED_BLOG_SLUGS } from '@/data/blog-guides';
import { getBaseUrl } from '@/lib/url-utils';

export interface SitemapEntry {
    loc: string;
    lastmod?: Date;
}

// Indexable public pages only. Do not list noindex pages (e.g. /booking, /rate/*)
// or paths without a page (they would 404).
const STATIC_PAGES = [
    '',
    '/umrah-taxi-service-saudi-arabia',
    '/fleet',
    '/routes',
    '/blog',
    '/about',
    '/contact',
    '/track-booking',
    '/safety',
    '/resources',
    '/services/jeddah-airport-transfer',
    '/services/makkah-madinah-taxi',
    '/services/madinah-airport-transfer',
    '/services/airport-transfers',
    '/services/hotel-transfers',
    '/services/intercity-transfer',
    '/services/ziyarat-tours',
    '/services/ramadan-transport',
    '/services/vip-transport',
    '/fleet/toyota-camry',
    '/fleet/hyundai-starex',
    '/fleet/hyundai-staria',
    '/fleet/toyota-hiace',
    '/fleet/toyota-coaster',
    '/privacy',
    '/terms',
    '/our-process',
    '/feedback',
    '/help',
    '/help/flight-delayed-jeddah-airport',
    '/help/cant-find-driver-jeddah-airport',
    '/help/no-saudi-sim-jeddah-airport',
    '/help/taxi-overcharging-jeddah-airport',
    '/help/too-much-luggage-umrah-taxi',
    '/help/haram-road-closures-makkah-hotel-pickup',
    '/help/nusuk-transport-booking-problem',
    '/help/late-for-flight-makkah-jeddah-airport',
    '/help/group-different-flights-umrah-pickup',
    '/help/cancel-change-umrah-taxi-booking',
    '/events',
    '/faq',
    '/events/ramadan-umrah-transport',
    '/events/last-10-nights-ramadan-makkah',
    '/events/eid-ul-fitr-makkah-madinah-transport',
    '/events/hajj-season-umrah',
    '/events/umrah-season-opening',
    '/disclaimer',
    '/cookie-preferences',
];

// Date each page's content last changed. Update it when you edit a page, so Google recrawls it sooner.
const PAGE_LASTMOD: Record<string, string> = {
    '': '2026-12-01',
    '/about': '2026-12-01',
    '/contact': '2026-11-29',
    '/track-booking': '2026-12-02',
    '/privacy': '2026-12-05',
    '/disclaimer': '2026-12-05',
    '/terms': '2026-12-05',
    '/our-process': '2026-12-05',
    '/feedback': '2026-12-06',
    '/fleet/hyundai-staria': '2026-12-07',
    '/fleet/hyundai-starex': '2026-12-07',
    '/fleet/toyota-hiace': '2026-12-07',
    '/fleet/toyota-camry': '2026-12-07',
    '/help': '2026-12-21',
    '/help/flight-delayed-jeddah-airport': '2026-12-21',
    '/help/cant-find-driver-jeddah-airport': '2026-12-21',
    '/help/no-saudi-sim-jeddah-airport': '2026-12-21',
    '/help/taxi-overcharging-jeddah-airport': '2026-12-22',
    '/help/too-much-luggage-umrah-taxi': '2026-12-22',
    '/help/haram-road-closures-makkah-hotel-pickup': '2026-12-22',
    '/help/nusuk-transport-booking-problem': '2026-12-23',
    '/help/late-for-flight-makkah-jeddah-airport': '2026-12-23',
    '/help/group-different-flights-umrah-pickup': '2026-12-23',
    '/help/cancel-change-umrah-taxi-booking': '2026-12-23',
    '/events': '2026-12-24',
    '/faq': '2026-12-27',
    '/events/ramadan-umrah-transport': '2026-12-24',
    '/events/last-10-nights-ramadan-makkah': '2026-12-24',
    '/events/eid-ul-fitr-makkah-madinah-transport': '2026-12-24',
    '/events/hajj-season-umrah': '2026-12-25',
    '/events/umrah-season-opening': '2026-12-25',
    '/umrah-taxi-service-saudi-arabia': '2026-12-04',
    '/services/makkah-madinah-taxi': '2026-12-03',
    '/services/jeddah-airport-transfer': '2026-12-03',
    '/services/madinah-airport-transfer': '2026-12-04',
    '/services/airport-transfers': '2026-12-02',
    '/services/hotel-transfers': '2026-12-02',
    '/services/intercity-transfer': '2026-12-02',
    '/services/ziyarat-tours': '2026-12-01',
    '/services/ramadan-transport': '2026-12-02',
    '/services/vip-transport': '2026-12-02',
    '/routes/makkah-to-jeddah-airport': '2026-12-05',
    '/routes/jeddah-airport-to-madinah': '2026-12-05',
};

// Route slugs that now 301 to a service page (see next.config.ts); keep them out of the sitemap.
const REDIRECTED_ROUTES = new Set(['makkah-to-madinah-taxi', 'jeddah-airport-to-makkah', 'madinah-airport-to-hotel']);

export function getSiteUrl(): string {
    return getBaseUrl().replace(/\/+$/, '');
}

export function getPageEntries(): SitemapEntry[] {
    const siteUrl = getSiteUrl();
    const routePages = pricingData.routes
        .filter((route) => route.slug && !REDIRECTED_ROUTES.has(route.slug))
        .map((route) => `/routes/${route.slug}`);

    return [...STATIC_PAGES, ...routePages].map((path) => ({
        loc: encodeURI(`${siteUrl}${path}`),
        lastmod: toValidDate(PAGE_LASTMOD[path]),
    }));
}

interface PostLike {
    slug: string;
    date?: Date | string;
    updatedAt?: Date | string;
    isPublished?: boolean;
}

async function loadPosts(): Promise<PostLike[]> {
    try {
        return await blogService.getPosts();
    } catch (error) {
        // DB unavailable: fall back to bundled posts so the post sitemap is never empty.
        console.warn('post-sitemap: DB fetch failed, using static posts:', error);
        return staticBlogPosts;
    }
}

function toValidDate(value?: Date | string): Date | undefined {
    if (!value) return undefined;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date;
}

export async function getPostEntries(): Promise<SitemapEntry[]> {
    const siteUrl = getSiteUrl();
    const posts = await loadPosts();

    const guides = BLOG_GUIDES.map((guide) => ({
        loc: `${siteUrl}/blog/${guide.slug}`,
        lastmod: toValidDate(guide.date),
    }));
    const cmsPosts = posts
        .filter((post) => post.slug && post.isPublished !== false && !REPLACED_BLOG_SLUGS.has(post.slug))
        .map((post) => ({
            loc: encodeURI(`${siteUrl}/blog/${post.slug}`),
            lastmod: toValidDate(post.updatedAt) ?? toValidDate(post.date),
        }));
    return [...guides, ...cmsPosts];
}

export function latestLastmod(entries: SitemapEntry[]): Date | undefined {
    return entries.reduce<Date | undefined>(
        (latest, { lastmod }) => (lastmod && (!latest || lastmod > latest) ? lastmod : latest),
        undefined
    );
}

function escapeXml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function renderEntries(tag: 'url' | 'sitemap', entries: SitemapEntry[]): string {
    return entries
        .map(({ loc, lastmod }) => {
            const lastmodTag = lastmod ? `<lastmod>${lastmod.toISOString()}</lastmod>` : '';
            return `<${tag}><loc>${escapeXml(loc)}</loc>${lastmodTag}</${tag}>`;
        })
        .join('\n');
}

const XML_HEADER = '<?xml version="1.0" encoding="UTF-8"?>';
const SITEMAP_NS = 'http://www.sitemaps.org/schemas/sitemap/0.9';

export function renderUrlset(entries: SitemapEntry[]): string {
    return `${XML_HEADER}\n<urlset xmlns="${SITEMAP_NS}">\n${renderEntries('url', entries)}\n</urlset>\n`;
}

export function renderSitemapIndex(entries: SitemapEntry[]): string {
    return `${XML_HEADER}\n<sitemapindex xmlns="${SITEMAP_NS}">\n${renderEntries('sitemap', entries)}\n</sitemapindex>\n`;
}

export function xmlResponse(xml: string): Response {
    return new Response(xml, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
}
