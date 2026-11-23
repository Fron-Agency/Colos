import { NextRequest, NextResponse } from 'next/server'
import { localizedHref, matchLocalizedPath } from './lib/localized-routes'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'

const NOISE_PARAMS = new Set([
  'o',
  '_g',
  'fbclid',
  'gclid',
  'msclkid',
  'ttclid',
  'twclid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'utm_id',
  'ref',
  'source',
  'mc_cid',
  'mc_eid',
])

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  // /dp/* → 410 Gone
  if (pathname.startsWith('/dp/')) {
    return new NextResponse(null, {
      status: 410,
      headers: { 'X-Robots-Tag': 'noindex, nofollow' },
    })
  }

  // Strip noise query params → 301 to clean URL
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
    return NextResponse.redirect(new URL(cleanPath, siteUrl), { status: 301 })
  }

  // Add noindex header to API routes
  if (pathname.startsWith('/api/')) {
    const response = NextResponse.next()
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  const route = matchLocalizedPath(pathname)
  const canonical = localizedHref(route?.path ?? pathname, route?.lang ?? 'fr')
  if (canonical !== pathname) {
    const destination = request.nextUrl.clone()
    destination.pathname = canonical
    return NextResponse.redirect(destination, 308)
  }

  if (route) {
    const headers = new Headers(request.headers)
    headers.set('x-colos-language', route.lang)
    return NextResponse.next({ request: { headers } })
  }

  return NextResponse.next()
}

export const config = {
  // Explicitly exclude ALL Next.js internals and static files.
  // Never run middleware on /_next/ — doing so breaks CSS, JS, fonts.
  matcher: [
    '/((?!_next/static|_next/image|_next/webpack|favicon.ico|apple-icon.png|lo.svg|icon.svg|images/|locations.json|opengraph-image|sitemap.xml|robots.txt).*)',
  ],
}
