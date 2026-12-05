import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione cyber per imprese svizzere",
  intro: md("Verifichi le garanzie, i limiti e i canali di assistenza in caso di incidente digitale."),
  sections: sections(`
## Individuare le dipendenze digitali
Identifichi quali servizi sono essenziali per vendita, consegna o fatturazione. Distingua perdite proprie, spese di ripristino e richieste di terzi. Chieda come la polizza tratta gli incidenti presso fornitori informatici esterni.

## Preparare i riferimenti prima di un incidente
Verifichi il contatto dell’assicuratore, i termini, il consenso preventivo e i fornitori ammessi. Controlli franchigie, sottolimiti e requisiti di sicurezza. Tenga i recapiti accessibili al team.

## Confrontare le spese dopo un incidente digitale
Se ordini o fatturazione si fermano, distingua costi di ripristino e perdite dovute al fermo. Elenchi a parte eventuali richieste di clienti o fornitori. Le singole voci possono avere garanzie e massimali diversi. Se un fornitore gestisce sistemi essenziali, chieda se un guasto presso di lui è un evento assicurato e se la polizza lo identifica.

| Voce di costo | Domanda da chiarire |
| Ripristino | Quali costi, fornitori e autorizzazioni sono previsti? |
| Fermo digitale | Quali eventi, carenze e massimali si applicano? |
| Richieste di terzi | Quali responsabilità e spese di difesa sono comprese? |
| Manipolazione dei pagamenti | Serve una garanzia specifica e quali esclusioni valgono? |

## Verificare le condizioni prima di stipulare
Confronti le domande dell’assicuratore con le misure realmente adottate, come copie di sicurezza collaudate o autenticazione rafforzata. Indichi lo stato effettivo delle misure ancora in corso. Chieda a chi notificare modifiche rilevanti e cosa accade se affida all’esterno servizi essenziali.

Esempio: un fornitore indisponibile blocca gli ordini per un giorno. Anche senza danni materiali l’impresa può sostenere spese di ripristino e perdere vendite. Chieda separatamente se evento presso il fornitore, spese e durata rispettano le clausole. Confronti con l’[interruzione dopo un danno materiale](page:business-property).
> Richiedere una consulenza assicurativa cyber

[Zurich – condizioni di assicurazione (francese)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/cyberassurance)
`),
  form: {
    id: 'cyber-insurance-advice',
    product: 'cyber',
    heading: "Richiedere una consulenza assicurativa cyber",
    intro: [],
    title: "Richiedere una consulenza assicurativa cyber",
    description: "Indichi settore, dimensioni e servizi digitali essenziali. Non invii credenziali, log o segreti.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Posso segnalare un incidente qui?
Il modulo serve a richiedere una consulenza assicurativa. In caso di incidente usi i recapiti d’urgenza del contratto e la procedura interna.
`),
  },
  closing: section("## Richiedere una consulenza assicurativa cyber\nIndichi settore, dimensioni e servizi digitali essenziali. Non invii credenziali, log o segreti."),
  more: {
    h2: "Approfondimenti",
    links: [["Responsabilità civile professionale", 'page:business-liability']],
  },
}

export default body
