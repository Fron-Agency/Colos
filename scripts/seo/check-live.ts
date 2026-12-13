// npm run seo:check -- --base=http://localhost:3124    (against `next start`; sends Host: colos.ch)
// npm run seo:check -- --base=https://colos.ch          (production verification)
// Every expectation is derived from the registry: published URLs, canonicals, hreflang clusters,
// html lang, sitemap membership, aliases (one 308 hop), drafts (404) and internal links.
// Writes docs/seo/reports/live-check.json. Exits 1 on any failure.
import http from 'node:http'
import https from 'node:https'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defaultIntent } from '../../lib/health-intents'
import { load } from 'cheerio'
import { productIntent } from '../../lib/home-content'
import { bodies } from '../../content/landing'
import { registry } from '../../content/registry'
import { locales } from '../../content/registry/types'
import { absoluteUrl, alternatesFor, toPages } from '../../lib/registry'
import { architectureType, catalogueFamilies } from '../../content/registry/catalogue'
import { arg } from './lib/load'
import { root } from './lib/generate'

const base = new URL(arg('base') ?? 'http://localhost:3000')
const live = base.hostname === 'colos.ch'
type Res = { status: number; headers: http.IncomingHttpHeaders; body: string }

function get(path: string, target = base): Promise<Res> {
  return new Promise((resolve, reject) => {
    const lib = target.protocol === 'https:' ? https : http
    const req = lib.request(
      {
        host: target.hostname,
        port: target.port || undefined,
        path: encodeURI(path),
        headers: live
          ? { 'user-agent': 'colos-seo-check' }
          : { host: 'colos.ch', 'x-forwarded-proto': 'https', 'user-agent': 'colos-seo-check' },
      },
      (res) => {
        let body = ''
        res.setEncoding('utf8')
        res.on('data', (c) => (body += c))
        res.on('end', () => resolve({ status: res.statusCode ?? 0, headers: res.headers, body }))
      },
    )
    req.on('error', reject)
    req.setTimeout(30000, () => req.destroy(new Error('timeout ' + path)))
    req.end()
  })
}
const rel = (url = '') => url.replace(/^https:\/\/colos\.ch/, '') || '/'

const failures: string[] = []
const fail = (msg: string) => failures.push(msg)
const pages = toPages(registry)
const rows: Record<string, unknown>[] = []
const linkSet = new Set<string>()
const titles = new Map<string, string>()
// Internal link graph: page URL path -> distinct internal paths it links to (self excluded).
const outgoing = new Map<string, Set<string>>()
const pathOf = (id: string, lang: (typeof locales)[number]) => pages.find((p) => p.id === id)?.variants[lang]

