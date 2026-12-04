import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Previdenza professionale per aziende svizzere",
  intro: md("Verifichi l’affiliazione a una cassa pensioni e confronti i piani per il personale."),
  sections: sections(`
## Preparare l’affiliazione
Identifichi il personale interessato e la data della prima assunzione. Età, salario, contratto e norme applicabili incidono sull’obbligo. Chieda conferma all’istituto. L’impresa può per esempio aderire a una fondazione collettiva esistente.

## Confrontare due piani a parità di condizioni
Confronti salario assicurato, contributi di risparmio, prestazioni per decesso e invalidità e costi. Chieda proiezioni per profili anonimi a tempo pieno e parziale con le stesse ipotesi. Verifichi il termine di disdetta prima di fissare il trasferimento.

[UFAS – previdenza per le imprese (francese)](https://www.bsv.admin.ch/fr/pme-entreprises)
`),
  form: {
    id: 'employer-pension-advice',
    product: 'lpp',
    heading: "Richiedere una consulenza LPP per l’azienda",
    intro: [],
    title: "Richiedere una consulenza LPP per l’azienda",
    description: "Indichi settore, dimensione del personale e piano attuale. Non invii dati nominativi.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Quali dati preparare?
Settore, organico indicativo, fasce salariali e obiettivi sono sufficienti per un primo colloquio.
`),
  },
  closing: section("## Richiedere una consulenza LPP per l’azienda\nIndichi settore, dimensione del personale e piano attuale. Non invii dati nominativi."),
  more: {
    h2: "Assicurazione infortuni per aziende",
    links: [["Assicurazione infortuni per aziende", 'page:occupational-accident']],
  },
}

export default body
