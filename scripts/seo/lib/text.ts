// Text normalisation and similarity used by the keyword-ownership and cannibalization checks.
// These are review signals, not proof of Google cannibalization (see docs/seo/keyword-ownership.md).
import type { Block, LandingBody, Section } from '../../../content/landing/types'
import type { Locale } from '../../../content/registry/types'

export const fold = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss')

// Generic words that do not distinguish one insurance page from another.
const stop = new Set(
  ('assurance assurances versicherung versicherungen insurance suisse schweiz switzerland swiss ' +
    'de d l la le les des du en pour a au aux et un une sa colos the for in of on to my your and a an ' +
    'und fur die der das im in mit eine ein ihr ihre sie online ch policy ' +
    'assicurazione assicurazioni svizzera il lo gli di del della per e una uno con').split(' '),
)

// Concept synonyms across FR/DE/EN/IT (applied within one locale; translations are never compared).
const concept: Record<string, string> = {}
const add = (key: string, words: string) => words.split(' ').forEach((w) => (concept[w] = key))
add('health', 'maladie kranken krankenkasse krankenkassen krankenversicherung health lamal kvg caisse caisses malattia cassa casse')
add('dental', 'dentaire dentaires zahn zahnversicherung zahnzusatz dental dentale dentaria dentario')
add('building', 'batiment gebaude gebaudeversicherung stabili building')
add('occupational-accident', 'laa uvg lainf berufsunfall berufsunfalle betriebsunfall berufsunfallversicherung occupational professionnelle professionnels professionali')
add('inpatient', 'hospitalisation hospitalisations spital spitalzusatz ospedaliera ospedale hospital inpatient')
add('outpatient', 'ambulatoire ambulatoires ambulant ambulante ambulanten outpatient ambulatoriale ambulatoriali')
add('supplementary', 'complementaire complementaires zusatz zusatzversicherung krankenzusatzversicherung supplementary supplemental complementare complementari')
add('switch', 'changer change changement wechseln wechsel switch switching resilier resiliation kundigen kundigung cancel cancellation cambiare cambio disdire disdetta')
add('quote', 'devis offre offres offerte offerten quote quotes offer preventivo preventivi offerta')
add('car', 'auto autos voiture voitures vehicule automobile car cars motor veicolo')
add('travel', 'voyage voyages reise reisen travel trip viaggio viaggi')
add('household', 'menage hausrat household contents habitation mobilier home economia domestica')
add('liability', 'responsabilite civile rc haftpflicht privathaftpflicht liability responsabilita')
add('life', 'vie leben lebensversicherung life vita')
add('legal', 'juridique rechtsschutz rechtsschutzversicherung legal protezione giuridica')
add('pets', 'animaux animal tier tiere tierversicherung pet pets animali')
add('deductible', 'franchise franchisen deductible deductibles franchigia franchigie')
add('models', 'modele modeles modell modelle model models krankenkassenmodelle modello modelli')
add('family', 'famille familles familie familien family families famiglia famiglie')
add('baby', 'bebe baby babys nouveau-ne neugeborenes newborn neonato neonati bebe')
add('newcomers', 'nouveaux arrivants neuzuzuger zuzug newcomers expat expats moving nuovi arrivati arrivo trasferimento')
add('advice', 'conseil conseils beratung advice consulenza')
add('broker', 'courtier courtiers makler versicherungsmakler versicherungsbroker broker brokers intermediario intermediari')
add('calculator', 'calculateur comparateur rechner praemienrechner pramienrechner calculator calcolatore')
add('premium', 'prime primes praemie praemien pramie pramien premium premiums premio premi')
add('compare', 'comparer comparatif vergleichen vergleich compare comparison confrontare confronto')
add('motorcycle', 'moto motos motorrad motorrader motorradversicherung motorcycle motorcycles motorbike motocicletta')
add('contact', 'contact kontakt contacter contatto contatti')
add('imprint', 'mentions impressum notice note legali')
add('privacy', 'confidentialite datenschutz privacy protezione dati')
add('guides', 'guide guides ratgeber guida guide')
add('about', 'propos uber uns about chi siamo')

// German compounds: split known heads/tails so "Krankenkassenofferte" ~ "Krankenkasse Offerte".
function splitCompound(word: string): string[] {
  for (const head of ['krankenkassen', 'krankenkasse'])
    if (word.startsWith(head) && word.length > head.length + 2) return ['krankenkasse', word.slice(head.length)]
  if (word.endsWith('versicherung') && word.length > 14) return [word.slice(0, -'versicherung'.length)]
  return [word]
}

