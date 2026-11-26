// npm run seo:validate                 static SEO publication gate (no server needed)
// npm run seo:validate -- --verbose    also list info-level notes
// npm run seo:validate -- --update-lock   record current published paths (approved migrations only)
import { writeFileSync } from 'node:fs'
import { locales } from '../../content/registry/types'
import { flag, loadContext, lockFile } from './lib/load'
import { validate, type Lock } from './lib/validate'

const ctx = loadContext()
const { issues } = validate(ctx)
const show = (level: string) => issues.filter((i) => i.level === level)
const fmt = (i: (typeof issues)[number]) =>
  `  ${i.code.padEnd(26)} ${[i.page, i.locale].filter(Boolean).join('/').padEnd(24)} ${i.message}`

for (const level of ['error', 'warning', ...(flag('verbose') ? ['info'] : [])]) {
  const list = show(level)
  if (!list.length) continue
  console.log(`\n${level.toUpperCase()}S (${list.length})`)
  for (const i of list) console.log(fmt(i))
}
const errors = show('error').length
console.log(
  `\nseo:validate — ${errors} error(s), ${show('warning').length} warning(s), ${show('info').length} note(s). ` +
    `${ctx.defs.length} page concepts.`,
)

if (flag('update-lock')) {
  if (errors) {
    // A slug change is only accepted when the old path is kept as an alias (308 redirect).
    const blocking = show('error').filter((i) => i.code !== 'PUBLISHED_SLUG_CHANGED')
    const unsafe = show('error').filter((i) => {
      if (i.code !== 'PUBLISHED_SLUG_CHANGED') return false
      const def = ctx.defs.find((d) => d.id === i.page)
      const old = ctx.lock[i.page!]?.[i.locale!]
      return !old || !def?.locales[i.locale!]?.aliases?.includes(old)
    })
    if (blocking.length || unsafe.length) {
      console.error('Lock not updated: fix the errors first (a changed slug must keep its old path as an alias).')
      process.exit(1)
    }
  }
  const lock: Lock = {}
  for (const d of ctx.defs)
    if (d.indexable)
      for (const l of locales) if (d.locales[l]?.status === 'published') (lock[d.id] ??= {})[l] = d.locales[l]!.path
  writeFileSync(lockFile, JSON.stringify(lock, null, 2) + '\n')
  console.log('published-paths.json updated')
} else if (errors) process.exit(1)
