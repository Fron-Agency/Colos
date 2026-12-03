import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// AI TRANSLATION (it-CH) of FR-05 « devis assurance voyage », 3 Dec 2026. Owner sign-off pending.
const body: LandingBody = {
  h1: 'Preventivo di assicurazione viaggio: trovi la copertura adatta alla Sua partenza',
  intro: md(`
Il Suo viaggio è prenotato. I biglietti sono acquistati. Ha scelto il Suo albergo.
Ma se dovesse annullare all’ultimo momento? Se si ammalasse all’estero? O se un imprevisto La costringesse a rientrare prima?
Un’assicurazione viaggio può assumere determinate spese quando l’evento è coperto dal Suo contratto.
Prepara un viaggio dalla Svizzera? **Chieda un preventivo di assicurazione viaggio adatto alla Sua destinazione, al Suo soggiorno e alle garanzie desiderate.**
COLOS SA può accompagnarLa nell’esame delle soluzioni disponibili.
> Richiedere il mio preventivo viaggio
~ Una richiesta di contatto, senza obbligo di stipulare. Non viene generata alcuna tariffa automatica.
`),
  sections: sections(`
## Che viaggio sta preparando?
### Un fine settimana o una vacanza all’estero
Desidera soprattutto proteggere le Sue prenotazioni e disporre di un’assistenza in caso di imprevisto.
### Un viaggio costoso, prenotato con mesi di anticipo
Ha impegnato un budget importante per voli, alloggi o attività. La copertura delle spese di annullamento merita un’attenzione particolare.
### Più viaggi nell’anno
Parte regolarmente in vacanza o in trasferta. Un’assicurazione annuale può essere interessante, a condizione di verificarne i limiti.
### Un viaggio in famiglia
Desidera sapere se tutti i viaggiatori sono coperti, compresi i bambini, e quali condizioni si applicano.
### Un soggiorno fuori dall’Europa
Vuole verificare spese mediche, assistenza e rimpatrio, in particolare nei Paesi in cui le cure possono costare molto.
Qualunque sia la Sua situazione, cominci trasmettendoci la Sua richiesta.
`),
  form: {
    id: 'preventivo-viaggio',
    heading: 'Richieda il Suo preventivo di assicurazione viaggio',
    intro: [],
    title: 'Il Suo prossimo viaggio merita una copertura adeguata',
    description: 'Ci indichi che cosa desidera assicurare. COLOS potrà contattarLa per precisare la Sua esigenza.',
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: 'Inviare la mia richiesta di preventivo',
    disclaimer: [
      'Questo modulo trasmette la Sua richiesta a COLOS. Non conferma alcuna copertura e non costituisce un’offerta d’assicurazione immediata.',
      'Nel Suo messaggio può indicare la destinazione, le date previste o le garanzie cercate.',
    ],
  },
  after: sections(`
## Annullamento, assistenza, rimpatrio: quale protezione scegliere?
Queste garanzie non svolgono lo stesso ruolo.
| Garanzia | A che cosa serve? |
| Annullamento | Protegge determinate spese non rimborsabili se non può partire per un motivo assicurato |
| Interruzione | Può coprire determinate conseguenze finanziarie di un rientro anticipato |
| Assistenza | Prevede un aiuto e determinate prestazioni in caso di urgenza durante il viaggio |
| Spese mediche all’estero | Può completare la copertura esistente secondo la polizza |
| Rimpatrio | Può organizzare e finanziare un rientro necessario dal punto di vista medico |
| Bagagli | Può coprire determinati furti, perdite o danni, secondo le garanzie |
### L’assicurazione annullamento
Immagini di dover rinunciare a una vacanza già pagata a causa di una malattia improvvisa.
Se il motivo è coperto, l’assicurazione annullamento può intervenire per le spese che restano a Suo carico.
Cambiare semplicemente idea, invece, non è generalmente un motivo assicurato.
### L’assistenza durante il soggiorno
È all’estero e un evento imprevisto perturba il Suo viaggio.
Secondo il contratto, l’assistenza può in particolare aiutare a organizzare un rientro anticipato o determinate pratiche urgenti.
### I bagagli
Un’assicurazione viaggio non copre automaticamente tutti i bagagli persi o danneggiati.
Questa garanzia può essere facoltativa e soggetta a limiti per determinati oggetti.
**Il nostro consiglio:** verifichi dapprima che cosa è già assicurato, poi scelga le garanzie che rispondono al Suo viaggio.
> Verificare le garanzie di cui ho bisogno

## Viaggio singolo o assicurazione annuale: come scegliere?
Parte una sola volta quest’anno?
Un’assicurazione per un viaggio determinato può bastare, se le sue condizioni corrispondono alle Sue esigenze.
Viaggia spesso?
Un’assicurazione annuale può semplificare la copertura di più spostamenti.
Ma prima di scegliere verifichi tre dettagli:
### La durata massima di ogni soggiorno
Una polizza annuale può limitare il numero di giorni coperti per uno stesso viaggio.
### La zona geografica
Una copertura valida in Europa non è necessariamente adatta a un soggiorno negli Stati Uniti o in Asia.
### Le persone assicurate
Un contratto familiare non copre necessariamente tutte le persone che viaggiano con Lei.
La scelta dipende quindi dai Suoi spostamenti reali, non solo dal numero di viaggi.

## La Sua cassa malati basta all’estero?
Non sempre.
Nell’Unione europea, nell’AELS e nel Regno Unito, le persone assicurate nel sistema svizzero beneficiano di determinate prestazioni necessarie dal punto di vista medico secondo le regole applicabili.
Al di fuori di questi Paesi, l’assicurazione obbligatoria rimborsa determinate cure d’urgenza entro limiti legali.
Nei Paesi in cui le cure sono particolarmente costose, questa copertura può essere insufficiente.
### E il rimpatrio sanitario?
L’assicurazione malattia obbligatoria non copre generalmente il rimpatrio sanitario verso la Svizzera. Può essere necessaria un’assicurazione complementare o viaggio adeguata.
Prima di scegliere una nuova polizza, verifichi anche le prestazioni della Sua assicurazione complementare attuale.
Per capire meglio le coperture sanitarie, consulti la nostra pagina [assicurazione malattia in Svizzera](page:health).

## Cinque domande da verificare prima di firmare un’assicurazione viaggio
### 1. I motivi di annullamento sono indicati chiaramente?
Una malattia, un infortunio o un evento familiare grave può essere coperto a determinate condizioni.
Ma non tutti gli imprevisti danno diritto a un rimborso.
### 2. Quando inizia la garanzia?
Le garanzie di annullamento e di assistenza possono avere date di inizio diverse.
Un’assicurazione conclusa dopo il sopraggiungere di un problema non permette generalmente di coprire quel problema retroattivamente.
### 3. Quale importo può essere rimborsato?
Massimali, franchigie e spese non assicurate possono variare.
Per una vacanza costosa, verifichi che la somma assicurata corrisponda alle prenotazioni interessate.
### 4. L’assistenza funziona nel Paese visitato?
Controlli il territorio coperto, le eventuali esclusioni e le modalità di chiamata della centrale di assistenza.
### 5. Ha già determinate garanzie?
Una carta di credito, un’assicurazione malattia complementare o un altro contratto può già prevedere determinate prestazioni di viaggio.
Evitare doppioni inutili può essere importante quanto stipulare una nuova garanzia.

## Tre esempi per capire che cosa conta davvero
### Suo figlio si ammala prima della partenza
Deve annullare una vacanza in famiglia già pagata.
L’assicurazione annullamento può essere utile se la malattia costituisce un motivo assicurato e le condizioni del contratto sono adempiute.
Occorre in particolare verificare quali persone e quali prenotazioni sono coperte.
### È ricoverato in ospedale durante un viaggio negli Stati Uniti
Le spese mediche possono essere molto elevate.
Una copertura complementare adeguata può limitare il rischio di spese importanti non assunte dalla Sua assicurazione obbligatoria.
Verifichi anche le modalità di assistenza e di rimpatrio.
### La Sua valigia non arriva a destinazione
Deve acquistare gli effetti essenziali e desidera sapere quali spese possono essere rimborsate.
I diritti nei confronti della compagnia aerea e le garanzie di un’assicurazione bagagli sono due cose diverse.
Conservi i giustificativi e segnali rapidamente il problema al vettore.

## Quanto costa un’assicurazione viaggio in Svizzera?
La tariffa dipende principalmente dal tipo di protezione richiesto.
Un’assicurazione annullamento per un solo soggiorno non ha necessariamente lo stesso prezzo di un’assicurazione annuale con assistenza e garanzie supplementari.
Per preparare un’offerta possono essere utili diversi elementi:
- destinazione e durata del soggiorno
- numero di persone da assicurare
- costo delle prenotazioni
- viaggio singolo o viaggi regolari
- garanzie desiderate
- attività particolari, in particolare sportive
Occorre tenere conto anche di franchigie e massimali.
**Un’assicurazione più conveniente è interessante solo se protegge i rischi che contano per Lei.**
Può contattare COLOS per discutere delle soluzioni disponibili. L’allestimento di un’offerta dipenderà dalle informazioni necessarie e dai prodotti accessibili.
> Richiedere un’offerta per il mio viaggio

## Ha già un’assicurazione viaggio?
Una nuova polizza non è sempre necessaria.
Forse dispone già di un contratto annuale, di una protezione legata alla Sua carta di credito o di prestazioni di assistenza nella Sua assicurazione complementare.
Prima di pagare due volte per una protezione simile, verifichi le differenze di copertura.
Possono esserci in particolare differenze riguardo all’annullamento, al rimpatrio, ai membri della famiglia o agli importi assicurati.
Può anche consultare la nostra pagina generale [assicurazione viaggio](page:travel).
`),
  faq: {
    h2: 'Domande frequenti sui preventivi di assicurazione viaggio',
    items: faq(`
### Si può stipulare un’assicurazione viaggio dopo aver prenotato i biglietti?
Sì, alcuni prodotti possono essere stipulati dopo la prenotazione.
Sono però importanti le condizioni di inizio della copertura e gli eventi già noti. È preferibile verificare rapidamente le garanzie disponibili.
### Quale assicurazione viaggio scegliere per gli Stati Uniti?
Le spese mediche e ospedaliere possono esservi particolarmente elevate.
Verifichi la copertura medica all’estero, l’assistenza, il rimpatrio e i massimali d’indennizzo.
### L’assicurazione viaggio rimborsa un annullamento senza motivo?
La semplice decisione di non partire più non è generalmente coperta da un’assicurazione annullamento classica.
Solo gli eventi definiti nella polizza possono dare diritto alle prestazioni previste.
### Un’assicurazione viaggio annuale è sempre più conveniente?
No.
Può diventare interessante per chi effettua più spostamenti, ma dipende dalle tariffe, dalle garanzie e dalla durata dei viaggi.
### La mia carta di credito comprende già un’assicurazione viaggio?
Alcune carte includono un’assicurazione annullamento o altre prestazioni.
Queste garanzie possono dipendere da condizioni, come il pagamento di una parte del viaggio con la carta.
Verifichi i documenti della Sua banca prima di stipulare una protezione supplementare.
### Le spese di rimpatrio sono coperte dalla LAMal?
Il rimpatrio sanitario verso la Svizzera non è generalmente una prestazione dell’assicurazione malattia obbligatoria.
Un’assicurazione complementare o viaggio può prevedere questa protezione secondo le condizioni del contratto.
### L’assicurazione viaggio copre lo sci?
Alcune attività sportive possono essere coperte, altre soggette a esclusioni o condizioni particolari.
Non dia per scontato che tutte le pratiche dello sci siano coperte o escluse: verifichi il contratto e le attività previste.
### Che cosa succede se la compagnia aerea annulla il mio volo?
I diritti del passeggero e gli obblighi della compagnia aerea vanno esaminati per primi.
L’assicurazione viaggio può eventualmente intervenire per determinate spese supplementari assicurate, ma non sostituisce automaticamente gli obblighi del vettore.
### Un’assicurazione viaggio copre le malattie già note?
Antecedenti medici o malattie preesistenti possono essere oggetto di esclusioni o condizioni particolari.
È importante verificare le regole del prodotto. Non trasmetta informazioni mediche sensibili in un semplice modulo di contatto pubblico.
### Si può assicurare tutta la famiglia con un solo contratto?
Sì, alcune assicurazioni propongono formule familiari.
La definizione delle persone assicurate può però variare secondo i contratti, in particolare per i figli maggiorenni o le persone che vivono a un altro indirizzo.
### Si può acquistare un’assicurazione viaggio una volta all’estero?
Dipende dal fornitore.
Alcuni prodotti esigono la stipulazione prima della partenza o impongono restrizioni quando il viaggio è già iniziato.
Verifichi le condizioni prima di contare su una nuova assicurazione.
### Quanto tempo prima della partenza bisogna chiedere un’offerta?
È preferibile farlo non appena conosce i Suoi progetti e le prenotazioni che desidera proteggere.
Più attende, più rischia di trovarsi di fronte a un evento già noto o a condizioni di stipulazione particolari.
### Un’assicurazione viaggio è obbligatoria?
Non è generalmente obbligatoria per tutti i viaggi.
Determinate destinazioni o procedure di visto possono però esigere una copertura medica che risponda a criteri precisi.
Occorre verificare le esigenze applicabili alla Sua destinazione e alla Sua situazione.
### Riceverò un prezzo subito dopo aver compilato il modulo?
No.
Il modulo permette di contattare COLOS. Un’eventuale offerta personalizzata può richiedere informazioni supplementari.
### Posso chiedere un preventivo se sono già assicurato?
Sì, può contattare COLOS per discutere delle Sue esigenze e delle possibilità d’assicurazione.
Prima di sostituire un contratto esistente, verifichi le sue garanzie e le condizioni di disdetta.
`),
  },
  closing: section(`
## La Sua partenza si avvicina?
Non deve conoscere tutti i termini assicurativi per porre una domanda.
Ci dica dove va, che cosa desidera proteggere e se cerca una copertura per un solo viaggio o per tutto l’anno.
> Richiedere il mio preventivo di assicurazione viaggio
~ La Sua richiesta sarà trasmessa a COLOS SA. Con l’invio non viene concluso alcun contratto.
`),
  more: {
    h2: 'Ulteriori informazioni',
    links: [
      ['Assicurazione viaggio — COLOS', 'page:travel'],
      ['Assicurazione malattia', 'page:health'],
      ['Assicurazione protezione giuridica', 'page:legal-protection'],
      ['Contattarci', 'page:contact'],
      ['Note legali', 'page:legal'],
    ],
  },
}

export default body
