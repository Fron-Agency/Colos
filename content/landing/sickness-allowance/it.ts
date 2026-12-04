import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Indennità giornaliera di malattia per datori di lavoro",
  intro: md("Verifichi carenza, salario assicurato e durata dell’indennità in caso di malattia del personale."),
  sections: sections(`
## Chiarire il mantenimento del salario
In caso di malattia verifichi prima gli obblighi derivanti dalla legge, dai contratti e dall’eventuale contratto collettivo. Chiarisca la parte del salario che l’azienda finanzia durante la carenza. Confronti le offerte sulla stessa base salariale.

## Confrontare i periodi di prestazione
Chieda la quota assicurata, il massimale, la decorrenza e la durata totale. Chiarisca il trattamento del lavoro a tempo parziale e delle assenze ricorrenti. Definisca chi comunica i casi all’assicuratore.

[SECO – impedimento al lavoro (francese)](https://www.seco.admin.ch/fr/faq-empechement-de-travailler)
`),
  form: {
    id: 'sickness-allowance-advice',
    product: 'dailyAllowance',
    heading: "Richiedere una consulenza sull’indennità di malattia",
    intro: [],
    title: "Richiedere una consulenza sull’indennità di malattia",
    description: "Indichi settore, organico e carenza desiderata. Non invii documentazione medica.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Quali dati servono per il primo colloquio?
Bastano l’organico per gruppo, le fasce salariali e la carenza desiderata. Non servono dati sanitari individuali.
`),
  },
  closing: section("## Richiedere una consulenza sull’indennità di malattia\nIndichi settore, organico e carenza desiderata. Non invii documentazione medica."),
  more: {
    h2: "Assicurazione infortuni per aziende",
    links: [["Assicurazione infortuni per aziende", 'page:occupational-accident']],
  },
}

export default body
