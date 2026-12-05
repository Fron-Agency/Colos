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

## Descrivere le attività che generano responsabilità
Elenchi servizi effettivi, prodotti consegnati e interventi presso clienti. Includa attività accessorie, mercati esteri e lavori affidati a subappaltatori. Confronti l’elenco con le attività dichiarate nell’offerta. Una definizione generica può lasciare dubbi sulla copertura dell’attività da cui nasce una richiesta.

Un artigiano danneggia il pavimento del cliente durante il montaggio, una consulenza causa una perdita finanziaria, oppure emerge un difetto dopo la consegna. Ogni scenario richiede verifiche diverse. Prepari un esempio realistico per ciascuna categoria rilevante.

## Confrontare massimali e tempi di notifica
| Elemento | Domanda da chiarire |
| Massimali e franchigie | Il limite vale per evento, per anno o per entrambi? |
| Beni affidati e lavori consegnati | Esistono esclusioni o sottolimiti per questi danni? |
| Errore di consulenza | È ammessa la perdita economica senza danno a persone o cose? |
| Cambio di assicuratore o cessazione dell’attività | Quale data conta e qual è la portata della retroattività? |

Per una copertura basata sulla data della richiesta, verifichi attività precedenti, circostanze già note e richieste dopo la scadenza. Chieda come vengano raggruppate richieste legate a uno stesso evento. Se il cliente impone una copertura, controlli territorio, somma e testo dell’attestazione. Verifichi a parte penali e costi per rifare la propria prestazione.

## Preparare documenti e denuncia
Conservi contratto, corrispondenza, fotografie e cronologia. Segua termini e canali dell’assicuratore. Chieda quali misure urgenti può adottare e quando serve un consenso. Eviti promesse di pagamento prima di chiarire responsabilità e copertura. Per controversie e spese legali consulti la [protezione giuridica aziendale](page:business-legal). Per gli eventi digitali verifichi l’[assicurazione cyber](page:cyber-insurance).
> Richiedere una consulenza RC professionale

[AXA – RC aziendale e professionale (francese)](https://www.axa.ch/fr/blog/entreprises/sicherheit-und-recht/difference-responsabilite-civile-entreprise-responsabilite-civile-professionnelle.html)

## Verificare l’obbligo assicurativo e i soggetti assicurati
Per certe attività l’assicurazione è obbligatoria. Prima di iniziare, consultate l’autorità competente e verificate separatamente le condizioni del cliente. Confrontate l’attestato richiesto con la società che stipula il contratto, le prestazioni, i territori, i massimali e le date. Se un altro soggetto fattura o lavora sul posto, chiarite chi rientra tra gli assicurati.

## Discutere tre casi con l’assicuratore
Un installatore danneggia l’apparecchio su cui interviene e il parquet del cliente. Chiedete come sono trattati il bene oggetto dei lavori, gli altri beni e il costo di rifare l’installazione. Se ricorrete al subappalto, chiarite come è coperta la vostra responsabilità e quale attestato chiedere al subappaltatore.

Un cliente sostiene spese sulla base di una consulenza errata e ne chiede il risarcimento. Fate confermare se sono coperte l’attività di consulenza e la perdita patrimoniale senza lesioni o danni materiali. Se la prestazione risale a una polizza precedente, indicate le date della consulenza, della prima conoscenza del problema e della richiesta per chiarire a chi segnalare il caso.

Un componente consegnato si surriscalda e danneggia altri beni. Distinguete il danno subito dal cliente, la sostituzione del componente e un eventuale richiamo. Chiedete quali massimali valgono per ogni costo e se le pretese legate allo stesso difetto sono raggruppate. Precisate se progettate, importate, fabbricate o distribuite il prodotto.

## Confrontare i prezzi a parità di condizioni
Preparate il fatturato per attività, le prestazioni effettivamente vendute, i mercati serviti, lo storico dei sinistri e i requisiti dei clienti. Chiedete quali dati incidono sul premio. Confrontate franchigie, massimali annui e sottomassimali sugli stessi casi. Verificate se le spese di difesa erodono il massimale. Un massimale generale elevato può offrire poco per un bene in consegna se esiste un sottomassimale.

Prima di estendere l’attività, esportare o integrare un’altra società, fate confermare per iscritto la copertura. Per il primo colloquio con COLOS riassumete i rischi senza allegare documenti riservati o fascicoli di sinistro. Per le vostre attrezzature e le interruzioni dopo un danno materiale, esaminate anche l’[assicurazione cose e interruzione d’esercizio](page:business-property).

[Portale PMI della Confederazione — Assicurazioni da considerare](https://www.kmu.admin.ch/it/assicurazioni-le-assicurazioni-che-si-devono-tenere-a-mente)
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

### La RC privata copre il mio lavoro indipendente?
Verificate la polizza privata, anche per attività accessorie o svolte da casa.

### La RC aziendale è obbligatoria?
Verificate le norme per la vostra attività e i requisiti distinti del cliente.

### L’errore di consulenza è coperto?
Controllate l’attività dichiarata e la definizione di perdita patrimoniale.

### I subappaltatori sono assicurati?
Chiarite chi è assicurato e quale attestato deve fornire il subappaltatore.

### Il rischio informatico è incluso?
Verificate esclusioni ed estensioni per lo scenario digitale concreto.
`),
  },
  closing: section("## Richiedere una consulenza RC professionale\nIndichi settore, servizi, dimensioni aziendali e requisiti dei clienti. Non invii fascicoli di sinistro."),
  more: {
    h2: "Responsabilità civile privata",
    links: [["Responsabilità civile privata", 'page:liability']],
  },
}

export default body
