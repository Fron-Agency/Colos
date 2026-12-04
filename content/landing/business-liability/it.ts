import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Responsabilità civile aziendale e professionale",
  intro: md("Verifichi attività assicurate, danni a terzi e conseguenze economiche degli errori professionali."),
  sections: sections(`
## Distinguere rischi aziendali ed errori professionali
Consideri i danni a persone o cose di terzi, per esempio durante un montaggio dal cliente. Valuti a parte le perdite economiche causate da un errore di consulenza senza danni fisici o materiali. I contratti possono trattare questi rischi in modo diverso. Faccia indicare per iscritto attività principali e accessorie.

## Confrontare le regole di notifica
Chieda quando notificare una richiesta, come vengono trattati incarichi precedenti e quali territori rientrano nella copertura. Verifichi il ruolo dei subappaltatori e i requisiti dei clienti. Confronti franchigie, sottolimiti ed esclusioni usando gli stessi esempi.

[AXA – RC aziendale e professionale (francese)](https://www.axa.ch/fr/blog/entreprises/sicherheit-und-recht/difference-responsabilite-civile-entreprise-responsabilite-civile-professionnelle.html)
`),
  form: {
    id: 'business-liability-advice',
    product: 'businessLiability',
    heading: "Richiedere una consulenza RC professionale",
    intro: [],
    title: "Richiedere una consulenza RC professionale",
    description: "Indichi settore, servizi, dimensioni aziendali e requisiti dei clienti. Non invii fascicoli di sinistro.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Le spese legali sono sempre incluse?
Verifichi le spese di difesa relative a richieste assicurate. Valuti a parte la protezione giuridica per controversie contrattuali senza una richiesta di risarcimento assicurata.
`),
  },
  closing: section("## Richiedere una consulenza RC professionale\nIndichi settore, servizi, dimensioni aziendali e requisiti dei clienti. Non invii fascicoli di sinistro."),
  more: {
    h2: "Responsabilità civile privata",
    links: [["Responsabilità civile privata", 'page:liability']],
  },
}

export default body
