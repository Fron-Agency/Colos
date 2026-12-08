// npm run seo:architecture — architecture classification and GSC indexing-priority register (ARCH-010).
// Inputs: the registry, the catalogue classification (content/registry/catalogue.ts), validator
// findings, and two crawl reports produced by `npm run seo:check`:
//   docs/seo/reports/architecture/live-check-local-build.json        (this code, `next start`)
//   docs/seo/reports/architecture/live-check-production-baseline.json (https://colos.ch, optional)
// Writes the register and URL lists to docs/seo/reports/architecture/. Priorities are for manual
// inspection and indexing requests only: they never change robots directives or the sitemap, and
// sitemap membership is not evidence that Google has indexed a URL.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { defaultIntent } from '../../lib/health-intents'
import { registry } from '../../content/registry'
import { seoRecords } from '../../content/registry/seo-index'
import { bodies } from '../../content/landing'
import { locales, type Locale, type PageDefinition } from '../../content/registry/types'
import { absoluteUrl } from '../../lib/registry'
import {
  architectureType,
  catalogue,
  catalogueFamily,
  navigationSection,
  type ArchitectureType,
} from '../../content/registry/catalogue'
import { loadContext } from './lib/load'
import { validate } from './lib/validate'
import { root } from './lib/generate'

const dir = join(root, 'docs/seo/reports/architecture')
mkdirSync(dir, { recursive: true })
type Row = Record<string, unknown> & { url: string }
const readCrawl = (file: string) => {
  const path = join(dir, file)
  if (!existsSync(path)) return undefined
  const json = JSON.parse(readFileSync(path, 'utf8')) as { date: string; failures: string[]; pages: Row[] }
  return { ...json, byUrl: new Map(json.pages.map((r) => [r.url, r])) }
}
const local = readCrawl('live-check-local-build.json')
const production = readCrawl('live-check-production-baseline.json')
if (!local) throw new Error('Run `npm run seo:check -- --base=http://localhost:<port>` and copy live-check.json to live-check-local-build.json first')
const failuresFor = (crawl: ReturnType<typeof readCrawl>, path: string) =>
  (crawl?.failures ?? []).filter((f) => f.startsWith(path + ':') || f.startsWith('internal link ' + path + ':'))

const { issues } = validate(loadContext())
const issuesFor = (id: string, lang: Locale, code: string) => issues.filter((i) => i.page === id && i.locale === lang && i.code === code)
const seoById = new Map(seoRecords.map((s) => [s.id, s]))
const byId = new Map(registry.map((d) => [d.id, d]))

const navLabel: Record<string, string> = {
  '/': 'Homepage',
  '/calculator': 'Premium calculator',
  '/services': 'Insurance catalogue',
  '/blog': 'Blog / guides',
  '/about': 'About COLOS',
  '/contact': 'Contact',
}
// Catalogue category of a page: its own family, or the family of its insurance line (parent chain).
function catalogueOf(d: PageDefinition) {
  for (let p: PageDefinition | undefined = d, i = 0; p && i < 6; p = p.parentId ? byId.get(p.parentId) : undefined, i++) {
    const family = catalogueFamily(p.id)
    if (family) return { family, category: catalogue.find((c) => c.id === family.category)! }
    const extra = catalogue.find((c) => c.extras?.includes(p!.id))
    if (extra) return { family: undefined, category: extra }
  }
}
function conversion(d: PageDefinition, type: ArchitectureType, lang: Locale) {
  const ref = d.locales[lang]?.body
  const form = ref ? bodies[ref]?.form : undefined
  const intent = form?.product ? `product ${form.product}` : `category ${defaultIntent(d.category ?? '') ?? 'general'}`
  switch (type) {
    case 'HOMEPAGE': return 'Hero CTA to the premium calculator + homepage enquiry form (product preselection)'
    case 'INSURANCE_CATALOGUE': return 'Product cards to each family page + premium calculator + contact form'
    case 'CALCULATOR': return 'Health premium calculator (Priminfo premiums) and quote request'
    case 'BLOG_INDEX': return 'Guides list to guide pages (each with its enquiry form) + catalogue link'
    case 'COMPANY_PAGE': return 'Contact page CTA'
    case 'CONTACT_PAGE': return 'Contact form'
    case 'LEGAL_PAGE': return 'none'
    default: return `On-page enquiry form #${form?.id ?? 'enquiry-form'} (${intent})`
  }
}

