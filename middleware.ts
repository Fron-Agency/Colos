import { NextRequest, NextResponse } from 'next/server'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'

// Parameters that pollute the URL space but don't change content.
// Any URL containing only these params gets a canonical redirect to the clean URL.
const NOISE_PARAMS = new Set([
  'o',        // unknown session/order param — 842k Crawled Not Indexed
  '_g',       // session tracking
  'fbclid',   // Facebook Click ID
  'gclid',    // Google Click ID
  'msclkid',  // Microsoft Click ID
  'ttclid',   // TikTok Click ID
  'twclid',   // Twitter/X Click ID
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'utm_id',
  'ref',
  'source',
  'mc_cid',   // Mailchimp campaign ID
  'mc_eid',   // Mailchimp email ID
])

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  // ── 1. Block external hits on /_next/static assets ─────────────────────────
  // These should never be indexed. If a request arrives here via rewrite or
  // an external link, return 404 immediately. (Normal Next.js serving of
  // static assets never passes through middleware.)
  if (pathname.startsWith('/_next/')) {
    return new NextResponse(null, { status: 404 })
  }

  // ── 2. /dp/* → 410 Gone ────────────────────────────────────────────────────
  // 14,700 GSC 404s come from /dp/cash-discount/*, /dp/promo-code/*, etc.
  // These URLs are NOT part of this application. They originate from affiliate
  // link scrapers, coupon aggregators, or malware-injected backlinks that mimic
  // Amazon's /dp/ product URL pattern.
  //
  // 410 Gone (not 301, not 404) signals to Google: "this URL never existed here,
  // stop crawling it". Google de-indexes 410s faster than 404s.
  if (pathname.startsWith('/dp/')) {
    return new NextResponse(null, {
      status: 410,
      headers: {
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  }

  // ── 3. Strip noise query parameters → canonical redirect ───────────────────
  // If the URL has ANY noise parameter, strip ALL noise params and 301 redirect
  // to the clean URL. This collapses the 842k "Crawled Not Indexed" variants.
  //
  // Logic: build the set of params that should REMAIN (non-noise params).
  // If the remaining set is smaller than the original, a redirect is needed.
  const remainingParams = new URLSearchParams()
  let hasNoise = false

  for (const [key, value] of searchParams.entries()) {
    if (NOISE_PARAMS.has(key)) {
      hasNoise = true
    } else {
      remainingParams.append(key, value)
    }
  }

  if (hasNoise) {
    const cleanPath =
      pathname + (remainingParams.toString() ? `?${remainingParams.toString()}` : '')

    return NextResponse.redirect(new URL(cleanPath, siteUrl), {
      status: 301,
      headers: {
        // Tell crawlers: the destination is the canonical version
        'Cache-Control': 'public, max-age=3600',
        'X-Robots-Tag': 'noindex',
      },
    })
  }

  // ── 4. Continue to Next.js routing ─────────────────────────────────────────
  const response = NextResponse.next()

  // Add X-Robots-Tag: noindex to API routes (belt-and-suspenders alongside robots.ts)
  if (pathname.startsWith('/api/')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }

  return response
}

export const config = {
  // Run on ALL paths except Next.js internals and static files served normally.
  // We intentionally include /_next/ here so we can return 404 for external
  // requests to static asset URLs that somehow reach middleware.
  matcher: [
    '/((?!_next/image|favicon.ico|apple-icon.png|lo.svg|icon.svg|images/|locations.json|og-image.png|sitemap.xml|robots.txt).*)',
  ],
}
