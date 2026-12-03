// Counts the main editorial words of the five health landing groups (FR/DE/EN), excluding
// the lead form, CTA button labels, notes and the "further reading" link list.
// Usage: node_modules/.bin/jiti scripts/landing-wordcount.ts
import { existsSync } from 'node:fs'
import type { Block, LandingBody, Section } from '../content/landing/types'

const groups = ['newcomers', 'newborn', 'franchise', 'family', 'models']
const clean = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').replace(/[|]/g, ' ')
const words = (text: string) => clean(text).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length
const blockText = (b: Block): string =>
  'p' in b ? b.p : 'h3' in b ? b.h3 : 'ul' in b ? b.ul.join(' ') : 'callout' in b ? b.callout
    : 'table' in b ? b.table.flat().join(' ') : 'letter' in b ? b.letter.join(' ') : ''
const sectionText = (s: Section) => [s.h2, ...s.blocks.map(blockText)].join(' ')

let failed = false
for (const g of groups)
  for (const lang of ['fr', 'de', 'en', 'it']) {
    const file = `./content/landing/${g}/${lang}.ts`
    const mod = `../content/landing/${g}/${lang}`
    if (!existsSync(file)) { console.log(`${g}/${lang}: MISSING`); failed = true; continue }
    const body: LandingBody = (await import(mod)).default
    const parts = [
      body.h1,
      ...body.intro.map(blockText),
      ...body.sections.map(sectionText),
      ...(body.after ?? []).map(sectionText),
      body.faq.h2,
      ...body.faq.items.flatMap(([q, a]) => [q, ...a]),
      sectionText(body.closing),
    ]
    const count = parts.reduce((sum, t) => sum + words(t), 0)
    const ok = count >= 1500 && body.faq.items.length >= 8 && body.faq.items.length <= 12
    if (!ok) failed = true
    console.log(`${ok ? 'PASS' : 'FAIL'} ${g}/${lang}: ${count} words, ${body.faq.items.length} FAQs, ${body.sections.length} sections`)
  }
process.exitCode = failed ? 1 : 0
