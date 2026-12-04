import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Libero passaggio LPP in Svizzera",
  intro: md("Prepari il trasferimento o la conservazione degli averi previdenziali quando cambia lavoro o interrompe l’attività."),
  sections: sections(`
## Quando entra in una nuova cassa pensioni
Chieda al nuovo datore i recapiti ufficiali della sua cassa pensioni. Li comunichi alla cassa precedente per organizzare il trasferimento. Conservi il conteggio di uscita e verifichi che la nuova cassa registri il trasferimento nel certificato.

## Prima di affiliarsi a una nuova cassa
Chiarisca con la cassa precedente le forme ammesse per conservare l’avere, come un conto o una polizza di libero passaggio. Confronti i costi e le regole di trasferimento. Conservi la conferma dell’istituto che riceve l’avere.

[UFAS – cambio di lavoro (francese)](https://faq.bsv.admin.ch/en/node/456)
`),
  form: {
    id: 'vested-benefits-advice',
    product: 'vestedBenefits',
    heading: "Richiedere una consulenza sul libero passaggio",
    intro: [],
    title: "Richiedere una consulenza sul libero passaggio",
    description: "Indichi se cambia lavoro o interrompe l’attività. Non invii il numero AVS né certificati previdenziali.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Il trasferimento equivale a un pagamento in contanti?
Con il trasferimento i fondi restano nella previdenza. Per un pagamento in contanti valgono condizioni distinte. Faccia verificare il suo caso dall’istituto competente.
`),
  },
  closing: section("## Richiedere una consulenza sul libero passaggio\nIndichi se cambia lavoro o interrompe l’attività. Non invii il numero AVS né certificati previdenziali."),
  more: {
    h2: "Assicurazione vita",
    links: [["Assicurazione vita", 'page:life']],
  },
}

export default body
