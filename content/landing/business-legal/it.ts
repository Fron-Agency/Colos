import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Protezione giuridica aziendale in Svizzera",
  intro: md("Confronti controversie coperte e condizioni per il rimborso delle spese legali."),
  sections: sections(`
## Individuare le controversie possibili
Valuti contratti con clienti e fornitori, locazione commerciale e rapporti di lavoro. Chieda quali ambiti e Paesi sono coperti e con quali esclusioni. Verifichi separatamente le richieste di risarcimento nella responsabilità civile.

## Verificare prima di sostenere spese
Prima di incaricare un avvocato, controlli notifica, approvazione preventiva, scelta del legale e massimali. Confronti mediazione, perizie e procedura. Chieda quale evento determina l’inizio della controversia.

## Individuare le controversie aziendali
Un commercio può contestare una consegna, un datore può ricevere una richiesta legata al contratto di lavoro e un locatario può discutere opere nei locali. Annoti contratto, imprese coinvolte e Paesi. Verifichi che la società contraente sia tra gli assicurati. Le filiali possono avere un trattamento diverso.

| Elemento | Domanda per l’assicuratore |
| Ambiti | Sono compresi locazione commerciale, lavoro e contratti con fornitori? |
| Inizio della controversia | Quale evento conta e si applica una carenza? |
| Spese | Quali limiti valgono per mediazione, perizie e ricorsi? |
| Scelta del legale | Quali passaggi occorrono prima dell’incarico? |

## Esempio: fattura di un fornitore contestata
Il fornitore chiede il pagamento e l’impresa contesta la conformità della consegna. Conservi ordine, prova di consegna, corrispondenza e termini procedurali. Segua le istruzioni dell’assicuratore prima di sostenere spese rinviabili. Chiarisca chi può assisterla se una scadenza è imminente. La copertura delle spese non determina l’esito della lite o il pagamento del debito.

Per una richiesta di risarcimento legata alla sua attività verifichi anche la [RC professionale](page:business-liability). Prepari tipi di contratti e Paesi interessati. Inoltri fascicoli e dati di terzi solo tramite il canale concordato.
> Richiedere una consulenza sulla protezione giuridica

[AXA-ARAG – condizioni di assicurazione (francese)](https://www.axa.ch/fr/clients-entreprises/offres/responsabilite/protection-juridique-entreprise.html)
`),
  form: {
    id: 'business-legal-advice',
    product: 'businessLegal',
    heading: "Richiedere una consulenza sulla protezione giuridica",
    intro: [],
    title: "Richiedere una consulenza sulla protezione giuridica",
    description: "Indichi settore e ambiti desiderati. Non invii atti o dati di terzi.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Una controversia in corso è coperta?
Contano la data dell’evento all’origine del caso e l’eventuale carenza. Faccia verificare il caso prima di sostenere spese.
`),
  },
  closing: section("## Richiedere una consulenza sulla protezione giuridica\nIndichi settore e ambiti desiderati. Non invii atti o dati di terzi."),
  more: {
    h2: "Approfondimenti",
    links: [["Protezione giuridica privata", 'page:legal-protection']],
  },
}

export default body
