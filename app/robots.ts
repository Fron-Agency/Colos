import type { MetadataRoute } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'

// NOTE on query parameters (?o=, ?fbclid=, ?gclid=, etc.):
// robots.txt Disallow does NOT reliably block query-parameter variants —
// Google ignores wildcard patterns in the path for parameter-only differences.
// Parameter URL blocking is handled in middleware.ts (301 redirect to clean URL)
// and via Google Search Console → Settings → URL Parameters.
// Do NOT add *?param=* patterns here — they cause robots.txt parse errors.

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // ── Default: allow all content, block infrastructure ───────────────────
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',      // API routes — functional only, never index
          '/_next/',    // Next.js build artifacts
          '/dp/',       // Non-existent /dp/* routes (14,700 GSC 404s from scrapers)
        ],
      },
      // ── Googlebot — same rules, explicit for clarity ────────────────────────
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: [
          '/api/',
          '/_next/',
          '/dp/',
        ],
      },
      // ── Block aggressive SEO crawlers that don't respect crawl-delay ────────
      {
        userAgent: 'AhrefsBot',
        disallow: '/',
      },
      {
        userAgent: 'SemrushBot',
        disallow: ['/api/', '/dp/'],
      },
      {
        userAgent: 'MJ12bot',
        disallow: '/',
      },
      {
        userAgent: 'DotBot',
        disallow: '/',
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
