import { NextRequest, NextResponse } from 'next/server'
import {
  matchLocalizedPath,
  origin,
  previewDrafts,
} from './lib/localized-routes'
import { isRetired } from './lib/retired-routes'
import { localeOfPath } from './lib/registry'
import { isLeadCountryAllowed, leadCountry, leadEndpoints } from './lib/lead-geo'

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

  // Leads are accepted only from Switzerland and nearby countries (see lib/lead-geo.ts).
  if (request.method === 'POST' && leadEndpoints.includes(path)) {
    const country = leadCountry(request.headers)
    if (!isLeadCountryAllowed(country)) {
      console.warn('[lead-geo] blocked lead submission', { country, path })
      return NextResponse.json({ error: 'region_not_supported' }, { status: 403 })
    }
  }

  // Approved retirement of pages: a real 410 (no redirect, no 200 page).
  if (isRetired(path)) return gone(path)

  if (path === '/dp' || path.startsWith('/dp/'))
    return new NextResponse(null, {
      status: 410,
      headers: { 'X-Robots-Tag': 'noindex' },
    })
  const headers = new Headers(request.headers)
  headers.delete('x-colos-language')
  headers.delete('x-colos-page')
  // Unknown paths (404) still render in the language of their prefix.
  headers.set('x-colos-language', route?.lang ?? localeOfPath(path))
  if (route) headers.set('x-colos-page', route.page.id)
  const options = { request: { headers } }
  const response = NextResponse.next(options)
  if (!productionHost || previewDrafts || (route && !route.page.indexable))
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}

const goneCopy = {
  fr: ['Page supprimée', 'Cette page n’existe plus. Retrouvez nos assurances sur la page d’aperçu.', 'Nos assurances', '/assurances'],
  de: ['Seite entfernt', 'Diese Seite existiert nicht mehr. Unsere Versicherungen finden Sie in der Übersicht.', 'Unsere Versicherungen', '/de/versicherungen'],
  en: ['Page removed', 'This page no longer exists. You will find our insurance lines in the overview.', 'Our insurance', '/en/insurance'],
  it: ['Pagina rimossa', 'Questa pagina non esiste più. Trova le nostre assicurazioni nella panoramica.', 'Le nostre assicurazioni', '/it/assicurazioni'],
}

function gone(path: string) {
  const lang = localeOfPath(path)
  const [title, text, label, href] = goneCopy[lang]
  return new NextResponse(
    `<!doctype html><html lang="${lang}-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | COLOS</title></head><body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem;line-height:1.6"><h1>${title}</h1><p>${text}</p><p><a href="${href}">${label}</a> · <a href="/">colos.ch</a></p></body></html>`,
    { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  )
}

export const config = { matcher: ['/((?!_next/).*)'] }
