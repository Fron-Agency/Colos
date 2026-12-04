import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "LPP Finder: cercare averi previdenziali dimenticati",
  intro: md("Identifichi l’istituto che potrebbe custodire vecchi averi e acceda alla procedura ufficiale."),
  sections: sections(`
## Ricostruire le tappe lavorative
Elenchi datori e periodi precedenti. Se ha un certificato o conteggio di uscita, trovi l’istituto indicato e lo contatti mediante un canale ufficiale. Se conosce già l’istituto e vuole trasferire l’avere, consulti la guida sul libero passaggio.

## Avviare la ricerca presso l’Ufficio centrale del secondo pilastro
Se non conosce l’istituto, usi il modulo di ricerca dell’Ufficio centrale. L’Ufficio informa sulle possibili corrispondenze. In caso di riscontro, chieda all’istituto di verificare il dossier. Una corrispondenza non garantisce il pagamento.

[Aprire la procedura ufficiale del secondo pilastro (francese)](https://sfbvg.ch/fr/missions/procedure-de-recherche)
`),
  form: {
    id: 'pension-assets-finder-advice',
    heading: "Porre una domanda sulla procedura",
    intro: [],
    title: "Porre una domanda sulla procedura",
    description: "Indichi la domanda generale. Non invii il numero AVS o documenti d’identità.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Questa pagina avvia una ricerca ufficiale?
La ricerca è gestita dall’Ufficio centrale. Comunichi i dati identificativi richiesti solo tramite il suo modulo.
`),
  },
  closing: section("## Porre una domanda sulla procedura\nIndichi la domanda generale. Non invii il numero AVS o documenti d’identità."),
  more: {
    h2: "Approfondimenti",
    links: [["Trasferire un avere di libero passaggio", 'page:vested-benefits']],
  },
}

export default body
