import { acquisitionSource } from '../../lib/lead-attribution'
// npm run seo:test — proves the content workflow and publication gates with in-memory fixtures
// (spec tests A–H). Nothing is written to the registry: fixtures never reach production.
import assert from 'node:assert/strict'
import type { LandingBody } from '../../content/landing/types'
import { faq, md, section, sections } from '../../content/landing/md'
import { locales, type Locale, type PageDefinition, type PageSeo } from '../../content/registry/types'
import { absoluteUrl, alternatesFor, sitemapEntries, toPages } from '../../lib/registry'
import { loadContext } from './lib/load'
import { planProposal, type Proposal } from './lib/plan'
import { validate, type Context } from './lib/validate'
import { architectureType, catalogueFamilies } from '../../content/registry/catalogue'
import { breadcrumbTrail } from '../../lib/localized-routes'

const base = loadContext()
const clone = <T>(x: T): T => structuredClone(x)
const ctxWith = (extra: { defs?: PageDefinition[]; seo?: PageSeo[]; bodies?: Record<string, LandingBody> }, mutate?: (c: Context) => void): Context => {
  const c: Context = {
    ...base,
    defs: [...clone(base.defs), ...(extra.defs ?? [])],
    seo: [...clone(base.seo), ...(extra.seo ?? [])],
    bodies: { ...base.bodies, ...(extra.bodies ?? {}) },
    indexesInSync: true,
  }
  mutate?.(c)
  return c
}
const errors = (c: Context, page?: string) =>
  validate(c).issues.filter((i) => i.level === 'error' && (!page || i.page === page))
const codes = (c: Context, page?: string) => errors(c, page).map((i) => i.code)

// ---- fixture: a hypothetical approved caravan insurance topic ----
const words: Record<Locale, string> = {
  fr: 'caravane remorque attelage essieu timon bâche camping stationnement',
  de: 'Wohnwagen Anhänger Deichsel Achse Plane Camping Stellplatz Abstellort',
  en: 'caravan trailer drawbar axle awning campsite storage parking',
  it: 'roulotte rimorchio timone assale veranda campeggio deposito parcheggio',
}
const fixtureBody = (lang: Locale): LandingBody => {
  const w = words[lang]
  return {
    h1: `Fixture ${lang} ${w}`,
    intro: md(`${w}\n${w}`),
    sections: sections(Array.from({ length: 8 }, (_, i) => `## ${lang} section ${i} ${w}\n${(w + ' ').repeat(12)}`).join('\n')),
    form: { id: 'fixture', heading: 'h', intro: ['i'], title: 't', description: 'd', topicLabel: '', topics: [], postcode: false, submit: 's', disclaimer: ['x'] },
    faq: { h2: `FAQ ${w}`, items: faq(`### ${w} ?\n${w}`) },
    closing: section(`## ${lang} closing\n${w}`),
    more: { h2: 'More', links: [['Car', 'page:car']] },
  }
}
const kw: Proposal['keywords'] = {
  fr: { primary: 'assurance caravane', secondary: ['couverture remorque de camping'] },
  de: { primary: 'Wohnwagenversicherung', secondary: ['Wohnwagenkasko'] },
  en: { primary: 'caravan insurance switzerland', secondary: [] },
  it: { primary: 'assicurazione roulotte', secondary: [] },
}
const proposal: Proposal = {
  id: 'fixture-caravan',
  topic: 'Caravan insurance',
  business: { audience: 'Caravan owners', userObjective: 'Insure a caravan', uniqueValue: 'Caravan-specific cover', conversionObjective: 'Vehicle quote request', primaryCta: 'Request an offer', customerJourney: 'Describe the caravan and request suitable cover.' },
  evidence: 'The existing vehicle enquiry supports the hypothetical caravan product in this fixture.',
  category: 'car',
  parentId: 'services',
  searchIntent: 'commercial',
  intentGroup: 'caravan.advice',
  geographicScope: 'CH',
  keywords: kw,
}
const fixturePage = (status: 'published' | 'draft' = 'published'): PageDefinition => ({
  id: proposal.id,
  internal: '/advice/' + proposal.id,
  pageType: 'service',
  category: 'car',
  parentId: 'services',
  relatedIds: ['car'],
  indexable: true,
  locales: Object.fromEntries(
    locales.map((l) => [
      l,
      {
        path: planProposal(proposal, base).paths[l]!,
        title: `Fixture caravan insurance ${l} | COLOS`,
        description: `Fixture description for caravan insurance in ${l}, long enough to pass the soft length check easily.`,
        label: `Caravan ${l}`,
        status,
        origin: l === 'fr' ? 'source' : 'translation',
        translationReview: 'owner',
        body: `fixture-caravan/${l}`,
        updated: '2026-11-26',
      },
    ]),
  ) as PageDefinition['locales'],
})
const fixtureSeo: PageSeo = {
  id: proposal.id,
  searchIntent: 'commercial',
  intentGroup: 'caravan.advice',
  primaryCta: proposal.business.primaryCta,
  customerJourney: proposal.business.customerJourney,
  audience: 'Caravan owners',
  userObjective: 'Insure a caravan',
  uniqueValue: 'Caravan-specific cover',
  conversionObjective: 'Car request form',
  geographicScope: 'CH',
  ownership: 'preliminary',
  keywords: { fr: { primary: kw.fr!.primary, secondary: kw.fr!.secondary! }, de: { primary: kw.de!.primary, secondary: kw.de!.secondary! }, en: { primary: kw.en!.primary, secondary: [] }, it: { primary: kw.it!.primary, secondary: [] } },
}
const fixtureBodies = Object.fromEntries(locales.map((l) => [`fixture-caravan/${l}`, fixtureBody(l)]))

