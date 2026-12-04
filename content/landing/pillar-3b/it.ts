import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Pilastro 3b in Svizzera",
  intro: md("Confronti le soluzioni di previdenza libera per disponibilità del capitale, costi e protezione."),
  sections: sections(`
## Partire dal progetto
Una riserva per un progetto familiare tra tre anni richiede una disponibilità diversa dal risparmio di lungo periodo. Conto, investimento e polizza hanno rischi e condizioni d’uscita diversi. Mantenga una riserva disponibile prima di impegnarsi in premi a lungo termine.

## Controlli da fare prima di stipulare una polizza
Chieda di distinguere per iscritto le prestazioni garantite dai valori illustrativi. Verifichi costi, copertura decesso, conseguenze della sospensione dei premi e valori di riscatto alle date rilevanti per il suo progetto.

[UFAS – terzo pilastro (francese)](https://www.bsv.admin.ch/fr/le-troisieme-pilier)
`),
  form: {
    id: 'pillar-3b-advice',
    product: 'p3b',
    heading: "Richiedere una consulenza sul pilastro 3b",
    intro: [],
    title: "Richiedere una consulenza sul pilastro 3b",
    description: "Indichi il progetto, l’orizzonte e quando potrebbe servirle il capitale. Non invii coordinate bancarie.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non apre un conto e non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Si applicano i vantaggi fiscali del 3a?
La previdenza libera non segue le regole di deduzione proprie del 3a. Il trattamento dipende tra l’altro dal contratto e dalla sua situazione. Faccia verificare il suo caso prima di firmare.
`),
  },
  closing: section("## Richiedere una consulenza sul pilastro 3b\nIndichi il progetto, l’orizzonte e quando potrebbe servirle il capitale. Non invii coordinate bancarie."),
  more: {
    h2: "Confrontare con il pilastro 3a",
    links: [["Confrontare con il pilastro 3a", 'page:pillar-3a'], ["Assicurazione vita e protezione dei familiari", 'page:life']],
  },
}

export default body
