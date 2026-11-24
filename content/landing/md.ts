import type { Block, Section } from './types'

// Compact authoring format for landing copy. One block per line:
//   ### Heading        -> h3
//   - item             -> bullet list (consecutive lines)
//   > Button text      -> CTA button to the page's form
//   ~ text             -> small italic note
//   ! text             -> highlighted callout
//   | a | b |          -> table row (first row = header)
//   ``` ... ```        -> copyable letter template (lines kept verbatim)
//   anything else      -> paragraph (supports **bold** and [label](target))
export function md(source: string): Block[] {
  const blocks: Block[] = []
  const lines = source.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue
    if (line === '```') {
      const letter: string[] = []
      while (++i < lines.length && lines[i].trim() !== '```') letter.push(lines[i].trim())
      blocks.push({ letter })
    } else if (line.startsWith('### ')) blocks.push({ h3: line.slice(4) })
    else if (line.startsWith('- ')) {
      const last = blocks.at(-1)
      if (last && 'ul' in last) last.ul.push(line.slice(2))
      else blocks.push({ ul: [line.slice(2)] })
    } else if (line.startsWith('> ')) blocks.push({ cta: line.slice(2) })
    else if (line.startsWith('~ ')) blocks.push({ note: line.slice(2) })
    else if (line.startsWith('! ')) blocks.push({ callout: line.slice(2) })
    else if (line.startsWith('|')) {
      const row = line.replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim())
      const last = blocks.at(-1)
      if (last && 'table' in last) last.table.push(row)
      else blocks.push({ table: [row] })
    } else blocks.push({ p: line })
  }
  return blocks
}

// Splits on `## Heading` lines into sections.
export function sections(source: string): Section[] {
  return source
    .split(/^## /m)
    .filter((part) => part.trim())
    .map((part) => {
      const [h2, ...rest] = part.split('\n')
      return { h2: h2.trim(), blocks: md(rest.join('\n')) }
    })
}

export function section(source: string): Section {
  return sections(source)[0]
}

// `### Question` followed by answer paragraphs.
export function faq(source: string): [string, string[]][] {
  return source
    .split(/^### /m)
    .filter((part) => part.trim())
    .map((part) => {
      const [question, ...rest] = part.split('\n')
      return [question.trim(), rest.map((line) => line.trim()).filter(Boolean)]
    })
}
