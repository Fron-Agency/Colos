// Content planning: decides whether a proposed topic becomes a new page, an update of an
// existing page, or needs review — BEFORE any route is created.
import { locales, type Locale, type PageDefinition, type PageSeo, type PlanOutcome, type SearchIntent } from '../../../content/registry/types'
import { defaultIntent } from '../../../lib/health-intents'
import { keywordSimilarity, keywordTokens, slugify } from './text'
import { THRESHOLDS, type Context } from './validate'

export type Proposal = {
  id: string
  topic: string
  business: Pick<PageSeo, 'audience' | 'userObjective' | 'uniqueValue' | 'conversionObjective' | 'primaryCta' | 'customerJourney'>
  evidence: string
  category?: string
  parentId?: string
  searchIntent: SearchIntent
  intentGroup: string
  geographicScope: string
  keywords: Partial<Record<Locale, { primary: string; secondary?: string[] }>>
  slugs?: Partial<Record<Locale, string>>
}

export type Conflict = { page: string; locale: Locale; kind: string; phrase: string; score: number }
export type PlanResult = {
  outcome: PlanOutcome
  reasons: string[]
  conflicts: Conflict[]
  paths: Partial<Record<Locale, string>>
}

const rank: Record<PlanOutcome, number> = {
  CREATE_NEW_PAGE: 0,
  MANUAL_REVIEW_REQUIRED: 1,
  MERGE_CANDIDATE: 2,
  UPDATE_EXISTING_PAGE: 3,
}

export function proposedPath(lang: Locale, primary: string, slug?: string) {
  const s = slugify(slug ?? primary)
  return lang === 'fr' ? '/' + s : `/${lang}/${s}`
}

function allPaths(defs: PageDefinition[]) {
  const map = new Map<string, string>()
  for (const d of defs) {
    map.set(d.internal.toLowerCase(), d.id + ' (internal route)')
    for (const l of locales) {
      const v = d.locales[l]
      if (!v) continue
      for (const p of [v.path, ...(v.aliases ?? [])]) map.set(p.toLowerCase().replace(/\/+$/, '') || '/', `${d.id}/${l}`)
    }
  }
  return map
}

export function planProposal(proposal: Proposal, ctx: Pick<Context, 'defs' | 'seo'>): PlanResult {
  let outcome: PlanOutcome = 'CREATE_NEW_PAGE'
  const reasons: string[] = []
  const conflicts: Conflict[] = []
  const raise = (o: PlanOutcome, reason: string) => {
    if (rank[o] > rank[outcome]) outcome = o
    reasons.push(`${o}: ${reason}`)
  }
  if (ctx.defs.some((d) => d.id === proposal.id)) raise('MANUAL_REVIEW_REQUIRED', `page ID "${proposal.id}" already exists`)

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(proposal.id)) raise('MANUAL_REVIEW_REQUIRED', 'use a stable lowercase page ID')
  if (!(defaultIntent(proposal.category ?? '') || (proposal.category === 'all' && proposal.searchIntent === 'local')))
    raise('MANUAL_REVIEW_REQUIRED', 'specify a supported insurance category (or all for a local brokerage page)')
  if (!ctx.defs.some(page => page.id === proposal.parentId)) raise('MANUAL_REVIEW_REQUIRED', 'identify the existing parent page')
  if (!['transactional', 'commercial', 'local', 'problem-solving', 'informational'].includes(proposal.searchIntent))
    raise('MANUAL_REVIEW_REQUIRED', 'specify the customer search intent')
  for (const [field, value] of Object.entries({ ...proposal.business, evidence: proposal.evidence }))
    if (!value?.trim() || /^(todo|none|n\/a)$/i.test(value.trim())) raise('MANUAL_REVIEW_REQUIRED', 'document ' + field)

  const scopeMatch = (s: PageSeo) =>
    s.geographicScope === proposal.geographicScope ||
    s.geographicScope === 'CH' ||
    proposal.geographicScope === 'CH'
  for (const s of ctx.seo) {
    if (s.intentGroup === proposal.intentGroup && s.geographicScope === proposal.geographicScope)
      raise('UPDATE_EXISTING_PAGE', `intent group "${s.intentGroup}" is owned by ${s.id}`)
  }

  for (const lang of locales) {
    const kw = proposal.keywords[lang]
    if (!kw?.primary) {
      raise('MANUAL_REVIEW_REQUIRED', `no ${lang} primary keyword (all three languages are required)`)
      continue
    }
    for (const s of ctx.seo) {
      const owner = s.keywords[lang]
      if (!owner || !scopeMatch(s)) continue
      const sameScope = s.geographicScope === proposal.geographicScope
      for (const [kind, phrase] of [['primary', owner.primary] as const, ...owner.secondary.map((p) => ['secondary', p] as const)]) {
        const score = keywordSimilarity(kw.primary, phrase)
        const exact = keywordTokens(kw.primary).join(' ') === keywordTokens(phrase).join(' ') && score === 1
        if (exact && sameScope) {
          conflicts.push({ page: s.id, locale: lang, kind: `exact ${kind}`, phrase, score })
          raise('UPDATE_EXISTING_PAGE', `${lang} "${kw.primary}" matches the ${kind} keyword "${phrase}" of ${s.id}`)
        } else if (kind === 'primary' && score >= THRESHOLDS.keywordReview) {
          conflicts.push({ page: s.id, locale: lang, kind: 'similar primary', phrase, score })
          raise('MANUAL_REVIEW_REQUIRED', `${lang} "${kw.primary}" is similar (${score.toFixed(2)}) to "${phrase}" owned by ${s.id}`)
        }
      }
    }
  }

  const paths: Partial<Record<Locale, string>> = {}
  const taken = allPaths(ctx.defs)
  for (const lang of locales) {
    const kw = proposal.keywords[lang]
    if (!kw?.primary && !proposal.slugs?.[lang]) continue
    const path = proposedPath(lang, kw?.primary ?? '', proposal.slugs?.[lang])
    paths[lang] = path
    const hit = taken.get(path.toLowerCase())
    if (hit) {
      conflicts.push({ page: hit, locale: lang, kind: 'path', phrase: path, score: 1 })
      raise('MANUAL_REVIEW_REQUIRED', `${path} is already registered by ${hit}`)
    }
    if (/^\/(api|_next|advice|dp|it|fr)(\/|$)/.test(path)) raise('MANUAL_REVIEW_REQUIRED', `${path} uses a reserved prefix`)
  }
  if (outcome === 'CREATE_NEW_PAGE') reasons.push('CREATE_NEW_PAGE: no exact, similar or intent-group conflict found (keyword data preliminary)')
  return { outcome, reasons, conflicts, paths }
}
