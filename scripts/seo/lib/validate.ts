import { defaultIntent } from '../../../lib/health-intents'
// SEO publication gate. Pure function over a registry (real or fixture). Errors block
// publication (`npm run seo:validate` exits 1); warnings require editorial review.
import type { LandingBody } from '../../../content/landing/types'
import { locales, type Locale, type PageDefinition, type PageSeo } from '../../../content/registry/types'
import { alternatesFor, sitemapEntries, toPages, absoluteUrl } from '../../../lib/registry'
import { approvedFamilyCount, catalogueFamilies, catalogueFamily } from '../../../content/registry/catalogue'
import { bodyText, fold, keywordSimilarity, keywordTokens, sharedQuestions, terms, tfidfCosine, wordCount } from './text'

export type Level = 'error' | 'warning' | 'info'
export type Issue = { level: Level; code: string; page?: string; locale?: Locale; message: string }
export type Lock = Record<string, Partial<Record<Locale, string>>>
export type Context = {
  defs: PageDefinition[]
  seo: PageSeo[]
  bodies: Record<string, LandingBody>
  lock: Lock
  today: string
  // false when generated index files are out of date
  indexesInSync?: boolean
}
export type OverlapPair = {
  a: string
  b: string
  locale: Locale
  keywordA: string
  keywordB: string
  keywordScore: number
  contentScore: number
  questions: [string, string][]
  decision?: string
  note?: string
  risk: 'high' | 'medium' | 'low'
  action: string
}

// Thresholds (calibrated on the 2026-11-25 inventory; see docs/seo/validation.md).
export const THRESHOLDS = {
  keywordReview: 0.6, // token Jaccard of primary keywords, different pages, same locale
  contentHigh: 0.62, // TF-IDF cosine of bodies, same locale and same insurance line
  contentMedium: 0.52,
  questionsHigh: 3, // near-identical FAQ questions (with content >= questionsContent)
  questionsContent: 0.45,
  thinWords: 600,
  titleMax: 70,
  descriptionMax: 170,
  descriptionMin: 70,
}

const prefixOk: Record<Locale, (p: string) => boolean> = {
  fr: (p) => !/^\/(de|en|fr|it)(\/|$)/.test(p),
  de: (p) => p === '/de/' || p.startsWith('/de/'),
  en: (p) => p === '/en/' || p.startsWith('/en/'),
  it: (p) => p === '/it/' || p.startsWith('/it/'),
}
const reserved = /^\/(api|_next|advice|dp)(\/|$)/
const pathShape = (p: string) => p === '/' || /^(\/[a-z0-9]+(-[a-z0-9]+)*)+\/?$/.test(p)

