import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Protezione del reddito in caso di incapacità di guadagno",
  intro: md("Stimi la perdita di reddito se un problema di salute limita a lungo la sua attività."),
  sections: sections(`
## Riepilogare le prestazioni esistenti
Verifichi le prestazioni possibili in base allo statuto e alla causa. In caso di perdita duratura esamini separatamente assicurazione invalidità, previdenza professionale e copertura infortuni. Chieda agli istituti di chiarire condizioni, importi e coordinamento.

## Calcolare il divario da coprire
Confronti le spese essenziali con il reddito residuo. Valuti uno scenario con attività parziale e uno con interruzione prolungata. Per una polizza privata chieda definizione, carenza, importo, durata e coordinamento delle prestazioni.

[UFAS – prestazioni d’invalidità (inglese)](https://www.bsv.admin.ch/en/invalidity-benefits-contributions)
`),
  form: {
    id: 'income-protection-advice',
    product: 'incapacity',
    heading: "Valutare la protezione del reddito",
    intro: [],
    title: "Valutare la protezione del reddito",
    description: "Indichi la situazione lavorativa e il reddito da proteggere. Non invii diagnosi o cartelle cliniche.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### È l’indennità di malattia del datore di lavoro?
La consulenza riguarda il fabbisogno personale a lungo termine. Verifichi a parte la polizza collettiva e il mantenimento temporaneo del salario.
`),
  },
  closing: section("## Valutare la protezione del reddito\nIndichi la situazione lavorativa e il reddito da proteggere. Non invii diagnosi o cartelle cliniche."),
  more: {
    h2: "Approfondimenti",
    links: [["Assicurazione vita", 'page:life']],
  },
}

export default body
