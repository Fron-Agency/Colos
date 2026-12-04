import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione flotte aziendali in Svizzera",
  intro: md("Prepari la copertura della flotta in base ai veicoli, agli usi aziendali e alla necessità di sostituzione."),
  sections: sections(`
## Preparare l’inventario dei veicoli
Elenchi automobili, furgoni, autocarri e rimorchi con l’uso effettivo. Indichi i veicoli in leasing, le trasferte all’estero e l’uso privato autorizzato. Confronti responsabilità civile, casco e assistenza per gruppo di veicoli.

## Gestire modifiche e sinistri
Chieda come aggiungere o togliere un veicolo, da quando vale la modifica e chi può segnalarla. Per un furgone indispensabile, verifichi i tempi e la categoria del mezzo sostitutivo. Chieda conferma scritta delle franchigie e della gestione di una collisione tra veicoli della flotta.

[Condizioni flotta AXA (inglese)](https://www.axa.ch/servlets/external/docstoredocument?accesscode=ajnxj)
`),
  form: {
    id: 'motor-fleet-advice',
    product: 'fleet',
    heading: "Richiedere consulenza per la flotta",
    intro: [],
    title: "Richiedere consulenza per la flotta",
    description: "Indichi numero, tipi, utilizzo ed eventuali leasing. Non invii patenti o dati dei conducenti.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Basta il numero di veicoli per un’offerta?
Contano anche composizione, attività, usi e storico dei sinistri. I criteri variano secondo l’assicuratore.
`),
  },
  closing: section("## Richiedere consulenza per la flotta\nIndichi numero, tipi, utilizzo ed eventuali leasing. Non invii patenti o dati dei conducenti."),
  more: {
    h2: "Assicurazione auto",
    links: [["Assicurazione auto", 'page:car']],
  },
}

export default body
