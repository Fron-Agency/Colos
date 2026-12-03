// npm run content:plan -- --id=motorcycle --topic="Motorcycle insurance" --category=car --parent=services \
//   --intent=commercial --group=motorcycle.advice \
//   --kw-fr="assurance moto; assurance scooter" --kw-de="Motorradversicherung; Rollerversicherung" \
//   --kw-en="motorcycle insurance switzerland" --kw-it="assicurazione moto" [--slug-fr=assurance-moto] [--scope=CH] [--write]
//
// Prints CREATE_NEW_PAGE / UPDATE_EXISTING_PAGE / MERGE_CANDIDATE / MANUAL_REVIEW_REQUIRED with
// evidence. With --write and CREATE_NEW_PAGE only, scaffolds the registry entry (all four
// locales as drafts) and four body files, then regenerates the indexes. Nothing is published.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execSync } from 'node:child_process'
import { locales, type Locale, type SearchIntent } from '../../content/registry/types'
import { arg, flag, loadContext } from './lib/load'
import { planProposal, type Proposal } from './lib/plan'
import { root } from './lib/generate'

const id = arg('id')
const topic = arg('topic')
if (!id || !topic) {
  console.error('Usage: npm run content:plan -- --id=<page-id> --topic="<topic>" --kw-fr="primary; secondary" --kw-de=... --kw-en=... --kw-it=... [--write]')
  process.exit(2)
}
const keywords: Proposal['keywords'] = {}
const slugs: Proposal['slugs'] = {}
for (const lang of locales) {
  const raw = arg('kw-' + lang)
  if (raw) {
    const [primary, ...secondary] = raw.split(';').map((s) => s.trim()).filter(Boolean)
    keywords[lang] = { primary, secondary }
  }
  const slug = arg('slug-' + lang)
  if (slug) slugs[lang] = slug
}
const proposal: Proposal = {
  id,
  topic,
  business: {
    audience: arg('audience') ?? '',
    userObjective: arg('problem') ?? '',
    uniqueValue: arg('distinct') ?? '',
    conversionObjective: arg('conversion') ?? '',
    primaryCta: arg('cta') ?? '',
    customerJourney: arg('journey') ?? '',
  },
  evidence: arg('evidence') ?? '',
  category: arg('category'),
  parentId: arg('parent') ?? 'services',
  searchIntent: (arg('intent') ?? 'commercial') as SearchIntent,
  intentGroup: arg('group') ?? id,
  geographicScope: arg('scope') ?? 'CH',
  keywords,
  slugs,
}

const ctx = loadContext()
const result = planProposal(proposal, ctx)
console.log(`\nTopic: ${topic} (${id})\nDecision: ${result.outcome}\n`)
for (const r of result.reasons) console.log('  - ' + r)
if (result.conflicts.length) {
  console.log('\nConflicts:')
  for (const c of result.conflicts) console.log(`  ${c.locale} ${c.kind.padEnd(18)} ${c.page.padEnd(20)} "${c.phrase}" (${c.score.toFixed(2)})`)
}
console.log('\nProposed paths:')
for (const lang of locales) console.log(`  ${lang}: ${result.paths[lang] ?? '(missing keyword)'}`)
console.log('\nKeyword data is preliminary unless verified with Search Console or a keyword tool.')

if (!flag('write')) process.exit(result.outcome === 'CREATE_NEW_PAGE' ? 0 : 1)
if (result.outcome !== 'CREATE_NEW_PAGE') {
  console.error('\nNot scaffolded: resolve the decision above first (update the existing page instead).')
  process.exit(1)
}

const file = join(root, 'content/registry/pages', id + '.ts')
if (existsSync(file)) throw new Error(file + ' exists')
const q = (s: string) => JSON.stringify(s)
const localeBlock = (lang: Locale) => `    ${lang}: {
      path: ${q(result.paths[lang]!)},
      title: ${q('TODO ' + lang + ' title | COLOS')},
      description: ${q('TODO ' + lang + ' meta description (70-160 characters).')},
      label: ${q('TODO ' + lang + ' label')},
      status: 'draft',
      origin: ${q(lang === 'fr' ? 'source' : 'translation')},
      translationReview: 'none',
      body: ${q(`${id}/${lang}`)},
      updated: ${q(new Date().toISOString().slice(0, 10))},
    },`
writeFileSync(
  file,
  `import type { PageDefinition, PageSeo } from '../types'

// Scaffolded by content:plan (${new Date().toISOString().slice(0, 10)}): ${topic}.
// Draft until FR source, DE/EN translations and metadata are complete and reviewed.
export const page: PageDefinition = {
  id: ${q(id)},
  internal: ${q('/advice/' + id)},
  pageType: ${q(proposal.searchIntent === 'transactional' ? 'quote' : proposal.searchIntent === 'local' ? 'local' : 'guide')},
${proposal.category ? `  category: ${q(proposal.category)},\n` : ''}  parentId: ${q(proposal.parentId!)},
  relatedIds: [],
  indexable: true,
  locales: {
${locales.map(localeBlock).join('\n')}
  },
}

export const seo: PageSeo = {
  id: ${q(id)},
  searchIntent: ${q(proposal.searchIntent)},
  intentGroup: ${q(proposal.intentGroup)},
  audience: ${q(proposal.business.audience)},
  userObjective: ${q(proposal.business.userObjective)},
  uniqueValue: ${q(proposal.business.uniqueValue)},
  conversionObjective: ${q(proposal.business.conversionObjective)},
  primaryCta: ${q(proposal.business.primaryCta!)},
  customerJourney: ${q(proposal.business.customerJourney!)},
  serviceEvidence: ${q(proposal.evidence)},
  geographicScope: ${q(proposal.geographicScope)},
  ownership: 'preliminary',
  keywords: ${JSON.stringify(keywords, null, 2).replace(/\n/g, '\n  ')},
}
`,
)
mkdirSync(join(root, 'content/landing', id), { recursive: true })
for (const lang of locales)
  writeFileSync(
    join(root, 'content/landing', id, lang + '.ts'),
    `import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// ${lang === 'fr' ? 'French source' : 'Translation of the French source'} for "${topic}". TODO: write the content.
const body: LandingBody = {
  h1: 'TODO',
  intro: md(\`TODO\`),
  sections: sections(\`
## TODO
TODO
\`),
  form: {
    id: 'TODO',
    heading: 'TODO',
    intro: ['TODO'],
    title: 'TODO',
    description: 'TODO',
    topicLabel: 'TODO',
    topics: ['TODO'],
    postcode: false,
    submit: 'TODO',
    disclaimer: ['TODO'],
  },
  faq: {
    h2: 'TODO',
    items: faq(\`
### TODO
TODO
\`),
  },
  closing: section(\`## TODO
TODO\`),
  more: { h2: 'TODO', links: [] },
}
export default body
`,
  )
execSync('npm run -s registry:index', { stdio: 'inherit', cwd: root })
console.log(`\nScaffolded content/registry/pages/${id}.ts and content/landing/${id}/{fr,de,en,it}.ts (drafts).`)
console.log('Next: write FR, translate DE/EN/IT, fill metadata + seo fields, then `npm run seo:validate`.')
