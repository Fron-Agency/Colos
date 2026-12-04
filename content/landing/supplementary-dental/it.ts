import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione dentale in Svizzera: cure e ortodonzia",
  intro: md("Un apparecchio, una corona e le cure di routine comportano costi diversi. Per confrontare le complementari dentali, parta dal trattamento da assicurare e verifichi le condizioni applicabili alla persona interessata."),
  sections: sections(`
## Che cosa copre l’assicurazione di base?
Le cure dentarie ordinarie in genere non sono coperte dalla LAMal. L’UFSP spiega le eccezioni previste, ad esempio per alcune malattie gravi. Per una lesione dentaria causata da un infortunio, verifichi quale assicurazione è competente. La complementare dentale è facoltativa e segue condizioni contrattuali distinte.

## Confrontare le prestazioni per trattamento
Distingua prevenzione, cure conservative, protesi e ortodonzia. Controlli, corone e apparecchi possono avere massimali diversi. Per bambini e adolescenti chieda se il limite d’età vale all’inizio o alla fine della cura. Per gli adulti verifichi le condizioni per le protesi e l’eventuale copertura delle cure all’estero.

## Preparare l’ammissione e il preventivo
L’assicuratore può richiedere un certificato odontoiatrico e prevedere termini di attesa o esclusioni. Una cura già raccomandata non è automaticamente ammissibile. Per un intervento costoso, chieda al dentista un preventivo e verifichi se serve un’autorizzazione scritta prima di iniziare. Non invii documentazione medica nella prima richiesta.

## Leggere insieme percentuale e massimale
Esempio ipotetico: per un apparecchio ammissibile di CHF 3’000, un rimborso del 50% darebbe CHF 1’500 prima del massimale. Se il limite è CHF 1’000 ed è interamente disponibile, il rimborso non supererebbe CHF 1’000, fatte salve le altre condizioni. Confronti anche i premi di più anni. Questo calcolo non è un preventivo.

[UFSP – assicurazione di base e complementare](https://www.bag.admin.ch/it/premi-e-costi-risposte-a-domande-frequenti)
`),
  form: {
    id: 'dental-advice',
    heading: "Richiedere una consulenza sull’assicurazione dentale",
    intro: [],
    title: "Richiedere una consulenza sull’assicurazione dentale",
    description: "Indichi le prestazioni da confrontare.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["Questo modulo non conclude alcun contratto. Non invii diagnosi o documenti medici.", "[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### La LAMal paga gli apparecchi ordinari?
In genere no. Verifichi le eccezioni di legge riportate dall’UFSP.

### Occorre attendere il preventivo dell’ortodontista?
Può informarsi prima. Se il trattamento è già previsto, chieda all’assicuratore se può essere coperto.

### Conviene verificare la complementare ambulatoriale esistente?
Sì. Controlli quali prestazioni dentali sono già incluse e quali limiti si applicano.
`),
  },
  closing: section("## Richiedere una consulenza sull’assicurazione dentale\nIndichi le prestazioni da confrontare."),
  more: {
    h2: "Approfondimenti",
    links: [
      ["Complementare ambulatoriale", 'page:supplementary-outpatient'],
      ["Assicurazione di base LAMal", 'page:health'],
    ],
  },
}

export default body