let passed = 0
function test(name: string, fn: () => void) {
  fn()
  passed++
  console.log('PASS', name)
}

test('baseline: production registry has no blocking errors', () => {
  assert.deepEqual(codes({ ...base, indexesInSync: true }), [])
})

test('Organic attribution excludes paid clicks and tagged local listings', () => {
  assert.equal(acquisitionSource('', '', '', 'www.google.ch'), 'google_organic')
  assert.equal(acquisitionSource('', '', '', 'www.google.ch', true), 'paid')
  assert.equal(acquisitionSource('google', 'organic', 'gbp_renens', ''), 'google_business_profile')
  assert.equal(acquisitionSource('', '', '', 'www.bing.com'), 'other_organic')
  assert.equal(acquisitionSource('', '', '', 'google.ch.example.net'), 'referral')
})

test('Paid campaign signals take precedence over organic search and Google Business Profile', () => {
  for (const medium of ['CPC', 'ppc', 'paid_search', 'display', 'cpm']) {
    assert.equal(acquisitionSource('Google', medium, 'gbp_renens', 'www.google.ch'), 'paid', medium)
  }
  assert.equal(acquisitionSource('google', 'organic', 'gbp_renens', 'www.google.ch', true), 'paid')
  assert.equal(acquisitionSource('google', 'organic', 'gbp_renens', 'www.google.ch'), 'google_business_profile')
  assert.equal(acquisitionSource('google', 'organic', '', 'www.google.ch'), 'google_organic')
})

test('A proposal requires a supported product and a customer journey', () => {
  assert.equal(planProposal({ ...proposal, category: 'unsupported' }, base).outcome, 'MANUAL_REVIEW_REQUIRED')
  assert.equal(planProposal({ ...proposal, business: { ...proposal.business, customerJourney: '' } }, base).outcome, 'MANUAL_REVIEW_REQUIRED')
})

test('A: new distinct page → one ID, 4 slugs, 4 canonicals, reciprocal hreflang, 4 sitemap entries', () => {
  const plan = planProposal(proposal, base)
  assert.equal(plan.outcome, 'CREATE_NEW_PAGE', plan.reasons.join('\n'))
  assert.deepEqual(plan.paths, { fr: '/assurance-caravane', de: '/de/wohnwagenversicherung', en: '/en/caravan-insurance-switzerland', it: '/it/assicurazione-roulotte' })
  const c = ctxWith({ defs: [fixturePage()], seo: [fixtureSeo], bodies: fixtureBodies })
  assert.deepEqual(codes(c, proposal.id), [])
  const page = toPages(c.defs).find((p) => p.id === proposal.id)!
  const alt = alternatesFor(page)
  assert.deepEqual(Object.keys(alt).sort(), ['de-CH', 'en-CH', 'fr-CH', 'it-CH', 'x-default'])
  for (const l of locales) assert.equal(alt[l + '-CH'], absoluteUrl(page.variants[l]!.path)) // self canonical = cluster entry
  assert.equal(alt['x-default'], absoluteUrl('/assurance-caravane'))
  const urls = sitemapEntries(toPages(c.defs)).map((e) => e.url)
  for (const l of locales) assert(urls.includes(absoluteUrl(page.variants[l]!.path)))
  assert.equal(urls.length, sitemapEntries(toPages(base.defs)).length + 4)
  // Localized internal link targets come from the related page ID, per locale.
  const car = c.defs.find((d) => d.id === 'car')!
  assert.deepEqual(locales.map((l) => car.locales[l]!.path), ['/services/assurance-voiture', '/de/autoversicherung', '/en/car-insurance', '/it/assicurazione-auto'])
})