async function checkPage(page: (typeof pages)[number], lang: (typeof locales)[number]) {
  const v = page.variants[lang]!
  const res = await get(v.path)
  const row: Record<string, unknown> = { page_id: page.id, locale: lang, url: absoluteUrl(v.path), http_status: res.status }
  rows.push(row)
  if (res.status !== 200) {
    fail(`${v.path}: HTTP ${res.status}`)
    return
  }
  const $ = load(res.body)
  const htmlLang = $('html').attr('lang')
  const canonical = $('link[rel="canonical"]').attr('href')
  const robots = $('meta[name="robots"]').attr('content') ?? ''
  const xRobots = String(res.headers['x-robots-tag'] ?? '')
  const hreflang: Record<string, string> = {}
  $('link[rel="alternate"][hreflang], link[rel="alternate"][hrefLang]').each((_, el) => {
    hreflang[$(el).attr('hreflang') ?? $(el).attr('hrefLang')!] = $(el).attr('href')!
  })
  const title = $('title').first().text()
  const description = $('meta[name="description"]').attr('content') ?? ''
  const h1 = $('h1').length
  Object.assign(row, { canonical, robots, title, h1 })
  if (htmlLang !== lang + '-CH') fail(`${v.path}: html lang ${htmlLang}`)
  if (!title.trim() || !description.trim()) fail(`${v.path}: missing title/description`)
  if (h1 !== 1) fail(`${v.path}: ${h1} <h1>`)
  if (['service', 'guide', 'local', 'quote'].includes(page.pageType)) {
    const product = v.body ? bodies[v.body]?.form?.product : undefined
    const field = product ? $('[data-enquiry-intent]') : $('#contact-insurance')
    const actualIntent = product ? field.attr('data-enquiry-intent') : field.find('option[selected]').attr('value')
    const expectedIntent = product ? productIntent[product] : defaultIntent(page.category ?? '')
    if (field.length !== 1 || actualIntent !== expectedIntent)
      fail(`${v.path}: missing or incorrect enquiry category`)
    const cta = $('main header a[data-lead-cta="consultation"]').first().attr('href')
    const anchor = cta?.startsWith('#') && $('[id]').toArray().find(node => $(node).attr('id') === cta.slice(1))
    if (!anchor || !$(anchor).parent().find('form').length) fail(`${v.path}: primary CTA must reach the enquiry form`)
  }
  if (page.indexable) {
    if (canonical !== absoluteUrl(v.path)) fail(`${v.path}: canonical ${canonical}`)
    if (/noindex/.test(robots + xRobots)) fail(`${v.path}: noindex on an indexable page`)
    const expected = alternatesFor(page)
    const same = JSON.stringify(Object.entries(hreflang).sort()) === JSON.stringify(Object.entries(expected).sort())
    row.hreflang_status = same ? 'ok' : 'mismatch'
    if (!same) fail(`${v.path}: hreflang ${JSON.stringify(hreflang)} expected ${JSON.stringify(expected)}`)
    const key = lang + '|' + title
    if (titles.has(key)) fail(`${v.path}: duplicate title with ${titles.get(key)}`)
    titles.set(key, v.path)
  } else if (!/noindex/.test(robots + xRobots)) fail(`${v.path}: non-indexable page without noindex`)
  const links = new Set<string>()
  $('a[href^="/"]').each((_, el) => {
    const href = $(el).attr('href')!.split(/[?#]/)[0]
    if (href && !href.startsWith('/_next') && !/\.(png|svg|ico|webp|jpe?g|css|js|json|txt|xml)$/.test(href)) {
      linkSet.add(href)
      if (href !== v.path) links.add(href)
    }
  })
  outgoing.set(v.path, links)
  row.architecture_type = architectureType(page)
  row.outgoing_links = links.size

  // The catalogue lists commercial families and the blog lists only published editorial articles.
  if (page.id === 'services') {
    const missing = catalogueFamilies.filter((f) => !links.has(pathOf(f.id, lang)?.path ?? '?')).map((f) => f.code)
    row.catalogue_coverage = `${catalogueFamilies.length - missing.length}/${catalogueFamilies.length}`
    if (missing.length) fail(`${v.path}: catalogue misses ${missing.join(', ')}`)
  }
  if (page.id === 'blog') {
    const listed = new Set<string>()
    $('#blog a[href^="/"]').each((_, el) => { listed.add($(el).attr('href')!.split(/[?#]/)[0]) })
    for (const p of pages) {
      const type = architectureType(p)
      const path = p.variants[lang]?.path
      if (path && listed.has(path) && type !== 'BLOG_ARTICLE')
        fail(`${v.path}: blog lists ${type} ${p.id}`)
    }
    const articles = pages.filter(p => architectureType(p) === 'BLOG_ARTICLE' && p.variants[lang]?.published)
    if (listed.size !== articles.length || articles.some(p => !listed.has(p.variants[lang]!.path)))
      fail(v.path + ': blog index does not list exactly the published articles for this locale')
    if ($('main form, main [data-lead-cta]').length) fail(v.path + ': commercial module on blog index')
    if (/BlogPosting|"@type":"Article"/.test(res.body)) fail(`${v.path}: article schema on the blog index`)
  }
  // Commercial families carry Home > Catalogue > Page breadcrumbs (visible and BreadcrumbList).
  if (catalogueFamilies.some((f) => f.id === page.id)) {
    const expected = ['home', 'services', page.id].map((id) => absoluteUrl(pathOf(id, lang)!.path))
    type Node = { '@type'?: string; '@graph'?: Node[]; itemListElement?: { item: string }[] }
    const nodes = $('script[type="application/ld+json"]').toArray().flatMap((el): Node[] => {
      const json = JSON.parse($(el).text()) as Node
      return json['@graph'] ?? [json]
    })
    const crumbs = nodes.find((n) => n['@type'] === 'BreadcrumbList')?.itemListElement?.map((i) => i.item) ?? []
    row.breadcrumb = crumbs.length ? 'ok' : 'missing'
    if (JSON.stringify(crumbs) !== JSON.stringify(expected)) {
      row.breadcrumb = 'mismatch'
      fail(`${v.path}: BreadcrumbList ${JSON.stringify(crumbs)} expected ${JSON.stringify(expected)}`)
    }
  }
}

async function pool<T>(items: T[], size: number, fn: (item: T) => Promise<void>) {
  const queue = [...items]
  await Promise.all(Array.from({ length: size }, async () => {
    for (let item = queue.shift(); item !== undefined; item = queue.shift()) await fn(item)
  }))
}

const published = pages.flatMap((p) => locales.flatMap((l) => (p.variants[l]?.published ? [[p, l] as const] : [])))
await pool(published, 6, ([p, l]) => checkPage(p, l))

// Sitemap = exactly the published indexable URLs.
const sm = await get('/sitemap.xml')
const locs = new Set([...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))
const expectedUrls = new Set(published.filter(([p]) => p.indexable).map(([p, l]) => absoluteUrl(p.variants[l]!.path)))
for (const u of expectedUrls) if (!locs.has(u)) fail(`sitemap missing ${u}`)
for (const u of locs) if (!expectedUrls.has(u)) fail(`sitemap has unexpected ${u}`)
for (const r of rows) r.sitemap_status = locs.has(String(r.url)) ? 'listed' : 'not listed'

// robots.txt
const robots = await get('/robots.txt')
if (!/Sitemap: https:\/\/colos\.ch\/sitemap\.xml/.test(robots.body)) fail('robots.txt: missing Sitemap line')
if (/User-agent: \*\s*\nDisallow: \/\s*$/m.test(robots.body)) fail('robots.txt blocks everything')

// Aliases: exactly one 308 hop to the canonical path. Drafts and unknown URLs: 404.
const redirects: Record<string, unknown>[] = []
for (const p of pages)
  for (const l of locales) {
    const v = p.variants[l]
    if (!v) continue
    if (!v.published) {
      const r = await get(v.path)
      if (r.status !== 404) fail(`draft ${v.path}: HTTP ${r.status} (expected 404)`)
      continue
    }
    for (const a of v.aliases) {
      const r = await get(a)
      const to = rel(String(r.headers.location ?? ''))
      redirects.push({ old_url: absoluteUrl(a), new_url: absoluteUrl(v.path), redirect_status: r.status })
      if (r.status !== 308 || to !== v.path) fail(`alias ${a}: ${r.status} -> ${to} (expected 308 -> ${v.path})`)
    }
  }
for (const path of ['/this-page-does-not-exist', '/de/does-not-exist', '/en/does-not-exist', '/it/does-not-exist', '/advice/health-family', '/de/services/assurance-sante']) {
  const r = await get(path)
  if (r.status !== 404) fail(`${path}: HTTP ${r.status} (expected 404)`)
  else if (path.startsWith('/de/') && !/lang="de-CH"/.test(r.body)) fail(`${path}: 404 page not in German`)
}

// Internal links found on published pages must answer 200 directly (no redirect).
await pool([...linkSet], 6, async (href) => {
  const r = await get(href)
  if (r.status !== 200) fail(`internal link ${href}: HTTP ${r.status}${r.headers.location ? ' -> ' + r.headers.location : ''}`)
})

// Discoverability: every published indexable URL needs at least one crawlable incoming link
// from another published page (the sitemap is not a discovery path).
const incoming = new Map<string, number>()
for (const links of outgoing.values()) for (const href of links) incoming.set(href, (incoming.get(href) ?? 0) + 1)
for (const r of rows) {
  const path = rel(String(r.url))
  r.incoming_links = incoming.get(path) ?? 0
  if (expectedUrls.has(String(r.url)) && !r.incoming_links) fail(`${path}: orphan (no incoming internal link)`)
}

// Host canonicalisation (production only).
if (live) {
  const r = await get('/contact', new URL('http://colos.ch'))
  if (r.status !== 308 || r.headers.location !== 'https://colos.ch/contact') fail(`http://colos.ch/contact: ${r.status} -> ${r.headers.location}`)
  try {
    const w = await get('/contact', new URL('https://www.colos.ch'))
    if (![301, 308].includes(w.status) || !String(w.headers.location).startsWith('https://colos.ch/')) fail(`https://www.colos.ch/contact: ${w.status} -> ${w.headers.location}`)
  } catch (e) {
    fail(`https://www.colos.ch: ${(e as Error).message} (DNS record missing?)`)
  }
}

const out = join(root, 'docs/seo/reports')
mkdirSync(out, { recursive: true })
writeFileSync(join(out, 'live-check.json'), JSON.stringify({ base: base.origin, date: new Date().toISOString(), failures, pages: rows, redirects, internalLinks: linkSet.size }, null, 2) + '\n')
console.log(`seo:check ${base.origin} — ${published.length} published URLs, ${expectedUrls.size} in sitemap, ${linkSet.size} internal links, ${redirects.length} aliases`)
if (failures.length) {
  console.log(`\nFAILURES (${failures.length})`)
  for (const f of failures) console.log('  ' + f)
  process.exit(1)
}
console.log('All live checks passed.')
