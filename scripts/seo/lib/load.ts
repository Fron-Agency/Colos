import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { registry } from '../../../content/registry'
import { seoRecords } from '../../../content/registry/seo-index'
import { bodies } from '../../../content/landing'
import { generated, root } from './generate'
import type { Context, Lock } from './validate'

export const lockFile = join(root, 'content/registry/published-paths.json')

export function loadContext(): Context {
  const lock: Lock = existsSync(lockFile) ? JSON.parse(readFileSync(lockFile, 'utf8')) : {}
  const indexesInSync = Object.entries(generated()).every(
    ([file, content]) => existsSync(join(root, file)) && readFileSync(join(root, file), 'utf8') === content,
  )
  return {
    defs: registry,
    seo: seoRecords,
    bodies,
    lock,
    today: new Date().toISOString().slice(0, 10),
    indexesInSync,
  }
}

export function arg(name: string) {
  const prefix = `--${name}=`
  const hit = process.argv.find((a) => a.startsWith(prefix))
  if (hit) return hit.slice(prefix.length)
  const i = process.argv.indexOf(`--${name}`)
  return i >= 0 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : undefined
}
export const flag = (name: string) => process.argv.includes(`--${name}`)
