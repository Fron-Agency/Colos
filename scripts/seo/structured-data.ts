// npm run seo:schema [-- --vocab=<schemaorg-current-https.jsonld>] [-- --dump=<dir>]
// Structured data checks for every published page variant, all in memory (no server needed):
// - graph integrity: unique @id per graph, every reference resolves (in the graph or to a
//   published page's entity), one company entity identical in all four languages
// - page type per architecture type, canonical URL, language, localized breadcrumbs
// - Google feature requirements (Organization/LocalBusiness, BreadcrumbList, FAQPage,
//   SoftwareApplication) and the review rules (no self-serving or reused ratings)
// - optional: every type and property exists in the schema.org vocabulary and the property
//   applies to the type (domainIncludes, with inheritance), like the Schema Markup Validator
// - fixture: a new service page in all four languages inherits the full schema
// Exits 1 on errors. Warnings list the non-critical items that cannot be resolved with verified data.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { architectureType, catalogueFamily } from '../../content/registry/catalogue'
import { locales } from '../../content/registry/types'
import { trailFor } from '../../lib/breadcrumbs'
import { absoluteUrl, available, pageById, pages, type Language, type Page } from '../../lib/localized-routes'
import { ids, structuredData, visibleFaq } from '../../lib/structured-data'
import { arg } from './lib/load'

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- JSON-LD nodes are untyped JSON
type Node = Record<string, any>
const errors: string[] = []
const warnings = new Set<string>()
const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`)
const types = (n: Node): string[] => (Array.isArray(n['@type']) ? n['@type'] : n['@type'] ? [n['@type']] : [])

// Every published variant and the @ids its page may define.
const published = pages.flatMap((page) => locales.flatMap((lang) => (available(page, lang) && page.indexable ? [{ page, lang }] : [])))
const knownIds = new Set<string>(Object.values(ids))
const graphs = new Map<string, Node[]>()
for (const { page, lang } of published) {
  const g = structuredData(page, lang)['@graph'] as Node[]
  graphs.set(`${page.id}/${lang}`, g)
  for (const n of g) if (n['@id']) knownIds.add(n['@id'])
}

// Walks a node tree, calling fn on every object (with its parent key).
function walk(value: unknown, fn: (n: Node, key: string) => void, key = '') {
  if (Array.isArray(value)) value.forEach((v) => walk(v, fn, key))
  else if (value && typeof value === 'object') {
    fn(value as Node, key)
    for (const [k, v] of Object.entries(value)) walk(v, fn, k)
  }
}

// ------------------------------------------------------------------ per page checks
function checkGraph(where: string, page: Page, lang: Language, g: Node[]) {
  const v = available(page, lang)!
  const url = absoluteUrl(v.path)
  const base = new URL(url).href
  const local = new Set<string>()
  for (const n of g) {
    if (!n['@id']) err(where, `top-level ${types(n)} without @id`)
    else if (local.has(n['@id'])) err(where, `duplicate entity ${n['@id']}`)
    else local.add(n['@id'])
  }
  walk(g, (n, key) => {
    const keys = Object.keys(n)
    if (keys.length === 1 && keys[0] === '@id' && !local.has(n['@id']) && !knownIds.has(n['@id'])) err(where, `unresolved reference ${n['@id']} (${key})`)
    for (const [k, val] of Object.entries(n)) {
      if (val === undefined || val === null || val === '') err(where, `empty value ${k}`)
      if (typeof val === 'string' && /\]\(|\*\*|undefined|NaN/.test(val)) err(where, `unrendered markup or placeholder in ${k}: ${val.slice(0, 60)}`)
    }
    if (('aggregateRating' in n || 'review' in n) && !types(n).includes('SoftwareApplication')) err(where, `rating markup on ${types(n)} (not allowed)`)
  })
  const byId = new Map(g.map((n) => [n['@id'], n]))

  // Company entity
  const org = byId.get(ids.organization)
  if (!org || !types(org).includes('InsuranceAgency')) err(where, 'company entity missing')
  else for (const p of ['name', 'address', 'url', 'telephone', 'logo']) if (!org[p]) err(where, `organization.${p} missing`)

  // WebPage
  const wp = byId.get(base + '#webpage')
  if (!wp) return err(where, 'WebPage missing')
  if (wp.url !== url) err(where, `WebPage.url ${wp.url} != canonical ${url}`)
  if (wp.inLanguage !== `${lang}-CH`) err(where, `inLanguage ${wp.inLanguage}`)
  const arch = architectureType(page)
  const expected = { INSURANCE_CATALOGUE: 'CollectionPage', BLOG_INDEX: 'CollectionPage', COMPANY_PAGE: 'AboutPage', CONTACT_PAGE: 'ContactPage' }[arch as string] ?? 'WebPage'
  if (!types(wp).includes(expected)) err(where, `page type ${types(wp)} expected ${expected}`)

  // Visible FAQ ⇔ FAQPage
  const faq = visibleFaq(page, lang)
  if (faq.length !== (types(wp).includes('FAQPage') ? wp.mainEntity.length : 0)) err(where, `FAQPage questions ${wp.mainEntity?.length} != visible FAQ ${faq.length}`)
  if (types(wp).includes('FAQPage'))
    for (const q of wp.mainEntity) if (q['@type'] !== 'Question' || !q.name || !q.acceptedAnswer?.text) err(where, 'FAQ question without name or answer')

  // Breadcrumbs: localized, published, same as the visible trail
  const trail = trailFor(page, lang)
  const bc = byId.get(base + '#breadcrumb')
  if (trail.length > 1) {
    if (!bc) err(where, 'BreadcrumbList missing')
    else {
      const items = bc.itemListElement as Node[]
      if (JSON.stringify(items.map((i) => [i.position, i.name, i.item])) !== JSON.stringify(trail.map((t, i) => [i + 1, t.name, absoluteUrl(t.path)])))
        err(where, 'BreadcrumbList differs from the visible breadcrumbs')
      for (const i of items) if (!published.some(({ page: p, lang: l }) => l === lang && absoluteUrl(available(p, l)!.path) === i.item)) err(where, `breadcrumb item not a published ${lang} URL: ${i.item}`)
    }
  }

  // Service, application, catalogue
  const service = byId.get(base + '#service')
  const isService = ['INSURANCE_PRODUCT', 'BROKERAGE_SERVICE', 'LOCAL_LANDING_PAGE'].includes(arch as string)
  if (isService !== !!service) err(where, `Service entity ${service ? 'unexpected' : 'missing'}`)
  if (service) {
    if (service.provider?.['@id'] !== ids.organization) err(where, 'Service.provider is not the company')
    if (!service.name || !service.serviceType || !service.areaServed || service.url !== url) err(where, 'Service incomplete')
  }
  const app = byId.get(base + '#application')
  if ((arch === 'CALCULATOR') !== !!app) err(where, `SoftwareApplication ${app ? 'outside the calculator' : 'missing on the calculator'}`)
  if (app) {
    if (!app.name || app.offers?.price !== '0' || app.offers?.priceCurrency !== 'CHF') err(where, 'SoftwareApplication name/offers incomplete')
    if (!app.aggregateRating && !app.review)
      warnings.add('SoftwareApplication (calculator, 4 languages): Google lists aggregateRating or review as required for the Software App rich result. No genuine calculator-specific reviews exist, so the calculator is valid schema.org but not eligible for that rich result.')
  }
  if (arch === 'BLOG_INDEX' && g.some((n) => types(n).some((t) => /BlogPosting|Article/.test(t)))) err(where, 'article schema on the blog index')
}

for (const { page, lang } of published) checkGraph(`${page.id}/${lang}`, page, lang, graphs.get(`${page.id}/${lang}`)!)

// One company entity: identical language-independent properties in every language.
const orgKey = (lang: Language) => {
  const g = graphs.get(`home/${lang}`)!
  const { description, location, ...rest } = g.find((n) => n['@id'] === ids.organization)!
  void description
  return JSON.stringify({ ...rest, location: (location as Node[]).map((l) => ({ ...l, name: undefined })) })
}
for (const lang of locales) if (orgKey(lang) !== orgKey('fr')) err(`organization/${lang}`, 'company entity differs from the French one')

// Every catalogue family page carries a Service entity (existing and future pages: the check runs
// on whatever the registry contains).
for (const { page, lang } of published) if (catalogueFamily(page.id) && !graphs.get(`${page.id}/${lang}`)!.some((n) => n['@type'] === 'Service')) err(`${page.id}/${lang}`, 'catalogue page without Service')

// ------------------------------------------------------------------ fixture: new service page
// A new service page, defined like any registry page with four new localized URLs, inherits the
// full schema: own canonical, title, description, language, entity IDs, provider, breadcrumbs.
{
  const model = pageById('pets')!
  const fresh: Page = {
    ...model,
    variants: Object.fromEntries(
      locales.map((l) => [l, { ...model.variants[l]!, path: (l === 'fr' ? '/services/' : `/${l}/`) + `new-service-fixture-${l}`, title: `Fixture ${l} | COLOS`, description: `Fixture description ${l}`, label: `Fixture ${l}`, body: undefined }]),
    ),
  }
  for (const lang of locales) {
    const g = structuredData(fresh, lang)['@graph'] as Node[]
    const url = absoluteUrl(fresh.variants[lang]!.path)
    const where = `fixture/${lang}`
    const wp = g.find((n) => n['@id'] === url + '#webpage')
    const svc = g.find((n) => n['@id'] === url + '#service')
    const bc = g.find((n) => n['@id'] === url + '#breadcrumb')
    if (!wp || wp.url !== url || wp.inLanguage !== `${lang}-CH` || wp.description !== `Fixture description ${lang}` || wp.name !== `Fixture ${lang}`) err(where, 'WebPage not derived from the new page')
    if (!svc || svc.name !== `Fixture ${lang}` || svc.provider?.['@id'] !== ids.organization) err(where, 'Service not derived from the new page')
    if (!bc || bc.itemListElement.at(-1).item !== url || bc.itemListElement.length !== 3) err(where, 'BreadcrumbList not derived from the new page')
    if (!g.some((n) => n['@id'] === ids.organization)) err(where, 'company entity missing')
  }
}

// ------------------------------------------------------------------ schema.org vocabulary
const vocabFile = arg('vocab')
let vocabChecked = 0
if (vocabFile) {
  const vocab = JSON.parse(readFileSync(vocabFile, 'utf8'))['@graph'] as Node[]
  const name = (id: string) => id.replace(/^schema:/, '')
  const list = (v: unknown): Node[] => (Array.isArray(v) ? v : v ? [v as Node] : [])
  const classes = new Map<string, string[]>()
  const props = new Map<string, string[]>()
  for (const t of vocab) {
    const kind = list(t['@type'] as unknown).map(String)
    if (kind.includes('rdfs:Class')) classes.set(name(t['@id']), list(t['rdfs:subClassOf']).map((s) => name(s['@id'])))
    if (kind.includes('rdf:Property')) props.set(name(t['@id']), list(t['schema:domainIncludes']).map((s) => name(s['@id'])))
  }
  const ancestors = (cls: string, seen = new Set<string>()): Set<string> => {
    if (seen.has(cls)) return seen
    seen.add(cls)
    for (const parent of classes.get(cls) ?? []) ancestors(parent, seen)
    return seen
  }
  // Data types: Text, URL, Number... are valid values and need no class check.
  for (const [key, g] of graphs)
    walk(g, (n) => {
      const ts = types(n)
      if (!ts.length) return
      for (const t of ts) if (!classes.has(t)) err(key, `unknown schema.org type ${t}`)
      const lineage = new Set(ts.flatMap((t) => [...ancestors(t)]))
      for (const p of Object.keys(n)) {
        if (p.startsWith('@')) continue
        vocabChecked++
        const domain = props.get(p)
        if (!domain) err(key, `unknown schema.org property ${p} on ${ts}`)
        else if (!domain.some((d) => lineage.has(d))) err(key, `property ${p} does not apply to ${ts}`)
      }
    })
}

// ------------------------------------------------------------------ non-critical items without verified data
const company = graphs.get('home/fr')!.find((n) => n['@id'] === ids.organization)!
if (!company.geo) warnings.add('LocalBusiness: geo (GeoCoordinates) not set — no verified coordinates for Rue de Lausanne 75, 1020 Renens (lib/company.ts).')
if (!company.openingHoursSpecification) warnings.add('LocalBusiness: openingHoursSpecification not set — opening hours are not published on colos.ch (lib/company.ts).')
if (!company.sameAs) warnings.add('Organization: sameAs not set — no official social or directory profile is linked from colos.ch (lib/company.ts).')
warnings.add('LocalBusiness: priceRange not set on purpose — advice and quotes are free; a price range would not be meaningful.')

const dump = arg('dump')
if (dump) {
  mkdirSync(dump, { recursive: true })
  for (const [key, g] of graphs) writeFileSync(join(dump, key.replace('/', '.') + '.json'), JSON.stringify({ '@context': 'https://schema.org', '@graph': g }, null, 2))
}

console.log(`seo:schema — ${published.length} page variants, ${[...graphs.values()].reduce((a, g) => a + g.length, 0)} entities${vocabFile ? `, ${vocabChecked} properties checked against schema.org` : ' (schema.org vocabulary not checked: pass --vocab=<file>)'}`)
for (const w of warnings) console.log('WARNING ' + w)
for (const e of errors.slice(0, 50)) console.log('ERROR ' + e)
console.log(errors.length ? `${errors.length} error(s)` : '0 errors')
process.exitCode = errors.length ? 1 : 0