test('B: duplicate keyword ownership is rejected', () => {
  const dupe: PageSeo = { ...fixtureSeo, keywords: { ...fixtureSeo.keywords, fr: { primary: 'changer de caisse maladie', secondary: [] } } }
  const c = ctxWith({ defs: [fixturePage()], seo: [dupe], bodies: fixtureBodies })
  assert(codes(c).includes('DUPLICATE_KEYWORD_OWNER'))
  const plan = planProposal({ ...proposal, keywords: { ...kw, fr: { primary: 'changer de caisse maladie' } } }, base)
  assert.equal(plan.outcome, 'UPDATE_EXISTING_PAGE')
  assert(plan.conflicts.some((x) => x.page === 'switch-health' && x.locale === 'fr'))
})

test('C: keyword variation of the switching page → update existing / review', () => {
  const plan = planProposal(
    {
      ...proposal,
      id: 'krankenkassenwechsel',
      intentGroup: 'health.switch-2027',
      keywords: { fr: { primary: 'changement de caisse maladie' }, de: { primary: 'Krankenkassenwechsel' }, en: { primary: 'switching health insurance' }, it: { primary: 'cambio di cassa malati' } },
    },
    base,
  )
  assert(['UPDATE_EXISTING_PAGE', 'MANUAL_REVIEW_REQUIRED'].includes(plan.outcome), plan.outcome)
  assert(plan.conflicts.some((x) => x.page === 'switch-health' && x.locale === 'de'))
  // Same intent group as an existing owner → update the existing page.
  assert.equal(planProposal({ ...proposal, intentGroup: 'health.switch' }, base).outcome, 'UPDATE_EXISTING_PAGE')
})

test('D: missing or unapproved translation blocks publication', () => {
  const page = fixturePage()
  delete page.locales.de
  page.locales.en!.status = 'draft'
  assert(codes(ctxWith({ defs: [page], seo: [fixtureSeo], bodies: fixtureBodies }), proposal.id).includes('INCOMPLETE_CLUSTER'))
  const unreviewed = fixturePage()
  unreviewed.locales.de!.translationReview = 'none'
  assert(codes(ctxWith({ defs: [unreviewed], seo: [fixtureSeo], bodies: fixtureBodies }), proposal.id).includes('UNAPPROVED_TRANSLATION'))
  const placeholder = { ...fixtureBodies, 'fixture-caravan/en': { ...fixtureBody('en'), h1: 'TODO' } }
  const pc = validate(ctxWith({ defs: [fixturePage()], seo: [fixtureSeo], bodies: placeholder })).issues.filter((i) => i.page === proposal.id)
  assert(pc.some((i) => i.code === 'PLACEHOLDER_CONTENT'), JSON.stringify(pc))
})

test('E: duplicate pathname (also case-insensitive) is rejected', () => {
  const page = fixturePage()
  page.locales.de!.path = '/de/krankenkasse-wechseln'
  assert(codes(ctxWith({ defs: [page], seo: [fixtureSeo], bodies: fixtureBodies })).includes('DUPLICATE_PATH'))
  page.locales.de!.path = '/de/Krankenkasse-Wechseln'
  const c = codes(ctxWith({ defs: [page], seo: [fixtureSeo], bodies: fixtureBodies }))
  assert(c.includes('DUPLICATE_PATH') && c.includes('INVALID_PATH'))
  assert.equal(planProposal({ ...proposal, slugs: { de: 'krankenkasse-wechseln' } }, base).outcome, 'MANUAL_REVIEW_REQUIRED')
  page.locales.de!.path = '/en/wohnwagen'
  assert(codes(ctxWith({ defs: [page], seo: [fixtureSeo], bodies: fixtureBodies })).includes('INVALID_PREFIX'))
})

