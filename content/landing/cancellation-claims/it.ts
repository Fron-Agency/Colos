import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Preparare disdetta e denuncia di sinistro",
  intro: md("Verifichi destinatario, termini e documenti prima di una disdetta o denuncia."),
  sections: sections(`
## Partire dalla procedura e dalla relativa scadenza
La disdetta mette fine alla copertura alla data prevista dal contratto o consentita dalla legge. La denuncia di sinistro sottopone un evento all’esame dell’assicuratore. Prima di agire, verifichi le regole e il destinatario. Tenga traccia della data del rinnovo o dell’evento, della comunicazione inviata e della risposta. Se una scadenza è vicina, contatti direttamente l’assicuratore o l’autorità competente. La richiesta a COLOS apre una consulenza e non sostituisce la disdetta o la denuncia.

| Situazione | Primo passo | Che cosa conservare |
| Disdetta ordinaria | Verificare contratto, preavviso, data di cessazione e destinatario | Copia della disdetta e prova di ricezione |
| Sostituzione della copertura | Controllare accettazione, decorrenza ed eventuali esclusioni | Conferma scritta della nuova polizza e della fine di quella precedente |
| Danno urgente | Mettere al sicuro le persone, chiamare i soccorsi se necessario e avvisare l’assicuratore | Foto scattate in sicurezza, cronologia e fatture d’urgenza |
| Decisione sul sinistro da chiarire | Chiedere i motivi per iscritto e controllare i termini per il riesame | Decisione, corrispondenza, polizza e documenti pertinenti |

## Verificare quali regole si applicano alla disdetta
Identifichi la polizza, il ramo assicurativo e il motivo della cessazione. Controlli durata, rinnovo, preavviso ed eventuali norme applicabili al tipo di assicurazione. Se l’assicuratore comunica una modifica o interviene una circostanza particolare, verifichi se esiste un diritto distinto di disdetta e come esercitarlo. Le date di una polizza non valgono automaticamente per un’altra. Controlli recapito o canale elettronico, chi può firmare e se la disdetta deve pervenire entro una certa data. Conservi copia della comunicazione e prova della ricezione.

Per il cambio ordinario dell’assicurazione malattie obbligatoria con effetto dal 1° gennaio, l’[Ufficio federale della sanità pubblica](https://www.bag.admin.ch/it/premi-e-costi-risposte-a-domande-frequenti) indica che la cassa attuale deve ricevere la disdetta entro il 30 novembre. La guida spiega anche la conferma di continuità da parte della nuova cassa e le condizioni che possono incidere sul cambio. Le complementari seguono regole distinte e la nuova ammissione dipende dall’assicuratore. La guida per [cambiare cassa malati](page:switch-health) approfondisce il percorso dell’assicurazione di base.

Se la protezione da sostituire rimane necessaria, ottenga conferma scritta del nuovo contratto e confronti date, persone assicurate ed esclusioni prima di porre fine al precedente. Un’offerta o la conferma che la domanda è arrivata possono non equivalere all’accettazione. Conservi insieme le conferme e chiarisca con gli assicuratori eventuali date discordanti. Se deve ancora decidere quali contratti mantenere, può utilizzare l’[analisi assicurativa](page:insurance-review) per confrontare le coperture prima della disdetta.

## Notificare il sinistro e conservare le prove
In caso di pericolo immediato, pensi prima alla sicurezza. Se necessario, chiami i soccorsi e adotti misure ragionevoli per contenere il danno. Avvisi tempestivamente l’assicuratore tramite il canale previsto per la sua polizza. Indichi luogo, data e fatti noti e chieda quali passi richiedano un’autorizzazione. Prima di avviare riparazioni non urgenti o gettare beni danneggiati, chieda quali elementi occorra conservare. Un oggetto che costituisce un pericolo non va conservato in condizioni insicure. Tenga foto, rapporti, preventivi, fatture dettagliate e istruzioni dell’assicuratore.

Per esempio, una perdita da una conduttura danneggia un appartamento in affitto e alcuni mobili. Se è sicuro, interrompa il flusso e avvisi l’amministrazione o il proprietario, poi contatti gli assicuratori pertinenti. Fotografi stanze e oggetti colpiti, annoti che cosa è stato fatto per contenere il danno e conservi la fattura di un eventuale intervento urgente. Verifichi se le polizze del fabbricato, della [mobilia domestica](page:household) o di [responsabilità civile privata](page:liability) riguardano le singole voci. Le prestazioni dipendono dalla causa, dal danno e dai contratti. Distingua la messa in sicurezza dalle riparazioni che possono attendere e chieda istruzioni prima di avviarle.

## Leggere la decisione e valutare come proseguire
Chieda il numero di riferimento e verifichi chi tratta le singole voci. Se l’assicuratore nega la prestazione o propone un indennizzo parziale, domandi una spiegazione scritta, comprese clausole, massimali e franchigie applicati. Controlli modalità e termini per chiedere un riesame. La [guida FINMA sui problemi con gli assicuratori](https://www.finma.ch/it/finma-public/fragen-und-probleme/zu-einer-versicherung/) indica gli organi di mediazione pertinenti e distingue una controversia privata da una segnalazione di vigilanza. Verifichi se l’assicuratore aderisce al servizio di mediazione e se, nel frattempo, i termini continuano a decorrere. Per una vertenza può essere utile un parere giuridico specializzato.

COLOS può aiutarla a mettere in ordine i fatti e chiarire i prossimi passi nel perimetro concordato. Sulla copertura e sull’indennizzo decide l’assicuratore secondo le regole applicabili. La consulenza non attribuisce poteri di rappresentanza. Nel primo contatto bastano il tipo di assicurazione, la procedura e la scadenza. Non invii referti, numeri di polizza o fascicoli completi tramite il modulo. Se occorrerà documentare i fatti, chieda quale canale sicuro utilizzare.
`),
  form: {
    id: 'cancellation-claims-advice',
    product: 'claims',
    heading: "Chiedere orientamento sulla procedura",
    intro: [],
    title: "Chiedere orientamento sulla procedura",
    description: "Indichi la procedura e una scadenza imminente. Non invii fascicoli o documenti sensibili.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### COLOS disdice automaticamente la polizza per mio conto?
Il modulo non invia una disdetta all’assicuratore. Un eventuale incarico successivo e il suo perimetro andrebbero concordati separatamente.

### Basta dimostrare di aver spedito la disdetta?
Alcuni termini si basano sulla ricezione. Controlli il canale richiesto e conservi sia la comunicazione sia la prova che è arrivata.

### Quando posso disdire la polizza che voglio sostituire?
Verifichi il preavviso e ottenga conferma scritta dell’accettazione, della decorrenza e delle condizioni della nuova polizza prima di rinunciare a una copertura ancora necessaria.

### Devo avere tutte le fatture prima di denunciare il sinistro?
Controlli le condizioni e avvisi l’assicuratore tempestivamente. Chieda quali prove sono necessarie e come trasmettere in seguito i giustificativi.

### La denuncia garantisce un indennizzo?
L’assicuratore valuta fatti, eventi coperti, esclusioni, limiti e franchigie. La denuncia avvia questa verifica.

### Come comportarsi se il termine è imminente?
Contatti subito l’assicuratore o l’autorità competente attraverso il canale previsto. Una consulenza o una richiesta di mediazione potrebbero non interrompere il termine originario.
`),
  },
  closing: section("## Chiedere orientamento sulla procedura\nIndichi la procedura e una scadenza imminente. Non invii fascicoli o documenti sensibili."),
  more: {
    h2: "Approfondimenti",
    links: [["Cambiare cassa malati", 'page:switch-health']],
  },
}

export default body
