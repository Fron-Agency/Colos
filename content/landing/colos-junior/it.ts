import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "COLOS Junior: verifica delle assicurazioni per bambini",
  intro: md("Riveda le coperture dopo la nascita e prepari le spese future di suo figlio."),
  sections: sections(`
## Rivedere le coperture con la crescita
Raccolga le polizze per ogni figlio. Elenchi le esigenze, per esempio cure dentarie, sport o viaggi. Verifichi per ciascuna voce quali prestazioni esistono già, a quali condizioni e con quali limiti.

## Valutare separatamente protezione e risparmio
Assicurare un rischio e risparmiare per gli studi sono decisioni distinte. Per il risparmio definisca orizzonte e importo realistici. Per la copertura chieda condizioni di ammissione, esclusioni e documenti. La consulenza aiuta a definire le priorità.

[UFSP – assicurazioni complementari (francese)](https://www.bag.admin.ch/fr/assurance-maladie-assurances-complementaires)
`),
  form: {
    id: 'colos-junior-advice',
    product: 'junior',
    heading: "Richiedere una verifica per mio figlio",
    intro: [],
    title: "Richiedere una verifica per mio figlio",
    description: "Indichi fascia d’età e coperture da valutare. Non invii nomi di minori o documenti medici.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Devo indicare il nome di mio figlio?
Per il primo colloquio bastano fascia d’età e domande. Trasmetta eventuali dati necessari solo tramite il canale appropriato.
`),
  },
  closing: section("## Richiedere una verifica per mio figlio\nIndichi fascia d’età e coperture da valutare. Non invii nomi di minori o documenti medici."),
  more: {
    h2: "Approfondimenti",
    links: [["Assicurazione malattia per famiglie", 'page:health-family']],
  },
}

export default body
