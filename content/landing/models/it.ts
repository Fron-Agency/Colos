import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// AI TRANSLATION (it-CH) of the COLOS 5-page package, Article FR 5/5 « Models » (3 Dec 2026).
// The 2027 Priminfo categories (BASE, PRAXIS, PHARM, TEL_DIG, FLEX) were checked on priminfo.admin.ch
// for the FR source. Owner sign-off pending.
const body: LandingBody = {
  h1: 'Modelli di assicurazione malattia in Svizzera: capire le differenze prima di scegliere',
  intro: md(`
Quando si confronta una cassa malati, la prima informazione che si guarda è spesso il premio mensile. Eppure due offerte con franchigie simili e prestazioni di base definite dalla stessa legge possono funzionare in modo diverso nella vita di tutti i giorni.
Il motivo è spesso il modello assicurativo. Questa pagina spiega i modelli standard, medico di famiglia, HMO, telemedicina e farmacia, nonché le categorie utilizzate nel 2027.
`),
  sections: sections(`
## Il modello assicurativo influenza il Suo percorso di cura
Alcuni modelli permettono una maggiore libertà nel primo contatto; altri chiedono di consultare prima uno studio di medicina di famiglia, un centro medico, una linea telefonica o un servizio digitale. In cambio di regole di coordinamento, gli assicuratori possono proporre un premio più basso.
Questa scelta non va ridotta a «standard = caro» e «alternativo = conveniente». Un modello che sembra interessante sul premio può essere poco pratico se il Suo medico abituale non ne fa parte o se non si sente a Suo agio con un primo consulto digitale. Al contrario, una procedura di primo contatto strutturata può essere adatta a una persona che cerca semplicità e accetta di rispettarne le regole. Il valore del modello dipende dal Suo modo di consultare, dalla rete disponibile e dalle condizioni del contratto.
Questa pagina spiega i principi dei modelli dell’assicurazione obbligatoria delle cure medico-sanitarie (LAMal). Non è un secondo strumento di confronto dei premi: per ottenere risultati in cifre per domicilio e anno, utilizzi il nostro [calcolatore dei premi](page:calculator) e verifichi i dati ufficiali su [Priminfo](https://www.priminfo.admin.ch/it).

## Che cosa resta identico nell’assicurazione di base
L’assicurazione obbligatoria delle cure medico-sanitarie svizzera si basa su un catalogo legale di prestazioni. Il passaggio da un modello standard a un modello con scelta limitata dei fornitori di prestazioni non trasforma l’assicurazione di base in un prodotto di copertura completamente diverso. Possono invece variare le condizioni di accesso, i fornitori di primo ricorso, alcune eccezioni alle regole di contatto e le pratiche da svolgere. Prima di affermare che un medico o un trattamento è accessibile allo stesso modo, occorre verificare i documenti del modello preciso.
Il premio dipende anche da altri fattori: assicuratore, domicilio e regione di premio, età, franchigia, copertura infortuni e anno di copertura. Confrontare due premi senza armonizzare questi parametri può trarre in inganno. Per esempio, un’offerta con franchigia di CHF 2’500 non è direttamente comparabile con un’offerta con franchigia di CHF 300; e un prezzo valido per un Comune non vale necessariamente per un altro.
Il consiglio più sicuro è semplice: separi prima la scelta del modello dal confronto della franchigia, poi metta insieme i due parametri per esaminare il costo annuo e i vincoli. La nostra pagina sulla [franchigia dell’assicurazione malattia](page:health-franchise) approfondisce questa seconda questione. Qui l’analisi riguarda il modo in cui accede alle cure.

## Modello standard: il riferimento per capire gli altri
Nell’assicurazione di base ordinaria, o modello standard, l’assicurato dispone di principio della libera scelta del medico tra i fornitori di prestazioni autorizzati, conformemente alle regole legali e alla copertura applicabile. Questa flessibilità può essere utile a chi desidera consultare direttamente diversi specialisti, viaggia spesso tra regioni svizzere o non vuole seguire una procedura preliminare particolare. Può accompagnarsi a un premio più elevato rispetto a una formula con scelta limitata, a parametri comparabili.
Il modello standard non significa che tutte le cure immaginabili siano rimborsate senza condizioni. Le prestazioni devono restare coperte secondo la LAMal e le regole in vigore. Le limitazioni proprie di alcune cure, le prescrizioni necessarie o le questioni tariffali continuano ad applicarsi. Questo modello serve soprattutto come termine di paragone per misurare gli obblighi supplementari delle soluzioni alternative.

## Modello del medico di famiglia: primo contatto organizzato
In molti cosiddetti modelli del medico di famiglia, l’assicurato accetta di passare di principio da uno studio designato per i problemi di salute che richiedono una consultazione, fatte salve le eccezioni previste dal contratto. Lo studio coordina il trattamento e, se necessario, indirizza verso uno specialista. Ciò può facilitare il seguito delle cure e permettere una riduzione del premio. Ma il nome commerciale del modello e la rete di studi medici sono propri di ogni assicuratore.
Prima di scegliere, chieda se il Suo medico figura nell’elenco, che cosa succede quando va in pensione, come chiedere un cambiamento e quali regole si applicano in caso di urgenza. Occorre anche verificare se alcuni specialisti possono essere consultati direttamente e come vengono trattate le situazioni in cui lo studio è chiuso. Non presuma che tutti i modelli «medico di famiglia» siano identici.

## Modello HMO o centro medico: una rete da verificare
In un’organizzazione di tipo HMO, un centro o una rete coordina il percorso di cura. Ciò può essere pratico quando un centro sanitario accessibile riunisce diverse prestazioni e offre una presa a carico organizzata. Contano però molto la disponibilità locale della rete, i tempi per ottenere un appuntamento e le regole di trasferimento. Per una famiglia i cui membri vivono e studiano in regioni diverse, la compatibilità geografica merita un’attenzione particolare.
Un HMO non dovrebbe mai essere scelto guardando soltanto un premio nazionale indicativo. Prenda l’indirizzo del centro, verifichi l’offerta locale, gli orari e le eccezioni contrattuali. Una rete che funziona molto bene in una città può essere meno pratica in un’altra zona. Se un modello chiede di rispettare un percorso specifico, occorre capire le possibili conseguenze in caso di mancato rispetto delle sue regole.

## Telemedicina e accesso digitale: cambia il primo contatto
Le formule di telemedicina chiedono, a seconda del prodotto, di contattare un servizio medico per telefono, tramite un’applicazione o un altro canale digitale prima di organizzare determinate cure. Ciò può essere adatto a una persona a proprio agio con le consultazioni a distanza, che apprezza un primo triage o che non desidera necessariamente spostarsi per ogni domanda. Altre persone preferiscono invece recarsi prima in uno studio fisico, in particolare se la connessione, la lingua o gli strumenti digitali creano loro difficoltà.
Ponga domande concrete: il servizio è disponibile nella lingua desiderata? Bisogna chiamare a ogni nuovo episodio di cura? Le applicazioni richiedono uno smartphone compatibile? Quali sono le procedure per i bambini, le urgenze o gli specialisti? Le risposte devono provenire dalle condizioni del prodotto scelto; la sola parola «Telmed» non basta a definire gli obblighi.

## Primo ricorso in farmacia: pratico, ma non universale
Alcuni modelli fanno della farmacia un primo punto di contatto per determinate situazioni. Possono essere interessanti quando le farmacie partecipanti sono facilmente accessibili e le persone dell’economia domestica si trovano a proprio agio con questa organizzazione. Non bisogna però presumere che ogni farmacia partecipi, che ogni problema di salute possa esservi trattato o che si possa sempre aggirare la fase di primo ricorso.
Verifichi l’elenco delle farmacie, gli orari, le regole di trasferimento verso un medico, le urgenze e le particolarità applicabili. Se la Sua situazione richiede un seguito regolare presso un professionista preciso, chieda come il modello tratta questa continuità. Una consulenza adeguata riconosce i limiti dei modelli invece di cercare sistematicamente il premio più basso.

## Le categorie di modelli 2027 in Priminfo: PRAXIS, PHARM, TEL_DIG e FLEX
Per l’anno di premio 2027, lo strumento di confronto ufficiale Priminfo classifica i modelli con scelta limitata dei fornitori di prestazioni in nuove categorie: PRAXIS, PHARM, TEL_DIG e FLEX, accanto al modello standard. Queste categorie facilitano la lettura e il confronto di diverse forme di primo ricorso. Non significano tuttavia che tutti gli assicuratori utilizzino gli stessi nomi commerciali o che due prodotti della stessa categoria abbiano condizioni identiche. Fonte: [Priminfo – assicurazione di base](https://www.priminfo.admin.ch/it/versicherungen/grundversicherung) e [UFSP – modelli con scelta limitata](https://www.bag.admin.ch/it/assicurazione-malattie-modelli-con-scelta-limitata).
In sintesi, PRAXIS rimanda ai modelli organizzati attorno a uno studio medico o a un centro di primo ricorso; PHARM riguarda l’accesso tramite la farmacia; TEL_DIG corrisponde alle forme basate su contatti telefonici o digitali; FLEX raggruppa approcci che offrono più possibilità di primo contatto secondo le modalità previste. Queste descrizioni servono da punti di riferimento. Non sostituiscono il regolamento e le condizioni di un prodotto particolare, che determinano gli obblighi reali dell’assicurato.
Quando confronta offerte 2027, utilizzi l’anno corretto in Priminfo e verifichi le categorie effettivamente mostrate per il Suo profilo. Non trasponga automaticamente le categorie di un anno precedente. Occorre anche distinguere la categoria ufficiale dal nome della polizza venduta dall’assicuratore: è la combinazione dei due che permette di capire l’offerta.

## Come confrontare due modelli senza sbagliare?
Inizi costruendo una breve tabella. Per ogni opzione annoti il premio annuo, la franchigia, la copertura infortuni, il primo passo per la consultazione, le eccezioni, la rete locale, la lingua del servizio, gli strumenti digitali indispensabili e la procedura di invio agli specialisti. Aggiunga le condizioni per cambiare medico o fornitore di prestazioni e i recapiti dell’assistenza. Se l’informazione non è chiara, chieda il documento contrattuale prima di firmare.
Esamini poi la Sua situazione. Una persona con un medico di famiglia di fiducia può preferire un modello che permetta di mantenerlo. Un’altra, che trasloca regolarmente, verificherà soprattutto le reti o la telemedicina. Una famiglia con bambini vorrà assicurarsi che le regole siano semplici da rispettare per ciascuno; la nostra pagina [assicurazione malattia per la famiglia](page:health-family) affronta questo punto.
È possibile che un’offerta sembri più conveniente perché combina un modello vincolante e una franchigia alta. Per misurare il risparmio potenziale, confronti scenari con parametri identici. La partecipazione alle spese mediche e la comodità d’uso sono due dimensioni distinte.

## Si può cambiare modello senza cambiare cassa?
In alcuni casi si può chiedere di modificare il proprio modello presso l’assicuratore attuale, ma le condizioni e i termini variano secondo il cambiamento e la normativa applicabile. Non presuma che un cambiamento possa avere effetto immediato né che tutte le opzioni siano offerte in tutte le regioni. Verifichi le modalità presso l’assicuratore, idealmente prima della fine dell’anno e prima delle scadenze pertinenti.
Se intende anche cambiare cassa, la procedura richiede una lettura separata dei termini di disdetta e dell’affiliazione successiva. La nostra guida per [cambiare cassa malati](page:switch-health) spiega la procedura.

## Quale ruolo può avere COLOS?
COLOS può proporre un colloquio sui parametri della Sua assicurazione di base: domicilio, franchigia, desiderio di mantenere un medico, preferenza per lo studio medico, la farmacia o un primo consulto a distanza ed esigenza di una consulenza sul confronto. Chieda al team quali assicuratori e prodotti vengono presi in considerazione.
Il modulo qui sotto non Le chiede alcuna diagnosi né informazioni mediche dettagliate. Per orientare la richiesta bastano preferenze generali: modello attuale, NPA, tipo di consultazione preferito e recapiti. Una richiesta di informazioni non è né un’adesione automatica né una garanzia di riduzione del premio.
> Richiedere una consulenza sui modelli
`),
  form: {
    id: 'richiesta-consulenza',
    heading: 'È indeciso tra standard, medico di famiglia, farmacia o telemedicina?',
    intro: [
      'Richieda una consulenza sul modello che corrisponde al Suo modo di curarsi.',
      'Non indichi alcuna informazione medica in questo modulo.',
    ],
    title: 'Richiedere una consulenza sui modelli',
    description: 'Scelga la Sua domanda e lasci un recapito. Il team COLOS potrà ricontattarLa.',
    topicLabel: 'La Sua domanda',
    topics: [
      'Scegliere un modello assicurativo',
      'Mantenere il mio medico di famiglia',
      'Capire le categorie 2027',
    ],
    postcode: true,
    submit: 'Inviare la mia richiesta',
    disclaimer: [
      'L’invio del modulo non modifica il Suo modello: fa fede solo la conferma dell’assicuratore.',
    ],
  },
  faq: {
    h2: 'Domande frequenti — modelli di assicurazione malattia',
    items: faq(`
### Le prestazioni di base cambiano secondo il modello?
Le prestazioni dell’assicurazione obbligatoria delle cure medico-sanitarie sono definite dalla legge. Le regole di accesso ai fornitori di prestazioni e gli obblighi di primo contatto possono tuttavia differire secondo il modello e il contratto scelto.
### Il modello HMO è sempre più conveniente?
Può ridurre il premio rispetto a un’opzione standard comparabile, ma il risultato dipende dall’assicuratore, dalla regione, dall’anno, dalla franchigia e dalle opzioni. Bisogna guardare le offerte effettive.
### Posso mantenere il mio medico di famiglia?
Dipende dal modello e dalla rete. Verifichi se il Suo medico è riconosciuto e quali sono le regole di cambiamento o di invio agli specialisti.
### Un modello Telmed permette sempre di consultare direttamente uno specialista?
Non necessariamente. Le condizioni di primo contatto e le eccezioni sono proprie del prodotto. Consulti le regole scritte prima di scegliere.
### Che cosa significano PRAXIS, PHARM, TEL_DIG e FLEX nel 2027?
Sono categorie utilizzate nello strumento di confronto ufficiale Priminfo per descrivere approcci di primo ricorso. Gli obblighi dettagliati restano determinati dal modello commerciale e dalle sue condizioni.
### I modelli con la farmacia sono adatti alle famiglie?
Possono esserlo se le condizioni, le farmacie partecipanti e le procedure per i bambini corrispondono alle esigenze dell’economia domestica. Occorre verificare questi elementi prima di scegliere.
### Si può mantenere la stessa franchigia con un altro modello?
Spesso sì, secondo le possibilità offerte dall’assicuratore. Confronti a parità di franchigia prima di attribuire qualsiasi differenza di premio al solo modello.
### Posso cambiare modello a metà anno?
Dipende dal tipo di cambiamento, dalle regole applicabili e dalle condizioni dell’assicuratore. Non dia per scontata una data di decorrenza senza conferma.
### Un modello alternativo è adatto in caso di cure regolari?
La risposta dipende dalle reti, dai professionisti coinvolti, dalle procedure e dai vincoli. È preferibile verificare il percorso di cura prima della sottoscrizione, senza inviare dettagli medici tramite un modulo.
### Dove trovare i premi ufficiali dei modelli?
Il sito Priminfo permette di confrontare i premi approvati corrispondenti ai profili, alle regioni e agli anni proposti. Non si fidi di un prezzo promozionale senza contesto.
`),
  },
  closing: section(`
## Scelga un percorso che potrà davvero seguire
Un buon modello di assicurazione malattia non è soltanto quello che presenta il prezzo mensile più basso. È quello di cui capisce le regole, i cui fornitori di prestazioni sono accessibili e che corrisponde alla Sua quotidianità. Confronti modello, franchigia e premio come tre parametri legati ma diversi e chieda un chiarimento quando le condizioni sono ambigue.
> Richiedere una consulenza a COLOS
~ Fonti: UFSP – scelta limitata dei fornitori di prestazioni; Priminfo – assicurazione di base e confronto dei premi. Informazioni verificate il 25 novembre 2026.
`),
  more: {
    h2: 'Per saperne di più',
    links: [
      ['Franchigia dell’assicurazione malattia', 'page:health-franchise'],
      ['Calcolatore dei premi 2027', 'page:calculator'],
      ['Assicurazione malattia in Svizzera (LAMal)', 'page:health'],
      ['Contattarci', 'page:contact'],
    ],
  },
}

export default body
