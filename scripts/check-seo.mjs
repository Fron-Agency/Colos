// Run against a local production build. Set SEO_REVIEW=1 to additionally check editorial previews.
import assert from 'node:assert/strict'
import http from 'node:http'
import { load } from 'cheerio'

const base = new URL(process.env.SEO_TEST_URL ?? 'http://localhost:3000')
assert(['localhost', '127.0.0.1'].includes(base.hostname))
const production = 'https://colos.ch'
const review = process.env.SEO_REVIEW === '1'

function get(path, headers = {}) {
  return new Promise((resolve, reject) => {
    http
      .get(new URL(path, base), { headers }, (res) => {
        const chunks = []
        res.on('data', (chunk) => chunks.push(chunk))
        res.on('end', () =>
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks).toString(),
          }),
        )
      })
      .on('error', reject)
  })
}
const paths = [
  ['/', '/de/', '/en/'],
  ['/calculateur', '/de/praemienrechner', '/en/calculator'],
  ['/a-propos', '/de/ueber-uns', '/en/about'],
  ['/assurances', '/de/versicherungen', '/en/insurance'],
  ['/contact', '/de/kontakt', '/en/contact'],
  ['/blog', '/de/blog', '/en/blog'],
  ['/confidentialite', '/de/datenschutz', '/en/privacy'],
  ['/mentions-legales', '/de/impressum', '/en/legal-notice'],
  // Structured landing pages. null = language edition not published (draft or none).
  ['/changer-caisse-maladie', '/de/krankenkasse-wechseln', null],
  ['/courtier-assurance-lausanne', null, null],
  [null, '/de/autoversicherung-wechseln', null],
  [null, '/de/privathaftpflichtversicherung', null],
  [null, '/de/krankenkassenofferte', null],
  ['/devis-assurance-voyage', null, null],
  ['/devis-assurance-auto', null, null],
]
// Landing pages have no Italian edition, so the review-mode switcher offers no `it`.
const landingGroups = new Set(paths.slice(8))
const services = [
  [
    'assurance-sante',
    'krankenversicherung',
    'health-insurance',
    'krankenversicherung',
    'health-insurance',
    'assicurazione-malattia',
  ],
  [
    'assurance-vie',
    'lebensversicherung',
    'life-insurance',
    'lebensversicherung',
    'life-insurance',
    'assicurazione-vita',
  ],
  [
    'assurance-protection-juridique',
    'rechtsschutzversicherung',
    'legal-protection-insurance',
    'rechtsschutzversicherung',
    'legal-protection-insurance',
    'assicurazione-protezione-giuridica',
  ],
  [
    'assurance-habitation',
    'hausratversicherung',
    'household-insurance',
    'haushaltsversicherung',
    'home-insurance',
    'assicurazione-economia-domestica',
  ],
  [
    'assurance-voyage',
    'reiseversicherung',
    'travel-insurance',
    'reiseversicherung',
    'travel-insurance',
    'assicurazione-viaggio',
  ],
  [
    'assurance-animaux',
    'tierversicherung',
    'pet-insurance',
    'tierversicherung',
    'pet-insurance',
    'assicurazione-animali',
  ],
  [
    'assurance-voiture',
    'autoversicherung',
    'car-insurance',
    'autoversicherung',
    'car-insurance',
    'assicurazione-auto',
  ],
]
const redirects = new Map([
  ['/de', '/de/'],
  ['/en', '/en/'],
  ['/about', '/a-propos'],
  ['/calculator', '/calculateur'],
  ['/services', '/assurances'],
  ['/privacy', '/confidentialite'],
  ['/impressum', '/mentions-legales'],
  ['/thank-you', '/merci'],
  ['/fr', '/'],
  ['/fr/merci', '/merci'],
])
for (const [fr, de, en, oldDe, oldEn] of services) {
  const group = ['/services/' + fr, '/de/' + de, '/en/' + en]
  paths.push(group)
  redirects.set('/assurances/' + fr, group[0])
  redirects.set('/fr/assurances/' + fr, group[0])
  redirects.set('/de/versicherungen/' + oldDe, group[1])
  redirects.set('/en/insurance/' + oldEn, group[2])
}
for (const [fr] of paths.slice(1, 8)) redirects.set('/fr' + fr, fr)

const sitemap = await get('/sitemap.xml')
assert.equal(sitemap.status, 200)
const xml = load(sitemap.body, { xmlMode: true })
const index = new Set(
  xml('loc')
    .map((_, e) => xml(e).text())
    .get(),
)
assert.equal(index.size, 53)
for (const path of [
  '/changer-caisse-maladie',
  '/de/krankenkasse-wechseln',
  '/courtier-assurance-lausanne',
  '/de/autoversicherung-wechseln',
  '/de/privathaftpflichtversicherung',
  '/de/krankenkassenofferte',
  '/devis-assurance-voyage',
  '/devis-assurance-auto',
])
  assert(
    xml('url')
      .toArray()
      .some(
        (u) =>
          xml(u).find('loc').text() === production + path &&
          xml(u).find('lastmod').text().startsWith('2026-'),
      ),
    path + ' lastmod',
  )
