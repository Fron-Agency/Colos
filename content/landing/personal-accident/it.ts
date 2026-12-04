import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione infortuni per privati in Svizzera",
  intro: md("Verifichi la copertura degli infortuni sul lavoro e nel tempo libero prima di modificare l’assicurazione malattia."),
  sections: sections(`
## Verificare la copertura nel tempo libero
Se lavora almeno otto ore alla settimana presso lo stesso datore, la sua assicurazione copre anche gli infortuni non professionali. Sotto la soglia, il tragitto diretto casa-lavoro è generalmente considerato professionale. Verifichi la copertura del tempo libero con la cassa malati di base.

## Preparare un cambio di lavoro
Prima di cambiare lavoro o ridurre le ore, chieda quando termina la copertura attuale e quando inizia quella successiva. Se ha sospeso la copertura infortuni presso la cassa malati, la faccia riattivare se necessario.

[UFSP – assicurazione obbligatoria contro gli infortuni (francese)](https://www.bag.admin.ch/fr/assurance-accidents-qui-est-assure-a-titre-obligatoire)
`),
  form: {
    id: 'personal-accident-advice',
    product: 'accident',
    heading: "Verificare la copertura infortuni",
    intro: [],
    title: "Verificare la copertura infortuni",
    description: "Indichi la situazione professionale e le ore settimanali per ogni datore. Eviti di inviare dati medici.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Posso sospendere gli infortuni nella cassa malati?
Se è completamente assicurato secondo la LAINF, chieda la sospensione alla cassa malati. Si faccia confermare per iscritto la decorrenza.
`),
  },
  closing: section("## Verificare la copertura infortuni\nIndichi la situazione professionale e le ore settimanali per ogni datore. Eviti di inviare dati medici."),
  more: {
    h2: "Assicurazione infortuni",
    links: [["Assicurazione malattia di base", 'page:health']],
  },
}

export default body
