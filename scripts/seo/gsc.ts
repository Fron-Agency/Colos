// npm run seo:gsc -- --file=path/to/export.csv [--min-impressions=20] [--min-share=0.1]
//
// Input: a Search Console performance export with one row per query AND page (Search Console
// API / Looker Studio / "Search Analytics for Sheets"; the UI's Queries and Pages tabs alone do
// not link the two). Columns (case-insensitive): query, page|url|landing page, clicks,
// impressions, [ctr], [position], [country], [device], [date]. Rows for the same query+page are summed.
//
// Output: docs/seo/reports/gsc-overlap.csv — queries where several COLOS URLs share impressions,
// mapped to registry page IDs and to the intended keyword owner. This is evidence for review,
// not an automatic decision: never delete or redirect pages from this report alone.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { locales, type Locale } from '../../content/registry/types'
import { arg, loadContext } from './lib/load'
import { root } from './lib/generate'
import { keywordSimilarity } from './lib/text'

const file = arg('file')
if (!file) {
  console.error('Usage: npm run seo:gsc -- --file=export.csv [--min-impressions=20] [--min-share=0.1]')
  process.exit(2)
}
const minImpressions = Number(arg('min-impressions') ?? 20)
const minShare = Number(arg('min-share') ?? 0.1)

function parseCsv(text: string) {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  const sep = text.split('\n', 1)[0].includes(';') && !text.split('\n', 1)[0].includes(',') ? ';' : ','
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"'
        i++
      } else if (c === '"') quoted = false
      else cell += c
    } else if (c === '"') quoted = true
    else if (c === sep) {
      row.push(cell)
      cell = ''
    } else if (c === '\n') {
      row.push(cell.replace(/\r$/, ''))
      rows.push(row)
      row = []
      cell = ''
    } else cell += c
  }
  if (cell || row.length) {
    row.push(cell)
    rows.push(row)
  }
  return rows.filter((r) => r.some((c) => c.trim()))
}

const [head, ...data] = parseCsv(readFileSync(file, 'utf8').replace(/^﻿/, ''))
const col = (...names: string[]) => head.findIndex((h) => names.includes(h.trim().toLowerCase()))
const iq = col('query', 'top queries', 'requête', 'suchanfrage')
const ip = col('page', 'url', 'landing page', 'top pages', 'seite')
const ic = col('clicks', 'clics', 'klicks')
const ii = col('impressions', 'impressionen')
const ipos = col('position', 'average position', 'avg. position')
if (iq < 0 || ip < 0 || ii < 0) throw new Error('CSV needs query, page and impressions columns: ' + head.join(', '))
const num = (s = '') => Number(s.replace(/[%\s’']/g, '').replace(',', '.')) || 0

const ctx = loadContext()
const byPath = new Map<string, { id: string; locale: Locale }>()
for (const d of ctx.defs)
  for (const l of locales) {
    const v = d.locales[l]
    if (!v) continue
    for (const p of [v.path, ...(v.aliases ?? [])]) byPath.set(p.replace(/\/+$/, '') || '/', { id: d.id, locale: l })
  }
const resolve = (url: string) => {
  try {
    const u = new URL(url, 'https://colos.ch')
    return byPath.get(u.pathname.replace(/\/+$/, '') || '/')
  } catch {
    return undefined
  }
}

type Agg = { page: string; id?: string; locale?: Locale; clicks: number; impressions: number; posWeighted: number }
const byQuery = new Map<string, Map<string, Agg>>()
for (const r of data) {
  const query = r[iq]?.trim().toLowerCase()
  const page = r[ip]?.trim()
  if (!query || !page) continue
  const m = byQuery.get(query) ?? new Map<string, Agg>()
  const hit = resolve(page)
  const a = m.get(page) ?? { page, id: hit?.id, locale: hit?.locale, clicks: 0, impressions: 0, posWeighted: 0 }
  const impressions = num(r[ii])
  a.clicks += ic >= 0 ? num(r[ic]) : 0
  a.impressions += impressions
  a.posWeighted += (ipos >= 0 ? num(r[ipos]) : 0) * impressions
  m.set(page, a)
  byQuery.set(query, m)
}

function owner(query: string, locale?: Locale) {
  let best: { id: string; score: number } | undefined
  for (const s of ctx.seo)
    for (const l of locale ? [locale] : locales) {
      const k = s.keywords[l]
      if (!k) continue
      for (const phrase of [k.primary, ...k.secondary]) {
        const score = keywordSimilarity(query, phrase)
        if (!best || score > best.score) best = { id: s.id, score }
      }
    }
  return best && best.score >= 0.6 ? best.id : ''
}

const rows: (string | number)[][] = [['query', 'locale', 'pages', 'page_ids', 'impressions_share', 'clicks', 'avg_positions', 'intended_owner', 'owner_ranking', 'signal', 'recommended_review']]
let flagged = 0
for (const [query, pages] of byQuery) {
  const list = [...pages.values()].sort((a, b) => b.impressions - a.impressions)
  const total = list.reduce((s, a) => s + a.impressions, 0)
  if (total < minImpressions) continue
  const competing = list.filter((a) => a.impressions / total >= minShare)
  if (competing.length < 2) continue
  const ids = new Set(competing.map((a) => a.id ?? '?'))
  if (ids.size < 2) continue // one concept, several URLs (e.g. alias) — not cannibalization
  const locale = competing[0].locale
  const intended = owner(query, locale)
  const ownerRanks = competing.some((a) => a.id === intended)
  const sameLocale = new Set(competing.map((a) => a.locale)).size === 1
  flagged++
  rows.push([
    query,
    locale ?? '',
    competing.map((a) => a.page).join(' | '),
    competing.map((a) => a.id ?? 'unregistered').join(' | '),
    competing.map((a) => (a.impressions / total).toFixed(2)).join(' | '),
    competing.map((a) => a.clicks).join(' | '),
    competing.map((a) => (a.impressions ? (a.posWeighted / a.impressions).toFixed(1) : '')).join(' | '),
    intended,
    intended ? (ownerRanks ? 'yes' : 'NO') : 'no owner registered',
    !sameLocale ? 'cross-language ranking (check hreflang)' : !intended ? 'unowned query' : ownerRanks ? 'split impressions' : 'owner not among ranking pages',
    !sameLocale
      ? 'Verify hreflang and language targeting; not cannibalization by itself'
      : intended && !ownerRanks
        ? 'Strengthen the owner page (content, internal links with this anchor) and de-emphasise competing anchors'
        : 'Compare intents; if the same user objective, consider consolidating into the owner (redirect only after review)',
  ])
}
const out = join(root, 'docs/seo/reports')
mkdirSync(out, { recursive: true })
writeFileSync(out + '/gsc-overlap.csv', rows.map((r) => r.map((c) => (/[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(',')).join('\n') + '\n')
console.log(`seo:gsc — ${byQuery.size} queries, ${flagged} with several COLOS pages sharing impressions → docs/seo/reports/gsc-overlap.csv`)
console.log('Multiple ranking URLs alone do not prove harmful cannibalization; review intent before acting.')
