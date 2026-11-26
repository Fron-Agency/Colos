// npm run seo:report — writes docs/seo/reports/*.csv from the registry (and live-check.json when
// present): URL registry, keyword ownership, cannibalization pairs, missing-translation status,
// redirects and the sitemap summary.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { locales, type Locale } from '../../content/registry/types'
import { absoluteUrl, alternatesFor, sitemapEntries, toPages } from '../../lib/registry'
import { loadContext } from './lib/load'
import { root } from './lib/generate'
import { validate } from './lib/validate'

const ctx = loadContext()
const out = join(root, 'docs/seo/reports')
mkdirSync(out, { recursive: true })
const live = existsSync(join(out, 'live-check.json')) ? JSON.parse(readFileSync(join(out, 'live-check.json'), 'utf8')) : undefined
const liveRow = (url: string) => live?.pages.find((r: { url: string }) => r.url === url)
const csv = (rows: (string | number | undefined)[][]) =>
  rows.map((r) => r.map((c) => { const s = String(c ?? ''); return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s }).join(',')).join('\n') + '\n'
const write = (name: string, rows: (string | number | undefined)[][]) => {
  writeFileSync(join(out, name), csv(rows))
  console.log('wrote docs/seo/reports/' + name, `(${rows.length - 1} rows)`)
}
const pages = toPages(ctx.defs)
const sitemap = new Set(sitemapEntries(pages).map((e) => e.url))
const { pairs } = validate(ctx)

// B. URL registry
const baseline = new Set(JSON.parse(readFileSync(join(root, 'docs/seo/reports/baseline-sitemap-2026-11-25.json'), 'utf8')) as string[])
const B: (string | number | undefined)[][] = [['page_id', 'category', 'page_type', 'locale', 'original_url', 'final_url', 'publication_status', 'translation_review', 'http_status', 'canonical', 'hreflang_status', 'sitemap_status', 'indexability', 'action_taken']]
for (const d of ctx.defs)
  for (const l of locales) {
    const v = d.locales[l]
    if (!v) continue
    const url = absoluteUrl(v.path)
    const lr = liveRow(url)
    const page = pages.find((p) => p.id === d.id)!
    const alt = alternatesFor(page)
    const action = !baseline.has(url) && v.status === 'published' ? 'published (cluster completed)' : baseline.has(url) ? 'kept' : v.status === 'draft' ? 'held as draft' : ''
    B.push([d.id, d.category, d.pageType, l, (v.aliases ?? []).map(absoluteUrl).join(' '), url, v.status, v.translationReview, lr?.http_status ?? (v.status === 'published' ? 'not checked' : '404 (draft)'), v.status === 'published' && d.indexable ? url : '', v.status === 'published' && d.indexable ? `${Object.keys(alt).length - 1} languages + x-default` : 'n/a', sitemap.has(url) ? 'listed' : 'not listed', d.indexable && v.status === 'published' ? 'index,follow' : 'noindex / not served', action])
  }
write('url-registry.csv', B)

// C. Keyword ownership
const C: (string | number | undefined)[][] = [['page_id', 'locale', 'canonical_url', 'primary_keyword', 'secondary_keywords', 'semantic_group', 'search_intent', 'geographic_scope', 'parent_page', 'conversion_objective', 'ownership_status', 'insurance_category', 'target_customer', 'customer_problem', 'primary_cta', 'customer_journey', 'independent_value', 'related_pages']]
for (const s of ctx.seo) {
  const d = ctx.defs.find((x) => x.id === s.id)!
  for (const l of locales) {
    const k = s.keywords[l]
    const v = d.locales[l]
    if (!k || !v) continue
    C.push([s.id, l, absoluteUrl(v.path), k.primary, k.secondary.join(' | '), s.intentGroup, s.searchIntent, s.geographicScope, d.parentId, s.conversionObjective, `${s.ownership}${v.status === 'published' ? '' : ' (variant ' + v.status + ')'}`, d.category ?? 'cross-line', s.audience, s.userObjective, s.primaryCta, s.customerJourney, s.uniqueValue, d.relatedIds?.join(' | ')])
  }
}
write('keyword-ownership.csv', C)

// D. Cannibalization review pairs
const D: (string | number | undefined)[][] = [['page_a', 'page_b', 'language', 'overlapping_keyword', 'intent_overlap', 'evidence', 'risk_level', 'recommended_action', 'review_status']]
for (const p of pairs)
  D.push([p.a, p.b, p.locale, `${p.keywordA} / ${p.keywordB}`, p.keywordScore.toFixed(2), `content cosine ${p.contentScore.toFixed(2)}; ${p.questions.length} similar FAQ questions${p.questions.length ? ': ' + p.questions.map(([a]) => a).slice(0, 3).join(' | ') : ''}${p.note ? '; ' + p.note : ''}`, p.risk, p.action, p.decision ? `reviewed: ${p.decision}` : 'needs review (no Search Console data)'])
