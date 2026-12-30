import { MetadataRoute } from 'next';
import { getBaseUrl } from '@/lib/url-utils';

/** Paths no crawler needs. */
const PRIVATE_PATHS = ['/admin/', '/api/', '/fleet-debug/'];

/**
 * AI assistants and AI search crawlers we welcome, so they can read the site and /llms.txt.
 * A crawler that matches its own group ignores the '*' group, so each group repeats the same rules.
 */
const AI_CRAWLERS = [
    'GPTBot', // OpenAI, ChatGPT
    'ChatGPT-User', // ChatGPT browsing on a user's request
    'OAI-SearchBot', // ChatGPT search
    'ClaudeBot', // Anthropic, Claude
    'Claude-User',
    'Claude-SearchBot',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended', // Gemini
    'Applebot-Extended',
    'CCBot',
];

export default function robots(): MetadataRoute.Robots {
    const siteUrl = getBaseUrl();
    return {
        // No separate Googlebot group: it would make Google ignore the '*' rules.
        // /_next/ stays crawlable so Google can render pages.
        rules: [
            { userAgent: '*', allow: '/', disallow: PRIVATE_PATHS },
            { userAgent: AI_CRAWLERS, allow: ['/', '/llms.txt'], disallow: PRIVATE_PATHS },
        ],
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}