assert.equal(xml('loc').length, index.size)
const titles = new Set()
const descriptions = new Set()
const known = new Set([
  ...paths.flat().filter(Boolean),
  '/merci',
  '/de/danke',
  '/en/thank-you',
])
const drafts = [
  '/it/',
  '/it/assicurazioni',
  '/it/contatti',
  '/it/protezione-dei-dati',
  '/it/note-legali',
  ...services.map((row) => '/it/' + row[5]),
  // Generated translations awaiting editorial review (never published, never in the sitemap).
  '/en/switch-health-insurance',
  '/changer-assurance-voiture',
  '/en/switch-car-insurance',
  '/assurance-responsabilite-civile',
  '/en/personal-liability-insurance',
  '/offre-assurance-maladie',
  '/en/health-insurance-quote',
  '/de/reiseversicherung-offerte',
  '/en/travel-insurance-quote',
  '/de/autoversicherung-offerte',
  '/en/car-insurance-quote',
]
if (review) drafts.forEach((p) => known.add(p))
let links = 0
for (const group of paths) {
  const expected = Object.fromEntries(
    ['fr-CH', 'de-CH', 'en-CH'].flatMap((lang, i) =>
      group[i] ? [[lang, production + group[i]]] : [],
    ),
  )
  if (group[0] === '/') expected['x-default'] = production + '/'
  for (const [i, path] of group.entries()) {
    if (!path) continue
    const r = await get(path)
    assert.equal(r.status, 200, path)
    const $ = load(r.body)
    const lang = ['fr-CH', 'de-CH', 'en-CH'][i]
    assert.equal($('html').attr('lang'), lang, path)
    assert.equal($('h1').length, 1, path + ' H1')
    assert($('h1').text().trim(), path)
    assert.equal($('head link[rel="canonical"]').length, 1, path)
    assert.equal(
      new URL($('link[rel="canonical"]').attr('href')).href,
      production + path,
      path,
    )
    assert(index.has(production + path), path)
    const alternates = Object.fromEntries(
      $('head link[hreflang]')
        .toArray()
        .map((e) => [$(e).attr('hreflang'), new URL($(e).attr('href')).href]),
    )
    assert.deepEqual(alternates, expected, path)
    const title = $('head title').text()
    const description = $('head meta[name=description]').attr('content')
    assert(title && !titles.has(title), path + ' title')
    titles.add(title)
    assert(description && !descriptions.has(description), path + ' description')
    descriptions.add(description)
    for (const a of $('a[href]').toArray()) {
      const href = $(a).attr('href')
      if (href.startsWith('#') && href.length > 1)
        assert.equal($(href).length, 1, path + ' anchor ' + href)
      if (href.startsWith('/') && !href.startsWith('//')) {
        assert(
          known.has(new URL(href, production).pathname),
          path + ' links to ' + href,
        )
        links++
      }
    }
    for (const script of $('script[type="application/ld+json"]').toArray())
      JSON.parse($(script).text())
    assert.equal(
      $('select[aria-label] option[value=it]').length > 0,
      review &&
        drafts.includes('/it/') &&
        !landingGroups.has(group) &&
        !['/calculateur', '/blog', '/a-propos'].includes(group[0]),
      path + ' switcher',
    )
  }
}
// FR-01 / DE-01 conversion anchors: the homepage CTAs reach the existing form.
for (const [path, anchor] of [
  ['/', '#demande-conseil'],
  ['/de/', '#beratung-anfragen'],
  ['/en/', '#contact'],
]) {
  const $ = load((await get(path)).body)
  assert.equal($(anchor).find('form').length, 1, path + ' form anchor')
  assert($('a[href="' + anchor + '"]').length >= 3, path + ' CTAs')
}
for (const path of ['/merci', '/en/thank-you', '/de/danke']) {
  const r = await get(path)
  assert.equal(r.status, 200)
  const $ = load(r.body)
  assert.match($('meta[name=robots]').attr('content'), /noindex/)
  assert.equal($('link[hreflang]').length, 0)
}
for (const [old, target] of redirects) {
  const query =
    '?utm_source=google&utm_campaign=gbp_health_de&utm_content=post_01'
  const r = await get(old + query)
  assert.equal(r.status, 308, old)
  const dest = new URL(r.headers.location, base)
  assert.equal(dest.pathname + dest.search, target + query, old)
}
for (const path of drafts) {
  const r = await get(path)
  assert.equal(r.status, review ? 200 : 404, path)
  if (review) {
    const $ = load(r.body)
    assert.equal(
      $('html').attr('lang'),
      path.startsWith('/it/')
        ? 'it-CH'
        : path.startsWith('/de/')
          ? 'de-CH'
          : path.startsWith('/en/')
            ? 'en-CH'
            : 'fr-CH',
      path,
    )
    assert.equal($('h1').length, 1, path)
    assert.match($('meta[name=robots]').attr('content'), /noindex/)
    assert.equal($('link[rel=canonical],link[hreflang]').length, 0, path)
  }
}
for (const path of [
  '/de/unknown',
  '/services/unknown',
  '/en/services/assurance-voiture',
  '/advice/switch-health',
  '/advice/car-quote',
  '/de/lausanne',
  '/en/courtier-assurance-lausanne',
])
  assert.equal((await get(path)).status, 404, path)
assert.equal((await get('/dp/sample')).status, 410)
for (const [host, proto] of [
  ['www.colos.ch', 'http'],
  ['www.colos.ch', 'https'],
  ['colos.ch', 'http'],
]) {
  const r = await get('/en/insurance/car-insurance?utm_content=post_01', {
    host,
    'x-forwarded-proto': proto,
  })
  assert.equal(r.status, 308)
  assert.equal(
    r.headers.location,
    production + '/en/car-insurance?utm_content=post_01',
  )
}
assert.match((await get('/robots.txt')).body, /Disallow: \/\s/)
if (!review)
  assert.match(
    (
      await get('/robots.txt', {
        host: 'colos.ch',
        'x-forwarded-proto': 'https',
      })
    ).body,
    /Sitemap: https:\/\/colos.ch\/sitemap.xml/,
  )
console.log(
  `Validated ${titles.size} indexable variants, ${redirects.size} legacy redirects, ${drafts.length} editorial gates and ${links} HTML links. Review mode: ${review}.`,
)
