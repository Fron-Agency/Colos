import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "LPP Finder: cercare averi previdenziali dimenticati",
  intro: md("Identifichi l’istituto che potrebbe custodire vecchi averi e acceda alla procedura ufficiale."),
  sections: sections(`
## Quando cercare un avere del secondo pilastro
Dopo diversi cambi di lavoro, un’interruzione dell’attività o il trasferimento all’estero, può non ricordare dove sia stata versata una vecchia prestazione d’uscita. La ricerca serve a individuare l’istituto che potrebbe conservare l’avere. Per capire se un precedente impiego comportava contributi e quali prestazioni rientrano nel sistema, consulti la guida alla [previdenza professionale LPP](page:employer-pension).

Cominci dagli attestati previdenziali, dai conteggi d’uscita e dalle conferme di trasferimento. Annoti a parte i periodi di impiego approssimativi, gli ex datori di lavoro e gli eventuali cognomi precedenti. Confronti il documento di uscita con l’accredito presso l’istituto destinatario: il primo indica che un trasferimento era previsto o avviato, mentre il secondo aiuta a stabilire dove rivolgersi. Non occorre trovare ogni documento prima di iniziare.

| Situazione | Primo passo | Che cosa verificare |
| L’istituto è noto | Contattarlo mediante i recapiti ufficiali | Se l’avere è ancora presso di lui o è stato trasferito |
| L’istituto è sconosciuto | Presentare la ricerca all’Ufficio centrale | Quali istituti risultano dalle corrispondenze |
| Si agisce per un’altra persona | Consultare la sezione pertinente del formulario ufficiale | Procura o altri giustificativi richiesti per il caso |
| L’avere viene confermato | Chiedere all’istituto un conteggio aggiornato | Titolare, valore e possibilità di trasferimento o versamento |

Se conosce già la cassa, la fondazione di libero passaggio o l’assicuratore, usi il recapito ufficiale dell’istituto. Indichi il periodo di affiliazione e chieda se esiste un avere o se la prestazione è stata inviata altrove. Se l’istituto conferma una destinazione, registri la data del trasferimento e chieda al destinatario di verificarne l’accredito. Se i documenti non permettono di risalire a un istituto, passi alla ricerca ufficiale.

## Presentare la domanda gratuita all’Ufficio centrale
L’Ufficio centrale del secondo pilastro, presso il Fondo di garanzia LPP, offre una procedura di ricerca gratuita. Può usarla direttamente. Legga il [promemoria ufficiale](https://sfbvg.ch/fileadmin/user_upload/sfbvg/SF.5_ZS_Suche/SF-F5-MB-IT.pdf) e apra il [formulario ufficiale in italiano](https://sfbvg.ch/it/compiti/richiesta-riguardante-gli-averi-della-previdenza-professionale/formulario-online). Scelga se la ricerca riguarda lei o un caso particolare, come una procedura di divorzio, una terza persona o un decesso. Se agisce per conto di un’altra persona, segua le istruzioni relative alla procura. In caso di dubbio sugli allegati, usi il recapito indicato dall’Ufficio.

Compili i dati richiesti sul sito ufficiale. La compilazione online non inoltra la domanda automaticamente. Stampi il formulario, lo firmi e lo invii per posta o per e-mail secondo le indicazioni riportate. Conservi una copia della domanda e la data di invio. I giustificativi su un vecchio rapporto di lavoro o sull’assicurazione possono aiutare a chiarire un caso. Il formulario precisa quali copie allegare e indica di non spedire gli originali. Il numero AVS e gli altri dati identificativi vanno comunicati attraverso il canale indicato dall’autorità, senza inserirli nel modulo COLOS.

## Leggere la risposta e verificare il seguito
L’Ufficio centrale confronta le informazioni con le segnalazioni ricevute. Può indicare gli istituti cui rivolgersi quando trova possibili corrispondenze. Una risposta con uno o più nomi non accerta il diritto né indica il saldo. Contatti ciascun istituto tramite i suoi recapiti verificati e chieda quali controlli richiede per confermare l’identità, l’esistenza del diritto e l’importo attuale.

Se la ricerca non dà un risultato, riprenda i certificati e la cronologia per individuare eventuali nomi diversi o trasferimenti già effettuati. Chieda all’Ufficio se altre copie pertinenti potrebbero chiarire il caso. Diffidi di chi la contatta senza preavviso promettendo un importo certo o chiedendo credenziali bancarie. Prima di rispondere, verifichi il mittente attraverso un numero ufficiale scelto da lei.

Una volta confermato l’avere, consulti la guida al [libero passaggio LPP](page:vested-benefits) per distinguere trasferimento, conservazione e versamento nei casi consentiti. Se sta valutando come integrare il capitale nelle proprie risorse future, passi alla [pianificazione del pensionamento](page:retirement-planning). COLOS può aiutarla a mettere in ordine i passaggi e a preparare le domande. La consulenza non consente di accedere ai conti, inoltrare la ricerca a suo nome o prelevare il capitale.
`),
  form: {
    id: 'pension-assets-finder-advice',
    heading: "Porre una domanda sulla procedura",
    intro: [],
    title: "Porre una domanda sulla procedura",
    description: "Indichi la domanda generale. Non invii il numero AVS o documenti d’identità.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Posso fare la ricerca da solo?
Sì. Il Fondo di garanzia LPP pubblica le istruzioni e il modulo in italiano. La ricerca dell’Ufficio centrale è gratuita.

### È sufficiente compilare il formulario online?
Dopo la compilazione deve stamparlo, firmarlo e inviarlo come indicato. L’Ufficio centrale non lo riceve automaticamente.

### Che cosa ottengo in caso di corrispondenza?
Riceve i riferimenti dei possibili istituti interessati. Chieda a quelli indicati di verificare il suo diritto, l’importo ed eventuali trasferimenti precedenti.

### Che cosa faccio se conosco già l’istituto?
Lo contatti direttamente. Se l’avere è stato trasferito, chieda a quale istituto e in quale data per capire a chi rivolgersi.

### Posso cercare l’avere di una persona deceduta o di un familiare?
Il formulario prevede casi particolari. Verifichi quali dati e prove sono richiesti per la situazione, compresa la procura quando agisce per conto di una terza persona.

### Posso prelevare un avere ritrovato?
L’istituto competente deve confermare il diritto e verificare quali operazioni siano consentite. Una ricerca non avvia né un pagamento né un trasferimento.
`),
  },
  closing: section("## Porre una domanda sulla procedura\nIndichi la domanda generale. Non invii il numero AVS o documenti d’identità."),
  more: {
    h2: "Approfondimenti",
    links: [["Trasferire un avere di libero passaggio", 'page:vested-benefits']],
  },
}

export default body
