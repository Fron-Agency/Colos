// Release checks for the 15 health landing pages (5 groups x FR/DE/EN), the 22 reinstated
// insurance-line URLs (car, life, household, liability, legal protection, travel, pets) and site-wide SEO
// invariants, against a running production build (`next start`).
//
//   node scripts/check-landing-seo.mjs <port> draft      # default build: drafts must stay hidden
//   node scripts/check-landing-seo.mjs <port> review     # NEXT_PUBLIC_SEO_REVIEW=1 build: preview
//   node scripts/check-landing-seo.mjs <port> published  # after the group is published
//   node scripts/check-landing-seo.mjs https://colos.ch published   # live production site
//
// Requests carry Host: colos.ch and X-Forwarded-Proto: https so the proxy behaves as in
// production. Exits 1 on any failure.
import http from 'node:http'
import https from 'node:https'

const [port = '3124', mode = 'draft'] = process.argv.slice(2)
const groups = {
  'health-newcomers': ['/assurance-maladie-nouveaux-arrivants', '/de/krankenkasse-neuzuzueger', '/en/health-insurance-newcomers-switzerland'],
  'health-newborn': ['/assurance-maladie-bebe', '/de/krankenkasse-baby', '/en/baby-health-insurance-switzerland'],
  'health-franchise': ['/franchise-assurance-maladie', '/de/krankenkasse-franchise-vergleichen', '/en/swiss-health-insurance-deductible'],
  'health-family': ['/assurance-maladie-famille', '/de/krankenkasse-familie', '/en/family-health-insurance-switzerland'],
  'health-models': ['/modeles-assurance-maladie', '/de/krankenkassenmodelle-vergleichen', '/en/swiss-health-insurance-models'],
}
const langs = ['fr', 'de', 'en']
const newUrls = Object.values(groups).flat()
const kept = ['/', '/de/', '/en/', '/calculateur', '/de/praemienrechner', '/en/calculator', '/a-propos', '/de/ueber-uns', '/en/about', '/assurances', '/de/versicherungen', '/en/insurance', '/contact', '/de/kontakt', '/en/contact', '/blog', '/de/blog', '/en/blog', '/confidentialite', '/de/datenschutz', '/en/privacy', '/mentions-legales', '/de/impressum', '/en/legal-notice', '/services/assurance-sante', '/de/krankenversicherung', '/en/health-insurance', '/changer-caisse-maladie', '/de/krankenkasse-wechseln', '/courtier-assurance-lausanne', '/de/krankenkassenofferte']
// All insurance lines were reinstated on 25 Nov 2026: these 22 URLs answer 200 again (they returned 410 before).
const restored = ['/services/assurance-voiture', '/de/autoversicherung', '/en/car-insurance', '/de/autoversicherung-wechseln', '/devis-assurance-auto', '/services/assurance-voyage', '/de/reiseversicherung', '/en/travel-insurance', '/devis-assurance-voyage', '/services/assurance-vie', '/de/lebensversicherung', '/en/life-insurance', '/services/assurance-habitation', '/de/hausratversicherung', '/en/household-insurance', '/services/assurance-protection-juridique', '/de/rechtsschutzversicherung', '/en/legal-protection-insurance', '/services/assurance-animaux', '/de/tierversicherung', '/en/pet-insurance', '/de/privathaftpflichtversicherung']
const leadIntents = ['basic_health', 'supplementary_health', 'premium_review', 'franchise_model', 'switch_health', 'family_children', 'new_to_switzerland', 'car', 'household', 'liability', 'life_pension', 'legal_protection', 'travel', 'pets', 'general_health_question']

const get = (path) =>
  new Promise((resolve, reject) => {
    const live = port.startsWith('https://')
    const options = live
      ? { host: new URL(port).host, path: encodeURI(path), headers: { 'user-agent': 'colos-seo-check' } }
      : { host: 'localhost', port, path: encodeURI(path), headers: { host: 'colos.ch', 'x-forwarded-proto': 'https', 'user-agent': 'colos-seo-check' } }
    const req = (live ? https : http).request(options, (res) => {
      let body = ''
      res.setEncoding('utf8')
      res.on('data', (c) => (body += c))
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }))
    })
    req.on('error', reject)
    req.end()
  })
const rel = (url) => (url ?? '').replace(/^https:\/\/colos\.ch/, '') || '/'
const parse = (html) => ({
  // Vercel adds attributes (e.g. data-dpl-id) before `lang` on <html>.
  lang: (html.match(/<html[^>]*\slang="([^"]+)"/) ?? [])[1],
  title: (html.match(/<title>([^<]*)<\/title>/) ?? [])[1] ?? '',
  description: (html.match(/<meta name="description" content="([^"]*)"/) ?? [])[1] ?? '',
  robots: (html.match(/<meta name="robots" content="([^"]*)"/) ?? [])[1] ?? '',
  canonicals: [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => rel(m[1])),
  hreflang: Object.fromEntries([...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], rel(m[2])])),
  h1: (html.match(/<h1[\s>]/g) ?? []).length,
  links: [...new Set([...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]).filter((h) => !h.startsWith('/_next') && !/\.(png|svg|ico|webp|jpe?g|css|js|json|txt|xml)$/.test(h)))],
  intents: [...(html.match(/<select id="contact-insurance"[\s\S]*?<\/select>/)?.[0] ?? '').matchAll(/value="([^"]+)"/g)].map((m) => m[1]),
  langButtons: (html.match(/<button[^>]*type="button"[^>]*lang="(fr|de|en|it)"/g) ?? []).length,
})

const results = []
const check = (name, ok, detail = '') => results.push({ name, ok, detail })

