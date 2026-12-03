import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// AI TRANSLATION (it-CH) of the COLOS 5-page package, Article FR 3/5 « Franchise » (3 Dec 2026).
// The worked example uses the same fictitious premiums as the FR source (labelled as such);
// its arithmetic is checked in docs/health-landing-pages-2026-11-25.md. Owner sign-off pending.
const body: LandingBody = {
  h1: 'Franchigia dell’assicurazione malattia in Svizzera: scegliere tra CHF 300 e CHF 2’500',
  intro: md(`
Guarda il Suo nuovo premio di assicurazione malattia e nota una differenza importante tra la franchigia di CHF 300 e quella di CHF 2’500. La seconda opzione presenta generalmente un premio mensile più basso.
Questo risparmio apparente non basta però per decidere. Questa pagina spiega come confrontare il costo annuo totale, con un esempio numerico e le regole ufficiali.
`),
  sections: sections(`
## La franchigia più alta non è automaticamente la scelta migliore
Per decidere occorre tenere conto anche della partecipazione alle spese mediche, del modello assicurativo e della capacità di pagare spese impreviste. Una franchigia elevata può essere adatta in alcune situazioni, ma costosa in altre.
In Svizzera la franchigia è l’importo annuo dei costi sanitari coperti che Lei assume per primo nell’assicurazione obbligatoria delle cure medico-sanitarie (LAMal). Per gli adulti la franchigia ordinaria è di **CHF 300**. Le franchigie opzionali sono CHF 500, CHF 1’000, CHF 1’500, CHF 2’000 e **CHF 2’500**. Non tutti gli assicuratori sono tenuti a proporre tutte le opzioni.
Le regole per i bambini sono diverse: la franchigia ordinaria è di CHF 0 e le franchigie opzionali arrivano fino a CHF 600. Questi importi e le relative condizioni sono spiegati dall’[UFSP – franchigie opzionali](https://www.bag.admin.ch/it/assicurazione-malattie-franchigie-opzionali).
Questa pagina La aiuta a capire la differenza tra il premio e le Sue possibili spese. Non sostituisce il [calcolatore dei premi](page:calculator), che cerca offerte in base al Suo domicilio e al Suo profilo. Qui l’intento è un altro: prendere una decisione consapevole sul livello di franchigia, anche se preferisce mantenere la stessa cassa malati.

## Come funzionano franchigia, aliquota percentuale e premio?
Occorre distinguere tre elementi. Anzitutto il **premio** è la somma dovuta regolarmente all’assicuratore per la copertura, anche se durante l’anno non consulta alcun medico. Poi la **franchigia** è la Sua prima partecipazione annua alle spese per le cure coperte. Infine, un’**aliquota percentuale** è generalmente dovuta sui costi coperti dopo l’esaurimento della franchigia. Per gli adulti questa aliquota è di principio del 10 %, con un massimo di CHF 700 per anno civile, fatte salve le eccezioni applicabili.
Questi elementi sono legati, ma non vanno confusi. Il premio esiste indipendentemente dalle consultazioni. La franchigia e l’aliquota percentuale riguardano la partecipazione ai costi delle cure coperte, fatte salve regole particolari. Alcune prestazioni possono seguire regole diverse. Un eventuale contributo alle spese di degenza ospedaliera è un tema distinto che, a seconda del profilo, può incidere sul costo totale. Fonte: [UFSP – partecipazione ai costi](https://www.bag.admin.ch/it/assicurazione-malattie-partecipazione-ai-costi-per-assicurati-domiciliati-in-svizzera).
Il buon confronto non consiste quindi nel sottrarre due premi mensili e annunciare un «risparmio garantito». Occorre considerare il costo annuo totale in diversi scenari di salute, con lo stesso anno, la stessa cassa oppure offerte realmente comparabili e la stessa regione. Se oltre alla franchigia cambia anche il modello, bisogna analizzare separatamente gli obblighi di primo contatto e le reti di cura.

## Esempio didattico: due franchigie, le stesse cure
Immaginiamo due polizze fittizie per un adulto. Nel primo scenario il premio annuo sarebbe di CHF 6’000 con una franchigia di CHF 300. Nel secondo sarebbe di CHF 4’800 con una franchigia di CHF 2’500.
! Questi due premi sono inventati per illustrare il calcolo: non sono offerte di COLOS né di un assicuratore, né premi approvati per il Suo domicilio.
Supponiamo poi CHF 4’000 di costi per cure interamente coperte, soggette alle regole ordinarie di franchigia e di aliquota percentuale nello stesso anno.
| Esempio fittizio (adulto, CHF 4’000 di cure coperte) | Franchigia CHF 300 | Franchigia CHF 2’500 |
| Premio annuo fittizio | CHF 6’000 | CHF 4’800 |
| Franchigia pagata | CHF 300 | CHF 2’500 |
| Aliquota percentuale (10 % del saldo) | CHF 370 | CHF 150 |
| Partecipazione ai costi | CHF 670 | CHF 2’650 |
| Costo annuo totale | CHF 6’670 | CHF 7’450 |
Con la franchigia di CHF 300 Lei paga prima CHF 300, poi il 10 % dei restanti CHF 3’700, ossia CHF 370; la Sua partecipazione è quindi di CHF 670, escluse eventuali spese particolari. Con la franchigia di CHF 2’500 paga CHF 2’500, poi il 10 % dei restanti CHF 1’500, ossia CHF 150; la Sua partecipazione è di CHF 2’650.
In questo esempio preciso, la franchigia di CHF 300 porta quindi al costo totale inferiore, nonostante il premio più alto. Se i costi medici coperti fossero nulli, sarebbe invece meno caro lo scenario con il premio più basso. Il risultato varia in base alla differenza reale di premio, all’utilizzo delle cure, ai parametri del contratto e ai costi non coperti.
Questo esempio non è un simulatore certificato: serve a mostrare perché una tariffa mensile isolata può dare un’impressione falsa. Per calcolare una situazione reale, utilizzi i premi ufficiali dell’anno e della regione interessati, poi le regole esatte di partecipazione. Priminfo offre anche un [calcolatore ufficiale della franchigia](https://www.priminfo.admin.ch/it/sparen/franchisenrechner).

## Quando conviene esaminare una franchigia di CHF 300?
Una franchigia bassa può essere pertinente quando prevede spese mediche coperte regolari, consultazioni frequenti o un trattamento ricorrente. Può anche semplificare il budget di una persona che preferisce costi più prevedibili e dispone di un margine finanziario limitato per assorbire una forte spesa imprevista. Ciò non significa che CHF 300 sia automaticamente l’opzione migliore in tutti questi casi: solo un confronto tra premi e spese possibili permette di giudicare.
La pianificazione dei costi non deve trasformarsi in una raccolta di dati medici. Può discutere del Suo livello di spese annuo in modo approssimativo senza indicare diagnosi in un modulo di contatto. Per un primo scambio con COLOS bastano il Suo NPA, l’anno di copertura, la Sua franchigia attuale e un’indicazione generale della Sua esigenza.
Un altro punto merita attenzione: se cambia solo la franchigia e non l’assicuratore, la procedura è diversa da una disdetta completa. Per un cambio di cassa utilizzi la nostra guida [cambiare cassa malati](page:switch-health), che tratta separatamente le date di ricezione della disdetta e le fasi contrattuali.

## Quando una franchigia di CHF 2’500 può essere interessante?
Una franchigia alta può essere adatta a una persona che desidera ridurre il premio regolare e che può pagare senza difficoltà una partecipazione annua nettamente più elevata se le cure diventano necessarie. Il risparmio sul premio non equivale a una riduzione certa del costo totale. Il livello di riserva disponibile è quindi un criterio essenziale. È meglio prevedere esplicitamente le spese possibili invece di presumere che non si avrà mai bisogno di cure.
Una scelta basata unicamente sulle spese dell’anno precedente resta fragile: lo stato di salute e le esigenze possono cambiare. Un infortunio o una malattia inattesi modificano l’importo delle spese. La franchigia non cambia le prestazioni legali dell’assicurazione di base, ma modifica la quota di costi che l’assicurato assume per prima. La scelta va fatta sulla base di scenari ragionevoli, non di una promessa di rendimento.
La riduzione di premio concessa per una franchigia opzionale è limitata dalla normativa; non permette di dedurre in anticipo il Suo risparmio reale. Il calcolo deve tenere conto del premio esatto della cassa e del modello scelti. Diffidi delle tabelle che indicano un risparmio «fino a CHF X» senza profilo, anno e metodo verificabili.

## Franchigia e modello assicurativo: due decisioni distinte
Un assicuratore può proporre lo stesso livello di franchigia in più modelli, per esempio con libera scelta del fornitore di prestazioni o con un primo punto di contatto stabilito. Un premio più basso può derivare dal modello, dalla franchigia o da entrambi. Per capire una differenza di costo, confronti una variabile alla volta.
Se è legato a uno studio medico preciso, verifichi le condizioni del modello prima di privilegiare un premio più basso. I modelli del medico di famiglia, della telemedicina, del centro medico o altre forme possono prevedere regole particolari. Lo scopo non è classificare un modello come migliore in assoluto, ma sapere se i suoi vincoli corrispondono al Suo modo di curarsi.
Questa pagina si concentra sulla franchigia. Le differenze tra i modelli sono spiegate nella nostra guida ai [modelli di assicurazione malattia](page:health-models), i principi generali nella nostra pagina [assicurazione malattia in Svizzera](page:health) e i premi della Sua regione nel [calcolatore](page:calculator).

## Si può cambiare franchigia ogni anno?
Le regole dipendono dalla direzione del cambiamento. Per passare a una franchigia **più bassa** (o alla franchigia ordinaria) al 1° gennaio, deve informarne la Sua cassa **per iscritto al più tardi l’ultimo giorno lavorativo di novembre**; questo cambiamento è possibile indipendentemente dal Suo stato di salute. Una franchigia **più elevata** può essere scelta per l’inizio di un anno civile; si raccomanda di avvisarne la cassa per iscritto **al più tardi a metà dicembre**. Fonte: [FAQ ufficiali di Priminfo](https://www.priminfo.admin.ch/it/faq).
Il passaggio a una franchigia più elevata è possibile solo all’inizio di un anno civile, anche se cambia assicuratore nel corso dell’anno. Il calendario di un adeguamento della franchigia non è quello di un cambio di cassa: verifichi ogni anno i termini nei documenti del Suo assicuratore.
Se prevede di modificare la Sua franchigia, chieda una conferma scritta dell’importo e della data di decorrenza. Se la Sua situazione cambia, verifichi se anche il modello assicurativo e la copertura infortuni sono adeguati. Un cambiamento richiesto per e-mail o tramite modulo non è effettivo finché non sono soddisfatte le condizioni e date le conferme necessarie.

## Ridurre i premi senza sbagliare il calcolo
La franchigia è una pista tra le altre per esaminare il premio. Può anche essere pertinente rivedere il modello assicurativo, la copertura infortuni quando le condizioni legali lo permettono e i premi ufficiali proposti nella Sua regione. Ogni cambiamento va analizzato separatamente. Un semplice confronto tra due cifre mostrate in un grafico commerciale non basta.
Inizi con i dati dell’anno corretto su [Priminfo](https://www.priminfo.admin.ch/it). Gli esempi di questa pagina sono fittizi e indicati come tali; nessun importo qui riportato costituisce un’offerta. Nessun risparmio preciso può essere promesso senza un confronto verificabile per la persona interessata.
Se pensa di cambiare cassa per ottenere un premio diverso, passi alla guida [cambiare cassa malati](page:switch-health). Se desidera solo capire come la franchigia influisce sul Suo budget, resti su questa pagina e prepari le informazioni utili per un colloquio.

## Le quattro domande da preparare prima di chiedere una consulenza
Primo: qual è il Suo Cantone e il Suo NPA? Secondo: quale franchigia ha attualmente e quale modello utilizza? Terzo: qual è il premio annuo corrispondente alla Sua polizza e all’anno esaminato? Quarto: preferisce una spesa mensile più bassa con un maggiore rischio di spese variabili o un budget più stabile?
Può preparare stime generali delle spese mediche coperte senza trasmettere dettagli sulla salute. L’obiettivo è confrontare scenari realistici e verificare poi le condizioni particolari del contratto. Un colloquio con COLOS può chiarire le differenze, ma non garantisce né un risparmio né l’affiliazione a una nuova cassa.
> Richiedere una consulenza sulla mia franchigia
`),
  form: {
    id: 'richiesta-consulenza',
    heading: 'È indeciso tra CHF 300 e CHF 2’500?',
    intro: [
      'Richieda una consulenza sulla Sua franchigia o utilizzi prima il calcolatore dei premi.',
      'Il calcolatore riprende i premi pubblicati su Priminfo; gli importi restano indicativi.',
    ],
    title: 'Richiedere una consulenza sulla mia franchigia',
    description: 'Scelga la Sua richiesta e lasci un recapito. Non è necessario alcun dettaglio medico.',
    topicLabel: 'La Sua domanda',
    topics: [
      'Scegliere la mia franchigia per l’anno prossimo',
      'Confrontare CHF 300 e CHF 2’500',
      'Franchigia e modello assicurativo',
    ],
    postcode: true,
    submit: 'Inviare la mia richiesta',
    disclaimer: [
      'L’invio del modulo non modifica la Sua franchigia: fa fede solo la conferma dell’assicuratore.',
    ],
  },
  faq: {
    h2: 'Domande frequenti — franchigia dell’assicurazione malattia',
    items: faq(`
### Qual è la franchigia ordinaria di un adulto in Svizzera?
CHF 300 per anno civile nell’assicurazione di base. Esistono franchigie opzionali di CHF 500, 1’000, 1’500, 2’000 e 2’500, secondo le offerte dell’assicuratore.
### Una franchigia di CHF 2’500 riduce sempre il costo totale?
No. Può ridurre il premio, ma aumenta le spese che Lei assume prima della partecipazione dell’assicuratore. Il risultato dipende dalle cure e dalla differenza di premio.
### Che cosa significa «aliquota percentuale»?
È generalmente il 10 % di determinate spese per cure coperte oltre la franchigia, entro i limiti fissati dalla legge. Per gli adulti il suo massimo annuo ordinario è di CHF 700.
### Devo pagare la franchigia anche se non consulto alcun medico?
No. Il premio resta dovuto, ma la franchigia corrisponde alla Sua partecipazione a spese per cure coperte; senza tali spese non c’è franchigia da pagare per queste cure.
### Posso cambiare franchigia senza cambiare cassa?
Sì. Per una franchigia più bassa al 1° gennaio, informi la Sua cassa per iscritto al più tardi l’ultimo giorno lavorativo di novembre. Una franchigia più elevata può essere scelta per l’inizio dell’anno; avvisi la cassa per iscritto al più tardi a metà dicembre. Conservi la conferma scritta.
### Anche i bambini scelgono tra CHF 300 e CHF 2’500?
No. Le franchigie per i bambini seguono altri importi: CHF 0 ordinaria e opzioni fino a CHF 600. La nostra guida sull’assicurazione malattia per neonati spiega le particolarità dei neonati.
### Una franchigia più elevata modifica le prestazioni obbligatorie?
No, le prestazioni legali dell’assicurazione di base restano definite dalla LAMal. La franchigia modifica la Sua partecipazione iniziale ai costi, mentre il modello può modificare il percorso di cura.
### Come sapere se le cifre presentate sono attuali?
Verifichi l’anno, il domicilio, la categoria d’età, la copertura infortuni, la franchigia, il modello e la fonte ufficiale. Consulti Priminfo.
### Posso scegliere CHF 2’500 se sono seguito da un medico?
Nella LAMal il livello di franchigia non è vietato a causa di un controllo medico, ma il suo interesse finanziario dipende dalle spese previste e dalla Sua capacità di sostenere i costi.
### COLOS propone automaticamente la franchigia più conveniente?
No. Una richiesta di consulenza permette di esaminare diversi parametri e scenari, senza garanzia di risparmio né sottoscrizione automatica.
`),
  },
  closing: section(`
## Confrontare il costo totale, non solo il premio
Una franchigia si sceglie tenendo presenti il premio annuo, la partecipazione ai costi e il Suo margine finanziario. Utilizzi i premi ufficiali della Sua regione e, se lo desidera, discuta i Suoi scenari con COLOS.
> Richiedere una consulenza a COLOS
~ Fonti: UFSP – franchigie opzionali e partecipazione ai costi; Priminfo – calcolatore della franchigia. Informazioni verificate il 25 novembre 2026.
`),
  more: {
    h2: 'Per saperne di più',
    links: [
      ['Calcolatore dei premi 2027', 'page:calculator'],
      ['Modelli di assicurazione malattia', 'page:health-models'],
      ['Assicurazione malattia in Svizzera (LAMal)', 'page:health'],
      ['Contattarci', 'page:contact'],
    ],
  },
}

export default body
