import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Analisi delle assicurazioni in Svizzera",
  intro: md("Riveda contratti, scadenze e rischi da affrontare per primi."),
  sections: sections(`
## 1. Inventariare le polizze già in vigore
Un trasloco, un nuovo veicolo, la nascita di un figlio o un cambiamento di lavoro possono modificare le esigenze assicurative. Inizi dalle polizze che conosce e aggiunga eventuali prestazioni del datore di lavoro, di un’associazione o della carta di credito. Per ciascun contratto annoti l’assicuratore, le persone o i beni assicurati, le garanzie principali, i premi, i massimali, le franchigie, le esclusioni e le date di rinnovo o disdetta. Evidenzi i dati ancora da confermare.

Annoti che cosa è cambiato e quando. Un trasloco, per esempio, può cambiare l’indirizzo in cui sono assicurati i beni e le persone da includere nella responsabilità civile. Il passaggio al lavoro indipendente può modificare le prestazioni del datore di lavoro e introdurre rischi aziendali. Distingua le spese che potrebbe sostenere con i risparmi dalle perdite più difficili da affrontare. Affronti per primi i rischi che inciderebbero maggiormente sul bilancio.

## 2. Distinguere una sovrapposizione apparente da una lacuna
Garanzie con nomi simili possono riguardare persone, cause o importi diversi. Legga le condizioni effettive e chieda come si coordinano le polizze. Prima di sommare due prestazioni nel bilancio, chiarisca se e in quale misura entrambe possono intervenire.

| Risultato | Che cosa verificare | Possibile decisione |
| Sovrapposizione apparente | Stesse persone, evento, periodo e danno, oltre al coordinamento delle prestazioni | Conservare entrambe le polizze finché la differenza è chiara |
| Copertura assente o incerta | Evento plausibile, causa o persona esclusa e costo potenziale | Chiedere un chiarimento scritto o un’offerta mirata |
| Franchigia difficile da sostenere | Spesa a proprio carico e differenza di premio | Confrontare franchigie adatte a parità di condizioni |
| Copertura ancora adatta | Prestazioni da conservare, condizioni d’ammissione e date | Mantenere il contratto se risponde ancora al bisogno |

Per esempio, un inquilino può avere un pacchetto di [assicurazione mobilia domestica](page:household) con una sezione di responsabilità civile e una [polizza RC privata](page:liability) separata. Entrambi i riepiloghi citano i danni ai locali in affitto. Verifichi chi è assicurato e se le due polizze coprono lo stesso tipo di danno. Una potrebbe escludere una causa o prevedere una franchigia diversa. Nel frattempo, l’inquilino si è messo in proprio e non ha una copertura confermata per una perdita di reddito prolungata. Questa lacuna può pesare più di un piccolo doppione. Valuti le prestazioni esistenti prima di esaminare una [copertura per incapacità di guadagno](page:income-protection).

## 3. Confrontare per iscritto opzioni comparabili
Usi il contratto in vigore come punto di partenza. Se chiede alternative, confronti le stesse persone e gli stessi beni, eventi, massimali, franchigie e date di decorrenza. Verifichi anche il costo annuo complessivo, le garanzie facoltative, le esclusioni e le condizioni di ammissione. Un premio più basso può riflettere una franchigia più alta o prestazioni diverse. Alcune condizioni di una vecchia polizza potrebbero essere difficili da ritrovare.

Chieda di riepilogare per iscritto le alternative disponibili e le relative conseguenze. Può mantenere un contratto, chiedere una modifica o richiedere un’offerta. Chiarisca con l’intermediario il perimetro dell’analisi, gli eventuali costi a suo carico, la remunerazione e gli assicuratori considerati. La [guida FINMA all’intermediazione assicurativa](https://www.finma.ch/it/autorizzazione/intermediazione-assicurativa/) illustra i diversi ruoli e gli obblighi d’informazione. L’eventuale risparmio dipende dalle condizioni disponibili e dalle sue scelte.

## 4. Decidere che cosa mantenere, modificare o lasciare in sospeso
Annoti brevemente le sue decisioni: che cosa mantiene, che cosa vuole chiarire e quali modifiche valuterà più avanti. Se intende sostituire una polizza, verifichi il termine di disdetta e ottenga conferma scritta della nuova copertura e della data di decorrenza prima di cessare il contratto esistente. Per una disdetta concreta o un sinistro già avvenuto, consulti la guida su [disdette e sinistri](page:cancellation-claims). L’analisi non autorizza nessuno a disdire polizze, notificare sinistri o agire a suo nome. Un eventuale mandato di gestione è una decisione separata.

Per il primo contatto indichi i rami che desidera esaminare, il cambiamento principale ed eventuali scadenze vicine. Nel modulo eviti polizze complete, informazioni sanitarie, numeri assicurativi e documenti d’identità. Se servono documenti, chieda quali pagine occorrono e attraverso quale canale sicuro trasmetterle. Se desidera esaminare polizze private e aziendali, chieda a COLOS di confermare il perimetro prima di inviare documentazione.
`),
  form: {
    id: 'insurance-review-advice',
    product: 'review',
    heading: "Richiedere un’analisi assicurativa",
    intro: [],
    title: "Richiedere un’analisi assicurativa",
    description: "Indichi situazione e categorie da esaminare. Non invii contratti o documenti d’identità.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Devo avere tutte le polizze prima di chiedere un’analisi?
Può iniziare dalle informazioni che ricorda. Annoti assicuratore e tipo di copertura, poi segnali gli attestati o le date di rinnovo ancora da trovare.

### L’analisi modifica o disdice i miei contratti?
La richiesta avvia un colloquio. Qualsiasi modifica, sostituzione o disdetta segue una procedura distinta e richiede conferma.

### Devo firmare un mandato di gestione?
Una richiesta di analisi non conferisce poteri sulle polizze. Se in seguito desidera delegare un compito, verifichi separatamente il perimetro e le condizioni.

### Posso includere le polizze aziendali?
Indichi l’attività svolta e i rami assicurativi nella richiesta. Chieda a COLOS quali contratti possono essere esaminati prima di inviare i documenti aziendali.

### L’analisi garantisce un premio più basso?
Non è garantito alcun risparmio. Il confronto può indicare che conviene mantenere la copertura o che una differenza di franchigia, massimale o esclusioni conta più del premio.

### Che cosa verificare prima di accettare un’alternativa?
Controlli l’offerta formale, le condizioni di accettazione, le date e le eventuali lacune o sovrapposizioni con il contratto attuale. Ottenga conferma scritta della nuova copertura prima di procedere alla disdetta.
`),
  },
  closing: section("## Richiedere un’analisi assicurativa\nIndichi situazione e categorie da esaminare. Non invii contratti o documenti d’identità."),
  more: {
    h2: "Approfondimenti",
    links: [["Contattare COLOS", 'page:contact']],
  },
}

export default body
