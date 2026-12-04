import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione complementare ospedaliera in Svizzera",
  intro: md("Una complementare ospedaliera può offrire più comfort o una scelta più ampia dell’ospedale o del medico durante un ricovero. Prima di confrontare i premi, definisca il reparto desiderato e verifichi le condizioni della struttura in cui vorrebbe curarsi."),
  sections: sections(`
## Confrontare reparto comune, semiprivato e privato
Il nome del reparto non basta a stabilire che cosa paga la polizza. Verifichi il tipo di camera, le condizioni della scelta del medico e se la struttura figura nell’elenco dell’assicuratore per il trattamento previsto. Accerti separatamente la disponibilità della camera e i criteri di ammissione.

## Separare la tariffa di base dalle spese aggiuntive
L’assicurazione di base copre i ricoveri secondo le regole della LAMal. Un ricovero fuori Cantone scelto per motivi personali può lasciare una differenza tariffaria a Suo carico, a seconda della situazione. Chieda un riepilogo scritto della quota di base, della quota complementare e delle spese che resterebbero a Suo carico.

## Calcolare il costo di un cambio di reparto
Una polizza flessibile può consentire di scegliere il reparto prima del ricovero, con la partecipazione ai costi prevista dal contratto. Verifichi se il massimale vale per ricovero o per anno. In un esempio ipotetico, su CHF 3’000 di costi aggiuntivi ammissibili e con una partecipazione del 25%, la Sua quota sarebbe CHF 750, prima delle altre regole di polizza. Non è una tariffa né un preventivo.

## Preparare la richiesta di consulenza
Annoti il Cantone, le strutture preferite e le Sue priorità per camera, scelta del medico e spesa massima. Se sostituisce una copertura, controlli le esclusioni e attenda la conferma scritta di ammissione prima di disdire. Non invii informazioni mediche nel modulo iniziale.

[UFSP – prestazioni e tariffe](https://www.bag.admin.ch/it/assicurazione-malattie-prestazioni-e-tariffe)
`),
  form: {
    id: 'hospital-advice',
    heading: "Richiedere una consulenza sulla complementare ospedaliera",
    intro: [],
    title: "Richiedere una consulenza sulla complementare ospedaliera",
    description: "Indichi il reparto e le strutture che desidera confrontare.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["Questo modulo non conclude alcun contratto. Non invii diagnosi o documenti medici.", "[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### È sempre disponibile una camera privata?
No. Verifichi la disponibilità con l’ospedale e le condizioni di rimborso con l’assicuratore.

### Posso scegliere il medico che mi cura?
Controlli se la scelta vale per il medico e la struttura interessati e chieda conferma prima del ricovero programmato.

### Basta una complementare ambulatoriale?
Risponde a un’esigenza diversa. Verifichi separatamente le prestazioni per ricoveri.

### La polizza versa un’indennità giornaliera in contanti?
Non lo dia per scontato. Un’indennità forfettaria ha una funzione diversa dal rimborso delle spese di ricovero.
`),
  },
  closing: section("## Richiedere una consulenza sulla complementare ospedaliera\nIndichi il reparto e le strutture che desidera confrontare."),
  more: {
    h2: "Approfondimenti",
    links: [
      ["Assicurazione di base LAMal", 'page:health'],
      ["Complementare ambulatoriale", 'page:supplementary-outpatient'],
    ],
  },
}

export default body
