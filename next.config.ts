import type { NextConfig } from 'next'
import { localizedRewrites } from './lib/localized-routes'

const isDev = process.env.NODE_ENV === 'development'

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://static.cloudflareinsights.com;
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data:;
  font-src 'self';
  connect-src 'self' https://cloudflareinsights.com;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
`

const nextConfig: NextConfig = {
  async rewrites() {
    return { beforeFiles: localizedRewrites(), afterFiles: [], fallback: [] }
  },

  async redirects() {
    return [
      // ── Hard backstop: /dp/* → 410 Gone ────────────────────────────────────
      // Middleware already intercepts these, but next.config redirects fire at
      // the server/CDN edge before middleware when deployed on Vercel, so this
      // catches any edge case where middleware is bypassed (e.g. direct origin
      // hits, health checks from load balancers, ISR revalidation paths).
      //
      // We use permanent:true here (308/301). The middleware returns 410 for
      // the same paths which is stronger — Vercel CDN will pick up the 410
      // from middleware on live traffic. The redirect here is a safety net.
      {
        source: '/dp/:path*',
        destination: '/',
        permanent: true,
      },
      // ── Trailing slash normalisation ────────────────────────────────────────
      // Prevents /about/ and /about being treated as separate URLs.
      // Next.js handles this by default but explicit is safer.
      {
        source: '/:path+/',
        destination: '/:path+',
        permanent: true,
      },
    ]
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
