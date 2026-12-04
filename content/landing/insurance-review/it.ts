import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Analisi delle assicurazioni in Svizzera",
  intro: md("Riveda contratti, scadenze e rischi da affrontare per primi."),
  sections: sections(`
## Raccogliere i contratti esistenti
Per ogni polizza annoti persone o beni, eventi, massimali, franchigie e rinnovo. Aggiunga cambiamenti recenti, come un trasloco o un nuovo lavoro. Segnali le coperture sovrapposte e le lacune da verificare.

## Stabilire le priorità
Confronti coperture ed esclusioni prima del premio. Inizi dai rischi con il maggiore impatto sul bilancio. Per eventuali modifiche controlli le date e chieda conferma scritta prima di disdire una polizza.

[FINMA – obblighi degli intermediari (inglese)](https://www.finma.ch/en/supervision/versicherungsvermittler/pflichten-fuer-versicherungsvermittlerinnen-und--vermittler/)
`),
  form: {
    id: 'insurance-review-advice',
    product: 'review',
    heading: "Richiedere un’analisi assicurativa",
    intro: [],
    title: "Richiedere un’analisi assicurativa",
    description: "Indichi situazione e categorie da esaminare. Non invii contratti o documenti d’identità.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### L’analisi modifica le polizze?
La richiesta apre un colloquio. Una modifica contrattuale segue una procedura distinta e va confermata.
`),
  },
  closing: section("## Richiedere un’analisi assicurativa\nIndichi situazione e categorie da esaminare. Non invii contratti o documenti d’identità."),
  more: {
    h2: "Approfondimenti",
    links: [["Contattare COLOS", 'page:contact']],
  },
}

export default body
