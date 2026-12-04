import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione cose e interruzione d’attività",
  intro: md("Verifichi copertura di scorte, attrezzature e perdite durante un fermo aziendale."),
  sections: sections(`
## Valutare i beni per sede
Prepari un inventario per indirizzo. Distingua scorte stagionali, beni di terzi e macchinari essenziali. Verifichi come sono valutati i beni e come sono trattati quelli in locazione o fuori sede.

## Stimare il tempo di ripresa
Dopo un incendio assicurato, sostituire le macchine e trovare locali può richiedere più tempo della riparazione. Chieda quali eventi attivano la garanzia, quali spese supplementari sono ammesse e per quanto tempo.

[Zurich – condizioni di assicurazione (francese)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/assurance-choses/assurance-choses-modulaire)
`),
  form: {
    id: 'business-property-advice',
    product: 'property',
    heading: "Richiedere un’analisi della protezione aziendale",
    intro: [],
    title: "Richiedere un’analisi della protezione aziendale",
    description: "Indichi tipo di locali, scorte e macchine principali e tempi realistici di ripresa.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### L’indennizzo coincide con il fatturato?
La base di calcolo dipende dalla polizza. Chieda come vengono considerate le spese risparmiate e quelle sostenute per continuare l’attività.
`),
  },
  closing: section("## Richiedere un’analisi della protezione aziendale\nIndichi tipo di locali, scorte e macchine principali e tempi realistici di ripresa."),
  more: {
    h2: "Approfondimenti",
    links: [["Assicurazione stabili", 'page:building']],
  },
}

export default body
