import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Pianificare il pensionamento in Svizzera",
  intro: md("Confronti redditi e spese dopo il pensionamento e prepari le decisioni sui tre pilastri."),
  sections: sections(`
## Confrontare redditi e spese sullo stesso periodo
Raccolga una stima AVS e il certificato della cassa pensioni. Aggiunga gli averi privati che intende utilizzare. Converta redditi e spese sullo stesso periodo, tenendo conto di abitazione, premi, imposte e costi variabili.

## Confrontare due date di pensionamento
Una pensione anticipata, ordinaria o progressiva modifica la durata del finanziamento e può cambiare le prestazioni. Chieda proiezioni aggiornate per due date plausibili e controlli i termini per scegliere tra rendita e capitale.

[UFAS – previdenza per la vecchiaia (francese)](https://www.bsv.admin.ch/fr/prevoyance-vieillesse)
`),
  form: {
    id: 'retirement-planning-advice',
    product: 'retirement',
    heading: "Richiedere una consulenza sul pensionamento",
    intro: [],
    title: "Richiedere una consulenza sul pensionamento",
    description: "Indichi orizzonte, tema e bilancio indicativo. Non invii documenti fiscali o previdenziali.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Che cosa preparare per il primo colloquio?
Annoti una data possibile, il bilancio indicativo e le prestazioni attese. Faccia confermare le decisioni dagli enti competenti.
`),
  },
  closing: section("## Richiedere una consulenza sul pensionamento\nIndichi orizzonte, tema e bilancio indicativo. Non invii documenti fiscali o previdenziali."),
  more: {
    h2: "Assicurazione vita",
    links: [["Assicurazione vita", 'page:life']],
  },
}

export default body
