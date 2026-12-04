import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione complementare ambulatoriale in Svizzera",
  intro: md("Un’assicurazione complementare ambulatoriale può contribuire a determinate spese oltre all’assicurazione di base. Confronti le prestazioni che userebbe davvero, i massimali e le condizioni di ammissione. Parta dalle Sue spese effettive, senza basarsi soltanto sul numero di prestazioni pubblicizzate."),
  sections: sections(`
## Distinguere la copertura di base da quella complementare
L’assicurazione di base LAMal e le complementari seguono regole diverse. La complementare è facoltativa. Prestazioni, esclusioni, premi e condizioni di ammissione dipendono dal contratto. Una polizza ambulatoriale non implica automaticamente un rimborso per occhiali, prevenzione, medicinali, trasporti sanitari o cure all’estero.

## Verificare la medicina complementare prima della visita
L’assicurazione di base copre determinate prestazioni, tra cui l’agopuntura, se fatturate da un medico con le qualifiche richieste. Per le sedute con un terapeuta non medico, verifichi la complementare. Chieda conferma scritta del metodo, del professionista e della sede. Prima di prenotare più sedute, controlli il massimale per seduta, il limite annuo e la procedura di rimborso.

[UFSP – prestazioni di medicina complementare](https://www.bag.admin.ch/it/prestazioni-mediche-della-medicina-complementare)

## Esaminare i limiti di ogni prestazione
Per occhiali e lenti a contatto controlli l’importo, chi ha diritto al rimborso e la frequenza. Per la prevenzione verifichi quali attività e fornitori sono riconosciuti. Per i medicinali chieda l’elenco dei prodotti ammessi e se è necessaria una prescrizione. Per trasporti sanitari e cure all’estero controlli territori, massimali e autorizzazioni preventive. Il riconoscimento di un professionista non garantisce il rimborso di ogni trattamento.

## Leggere insieme percentuale e massimale
In un esempio ipotetico, una prestazione rimborsa il 50% di una spesa ammissibile, fino a CHF 150 all’anno. Su una fattura di CHF 400, il 50% equivale a CHF 200, ma il rimborso massimo è di CHF 150. Verifichi anche se più prestazioni condividono un massimale e confronti i rimborsi prevedibili con il premio annuo. L’esempio non descrive una polizza o un’offerta COLOS.

## Verificare l’ammissione prima di cambiare polizza
L’assicuratore può chiedere informazioni sullo stato di salute e decidere sull’ammissione. Attenda la conferma scritta dell’accettazione, della decorrenza e di eventuali esclusioni prima di disdire la copertura attuale. Può mantenere l’assicurazione di base presso un altro assicuratore. Controlli comunque gli sconti legati alla sottoscrizione di più prodotti.

## Preparare il confronto
Elenci le spese degli ultimi dodici mesi e distingua quelle ricorrenti dagli eventi rari e costosi. Annoti il premio, i massimali e i rimborsi della polizza attuale. Valuti separatamente la camera privata in ospedale e le coperture principalmente dentarie. Nella richiesta indichi le prestazioni di Suo interesse. Comunichi i dati sanitari soltanto attraverso il canale sicuro dell’assicuratore.

[UFSP – informazioni sull’assicurazione malattia](https://www.bag.admin.ch/it/premi-e-costi-risposte-a-domande-frequenti)
`),
  form: {
    id: 'supplementary-advice',
    heading: "Richiedere una consulenza sulla complementare ambulatoriale",
    intro: [],
    title: "Richiedere una consulenza sulla complementare ambulatoriale",
    description: "Indichi le prestazioni che desidera confrontare.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["Questo modulo non conclude alcun contratto. Non invii diagnosi o documenti medici.", "[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### La complementare è obbligatoria?
No. Integra la base secondo le Sue esigenze e il contratto.

### Gli occhiali sono sempre rimborsati?
No. Controlli importo, frequenza e persone ammesse.

### La complementare ambulatoriale copre una camera privata in ospedale?
Verifichi separatamente la copertura ospedaliera. Risponde a un’esigenza diversa.

### Si possono riportare gli importi non utilizzati?
Verifichi il periodo di calcolo e la clausola di riporto della polizza.

### Chiedere una consulenza cambia la mia cassa malati?
No. La richiesta chiarisce le Sue esigenze e non disdice alcuna copertura.
`),
  },
  closing: section("## Rileggere le condizioni prima di decidere\nChieda una consulenza per esaminare le Sue priorità e le clausole che determinano il rimborso."),
  more: {
    h2: "Approfondimenti",
    links: [
      ["Assicurazione di base LAMal", 'page:health'],
      ["Tutte le assicurazioni", 'page:services'],
    ],
  },
}

export default body