export function validate(ctx: Context) {
  const issues: Issue[] = []
  const add = (level: Level, code: string, message: string, page?: string, locale?: Locale) =>
    issues.push({ level, code, message, page, locale })
  const { defs } = ctx
  const ids = new Map<string, number>()
  for (const d of defs) ids.set(d.id, (ids.get(d.id) ?? 0) + 1)
  for (const [id, n] of ids) if (n > 1) add('error', 'DUPLICATE_PAGE_ID', `page ID used ${n} times`, id)
  const byId = new Map(defs.map((d) => [d.id, d]))
  const seoById = new Map(ctx.seo.map((s) => [s.id, s]))
  const pages = toPages(defs)

  // ---- paths, aliases, prefixes, reserved routes ----
  const owners = new Map<string, string>()
  const internals = new Map(defs.map((d) => [d.internal, d.id]))
  for (const d of defs)
    for (const lang of locales) {
      const v = d.locales[lang]
      if (!v) continue
      for (const [kind, p] of [['path', v.path] as const, ...(v.aliases ?? []).map((a) => ['alias', a] as const)]) {
        const key = p.toLowerCase().replace(/\/+$/, '') || '/'
        const prev = owners.get(key)
        if (prev && prev !== `${d.id}/${lang}`)
          add('error', 'DUPLICATE_PATH', `${kind} ${p} already registered by ${prev}`, d.id, lang)
        owners.set(key, `${d.id}/${lang}`)
        if (kind === 'path') {
          if (!pathShape(p)) add('error', 'INVALID_PATH', `${p}: use lowercase letters, digits and hyphens`, d.id, lang)
          if (!prefixOk[lang](p)) add('error', 'INVALID_PREFIX', `${p} does not match the ${lang} prefix rule`, d.id, lang)
          if (reserved.test(p) && p !== d.internal) add('error', 'RESERVED_PATH', `${p} uses a reserved route`, d.id, lang)
          const other = internals.get(p)
          if (other && other !== d.id) add('error', 'INTERNAL_COLLISION', `${p} is the internal route of ${other}`, d.id, lang)
          if (p.endsWith('/') && !['/', '/de/', '/en/', '/it/'].includes(p))
            add('error', 'TRAILING_SLASH', `${p}: only locale roots end with a slash`, d.id, lang)
        }
      }
    }

  // ---- structure ----
  for (const d of defs) {
    for (const ref of [d.parentId, ...(d.relatedIds ?? [])])
      if (ref && !byId.has(ref)) add('error', 'UNKNOWN_REFERENCE', `references unknown page ${ref}`, d.id)
    const seen = new Set<string>()
    for (let p: PageDefinition | undefined = d; p?.parentId; p = byId.get(p.parentId)) {
      if (seen.has(p.id)) {
        add('error', 'PARENT_CYCLE', 'parent chain loops', d.id)
        break
      }
      seen.add(p.id)
    }
  }

  // ---- insurance catalogue (content/registry/catalogue.ts) ----
  // Every family is a published, indexable page in all four languages, listed once; every service
  // page belongs to the catalogue; guides never pose as catalogue families.
  const codesSeen = new Set<string>()
  const idsSeen = new Set<string>()
  for (const f of catalogueFamilies) {
    if (codesSeen.has(f.code) || idsSeen.has(f.id)) add('error', 'CATALOGUE_DUPLICATE', `${f.code} ${f.id} is listed twice`, f.id)
    codesSeen.add(f.code)
    idsSeen.add(f.id)
    const d = byId.get(f.id)
    if (!d) {
      add('error', 'CATALOGUE_UNKNOWN_PAGE', `${f.code} references unknown page ${f.id}`)
      continue
    }
    if (d.pageType !== 'service') add('error', 'CATALOGUE_PAGE_TYPE', `${f.code} must be a service page, not ${d.pageType}`, f.id)
    for (const lang of locales)
      if (!d.indexable || d.locales[lang]?.status !== 'published')
        add('error', 'CATALOGUE_FAMILY_UNPUBLISHED', `${f.code} has no published indexable ${lang} destination`, f.id, lang)
  }
  if (catalogueFamilies.length !== approvedFamilyCount)
    add('error', 'CATALOGUE_COVERAGE', `catalogue lists ${catalogueFamilies.length} families, ${approvedFamilyCount} approved`)
  for (const d of defs)
    if (d.pageType === 'service' && d.indexable && !catalogueFamily(d.id))
      add('warning', 'SERVICE_NOT_IN_CATALOGUE', 'service page is not listed in content/registry/catalogue.ts', d.id)

  // ---- variants: content, translations, lock, metadata ----
  const titles = new Map<string, string>()
  for (const d of defs) {
    const published = locales.filter((l) => d.locales[l]?.status === 'published')
    if (d.indexable && published.length && published.length < locales.length && !d.partialCluster)
      add('error', 'INCOMPLETE_CLUSTER', `published in ${published.join('/')} only; publish all four languages together or document partialCluster`, d.id)
    if (d.indexable && published.length && !seoById.has(d.id))
      add('error', 'MISSING_KEYWORD_OWNERSHIP', 'indexable page has no seo record', d.id)
    for (const lang of locales) {
      const v = d.locales[lang]
      if (!v) continue
      for (const ref of [v.body, v.pendingBody])
        if (ref && !ctx.bodies[ref]) add('error', 'MISSING_BODY', `body ${ref} does not exist`, d.id, lang)
      const locked = ctx.lock[d.id]?.[lang]
      if (locked && locked !== v.path)
        add('error', 'PUBLISHED_SLUG_CHANGED', `published path ${locked} changed to ${v.path}; keep the slug (add an alias + redirect and update the lock only for an approved migration)`, d.id, lang)
      if (locked && v.status !== 'published')
        add('warning', 'UNPUBLISHED_LIVE_URL', `${locked} was published; unpublishing needs a redirect or 410 decision`, d.id, lang)
      if (v.status !== 'published') continue
      if (d.internal.startsWith('/advice/') && !v.body) add('error', 'MISSING_CONTENT', 'published landing page without body', d.id, lang)
      if (!v.title.trim() || !v.description.trim()) add('error', 'MISSING_METADATA', 'title and description are required', d.id, lang)
      if (v.origin === 'translation' && v.translationReview === 'none')
        add('error', 'UNAPPROVED_TRANSLATION', 'published translation has not been reviewed', d.id, lang)
      if (v.translationReview === 'ai')
        add('warning', 'OWNER_SIGNOFF_PENDING', 'translation reviewed editorially (AI); owner sign-off recommended', d.id, lang)
      if (v.reviewBy && v.reviewBy <= ctx.today)
        add('warning', 'REVIEW_DATE_PASSED', `time-sensitive content was due for review on ${v.reviewBy}`, d.id, lang)
      if (d.indexable) {
        const key = lang + '|' + fold(v.title)
        if (titles.has(key)) add('error', 'DUPLICATE_TITLE', `same title as ${titles.get(key)}`, d.id, lang)
        titles.set(key, d.id)
        if (v.title.length > THRESHOLDS.titleMax) add('warning', 'TITLE_LENGTH', `title has ${v.title.length} characters`, d.id, lang)
        if (v.description.length > THRESHOLDS.descriptionMax || v.description.length < THRESHOLDS.descriptionMin)
          add('warning', 'DESCRIPTION_LENGTH', `description has ${v.description.length} characters`, d.id, lang)
        if (!v.updated) add('info', 'NO_LASTMOD', 'no `updated` date: sitemap omits lastmod', d.id, lang)
        const body = v.body ? ctx.bodies[v.body] : undefined
        if (body) {
          if (/TODO/.test(JSON.stringify(body))) add('error', 'PLACEHOLDER_CONTENT', 'published body still contains TODO placeholders', d.id, lang)
          const words = wordCount(bodyText(body))
          if (words < THRESHOLDS.thinWords) add('warning', 'THIN_CONTENT', `${words} words`, d.id, lang)
          // Internal links in the body must target registered pages.
          const text = JSON.stringify(body)
          for (const m of text.matchAll(/\(page:([a-z0-9-]+)\)|"page:([a-z0-9-]+)"/g)) {
            const target = m[1] ?? m[2]
            const t = byId.get(target)
            if (!t) add('error', 'BROKEN_INTERNAL_LINK', `page:${target} is not registered`, d.id, lang)
            else if (t.locales[lang]?.status !== 'published')
              add('warning', 'LINK_TO_UNPUBLISHED', `page:${target} has no published ${lang} variant (rendered as text)`, d.id, lang)
          }
        } else if (d.pageType === 'service') add('info', 'SHORT_SERVICE_CONTENT', 'service page uses the short summary (no long-form body)', d.id, lang)
      }
    }
  }

  // ---- hreflang + sitemap (generated from the same registry) ----
  const expected = new Set<string>()
  for (const p of pages) {
    if (!p.indexable) continue
    const alt = alternatesFor(p)
    for (const lang of locales) {
      const v = p.variants[lang]
      if (!v?.published) continue
      expected.add(absoluteUrl(v.path))
      if (alt[lang + '-CH'] !== absoluteUrl(v.path)) add('error', 'HREFLANG_SELF', 'hreflang cluster lacks a self reference', p.id, lang)
      if (p.variants.fr?.published && alt['x-default'] !== absoluteUrl(p.variants.fr.path))
        add('error', 'HREFLANG_X_DEFAULT', 'x-default must be the French variant', p.id, lang)
    }
    for (const url of Object.values(alt))
      if (![...locales].some((l) => p.variants[l]?.published && absoluteUrl(p.variants[l]!.path) === url))
        add('error', 'HREFLANG_INVALID_TARGET', `${url} is not a published variant of this page`, p.id)
  }
  const sitemap = sitemapEntries(pages).map((e) => e.url)
  if (new Set(sitemap).size !== sitemap.length) add('error', 'SITEMAP_DUPLICATE', 'duplicate sitemap URL')
  for (const url of sitemap) if (!expected.has(url)) add('error', 'SITEMAP_INVALID', `${url} is not a published indexable page`)
  for (const url of expected) if (!sitemap.includes(url)) add('error', 'SITEMAP_MISSING', `${url} is missing from the sitemap`)

  // ---- keyword ownership ----
  const groups = new Map<string, string>()
  for (const s of ctx.seo) {
    const d = byId.get(s.id)
    if (!d) {
      add('error', 'SEO_UNKNOWN_PAGE', 'seo record without page', s.id)
      continue
    }
    if (!['legal', 'utility', 'company'].includes(d.pageType)) {
      for (const [field, value] of Object.entries({
        audience: s.audience, customerProblem: s.userObjective, distinctValue: s.uniqueValue,
        conversionObjective: s.conversionObjective, primaryCta: s.primaryCta, journey: s.customerJourney,
      })) {
        if (!value?.trim() || /^(none|todo|n\/a)$/i.test(value.trim()))
          add('error', 'MISSING_BUSINESS_PURPOSE', 'Define ' + field, d.id)
      }
    }
    if (['guide', 'service', 'quote', 'tool'].includes(d.pageType) && !defaultIntent(d.category ?? ''))
      add('error', 'MISSING_PRODUCT_FLOW', 'Choose a supported enquiry category', d.id)
    const g = s.intentGroup + '|' + s.geographicScope
    if (groups.has(g)) add('error', 'DUPLICATE_INTENT_OWNER', `intent group ${s.intentGroup} (${s.geographicScope}) already owned by ${groups.get(g)}`, s.id)
    groups.set(g, s.id)
    for (const lang of locales)
      if (d.locales[lang]?.status === 'published' && d.indexable && !s.keywords[lang]?.primary)
        add('error', 'MISSING_PRIMARY_KEYWORD', 'published variant has no primary keyword', s.id, lang)
    // Translations of one concept should normalise to overlapping concepts (e.g. "changer de caisse
    // maladie" ~ "Krankenkasse wechseln"). Disjoint keywords suggest unrelated pages were paired.
    const sets = locales.flatMap((l) => (s.keywords[l] ? [[l, keywordTokens(s.keywords[l]!.primary)] as const] : []))
    for (let i = 0; i < sets.length; i++)
      for (let j = i + 1; j < sets.length; j++)
        if (sets[i][1].length && sets[j][1].length && !sets[i][1].some((t) => sets[j][1].includes(t)))
          add('warning', 'CLUSTER_KEYWORD_MISMATCH', `${sets[i][0]} "${s.keywords[sets[i][0]]!.primary}" and ${sets[j][0]} "${s.keywords[sets[j][0]]!.primary}" share no concept; verify the variants are equivalents`, s.id)
    if (s.ownership === 'preliminary') add('info', 'PRELIMINARY_KEYWORDS', 'keywords are linguistic suggestions, not verified with search data', s.id)
  }
  const live = (id: string, lang: Locale) => {
    const d = byId.get(id)
    const v = d?.locales[lang]
    return !!v && v.status !== 'archived'
  }
  for (const lang of locales) {
    const owned = new Map<string, string>()
    for (const s of ctx.seo) {
      const kw = s.keywords[lang]
      if (!kw || !live(s.id, lang)) continue
      const tokens = keywordTokens(kw.primary)
      const key = s.geographicScope + '|' + (tokens.length ? tokens.join(' ') : fold(kw.primary))
      if (owned.has(key)) add('error', 'DUPLICATE_KEYWORD_OWNER', `primary keyword "${kw.primary}" is already owned by ${owned.get(key)}`, s.id, lang)
      owned.set(key, s.id)
    }
  }

  // ---- overlap pairs (cannibalization review) ----
  const pairs = overlapPairs(ctx)
  for (const p of pairs) {
    if (p.risk === 'low') continue
    if (p.decision === 'DISTINCT') {
      add('info', 'OVERLAP_REVIEWED', `${p.a} ~ ${p.b}: reviewed as distinct (${p.note})`, p.a, p.locale)
      continue
    }
    add(
      'warning',
      p.decision ? 'OVERLAP_UNRESOLVED' : 'POSSIBLE_CANNIBALIZATION',
      `${p.a} ~ ${p.b}: keyword ${p.keywordScore.toFixed(2)}, content ${p.contentScore.toFixed(2)}, ${p.questions.length} similar FAQ questions${p.decision ? ` [${p.decision}]` : ''}`,
      p.a,
      p.locale,
    )
  }

  // ---- orphans: published non-core pages need a contextual incoming link ----
  const coreTypes = new Set(['home', 'hub', 'company', 'contact', 'listing', 'legal', 'utility'])
  for (const lang of locales) {
    const incoming = new Map<string, number>()
    for (const d of defs) {
      const v = d.locales[lang]
      if (v?.status !== 'published') continue
      const targets = new Set(d.relatedIds ?? [])
      const body = v.body ? ctx.bodies[v.body] : undefined
      if (body) for (const m of JSON.stringify(body).matchAll(/page:([a-z0-9-]+)/g)) targets.add(m[1])
      for (const t of targets) if (t !== d.id) incoming.set(t, (incoming.get(t) ?? 0) + 1)
      if (d.parentId) incoming.set(d.parentId, (incoming.get(d.parentId) ?? 0) + 1)
    }
    for (const d of defs)
      if (d.indexable && d.locales[lang]?.status === 'published' && !coreTypes.has(d.pageType) && !incoming.get(d.id))
        add('warning', 'ORPHAN_PAGE', 'no contextual incoming link (only hub/footer)', d.id, lang)
  }

  if (ctx.indexesInSync === false) add('error', 'INDEX_OUT_OF_DATE', 'generated index files are stale: run `npm run registry:index`')
  return { issues, pairs }
}