export function keywordTokens(phrase: string): string[] {
  const words = fold(phrase)
    .replace(/[’'`]/g, ' ')
    .split(/[^a-z0-9-]+/)
    .flatMap((w) => w.split('-'))
    .filter(Boolean)
    .flatMap(splitCompound)
  const out = new Set<string>()
  for (const w of words) {
    if (stop.has(w)) continue
    out.add(concept[w] ?? concept[w.replace(/s$/, '')] ?? concept[w.replace(/n$/, '')] ?? w)
  }
  return [...out].sort()
}

export function jaccard<T>(a: Iterable<T>, b: Iterable<T>) {
  const A = new Set(a)
  const B = new Set(b)
  if (!A.size && !B.size) return 1
  let inter = 0
  for (const x of A) if (B.has(x)) inter++
  return inter / (A.size + B.size - inter)
}

// Phrases made only of generic words (brand/navigational) are compared literally.
export function keywordSimilarity(a: string, b: string) {
  const [ta, tb] = [keywordTokens(a), keywordTokens(b)]
  if (!ta.length || !tb.length) return fold(a).trim() === fold(b).trim() ? 1 : 0
  return jaccard(ta, tb)
}

// ---------- body text ----------
const clean = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '')
const blockText = (b: Block): string =>
  'p' in b ? b.p : 'h3' in b ? b.h3 : 'ul' in b ? b.ul.join(' ') : 'callout' in b ? b.callout
    : 'note' in b ? b.note : 'table' in b ? b.table.flat().join(' ') : 'letter' in b ? b.letter.join(' ') : ''
const sectionText = (s: Section) => [s.h2, ...s.blocks.map(blockText)].join('\n')

export function bodyText(body: LandingBody) {
  return clean(
    [
      body.h1,
      ...body.intro.map(blockText),
      ...body.sections.map(sectionText),
      ...(body.after ?? []).map(sectionText),
      body.faq.h2,
      ...body.faq.items.flatMap(([q, a]) => [q, ...a]),
      sectionText(body.closing),
    ].join('\n'),
  )
}

export const wordCount = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length

const contentStop: Record<Locale, Set<string>> = {
  fr: new Set('le la les de des du un une et en est pour que qui dans au aux sur par pas plus vous votre vos ce cette ces il elle ils on se sa son ses a ou si ne peut etre avec sont tout comme mais aussi nous'.split(' ')),
  de: new Set('der die das und ist ein eine einen zu den dem des im in mit sie ihr ihre ihren nicht auf fur von als auch es wenn oder bei sich wird kann werden sind an so wie was noch nur'.split(' ')),
  en: new Set('the a an and or of to in is for on with you your it be are can as at by this that not if from we our will have has'.split(' ')),
  it: new Set('il lo la i gli le di del della dei delle da in con su per tra fra un uno una e o che non si ne al alla ai alle dal dalla nel nella sul sulla come anche piu sono essere puo vostro vostra vostri vostre voi'.split(' ')),
}
export function terms(text: string, lang: Locale) {
  return fold(text)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2 && !contentStop[lang].has(w))
}

// TF-IDF cosine between documents of one locale.
export function tfidfCosine(docs: Map<string, string[]>) {
  const df = new Map<string, number>()
  for (const t of docs.values()) for (const w of new Set(t)) df.set(w, (df.get(w) ?? 0) + 1)
  const n = docs.size
  const vec = new Map<string, Map<string, number>>()
  for (const [id, t] of docs) {
    const tf = new Map<string, number>()
    for (const w of t) tf.set(w, (tf.get(w) ?? 0) + 1)
    const v = new Map<string, number>()
    for (const [w, c] of tf) v.set(w, (c / t.length) * Math.log(1 + n / (df.get(w) ?? 1)))
    vec.set(id, v)
  }
  const norm = (v: Map<string, number>) => Math.sqrt([...v.values()].reduce((s, x) => s + x * x, 0))
  return (a: string, b: string) => {
    const va = vec.get(a)!
    const vb = vec.get(b)!
    let dot = 0
    for (const [w, x] of va) dot += x * (vb.get(w) ?? 0)
    return dot / (norm(va) * norm(vb) || 1)
  }
}

// Near-identical FAQ questions between two bodies.
export function sharedQuestions(a: LandingBody, b: LandingBody) {
  const qa = a.faq.items.map(([q]) => q)
  const qb = b.faq.items.map(([q]) => q)
  const out: [string, string][] = []
  for (const x of qa)
    for (const y of qb) {
      const s = jaccard(keywordTokens(x), keywordTokens(y))
      if (s >= 0.6 && keywordTokens(x).length >= 2) out.push([x, y])
    }
  return out
}

// Lowercase ASCII slug. German umlauts follow the Swiss convention used in existing URLs
// (ä→ae, ö→oe, ü→ue: /de/ueber-uns, /de/praemienrechner, /de/krankenkasse-neuzuzueger).
export function slugify(text: string) {
  return fold(text.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'))
    .replace(/[’'`]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