const header = [
  'url', 'locale', 'page_id', 'family_id', 'page_type', 'registry_page_type', 'primary_search_intent', 'primary_keyword',
  'parent_navigation_section', 'parent_catalogue', 'canonical_destination', 'conversion_destination',
  'http_status', 'canonical_status', 'hreflang_status', 'robots_status', 'sitemap_status', 'breadcrumb_status',
  'technical_indexability', 'editorial_readiness', 'translation_review', 'production_verification',
  'incoming_internal_links', 'internal_link_discoverability', 'indexing_priority', 'outstanding_issue',
]
const rows: Record<string, string | number>[] = []
for (const d of registry) {
  if (!d.indexable) continue
  for (const lang of locales) {
    const v = d.locales[lang]
    if (v?.status !== 'published') continue
    const url = absoluteUrl(v.path)
    const type = architectureType(d)!
    const seo = seoById.get(d.id)
    const live = local.byUrl.get(url)
    const prod = production?.byUrl.get(url)
    const localFailures = failuresFor(local, v.path)
    const prodFailures = failuresFor(production, v.path)
    const thin = issuesFor(d.id, lang, 'THIN_CONTENT')
    const signoff = issuesFor(d.id, lang, 'OWNER_SIGNOFF_PENDING').length > 0
    const cat = catalogueOf(d)
    const canonicalOk = live?.canonical === url
    const robotsOk = !/noindex/.test(String(live?.robots ?? ''))
    const technical = live?.http_status === 200 && canonicalOk && robotsOk && live?.hreflang_status === 'ok' && live?.sitemap_status === 'listed' && !localFailures.length
    const outstanding: string[] = []
    let priority: string
    if (!technical) {
      priority = 'HOLD'
      outstanding.push('Technical check failed: ' + (localFailures.join(' | ') || 'see live-check'))
    } else if (type === 'BLOG_INDEX') {
      priority = 'HOLD'
      outstanding.push('Blog editorial strategy not started: no article yet (guides index with honest empty state); indexability decision pending')
    } else if (thin.length) {
      priority = 'HOLD'
      outstanding.push(`Phase 02 editorial expansion pending: ${thin[0].message}`)
    } else if (type === 'HOMEPAGE' || type === 'INSURANCE_CATALOGUE' || type === 'CALCULATOR') priority = 'P0'
    else if (['INSURANCE_PRODUCT', 'BROKERAGE_SERVICE', 'QUOTE_REQUEST', 'LOCAL_LANDING_PAGE'].includes(type)) priority = 'P1'
    else if (type === 'INFORMATIONAL_GUIDE') priority = 'P2'
    else priority = 'P3'
    if (d.partialCluster) outstanding.push('Single-language legacy URL (no equivalents invented): ' + d.partialCluster)
    if (signoff) outstanding.push('AI-reviewed translation: owner sign-off pending')
    if (v.reviewBy) outstanding.push('Time-sensitive facts: review by ' + v.reviewBy)
    const incoming = Number(live?.incoming_links ?? 0)
    rows.push({
      url,
      locale: lang,
      page_id: d.id,
      family_id: catalogueFamily(d.id)?.code ?? '',
      page_type: type,
      registry_page_type: d.pageType,
      primary_search_intent: seo?.searchIntent ?? '',
      primary_keyword: seo?.keywords[lang]?.primary ?? '',
      parent_navigation_section: navLabel[navigationSection(d) ?? ''] ?? 'none',
      parent_catalogue: cat ? `${cat.category.heading.en}${cat.family && cat.family.id !== d.id ? ` (${cat.family.code})` : ''}` : 'none',
      canonical_destination: url,
      conversion_destination: conversion(d, type, lang),
      http_status: Number(live?.http_status ?? 0),
      canonical_status: canonicalOk ? 'self-referencing' : `mismatch (${live?.canonical})`,
      hreflang_status: String(live?.hreflang_status ?? 'not checked'),
      robots_status: robotsOk ? 'index,follow' : String(live?.robots),
      sitemap_status: String(live?.sitemap_status ?? 'not checked'),
      breadcrumb_status: String(live?.breadcrumb ?? (catalogueFamily(d.id) ? 'missing' : 'n/a')),
      technical_indexability: technical ? 'verified (local production build)' : 'failed',
      editorial_readiness: thin.length ? 'not ready (thin content)' : type === 'BLOG_INDEX' ? 'not ready (no articles)' : signoff ? 'published (AI-reviewed)' : 'published',
      translation_review: v.translationReview,
      production_verification: !prod
        ? 'not crawled'
        : `pre-release production: HTTP ${prod.http_status}${prodFailures.length ? `; ${prodFailures.length} issue(s) fixed by this release` : ', canonical/hreflang ok'}; this release not deployed`,
      incoming_internal_links: incoming,
      internal_link_discoverability: incoming >= 3 ? 'good' : incoming >= 1 ? 'linked (catalogue + 1 contextual)' : 'orphan',
      indexing_priority: priority,
      outstanding_issue: outstanding.join(' | '),
    })
  }
}
const order = ['P0', 'P1', 'P2', 'P3', 'HOLD']
rows.sort((a, b) => order.indexOf(String(a.indexing_priority)) - order.indexOf(String(b.indexing_priority)) || locales.indexOf(a.locale as Locale) - locales.indexOf(b.locale as Locale))

const csv = (v: unknown) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v))
const write = (file: string, lines: string[]) => writeFileSync(join(dir, file), lines.join('\n') + '\n')
write('COLOS_ARCHITECTURE_REGISTER.csv', [header.join(','), ...rows.map((r) => header.map((h) => csv(r[h])).join(','))])
const urls = (filter: (r: (typeof rows)[number]) => boolean) => rows.filter(filter).map((r) => String(r.url))
write('COLOS_ALL_206_CANONICAL_URLS.txt', urls(() => true))
write('COLOS_GSC_PRIORITY_READY_URLS.txt', urls((r) => r.indexing_priority !== 'HOLD'))
write('COLOS_GSC_HOLD_URLS.txt', urls((r) => r.indexing_priority === 'HOLD'))
for (const lang of locales) write(`COLOS_URLS_${lang.toUpperCase()}.txt`, urls((r) => r.locale === lang))

const count = (key: string) => rows.reduce<Record<string, number>>((acc, r) => ((acc[String(r[key])] = (acc[String(r[key])] ?? 0) + 1), acc), {})
console.log(`seo:architecture — ${rows.length} canonical URLs`, count('locale'))
console.log('page types', count('page_type'))
console.log('priorities', count('indexing_priority'))
if (rows.length !== 206) {
  console.error(`Expected the approved 206-URL inventory, found ${rows.length}`)
  process.exit(1)
}
