import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Benvenuti in Svizzera: assicurazioni per il trasferimento",
  intro: md("Organizzi le assicurazioni per alloggio, veicolo, salute e infortuni al suo arrivo."),
  sections: sections(`
## Registri in un calendario arrivo, lavoro e consegna delle chiavi
Nel trasferimento in Svizzera più decisioni assicurative possono coincidere. Annoti quando prende domicilio, comincia il lavoro, riceve le chiavi e intende usare un veicolo. Chieda conferma scritta delle date di copertura. Per esempio, l’assicurazione del datore di lavoro potrebbe iniziare dopo l’arrivo. Una polizza estera può prevedere limiti territoriali o di domicilio. Chieda alla compagnia quando termina la protezione e conservi tutte le conferme insieme.

Si informi subito presso il nuovo Comune sull’annuncio di arrivo. Secondo il caso può valere un termine di 14 giorni; requisiti e documenti dipendono dalla situazione. Verifichi l’iter con il Comune o l’autorità della migrazione, soprattutto se inizia a lavorare o si trasferisce con familiari. Custodisca la conferma di domicilio e il contratto d’affitto. [ch.ch – trasloco in Svizzera](https://www.ch.ch/it/stranieri-in-svizzera/vivere-in-svizzera/traslocare-in-svizzera/) · [ch.ch – lavorare in Svizzera](https://www.ch.ch/it/stranieri-in-svizzera/lavorare-in-svizzera/)

| Quando | Che cosa verificare |
| Prima o al momento dell’arrivo | Annuncio al Comune, data del domicilio e fine delle polizze estere |
| Nei primi giorni di lavoro | Assicuratore infortuni del datore di lavoro, decorrenza e copertura nel tempo libero |
| Alla consegna delle chiavi | Richieste del locatore, inventario dei beni e responsabilità per danni |
| Prima di guidare | Dichiarazione doganale in caso d’importazione, immatricolazione e responsabilità civile valida |
| Dopo l’acquisizione del domicilio | Termine per la cassa malati e affiliazione di ciascun familiare |

## Verifichi separatamente cassa malati e infortuni
Chi prende domicilio in Svizzera deve in genere affiliarsi all’assicurazione malattie obbligatoria entro tre mesi. La posizione è individuale anche per i familiari. Con un’affiliazione tempestiva la copertura e i premi decorrono dall’inizio dell’obbligo. Un ritardo può lasciare un periodo scoperto e comportare un supplemento. Lavoro transfrontaliero, distacco e altre situazioni possono seguire regole diverse. Chieda al Cantone competente come valutare un’eventuale esenzione, senza presumere che la polizza estera basti. Per scegliere il modello e presentare la domanda, consulti la [guida alla cassa malati per nuovi arrivati](page:health-newcomers). [UFSP – obbligo d’assicurazione](https://www.bag.admin.ch/it/assicurazione-malattie-obbligo-dassicurazione-per-assicurati-domiciliati-in-svizzera)

I salariati in Svizzera sono in genere assicurati d’obbligo contro gli infortuni e le malattie professionali. Almeno otto ore settimanali presso lo stesso datore di lavoro danno diritto anche alla copertura obbligatoria degli infortuni non professionali. Chieda quale copertura si applica e da quale data. Verifichi separatamente gli altri familiari. In assenza di una copertura infortuni legale equivalente, controlli l’inclusione degli infortuni nell’assicurazione di base. Chieda alla cassa malati a quali condizioni e da quando si può sospendere questa componente. [UFSP – assicurazione obbligatoria contro gli infortuni](https://www.bag.admin.ch/it/assicurazione-infortuni-chi-e-soggetto-allobbligo-di-assicurazione)

Chieda all’ufficio del personale se è affiliato alla [previdenza professionale](page:employer-pension), quale salario figura sul certificato e da quando vale l’affiliazione. Il controllo è utile quando cambia il grado d’occupazione o ci sono più datori di lavoro. Conservi il certificato e la conferma sugli infortuni per verificare separatamente le prestazioni.

## Prepari l’affitto e protegga i beni che porta
Alla consegna delle chiavi conservi il verbale firmato e le foto dei difetti già presenti. Chieda se il locatore vuole una prova della responsabilità civile o una forma specifica di garanzia dell’affitto. Deposito e garanzia servono a garantire gli obblighi verso il locatore. Confronti conto bloccato e [garanzia d’affitto](page:rental-guarantee) se il locatore accetta entrambe le soluzioni. L’[assicurazione mobilia domestica](page:household) riguarda i suoi beni per gli eventi previsti, mentre la [responsabilità civile privata](page:liability) riguarda le pretese per danni a terzi. Verifichi le richieste del contratto d’affitto e le condizioni applicate ai danni ai locali presi in locazione.

Per esempio, una famiglia riceve le chiavi una settimana prima dell’arrivo dei mobili. Può documentare subito i difetti e chiedere da quando sono assicurati i beni, anche durante il trasporto o un deposito temporaneo. Un danno al pavimento del locatore e un danno ai mobili della famiglia richiedono verifiche distinte. Si faccia confermare le date e gli eventi coperti e tenga aggiornato l’inventario.

## Controlli la posizione del veicolo prima di usarlo
Se porta un’auto dall’estero, chieda alla dogana come dichiararla all’importazione e all’ufficio cantonale della circolazione come immatricolarla, quali documenti produrre e quali termini valgono. Verifichi se la polizza estera è ancora valida per l’uso previsto. Per l’immatricolazione svizzera occorre la responsabilità civile auto. La [guida all’assicurazione auto](page:car) distingue questa copertura obbligatoria dalla protezione facoltativa per i danni al proprio veicolo. [UDSC – importazione di veicoli (inglese)](https://www.bazg.admin.ch/en/vehicle-import-switzerland-customs-taxes)

## Prepari un colloquio mirato
Indichi a COLOS il Cantone, la data indicativa di arrivo, il tipo di alloggio, la situazione lavorativa e l’eventuale veicolo. Precisi quali coperture ha già e quale scadenza viene prima. Tenga a portata le date di fine delle polizze o un riepilogo. Nel primo modulo eviti documenti d’identità, dati bancari e informazioni mediche. Il colloquio aiuta a mettere in ordine le decisioni assicurative e a confrontare le soluzioni pertinenti. Comune, Cantone, dogana e assicuratori confermano i requisiti di loro competenza.
`),
  form: {
    id: 'welcome-switzerland-advice',
    heading: "Preparare le mie assicurazioni al trasferimento",
    intro: [],
    title: "Preparare le mie assicurazioni al trasferimento",
    description: "Indichi il Cantone, il periodo di arrivo e le assicurazioni da preparare. Non invii documenti d’identità.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Posso chiedere qui il permesso di soggiorno?
Si rivolga al Comune o all’autorità della migrazione. COLOS può aiutarla a collegare le date del trasloco alle decisioni assicurative.
### Ogni familiare deve avere la cassa malati?
L’obbligo è individuale. Verifichi l’affiliazione di ciascuno e un’eventuale esenzione con il Cantone competente.
### Posso togliere l’infortunio dalla cassa malati appena trovo lavoro?
Faccia confermare sia la copertura professionale sia quella non professionale, quindi chieda alla cassa malati quando può sospendere la componente infortuni.
### La mobilia domestica copre i danni all’appartamento?
Verifichi a chi appartiene il bene e la causa del danno. La responsabilità del locatario e la protezione dei propri beni sono due questioni distinte.
### Posso guidare con targhe estere dopo il trasloco?
Chieda alla dogana e all’ufficio della circolazione che cosa vale per il suo domicilio, i documenti e l’uso previsto. Prima di guidare verifichi l’assicurazione.
### Che cosa indicare al primo contatto?
Indichi Cantone, date approssimative e decisioni da preparare. Usi un canale adeguato se in seguito servono documenti personali.
`),
  },
  closing: section("## Preparare le mie assicurazioni al trasferimento\nIndichi il Cantone, il periodo di arrivo e le assicurazioni da preparare. Non invii documenti d’identità."),
  more: {
    h2: "Approfondimenti",
    links: [["Assicurazione malattia per nuovi arrivati", 'page:health-newcomers']],
  },
}

export default body
