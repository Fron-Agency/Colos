import { NextRequest, NextResponse } from 'next/server'
import {
  matchLocalizedPath,
  origin,
  previewDrafts,
} from './lib/localized-routes'

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  const host = request.headers.get('host')?.split(':')[0]?.toLowerCase()
  const productionHost = host === 'colos.ch' || host === 'www.colos.ch'
  const path = url.pathname
  const route = matchLocalizedPath(path)
  const wrongOrigin =
    productionHost &&
    (host === 'www.colos.ch' ||
      (request.headers.get('x-forwarded-proto') ??
        url.protocol.replace(':', '')) === 'http')
  if (wrongOrigin || (route && path !== route.variant.path)) {
    const target = productionHost ? new URL(origin) : new URL(url)
    target.pathname = route?.variant.path ?? path
    target.search = url.search
    return NextResponse.redirect(target, 308)
  }

  if (path === '/dp' || path.startsWith('/dp/'))
    return new NextResponse(null, {
      status: 410,
      headers: { 'X-Robots-Tag': 'noindex' },
    })
  const headers = new Headers(request.headers)
  headers.delete('x-colos-language')
  headers.delete('x-colos-page')
  headers.set('x-colos-language', route?.lang ?? 'fr')
  if (route) headers.set('x-colos-page', route.page.id)
  const options = { request: { headers } }
  const response = NextResponse.next(options)
  if (!productionHost || previewDrafts || (route && !route.page.indexable))
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}

export const config = { matcher: ['/((?!_next/).*)'] }
