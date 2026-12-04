import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Benvenuti in Svizzera: assicurazioni per il trasferimento",
  intro: md("Organizzi le assicurazioni per alloggio, veicolo, salute e infortuni al suo arrivo."),
  sections: sections(`
## Preparare il calendario del trasferimento
Annoti arrivo, inizio del lavoro e consegna delle chiavi. Chieda al datore quando decorre la copertura infortuni. Verifichi l’obbligo assicurativo sanitario e consulti la guida dedicata per l’iscrizione.

## Verificare abitazione e veicolo
Chieda al locatore quale garanzia accetta. Distingua mobilio e danni verso terzi. Se importa un veicolo, verifichi con le autorità gli adempimenti e la copertura prima di usarlo.

[ch.ch – trasferimento in Svizzera (inglese)](https://www.ch.ch/en/foreign-nationals-in-switzerland/living-in-switzerland/moving-to-switzerland/)
`),
  form: {
    id: 'welcome-switzerland-advice',
    heading: "Preparare le mie assicurazioni al trasferimento",
    intro: [],
    title: "Preparare le mie assicurazioni al trasferimento",
    description: "Indichi il Cantone, il periodo di arrivo e le assicurazioni da preparare. Non invii documenti d’identità.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Posso richiedere qui il permesso di soggiorno?
Le pratiche di soggiorno competono alle autorità. La consulenza riguarda le assicurazioni da preparare.
`),
  },
  closing: section("## Preparare le mie assicurazioni al trasferimento\nIndichi il Cantone, il periodo di arrivo e le assicurazioni da preparare. Non invii documenti d’identità."),
  more: {
    h2: "Approfondimenti",
    links: [["Assicurazione malattia per nuovi arrivati", 'page:health-newcomers']],
  },
}

export default body
