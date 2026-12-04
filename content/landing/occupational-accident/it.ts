import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione infortuni LAINF per i datori di lavoro",
  intro: md("La copertura LAINF va chiarita quando si assume personale. Identifichi le persone da assicurare, il loro orario presso l’azienda e l’assicuratore competente."),
  sections: sections(`
## Distinguere gli infortuni professionali e non professionali
I dipendenti occupati in Svizzera sono assicurati contro gli infortuni e le malattie professionali. Da otto ore settimanali presso lo stesso datore di lavoro, la copertura comprende anche gli infortuni non professionali. Sotto questa soglia, gli infortuni sul tragitto diretto casa-lavoro sono in genere considerati professionali. Le ore presso datori di lavoro diversi non si sommano per questo limite.

## Confrontare due orari di lavoro
Una persona lavora sei ore alla settimana presso la Sua azienda, un’altra dieci. Entrambe devono essere assicurate contro gli infortuni professionali. Per la seconda, la copertura presso la Sua azienda comprende anche gli infortuni non professionali. Per orari irregolari chieda all’assicuratore di confermare la modalità di calcolo.

## Individuare l’assicuratore e preparare le informazioni
Verifichi se l’attività è di competenza della Suva o di un altro assicuratore autorizzato. Prepari attività, sedi di lavoro, data di assunzione, numero di dipendenti e ore settimanali previste. Per personale distaccato o casi particolari chieda conferma all’assicuratore. Non invii qui documenti medici o dati salariali nominativi.

## Seguire i cambiamenti dopo l’assunzione
Definisca chi aggiorna orari e massa salariale, chi denuncia gli infortuni e chi informa i dipendenti sulle variazioni. Chieda una conferma scritta che distingua l’assicurazione obbligatoria dalle eventuali prestazioni complementari.

[UFSP – assicurazione obbligatoria contro gli infortuni (in francese)](https://www.bag.admin.ch/fr/assurance-accidents-qui-est-assure-a-titre-obligatoire)
`),
  form: {
    id: 'employer-accident-advice',
    product: 'laa',
    heading: "Richiedere una consulenza LAINF per l’azienda",
    intro: [],
    title: "Richiedere una consulenza LAINF per l’azienda",
    description: "Indichi l’attività e la data di assunzione prevista.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.", "[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Le otto ore devono essere presso lo stesso datore di lavoro?
Sì. La soglia per gli infortuni non professionali si verifica presso lo stesso datore.

### Un’azienda può sempre scegliere l’assicuratore?
Dipende anche dall’attività. Verifichi se la Suva è competente.

### La richiesta attiva una copertura?
No. Chieda all’assicuratore di confermare la decorrenza e le persone assicurate.
`),
  },
  closing: section("## Richiedere una consulenza LAINF per l’azienda\nIndichi l’attività e la data di assunzione prevista."),
  more: {
    h2: "Approfondimenti",
    links: [["Tutte le assicurazioni", 'page:services']],
  },
}

export default body
