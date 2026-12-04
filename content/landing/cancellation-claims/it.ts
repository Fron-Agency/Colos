import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Preparare disdetta e denuncia di sinistro",
  intro: md("Verifichi destinatario, termini e documenti prima di una disdetta o denuncia."),
  sections: sections(`
## Controlli prima della disdetta
Identifichi contratto e regole applicabili. Verifichi scadenza, termine e forma prevista. Conservi la prova di ricezione. Se sostituisce una polizza, ottenga conferma scritta di copertura e decorrenza.

## Preparare una denuncia di sinistro
Contatti tempestivamente l’assicuratore con il canale previsto. Annoti la data, contenga i danni per quanto possibile e conservi prove e fatture. Verifichi le istruzioni prima delle riparazioni non urgenti.

[Zurich – esempio di denuncia diretta (francese)](https://www.zurich.ch/fr/clientele-entreprises/declaration-de-sinistre)
`),
  form: {
    id: 'cancellation-claims-advice',
    product: 'claims',
    heading: "Chiedere orientamento sulla procedura",
    intro: [],
    title: "Chiedere orientamento sulla procedura",
    description: "Indichi la procedura e una scadenza imminente. Non invii fascicoli o documenti sensibili.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Questa richiesta rispetta un termine?
La consulenza non vale come denuncia o disdetta. Invii gli atti soggetti a scadenza al destinatario indicato.
`),
  },
  closing: section("## Chiedere orientamento sulla procedura\nIndichi la procedura e una scadenza imminente. Non invii fascicoli o documenti sensibili."),
  more: {
    h2: "Approfondimenti",
    links: [["Cambiare cassa malati", 'page:switch-health']],
  },
}

export default body
