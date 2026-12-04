import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Capitale di ospedalizzazione in Svizzera",
  intro: md("Verifichi quando può essere versata un’indennità forfettaria e quali spese potrebbe aiutarla a sostenere."),
  sections: sections(`
## Individuare il presupposto per il versamento
Il capitale di ospedalizzazione è una somma prevista dal contratto se il ricovero rispetta le condizioni di polizza. Controlli tipo e durata del soggiorno, cause assicurate ed esclusioni. Un intervento ambulatoriale e un ricovero con pernottamento possono avere un trattamento diverso.

## Valutare le spese da sostenere
Elenchi le spese durante il ricovero e dopo il ritorno, come l’aiuto in casa o i viaggi dei familiari. Verifichi importo, limiti per ricoveri ripetuti e documenti richiesti. Confronti separatamente rimborso medico e scelta del reparto.

[Visana – esempio di prodotto (tedesco)](https://www.visana.ch/privatpersonen/versicherungen/krankheit-und-unfall/zusatzversicherungen/spital/spitalkapital)
`),
  form: {
    id: 'hospital-cash-advice',
    product: 'hospitalCapital',
    heading: "Richiedere una consulenza sul capitale di ospedalizzazione",
    intro: [],
    title: "Richiedere una consulenza sul capitale di ospedalizzazione",
    description: "Indichi il tipo di indennità cercata. Non invii diagnosi o documenti medici.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### L’indennità spetta per ogni ricovero?
Ricoveri ammissibili, carenze e altri requisiti dipendono dalla polizza. Chieda le condizioni scritte.
`),
  },
  closing: section("## Richiedere una consulenza sul capitale di ospedalizzazione\nIndichi il tipo di indennità cercata. Non invii diagnosi o documenti medici."),
  more: {
    h2: "Approfondimenti",
    links: [["Assicurazione complementare ospedaliera", 'page:supplementary-hospital']],
  },
}

export default body
