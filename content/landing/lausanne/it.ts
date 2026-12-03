import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// AI TRANSLATION (it-CH) of FR-02 « courtier assurance lausanne » (general brokerage, all lines),
// 3 Dec 2026. Facts used: sales office Rue de Lausanne 75, 1020 Renens; head office
// Route du Simplon 51, 1902 Evionnaz; no office in the city of Lausanne. Owner sign-off pending.
const body: LandingBody = {
  h1: 'Broker assicurativo vicino a Losanna',
  intro: md(`
Abita a Losanna o nella regione e desidera fare il punto sulle Sue assicurazioni?
COLOS SA è un broker assicurativo che La accompagna dal suo ufficio vendite di Renens, nelle vicinanze di Losanna.
Assicurazione malattia, auto, economia domestica, responsabilità civile privata, previdenza, protezione giuridica, viaggio o animali: ci spieghi la Sua situazione e La aiutiamo a chiarire le Sue esigenze e i punti da confrontare.
Non è necessario conoscere i termini tecnici né aver scelto un assicuratore prima di contattarci.
> Richiedere una consulenza
~ La Sua richiesta viene trasmessa al team COLOS. L’invio del modulo non disdice né stipula alcuna assicurazione.
`),
  sections: [],
  form: {
    id: 'richiesta-consulenza',
    heading: 'Parliamo delle Sue assicurazioni, a Losanna e nella regione',
    intro: [
      'Desidera far esaminare un contratto esistente, assicurare un nuovo veicolo o una nuova abitazione o preparare un cambio di assicuratore?',
      'Scelga il tipo di assicurazione interessato e ci lasci i recapiti necessari per risponderLe.',
    ],
    title: 'Richiedere una consulenza assicurativa',
    description: 'Indichi la Sua richiesta e i Suoi recapiti. Non indichi diagnosi mediche in questo modulo.',
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: 'Inviare la mia richiesta',
    disclaimer: [
      'Le Sue informazioni sono utilizzate per trattare la Sua richiesta di contatto. Consulti la nostra informativa sulla protezione dei dati.',
    ],
  },
  after: sections(`
## Un broker per tutte le Sue assicurazioni
Le Sue assicurazioni sono spesso stipulate in momenti diversi, presso più compagnie, senza una visione d’insieme.
Un broker La aiuta a guardare questi contratti insieme: che cosa è coperto, che cosa si sovrappone e che cosa forse manca.
COLOS SA La consiglia in particolare per:
- l’[assicurazione malattia](page:health), di base (LAMal) e complementare, con il nostro [calcolatore dei premi](page:calculator);
- l’[assicurazione auto](page:car): responsabilità civile, casco parziale o totale;
- l’[assicurazione economia domestica](page:household) per i Suoi beni e la [responsabilità civile privata](page:liability) per i danni causati a terzi;
- l’[assicurazione vita e la previdenza](page:life), compreso il 3° pilastro;
- la [protezione giuridica](page:legal-protection), l’[assicurazione viaggio](page:travel) e l’[assicurazione per animali](page:pets).
Può presentarsi con una polizza attuale, un’offerta ricevuta o semplicemente una domanda.
> Far esaminare le mie assicurazioni

## Un ufficio a Renens, vicino a Losanna
COLOS SA ha la sede a Evionnaz, nel Cantone Vallese, e un ufficio vendite in Rue de Lausanne 75, 1020 Renens, nel Cantone di Vaud.
COLOS non ha un’agenzia nella città di Losanna: l’ufficio di Renens Le permette di rivolgere la Sua richiesta a un team presente nella regione.
Se desidera recarsi in ufficio, concordi prima le modalità di un appuntamento con il team.
> Contattare l’ufficio di Renens

## Le richieste che riceviamo più spesso
### Assicurazione malattia
Capire un nuovo premio, scegliere una franchigia o un modello assicurativo, preparare un cambio di cassa o assicurare un figlio.
I premi dell’assicurazione di base dipendono in particolare dal Comune di domicilio (regione di premio), dall’età, dalla franchigia e dal modello scelto. Il [calcolatore](page:calculator) li confronta per la Sua località.
Per un cambiamento al 1° gennaio, la disdetta dell’assicurazione di base deve giungere al Suo assicuratore al più tardi il 30 novembre. Le tappe sono descritte nella nostra guida [cambiare cassa malati](page:switch-health).
### Auto e mobilità
Nuovo veicolo, leasing, aumento del premio o indecisione tra casco parziale e totale.
La responsabilità civile per i veicoli a motore è obbligatoria in Svizzera; le coperture casco sono facoltative e dipendono dal valore del veicolo e dalla Sua situazione.
### Abitazione, trasloco e famiglia
Un trasloco nella regione, l’arrivo di un figlio o una nuova vita di coppia sono buoni momenti per rivedere l’assicurazione economia domestica, la responsabilità civile privata e la previdenza.
Se è appena arrivato in Svizzera, la nostra guida per i [nuovi arrivati](page:health-newcomers) riassume gli obblighi di assicurazione malattia.

## Come si svolge la Sua richiesta?
### 1. Descriva la Sua esigenza
Scelga il tipo di assicurazione, indichi i Suoi recapiti e, se lo desidera, una breve spiegazione. Bastano poche parole, per esempio «rivedere la mia assicurazione economia domestica dopo un trasloco».
### 2. La Sua richiesta arriva a COLOS
Dopo l’invio, la Sua richiesta viene trasmessa al team affinché possa contattarLa.
Questo modulo non genera né una polizza né un premio personalizzato.
### 3. Chiarisce i prossimi passi
Il colloquio permette di precisare le informazioni utili per esaminare le opzioni pertinenti.
Le condizioni definitive restano quelle dei documenti dell’assicuratore e la decisione spetta a Lei.
> Inviare ora la mia richiesta

## Informazioni aziendali verificabili
Quando chiede una consulenza affida informazioni personali: è normale voler sapere a chi si rivolge.
COLOS SA pubblica i propri recapiti professionali, la sede a Evionnaz, l’ufficio vendite a Renens e le informazioni legali.
Consulti le nostre [note legali](page:legal) e la nostra [informativa sulla protezione dei dati](page:privacy) prima di compilare il modulo.
Non promettiamo né risparmi garantiti né offerte immediate.
`),
  faq: {
    h2: 'Domande frequenti sulla nostra intermediazione assicurativa vicino a Losanna',
    items: faq(`
### Che cosa fa un broker assicurativo?
Un broker La aiuta a capire le Sue esigenze, a leggere i Suoi contratti e a confrontare soluzioni assicurative. La scelta finale della Sua assicurazione spetta a Lei.
### COLOS ha un’agenzia nella città di Losanna?
No. COLOS dispone di un ufficio vendite a Renens, Rue de Lausanne 75, 1020 Renens, vicino a Losanna, e della sede a Evionnaz.
Può inviare una richiesta da questa pagina, qualunque sia il Suo quartiere o Comune.
### Per quali assicurazioni posso contattarvi?
Assicurazione malattia (di base e complementare), auto, economia domestica, responsabilità civile privata, vita e previdenza, protezione giuridica, viaggio e animali.
### Il calcolatore dei premi riguarda tutte le assicurazioni?
No. Il calcolatore confronta i premi dell’assicurazione malattia di base pubblicati su Priminfo. Per le altre assicurazioni il modulo Le pone alcune brevi domande secondo il tipo di assicurazione scelto.
### Quanto costa una consulenza?
Le modalità di remunerazione e le eventuali spese devono essere chiarite prima di qualsiasi impegno.
Se questo punto è determinante per Lei, lo indichi direttamente nel modulo.
### Il modulo mi dà subito un’offerta?
No. Trasmette la Sua richiesta a COLOS per permettere un contatto e precisare le Sue esigenze.
### L’invio del modulo disdice il mio contratto attuale?
No. L’invio di una richiesta di contatto non disdice alcuna assicurazione e non ne stipula alcuna nuova.
### Quali informazioni devo preparare?
Per iniziare bastano il Suo nome, un recapito e l’oggetto della Sua richiesta.
Durante il colloquio può essere utile la Sua polizza attuale o l’offerta ricevuta. Non trasmetta dati medici nel modulo.
`),
  },
  closing: section(`
## Cerca un broker assicurativo vicino a Losanna?
Ci spieghi che cosa desidera capire o rivedere.
Con COLOS SA il primo passo è semplice: scelga il tipo di assicurazione, lasci i Suoi recapiti e invii il modulo.
> Richiedere una consulenza a COLOS
~ COLOS SA — Ufficio vendite: Rue de Lausanne 75, 1020 Renens. Sede: Route du Simplon 51, 1902 Evionnaz.
`),
  more: {
    h2: 'Per saperne di più',
    links: [
      ['Le nostre assicurazioni', 'page:services'],
      ['Assicurazione malattia in Svizzera', 'page:health'],
      ['Calcolatore dei premi', 'page:calculator'],
      ['Contattarci', 'page:contact'],
    ],
  },
}

export default body
