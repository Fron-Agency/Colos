import { bodies } from '../../content/landing'
import { bodyText, wordCount } from './lib/text'
const pairs: [string, string][] = [['switch-health/de','switch-health/en'],['switch-health/fr','switch-health/en'],['switch-car/de','switch-car/fr'],['switch-car/de','switch-car/en'],['liability/de','liability/fr'],['liability/de','liability/en'],['travel-quote/fr','travel-quote/de'],['travel-quote/fr','travel-quote/en'],['lausanne/fr','lausanne/de'],['lausanne/fr','lausanne/en']]
const nums = (t: string) => (t.replace(/(\d)[’' ,.](?=\d{3}\b)/g, '$1').match(/\d+(?:[.,]\d+)?/g) ?? []).map(n => n.replace(',', '.')).sort()
const count = (a: string[]) => a.reduce((m, x) => (m.set(x, (m.get(x) ?? 0) + 1), m), new Map<string, number>())
for (const [s, t] of pairs) {
  const A = bodyText(bodies[s]), B = bodyText(bodies[t])
  const ca = count(nums(A)), cb = count(nums(B))
  const diff = [...new Set([...ca.keys(), ...cb.keys()])].filter(k => ca.get(k) !== cb.get(k)).map(k => `${k}:${ca.get(k) ?? 0}/${cb.get(k) ?? 0}`)
  const links = (x: string) => JSON.stringify(bodies[x]).match(/page:[a-z-]+/g)?.sort().join(',')
  console.log(`${s} -> ${t}: words ${wordCount(A)}/${wordCount(B)} faq ${bodies[s].faq.items.length}/${bodies[t].faq.items.length} sections ${bodies[s].sections.length + (bodies[s].after?.length ?? 0)}/${bodies[t].sections.length + (bodies[t].after?.length ?? 0)}`)
  if (diff.length) console.log('   numbers differ:', diff.join(' '))
  if (links(s) !== links(t)) console.log('   links differ:', links(s), '|', links(t))
}
for (const t of ['switch-health/en','switch-car/fr','switch-car/en','liability/fr','liability/en','travel-quote/de','travel-quote/en','lausanne/de','lausanne/en']) {
  const x = bodyText(bodies[t])
  const flags = [ /ß/.test(x) && t.endsWith('/de') ? 'ß' : '', ...(x.match(/\b(garanti\w*|guarantee\w*|garantiert\w*|günstigste|cheapest|moins cher\w*|sparen Sie|save up to|économisez)\b/gi) ?? []), ...(t.endsWith('/en') ? x.match(/\b(Krankenkasse|Franchise|Kündigung|caisse|résiliation|Offerte|Grundversicherung)\b/g) ?? [] : []), ...(t.endsWith('/fr') ? x.match(/\b(Kündigung|Versicherung|Offerte|Teilkasko|Vollkasko|Selbstbehalt)\b/g) ?? [] : [])].filter(Boolean)
  if (flags.length) console.log(t, 'flags:', [...new Set(flags)].join(', '))
}