// Insurance line of a page: the ancestor directly below the hub (or the page itself).
export function lineOf(byId: Map<string, PageDefinition>, id: string) {
  let d = byId.get(id)
  for (let i = 0; d?.parentId && d.parentId !== 'services' && i < 6; i++) d = byId.get(d.parentId)
  return d?.id ?? id
}

export function overlapPairs(ctx: Context): OverlapPair[] {
  const byId = new Map(ctx.defs.map((d) => [d.id, d]))
  const out: OverlapPair[] = []
  for (const lang of locales) {
    // Bodies of live pages and pending drafts in this locale.
    const docs = new Map<string, string[]>()
    const bodyOf = new Map<string, LandingBody>()
    for (const d of ctx.defs) {
      const v = d.locales[lang]
      const ref = v && v.status !== 'archived' ? v.body ?? v.pendingBody : undefined
      if (ref && ctx.bodies[ref]) {
        docs.set(d.id, terms(bodyText(ctx.bodies[ref]), lang))
        bodyOf.set(d.id, ctx.bodies[ref])
      }
    }
    const cos = docs.size > 1 ? tfidfCosine(docs) : () => 0
    const seo = ctx.seo.filter((s) => s.keywords[lang] && byId.get(s.id)?.locales[lang])
    for (let i = 0; i < seo.length; i++)
      for (let j = i + 1; j < seo.length; j++) {
        const [A, B] = [seo[i], seo[j]]
        if (A.geographicScope !== B.geographicScope && !A.geographicScope.startsWith('CH-') && !B.geographicScope.startsWith('CH-')) continue
        const kwA = A.keywords[lang]!.primary
        const kwB = B.keywords[lang]!.primary
        const keywordScore = keywordSimilarity(kwA, kwB)
        // Pages of different insurance lines only compete when their keywords overlap.
        if (lineOf(byId, A.id) !== lineOf(byId, B.id) && keywordScore < THRESHOLDS.keywordReview) continue
        const contentScore = docs.has(A.id) && docs.has(B.id) ? cos(A.id, B.id) : 0
        const questions = bodyOf.has(A.id) && bodyOf.has(B.id) ? sharedQuestions(bodyOf.get(A.id)!, bodyOf.get(B.id)!) : []
        const documented =
          A.overlaps?.find((o) => o.with === B.id) ?? B.overlaps?.find((o) => o.with === A.id)
        const high =
          keywordScore >= 0.99 ||
          contentScore >= THRESHOLDS.contentHigh ||
          (questions.length >= THRESHOLDS.questionsHigh && contentScore >= THRESHOLDS.questionsContent)
        const medium = keywordScore >= THRESHOLDS.keywordReview || contentScore >= THRESHOLDS.contentMedium
        const risk = high ? 'high' : medium ? 'medium' : 'low'
        if (risk === 'low' && !documented) continue
        out.push({
          a: A.id,
          b: B.id,
          locale: lang,
          keywordA: kwA,
          keywordB: kwB,
          keywordScore,
          contentScore,
          questions,
          decision: documented?.decision,
          note: documented?.note,
          risk,
          action:
            documented?.decision === 'DISTINCT'
              ? 'Keep both; maintain differentiation and cross-links'
              : documented?.decision === 'MERGE_CANDIDATE'
                ? 'Decide consolidation (keep one preferred page, 301 the other) or rewrite for a distinct intent'
                : high
                  ? 'MANUAL_REVIEW_REQUIRED: compare intents and Search Console data'
                  : 'Review differentiation and internal anchors',
        })
      }
  }
  return out
}
