import type { MetadataRoute } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // ── Main rule: crawl content pages, block everything else ───────────────
      {
        userAgent: '*',
        allow: [
          '/',
          '/about',
          '/services',
          '/services/',
          '/calculator',
          '/blog',
          '/contact',
          '/impressum',
          '/privacy',
          '/sitemap.xml',
        ],
        disallow: [
          // API routes — never crawl
          '/api/',
          // Next.js build artifacts — should never appear as pages
          '/_next/',
          // /dp/* routes — 14,700 GSC 404s from affiliate/coupon scrapers
          // These URLs don't exist in this app and never will.
          '/dp/',
          // Query parameter URL variants — 842k Crawled Not Indexed
          // robots.txt disallow with query params is respected by Googlebot
          // when the parameter appears alone or with other noise params.
          '*?o=*',
          '*?_g=*',
          '*?fbclid=*',
          '*?gclid=*',
          '*?msclkid=*',
          '*?ttclid=*',
          '*?twclid=*',
          '*?utm_source=*',
          '*?utm_medium=*',
          '*?utm_campaign=*',
          '*?utm_content=*',
          '*?utm_term=*',
          '*?utm_id=*',
          '*?ref=*',
          '*?mc_cid=*',
          '*?mc_eid=*',
        ],
      },
      // ── Block all crawlers from API routes explicitly ───────────────────────
      {
        userAgent: 'Googlebot',
        disallow: ['/api/', '/_next/', '/dp/'],
      },
      // ── Block known bad bots that generate /dp/* traffic ───────────────────
      // These user agents are commonly associated with affiliate scrapers and
      // coupon aggregators that generate the /dp/cash-discount/* URL pattern.
      {
        userAgent: 'AhrefsBot',
        disallow: ['/'],
      },
      {
        userAgent: 'SemrushBot',
        disallow: ['/dp/', '/api/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
