import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Protezione giuridica aziendale in Svizzera",
  intro: md("Confronti controversie coperte e condizioni per il rimborso delle spese legali."),
  sections: sections(`
## Individuare le controversie possibili
Valuti contratti con clienti e fornitori, locazione commerciale e rapporti di lavoro. Chieda quali ambiti e Paesi sono coperti e con quali esclusioni. Verifichi separatamente le richieste di risarcimento nella responsabilità civile.

## Verificare prima di sostenere spese
Prima di incaricare un avvocato, controlli notifica, approvazione preventiva, scelta del legale e massimali. Confronti mediazione, perizie e procedura. Chieda quale evento determina l’inizio della controversia.

[AXA-ARAG – condizioni di assicurazione (francese)](https://www.axa.ch/fr/clients-entreprises/offres/responsabilite/protection-juridique-entreprise.html)
`),
  form: {
    id: 'business-legal-advice',
    product: 'businessLegal',
    heading: "Richiedere una consulenza sulla protezione giuridica",
    intro: [],
    title: "Richiedere una consulenza sulla protezione giuridica",
    description: "Indichi settore e ambiti desiderati. Non invii atti o dati di terzi.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Una controversia in corso è coperta?
Contano la data dell’evento all’origine del caso e l’eventuale carenza. Faccia verificare il caso prima di sostenere spese.
`),
  },
  closing: section("## Richiedere una consulenza sulla protezione giuridica\nIndichi settore e ambiti desiderati. Non invii atti o dati di terzi."),
  more: {
    h2: "Approfondimenti",
    links: [["Protezione giuridica privata", 'page:legal-protection']],
  },
}

export default body
