import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// AI TRANSLATION (it-CH) of DE-09 « Krankenkassenofferte ». Draft, like FR/EN (partialCluster).
const body: LandingBody = {
  h1: "Richiedere o far esaminare un’offerta di assicurazione malattia",
  intro: md("Cerca un’offerta o ne ha già ricevuta una? Indichi a COLOS se si tratta dell’assicurazione di base, di una complementare o di una domanda su una proposta precisa.\n> Discutere della mia offerta"),
  sections: [],
  form: {
    id: 'richiesta-offerta-assicurazione-malattia',
    heading: 'Richiedere a COLOS la Sua offerta di assicurazione malattia',
    intro: [],
    title: 'Quale assicurazione desidera verificare?',
    description:
      'Scelga la Sua richiesta e lasci i Suoi recapiti. COLOS può poi contattarLa personalmente.',
    topicLabel: 'La mia richiesta',
    topics: [
      'Assicurazione di base',
      'Assicurazione complementare',
      'Verificare un’offerta esistente',
      'Assicurazione di base e complementare',
      'Non sono ancora sicuro/a',
    ],
    postcode: false,
    submit: 'Inviare la mia richiesta',
    disclaimer: [
      'Inviando questo modulo autorizza COLOS a contattarLa in merito alla Sua richiesta. Nessuna assicurazione esistente viene disdetta, nessuna nuova assicurazione viene conclusa e non viene allestita alcuna offerta automatica.',
      'La preghiamo di non indicare qui diagnosi, documenti medici o altre informazioni sanitarie sensibili.',
    ],
  },
  faq: {
    h2: 'Domande frequenti sull’offerta di assicurazione malattia',
    items: faq("### Posso discutere di due offerte ricevute?\nSì. Indichi le differenze che desidera capire. Eviti di inserire una diagnosi o un numero d’assicurato nel modulo.\n### Che cosa succede dopo l’invio?\nCOLOS riceve la Sua richiesta e può contattarLa in merito all’offerta. Questo passo non modifica il Suo contratto attuale."),
  },
  after: sections("## Preparare una domanda su un’offerta\nPrecisi che cosa desidera chiarire, per esempio la scelta del medico, la franchigia o una garanzia complementare. Per questo primo contatto bastano i Suoi recapiti e la Sua domanda. Conservi i documenti per il colloquio."),
  closing: section(`
## Ha domande su un’offerta di assicurazione malattia?
Forse desidera soprattutto verificare il Suo premio mensile. Forse cerca un’assicurazione complementare o ha già un’offerta che vuole capire meglio.
Non deve ancora prendere alcuna decisione.
Descriva brevemente la Sua richiesta a COLOS. Sarà così possibile chiarire il sostegno adatto a Lei.
> Richiedere ora un’offerta di assicurazione malattia
~ Richiesta di contatto personale. Nessun calcolo automatico del premio, nessun risparmio garantito e nessuna conclusione di assicurazione.
`),
  more: {
    h2: 'Ulteriori informazioni',
    links: [
      ['Consulenza sull’assicurazione malattia in Svizzera', 'page:health'],
      ['Cambiare cassa malati', 'page:switch-health'],
      ['Tutte le prestazioni assicurative', 'page:services'],
      ['Contattare COLOS', 'page:contact'],
      ['Chi siamo', 'page:about'],
      ['Note legali', 'page:legal'],
    ],
  },
}

export default body
