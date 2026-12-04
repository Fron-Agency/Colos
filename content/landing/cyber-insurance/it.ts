import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione cyber per imprese svizzere",
  intro: md("Verifichi le garanzie, i limiti e i canali di assistenza in caso di incidente digitale."),
  sections: sections(`
## Individuare le dipendenze digitali
Identifichi quali servizi sono essenziali per vendita, consegna o fatturazione. Distingua perdite proprie, spese di ripristino e richieste di terzi. Chieda come la polizza tratta gli incidenti presso fornitori informatici esterni.

## Preparare i riferimenti prima di un incidente
Verifichi il contatto dell’assicuratore, i termini, il consenso preventivo e i fornitori ammessi. Controlli franchigie, sottolimiti e requisiti di sicurezza. Tenga i recapiti accessibili al team.

[Zurich – condizioni di assicurazione (francese)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/cyberassurance)
`),
  form: {
    id: 'cyber-insurance-advice',
    product: 'cyber',
    heading: "Richiedere una consulenza assicurativa cyber",
    intro: [],
    title: "Richiedere una consulenza assicurativa cyber",
    description: "Indichi settore, dimensioni e servizi digitali essenziali. Non invii credenziali, log o segreti.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Posso segnalare un incidente qui?
Il modulo serve a richiedere una consulenza assicurativa. In caso di incidente usi i recapiti d’urgenza del contratto e la procedura interna.
`),
  },
  closing: section("## Richiedere una consulenza assicurativa cyber\nIndichi settore, dimensioni e servizi digitali essenziali. Non invii credenziali, log o segreti."),
  more: {
    h2: "Approfondimenti",
    links: [["Responsabilità civile professionale", 'page:business-liability']],
  },
}

export default body
