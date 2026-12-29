import { getBaseUrl } from '@/lib/url-utils';
import { BUSINESS_ADDRESS_LINE, BUSINESS_EMAIL, BUSINESS_PHONE } from '@/lib/contact';
import { CONTACT, DRIVERS, FARE_ROUTES, FARE_VEHICLES, PRICES_UPDATED, type Fare } from '@/data/home-content';
import { BLOG_GUIDES } from '@/data/blog-guides';
import { HELP_POSTS } from '@/data/help-content';
import { EVENT_POSTS, UMRAH_1448 } from '@/data/events-content';
import { FAQ_PATH } from '@/data/faq-hub';

// llms.txt (https://llmstxt.org): a plain Markdown summary of the site for AI assistants.
// Built from the same data as the pages, so fares, contact details and post lists never drift.

export const revalidate = 3600;

const PAGES: [string, string, string][] = [
    ['/', 'Home', 'Fixed fare Umrah taxi in Makkah, Madinah and Jeddah, full rate list'],
    ['/umrah-taxi-service-saudi-arabia', 'Umrah taxi service in Saudi Arabia', 'How the service works across the three cities'],
    ['/services/jeddah-airport-transfer', 'Jeddah Airport to Makkah taxi', 'Airport pickup after landing, in Ihram'],
    ['/routes/makkah-to-jeddah-airport', 'Makkah hotel to Jeddah Airport', 'Departure rides and timing'],
    ['/services/makkah-madinah-taxi', 'Makkah to Madinah taxi', 'Hotel to hotel between the two cities, Miqat stop on the return'],
    ['/services/madinah-airport-transfer', 'Madinah Airport to hotel', 'Pickup and drop at Prince Mohammad bin Abdulaziz Airport'],
    ['/routes/jeddah-airport-to-madinah', 'Jeddah Airport to Madinah hotel', 'Direct road transfer'],
    ['/services/airport-transfers', 'Airport transfers', 'All airport rides'],
    ['/services/hotel-transfers', 'Makkah and Madinah hotel transfers', 'Hotel moves and station rides inside each city'],
    ['/services/intercity-transfer', 'Intercity transfers', 'Taif and other cities'],
    ['/services/ziyarat-tours', 'Ziyarat tours', 'Makkah and Madinah holy sites with a driver'],
    ['/services/ramadan-transport', 'Ramadan transport', 'Rides in Ramadan'],
    ['/services/vip-transport', 'VIP transport', 'GMC Yukon rides'],
    ['/fleet', 'Fleet', 'Camry, Staria, Starex, Hiace, GMC Yukon and Coaster'],
    [FAQ_PATH, 'Umrah taxi FAQ', '100 answers on fares, airports, Ihram, luggage and booking'],
    ['/help', 'Travel problems and help', 'Step by step fixes for common travel problems'],
    ['/events', 'Ramadan, Eid and Hajj season', 'Seasonal transport guides'],
    ['/blog', 'Blog', 'Umrah travel guides'],
    ['/about', 'About Ahsas Cab', 'The team and how we work'],
    ['/contact', 'Contact', 'WhatsApp, phone and office'],
];

const sar = (f: Fare) => (typeof f === 'number' ? `SAR ${f.toLocaleString('en-US')}` : f);

function fareTable(): string {
    const head = `| Route | ${FARE_VEHICLES.map((v) => v.name).join(' | ')} |`;
    const line = `|${' --- |'.repeat(FARE_VEHICLES.length + 1)}`;
    const rows = FARE_ROUTES.map((r) => `| ${r.name} | ${FARE_VEHICLES.map((v) => sar(r.fares[v.id])).join(' | ')} |`);
    return [head, line, ...rows].join('\n');
}

export function GET() {
    const base = getBaseUrl();
    const url = (path: string) => `${base}${path === '/' ? '' : path}`;
    const list = (items: { href: string; title: string; note?: string }[]) =>
        items.map((i) => `- [${i.title}](${url(i.href)})${i.note ? `: ${i.note}` : ''}`).join('\n');

    const body = `# Ahsas Cab

> Ahsas Cab (Ahsas Alrihlat) is an Umrah taxi and transfer service based in Al Jamiah, Makkah, serving pilgrims since 2015. Private cars with a driver between Jeddah Airport, Makkah, Madinah and Madinah Airport, plus Ziyarat tours and hourly hire. One fixed price for the whole car, bags included; you pay after the ride, in cash or by card, with no deposit and no cancellation charge.

## Key facts

- Office: ${BUSINESS_ADDRESS_LINE}, Saudi Arabia
- WhatsApp and phone: ${BUSINESS_PHONE.display} (WhatsApp 24 hours; office ${CONTACT.officeHours.toLowerCase()})
- Email: ${BUSINESS_EMAIL}
- Languages: Urdu, Arabic and English
- Drivers: ${DRIVERS.join(', ')}
- Booking: message on WhatsApp with the route, date, time, people and bags; the car and fixed fare are confirmed in minutes
- Leaving Makkah for a flight: reach Jeddah Airport about 4 hours before an international flight, so leave the Makkah hotel about 5.5 to 6 hours before take off
- Umrah season 1448: last entry for Umrah visa holders ${UMRAH_1448.lastEntry}, last departure ${UMRAH_1448.lastDeparture}

## Fixed fares per car (rate list, ${PRICES_UPDATED})

${fareTable()}

## Main pages

${PAGES.map(([href, title, note]) => `- [${title}](${url(href)}): ${note}`).join('\n')}

## Blog guides

${list(BLOG_GUIDES.map((g) => ({ href: `/blog/${g.slug}`, title: g.title, note: g.excerpt })))}

## Travel help

${list(HELP_POSTS.map((p) => ({ href: p.href, title: p.title, note: p.summary })))}

## Seasons and events

${list(EVENT_POSTS.map((p) => ({ href: p.href, title: p.title, note: p.summary })))}

## Optional

- [Sitemap](${base}/sitemap.xml)
- [Privacy policy](${base}/privacy)
- [Terms](${base}/terms)
`;

    return new Response(body, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}
