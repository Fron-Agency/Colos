import { available, languages, pages } from './lib/localized-routes'
import { landings } from './content/landing/manifest'
import type { NextConfig } from 'next'

if (process.env.VERCEL_ENV === 'production' && process.env.NEXT_PUBLIC_SEO_REVIEW === '1') {
  throw new Error('Disable SEO review mode for a production deployment')
}

// Time-sensitive landing content (premium year, deadlines) must be reviewed before it goes stale.
const today = new Date().toISOString().slice(0, 10)
for (const landing of landings)
  for (const [lang, meta] of Object.entries(landing.variants))
    if (meta?.status === 'published' && meta.reviewBy && meta.reviewBy <= today)
      console.warn(`[content] ${landing.id} (${lang}) ${meta.path} passed its review date ${meta.reviewBy}`)

const isDev = process.env.NODE_ENV === 'development'

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://static.cloudflareinsights.com https://www.googletagmanager.com https://tagmanager.google.com;
  style-src 'self' 'unsafe-inline' https://tagmanager.google.com https://fonts.googleapis.com;
  img-src 'self' blob: data: https://*.google-analytics.com https://*.googletagmanager.com https://ssl.gstatic.com https://www.gstatic.com;
  font-src 'self' https://fonts.gstatic.com;
  connect-src 'self' https://cloudflareinsights.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com;
  frame-src https://www.googletagmanager.com;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
`

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  htmlLimitedBots: /.*/,
  async rewrites() {
    const beforeFiles = pages.flatMap(page => languages.flatMap(lang => {
      const v = available(page, lang)
      return v && v.path !== page.internal ? [{
        source: v.path, destination: page.internal,
        has: [{ type: 'header' as const, key: 'x-colos-language', value: lang }],
      }] : []
    }))
    return { beforeFiles, afterFiles: [], fallback: [] }
  },

  async headers() {
    return [
      // ── Security + SEO headers for all routes ──────────────────────────────
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\n/g, '').replace(/\s{2,}/g, ' ').trim(),
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      // ── Noindex ALL API routes ──────────────────────────────────────────────
      // Belt-and-suspenders alongside robots.ts and middleware.
      // Prevents API endpoints from ever appearing in search results even if
      // Googlebot somehow follows a link to them.
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
          {
            key: 'Cache-Control',
            value: 'no-store',
          },
        ],
      },
      // ── Noindex /dp/* (extra layer for any cached CDN responses) ───────────
      {
        source: '/dp/(.*)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      // ── Long-cache immutable static assets ─────────────────────────────────
      {
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'X-Robots-Tag',
            value: 'noindex',
          },
        ],
      },
      // ── Cache public images ─────────────────────────────────────────────────
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
    ]
  },
}

export default nextConfig
