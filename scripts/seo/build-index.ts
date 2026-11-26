// npm run registry:index — regenerate registry and body index files.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { generated, root } from './lib/generate'

for (const [file, content] of Object.entries(generated())) {
  const path = join(root, file)
  const current = existsSync(path) ? readFileSync(path, 'utf8') : ''
  if (current === content) continue
  writeFileSync(path, content)
  console.log('updated', file)
}
