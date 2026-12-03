import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// AI TRANSLATION (it-CH) of FR-04 « devis assurance auto ». Draft, like DE/EN (partialCluster).
// Quote-request intent; the general page stays /it/assicurazione-auto.
const body: LandingBody = {
  h1: "Richiedere un preventivo di assicurazione auto",
  intro: md("Indichi a COLOS il veicolo da assicurare e la copertura desiderata. Può anche richiedere un’offerta per un’auto che intende acquistare.\n> Richiedere il mio preventivo auto"),
  sections: [],
  form: {
    id: 'preventivo-auto',
    heading: 'Richieda il Suo preventivo di assicurazione auto',
    intro: [],
    title: 'La Sua richiesta di assicurazione auto',
    description:
      'Ci indichi alcune informazioni sul Suo veicolo e sulla copertura cercata. Il team COLOS potrà contattarLa per precisare la Sua richiesta.',
    topicLabel: 'Tipo di richiesta',
    topics: [
      'Assicurare una nuova auto',
      'Confrontare la mia assicurazione attuale',
      'Cambiare assicurazione auto',
      'Verificare un’offerta esistente',
      'Altra domanda',
    ],
    postcode: true,
    submit: 'Inviare la mia richiesta di assicurazione auto',
    disclaimer: [
      'Nel messaggio può indicare la marca e il modello del veicolo e la copertura cercata (responsabilità civile, casco parziale, casco totale o non lo so ancora).',
      'L’invio del modulo costituisce una richiesta di contatto. Non genera automaticamente un preventivo personalizzato, non garantisce un premio e non conclude alcun contratto.',
      'Eviti di trasmettere documenti personali sensibili in occasione di questo primo contatto.',
    ],
  },
  after: sections("## Preparare la Sua richiesta\nLa marca, il modello, l’anno della prima messa in circolazione e un eventuale leasing aiutano il consulente a capire la Sua richiesta. Se esita tra più coperture, precisi che cosa desidera proteggere."),
  faq: {
    h2: 'Domande frequenti sui preventivi di assicurazione auto in Svizzera',
    items: faq("### Devo conoscere la franchigia desiderata?\nPuò lasciare aperto questo punto. Indichi che desidera discutere della franchigia con il consulente.\n### Che cosa fare se ho già un’offerta?\nPrecisi i punti da confrontare, per esempio la franchigia o i danni al veicolo. Conservi i documenti per il colloquio con il consulente."),
  },
  closing: section(`
## La Sua auto merita una copertura adatta alle Sue esigenze
Ha appena acquistato un veicolo, desidera esaminare il Suo premio attuale o cerca un’altra assicurazione auto?
Inizi con una semplice richiesta. Ci spieghi la Sua situazione e le garanzie che Le interessano. COLOS SA potrà contattarLa per precisare i prossimi passi.
> Richiedere il mio preventivo di assicurazione auto
~ Richiesta di contatto senza impegno di sottoscrizione. Nessuna tariffa automatica né risparmio garantito.
`),
  more: {
    h2: 'Informazioni complementari',
    links: [
      ['Assicurazione auto', 'page:car'],
      ['Tutte le nostre assicurazioni', 'page:services'],
      ['Contattarci', 'page:contact'],
      ['Protezione dei dati', 'page:privacy'],
    ],
  },
}

export default body