write('cannibalization.csv', D)

// E. Missing translation report (13 baseline variants of 2026-11-25)
const missing: [string, Locale, string][] = [
  ['switch-health', 'en', '/en/switch-health-insurance'], ['lausanne', 'de', '/de/versicherungsmakler-lausanne'], ['lausanne', 'en', '/en/insurance-broker-lausanne'],
  ['health-quote', 'fr', '/offre-assurance-maladie'], ['health-quote', 'en', '/en/health-insurance-quote'], ['switch-car', 'fr', '/changer-assurance-auto'],
  ['switch-car', 'en', '/en/switch-car-insurance'], ['liability', 'fr', '/assurance-responsabilite-civile-privee'], ['liability', 'en', '/en/personal-liability-insurance'],
  ['car-quote', 'de', '/de/autoversicherung-offerte'], ['car-quote', 'en', '/en/car-insurance-quote'], ['travel-quote', 'de', '/de/reiseversicherung-offerte'], ['travel-quote', 'en', '/en/travel-insurance-quote'],
]
const E: (string | number | undefined)[][] = [['page_id', 'locale', 'source_page', 'proposed_url', 'final_url', 'translation_status', 'publication_status', 'validation_status', 'reason_for_exclusion']]
for (const [id, l, proposed] of missing) {
  const d = ctx.defs.find((x) => x.id === id)!
  const v = d.locales[l]!
  const src = locales.find((x) => d.locales[x]?.origin === 'source')
  const url = absoluteUrl(v.path)
  const lr = liveRow(url)
  E.push([id, l, src ? absoluteUrl(d.locales[src]!.path) : '', absoluteUrl(proposed), url, `${v.origin}; review: ${v.translationReview}`, v.status, v.status === 'published' ? (lr ? `HTTP ${lr.http_status}, hreflang ${lr.hreflang_status}` : 'seo:validate passed') : 'draft (404, excluded)', v.status === 'published' ? '' : d.partialCluster ?? ''])
}
write('missing-translations.csv', E)

// F. Redirect mapping (registry aliases)
const F: (string | number | undefined)[][] = [['old_url', 'new_url', 'redirect_status', 'reason']]
for (const d of ctx.defs)
  for (const l of locales)
    for (const a of d.locales[l]?.aliases ?? []) {
      const r = live?.redirects.find((x: { old_url: string }) => x.old_url === absoluteUrl(a))
      F.push([absoluteUrl(a), absoluteUrl(d.locales[l]!.path), r?.redirect_status ?? 308, 'historical alias (registry), single hop'])
    }
F.push(['http://colos.ch/*', 'https://colos.ch/*', 308, 'proxy.ts: HTTPS'], ['https://www.colos.ch/*', 'https://colos.ch/*', 308, 'proxy.ts handles it once DNS for www exists (currently NXDOMAIN)'], ['/fr/<french path>', '/<french path>', 308, 'proxy.ts: legacy /fr prefix'])
write('redirects.csv', F)

// I. Sitemap summary
const count = (l: string) => [...sitemap].filter((u) => (l === 'de' ? u.includes('colos.ch/de/') : l === 'en' ? u.includes('colos.ch/en/') : !/colos\.ch\/(de|en)\//.test(u))).length
const excluded = ctx.defs.flatMap((d) => locales.flatMap((l) => (d.locales[l] && !sitemap.has(absoluteUrl(d.locales[l]!.path)) ? [`${absoluteUrl(d.locales[l]!.path)} — ${!d.indexable ? 'noindex utility page' : d.locales[l]!.status + (d.partialCluster ? ': ' + d.partialCluster.split(':')[0] : '')}`] : [])))
const added = [...sitemap].filter((u) => !baseline.has(u))
writeFileSync(
  join(out, 'sitemap-summary.md'),
  `# Sitemap summary\n\nGenerated by \`npm run seo:report\` on ${ctx.today}.\n\n| Locale | URLs |\n|---|---|\n| French | ${count('fr')} |\n| German | ${count('de')} |\n| English | ${count('en')} |\n| **Total** | **${sitemap.size}** |\n\nBaseline (2026-11-25): 68 URLs. Publish additional variants only when their customer acquisition purpose is distinct.\n\n## Added since the baseline (${added.length})\n\n${added.map((u) => '- ' + u).join('\n')}\n\n## Registered but not in the sitemap (${excluded.length})\n\n${excluded.map((u) => '- ' + u).join('\n')}\n`,
)
console.log('wrote docs/seo/reports/sitemap-summary.md', `(${sitemap.size} URLs)`)