const sitemap = await get('/sitemap.xml')
const sitemapUrls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => rel(m[1]))
const dupes = sitemapUrls.filter((u, i) => sitemapUrls.indexOf(u) !== i)
check('sitemap has no duplicate URLs', dupes.length === 0, dupes.join(' '))
check('sitemap contains the 31 retained URLs', kept.every((u) => sitemapUrls.includes(u)), kept.filter((u) => !sitemapUrls.includes(u)).join(' '))
check('sitemap contains the 22 reinstated URLs', restored.every((u) => sitemapUrls.includes(u)), restored.filter((u) => !sitemapUrls.includes(u)).join(' '))
const expectedNew = mode === 'published'
check(`sitemap ${expectedNew ? 'contains' : 'excludes'} the 15 new URLs`, newUrls.every((u) => sitemapUrls.includes(u) === expectedNew), newUrls.filter((u) => sitemapUrls.includes(u) !== expectedNew).join(' '))
check('sitemap size', sitemapUrls.length === (expectedNew ? 68 : 53), String(sitemapUrls.length))

const pages = {}
for (const path of [...kept, ...restored, ...newUrls]) {
  const r = await get(path)
  pages[path] = { status: r.status, headers: r.headers, ...(r.status === 200 ? parse(r.body) : {}) }
}
for (const path of [...kept, ...restored]) {
  const p = pages[path]
  check(`retained ${path}: 200, self-canonical, 1 H1${mode === 'review' ? '' : ', indexable'}`, p.status === 200 && p.canonicals?.length === 1 && p.canonicals[0] === path && p.h1 === 1 && (mode === 'review' || (!p.headers['x-robots-tag'] && p.robots === 'index, follow')), `${p.status} ${p.canonicals} h1=${p.h1} ${p.headers['x-robots-tag'] ?? ''}`)
}

for (const [id, urls] of Object.entries(groups))
  urls.forEach((path, i) => {
    const p = pages[path]
    const lang = langs[i]
    if (mode === 'draft') {
      check(`draft hidden ${path}`, p.status === 404, String(p.status))
      return
    }
    // Drafts carry no canonical/hreflang (they must not join a cluster); published pages are self-canonical.
    const canonicalOk = mode === 'review' ? p.canonicals?.length === 0 : p.canonicals?.length === 1 && p.canonicals[0] === path
    const base = p.status === 200 && p.lang === `${lang}-CH` && p.h1 === 1 && canonicalOk
    check(`${id}/${lang} 200, lang=${lang}-CH, 1 H1, ${mode === 'review' ? 'no canonical (draft)' : 'self-canonical'}`, base, `${p.status} ${p.lang} h1=${p.h1} ${p.canonicals}`)
    check(`${id}/${lang} title/description present and branded`, /COLOS/.test(p.title) && p.description.length > 80, p.title)
    check(`${id}/${lang} lead form offers every insurance line`, p.intents?.length === leadIntents.length && p.intents.every((v) => leadIntents.includes(v)), (p.intents ?? []).join(','))
    if (mode === 'review') {
      check(`${id}/${lang} preview is noindex (header + meta)`, /noindex/.test(p.headers['x-robots-tag'] ?? '') && /noindex/.test(p.robots), `${p.headers['x-robots-tag'] ?? 'none'} / ${p.robots}`)
      check(`${id}/${lang} draft has no hreflang`, Object.keys(p.hreflang).length === 0, JSON.stringify(p.hreflang))
    } else {
      check(`${id}/${lang} indexable (no X-Robots, index,follow)`, !p.headers['x-robots-tag'] && p.robots === 'index, follow', `${p.headers['x-robots-tag'] ?? ''} ${p.robots}`)
      const expected = Object.fromEntries(urls.map((u, j) => [`${langs[j]}-CH`, u]))
      check(`${id}/${lang} reciprocal hreflang fr/de/en incl. self`, JSON.stringify(p.hreflang) === JSON.stringify(expected), JSON.stringify(p.hreflang))
      check(`${id}/${lang} language switcher offers 3 languages`, p.langButtons === 3, String(p.langButtons))
    }
  })

for (const path of restored) {
  const p = pages[path]
  check(`reinstated ${path} lead form offers every insurance line`, p.intents?.length === leadIntents.length, (p.intents ?? []).join(','))
}

// Titles and descriptions must be unique across every page checked.
const live = Object.entries(pages).filter(([, p]) => p.status === 200)
for (const field of ['title', 'description']) {
  const seen = new Map()
  for (const [path, p] of live) seen.set(p[field], [...(seen.get(p[field]) ?? []), path])
  const clashes = [...seen].filter(([, paths]) => paths.length > 1)
  check(`unique ${field} across ${live.length} pages`, clashes.length === 0, clashes.map(([v, paths]) => `${v} -> ${paths.join(',')}`).join(' | '))
}

// Every internal link on every 200 page must resolve to a 200 (no redirect, 404 or 410).
const targets = new Map()
for (const [path, p] of live) for (const link of p.links) targets.set(link, [...(targets.get(link) ?? []), path])
const broken = []
for (const [target, from] of targets) {
  const r = await get(target)
  if (r.status !== 200) broken.push(`${r.status} ${target} <- ${from.slice(0, 3).join(',')}`)
  if (mode === 'draft' && newUrls.includes(target)) broken.push(`draft linked: ${target} <- ${from.join(',')}`)
}
check(`internal links on ${live.length} pages all 200 (${targets.size} targets)`, broken.length === 0, broken.join(' | '))

const failed = results.filter((r) => !r.ok)
for (const r of results) if (!r.ok || process.env.VERBOSE) console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.name}${r.detail ? ' — ' + r.detail : ''}`)
console.log(`\n[${mode}] ${results.length - failed.length}/${results.length} checks passed`)
process.exitCode = failed.length ? 1 : 0