test('F: pairing unrelated concepts fails validation and is flagged semantically', () => {
  const page = fixturePage()
  page.locales.fr!.path = '/courtier-assurance-lausanne'
  page.locales.de!.path = '/de/krankenkassenofferte'
  assert(codes(ctxWith({ defs: [page], seo: [fixtureSeo], bodies: fixtureBodies })).includes('DUPLICATE_PATH'))
  const mixed: PageSeo = { ...fixtureSeo, keywords: { fr: { primary: 'courtier assurance lausanne', secondary: [] }, de: { primary: 'Krankenkassenofferte', secondary: [] } } }
  const issues = validate(ctxWith({ defs: [fixturePage()], seo: [mixed], bodies: fixtureBodies })).issues
  assert(issues.some((i) => i.code === 'CLUSTER_KEYWORD_MISMATCH' && i.page === proposal.id))
  const ref = fixturePage()
  ref.relatedIds = ['does-not-exist']
  assert(codes(ctxWith({ defs: [ref], seo: [fixtureSeo], bodies: fixtureBodies })).includes('UNKNOWN_REFERENCE'))
})

test('G: published slug stays stable when the title changes; a slug change is blocked', () => {
  const c = ctxWith({}, (x) => {
    x.defs.find((d) => d.id === 'switch-health')!.locales.fr!.title = 'Nouveau titre pour changer de caisse | COLOS'
  })
  assert.deepEqual(codes(c), [])
  assert.equal(c.defs.find((d) => d.id === 'switch-health')!.locales.fr!.path, '/changer-caisse-maladie')
  const moved = ctxWith({}, (x) => {
    x.defs.find((d) => d.id === 'switch-health')!.locales.fr!.path = '/changer-de-caisse-maladie'
  })
  assert(codes(moved).includes('PUBLISHED_SLUG_CHANGED'))
})

test('H: drafts are excluded from the sitemap and hreflang', () => {
  const c = ctxWith({ defs: [fixturePage('draft')], seo: [fixtureSeo], bodies: fixtureBodies })
  assert.deepEqual(codes(c, proposal.id), [])
  const pages = toPages(c.defs)
  const urls = sitemapEntries(pages).map((e) => e.url)
  assert(!urls.some((u) => u.includes('caravan')))
  assert.deepEqual(alternatesFor(pages.find((p) => p.id === proposal.id)!), {})
  // Partially published (one draft locale): the draft URL is never an hreflang target.
  const hq = pages.find((p) => p.id === 'health-quote')!
  assert.deepEqual(Object.keys(alternatesFor(hq)), ['de-CH'])
  assert(!sitemapEntries(pages).some((e) => e.url.endsWith('/offre-assurance-maladie')))
})

test('I: architecture — catalogue coverage, classification and breadcrumbs', () => {
  const pages = toPages(base.defs)
  // 35 families, each published and indexable in all four languages: 140 catalogue destinations.
  const destinations = catalogueFamilies.flatMap((f) => {
    const p = pages.find((x) => x.id === f.id)!
    return locales.filter((l) => p.indexable && p.variants[l]?.published).map((l) => p.variants[l]!.path)
  })
  assert.equal(catalogueFamilies.length, 35)
  assert.equal(new Set(destinations).size, 140)
  // Every indexable published page has exactly one architecture type; commercial pages are never guides.
  for (const p of pages.filter((x) => x.indexable)) assert(architectureType(p), `${p.id} is unclassified`)
  const guides = pages.filter((p) => architectureType(p) === 'INFORMATIONAL_GUIDE').map((p) => p.id)
  for (const id of ['calculator', 'health-quote', 'car-quote', 'travel-quote', ...catalogueFamilies.map((f) => f.id)])
    assert(!guides.includes(id), `${id} must not be listed as a guide or blog entry`)
  // Products: Home > Catalogue > Product. Company pages: Home > Page.
  const trail = (id: string, lang: Locale) => breadcrumbTrail(pages.find((p) => p.id === id)!, lang).map((c) => c.id)
  for (const lang of locales) {
    assert.deepEqual(trail('supplementary-dental', lang), ['home', 'services', 'supplementary-dental'])
    assert.deepEqual(trail('car', lang), ['home', 'services', 'car'])
    assert.deepEqual(trail('about', lang), ['home', 'about'])
    assert.deepEqual(trail('blog', lang), ['home', 'blog'])
  }
})

test('fixtures were in memory only: registry unchanged', () => {
  assert(!loadContext().defs.some((d) => d.id.startsWith('fixture')))
})
console.log(`\nseo:test — ${passed} passed`)
