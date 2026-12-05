import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione cose e interruzione d’attività",
  intro: md("Verifichi copertura di scorte, attrezzature e perdite durante un fermo aziendale."),
  sections: sections(`
## Valutare i beni per sede
Prepari un inventario per indirizzo. Distingua scorte stagionali, beni di terzi e macchinari essenziali. Verifichi come sono valutati i beni e come sono trattati quelli in locazione o fuori sede.

## Stimare il tempo di ripresa
Dopo un incendio assicurato, sostituire le macchine e trovare locali può richiedere più tempo della riparazione. Chieda quali eventi attivano la garanzia, quali spese supplementari sono ammesse e per quanto tempo.

## Inventariare beni e sedi
Elenchi gli indirizzi di esercizio e deposito. Per ogni sede distingua scorte, macchinari, impianti, sistemazioni dei locali e beni affidati da terzi. Indichi chi possiede ciascun bene. In un’officina in locazione il proprietario può assicurare lo stabile, mentre le opere del conduttore rientrano in un altro contratto. Chieda dove è stabilito questo confine e chi sostiene i costi di ripristino.

Stimi il costo effettivo di sostituzione, inclusi consegna e montaggio se pertinenti. Il prezzo di acquisto storico può divergere dal prezzo attuale. Annoti i picchi stagionali e i beni temporaneamente fuori sede. Chieda quale base di valutazione si applica, per esempio valore a nuovo o valore attuale, e come adeguare il capitale assicurato dopo un investimento importante.

## Confrontare le garanzie sugli stessi scenari
| Situazione | Domanda da porre |
| Incendio o danno da acqua in officina | Quali beni e quali costi di sgombero o ripristino sono assicurati? |
| Guasto a una macchina essenziale | Per il guasto interno o il danno elettrico serve una garanzia tecnica separata? |
| Merci affidate o depositate fuori sede | Quali beni di terzi e quali ubicazioni sono assicurati? |
| Fermo dopo un danno materiale | Quale evento attiva la garanzia e quali perdite rientrano nel calcolo? |

Verifichi prima le norme e le coperture cantonali applicabili all’indirizzo e al bene. Chieda come una polizza privata completa la protezione. Usura, difetti interni, furti semplici e chiusure amministrative possono avere condizioni diverse. Legga esclusioni, franchigie e sottolimiti per ogni caso. Consulti l’[assicurazione stabili](page:building) per gli elementi fissi o l’[assicurazione cyber](page:cyber-insurance) per le dipendenze digitali.

## Stimare tempi di ripresa e liquidità
Consideri messa in sicurezza, autorizzazioni, consegna, installazione, prove e ripresa degli ordini. Chieda come viene definita la ripresa, soprattutto se la produzione riparte prima che si ristabilisca il fatturato. Confronti durata massima, carenza e criterio di calcolo sulla stessa base.

Esempio illustrativo: dopo un incendio, un’officina stima otto settimane per ripartire. Spese ricorrenti di CHF 15’000 al mese comportano circa CHF 30’000 in due mesi. Riparazioni, margine perso ed eventuale locazione temporanea vanno valutati separatamente. I CHF 30’000 aiutano a pianificare la liquidità. L’indennizzo dipende dall’evento, dal contratto e dai giustificativi.

## Preparare il colloquio
Porti l’elenco delle sedi, una stima dei valori dei beni essenziali e dei tempi di ripresa. Indichi quali attività risentirebbero di più del fermo, quali fornitori sono difficili da sostituire e quali soluzioni temporanee esistono. Chieda come denunciare il danno e quali documenti conservare. Trasmetta inventari riservati solo attraverso il canale concordato.
> Richiedere un’analisi della protezione aziendale

[Zurich – condizioni di assicurazione (francese)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/assurance-choses/assurance-choses-modulaire)
`),
  form: {
    id: 'business-property-advice',
    product: 'property',
    heading: "Richiedere un’analisi della protezione aziendale",
    intro: [],
    title: "Richiedere un’analisi della protezione aziendale",
    description: "Indichi tipo di locali, scorte e macchine principali e tempi realistici di ripresa.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### L’indennizzo coincide con il fatturato?
La base di calcolo dipende dalla polizza. Chieda come vengono considerate le spese risparmiate e quelle sostenute per continuare l’attività.

### Cosa fare dopo l’acquisto di nuovi macchinari?
Aggiorni inventario, ubicazione, valore e data di messa in servizio. Chieda conferma scritta del valore e della decorrenza della copertura.

### Una chiusura amministrativa o un fermo del fornitore sono coperti?
Verifichi se la polizza prevede un’estensione per lo scenario. Controlli l’evento che attiva la garanzia, le sedi e i sottolimiti.
`),
  },
  closing: section("## Richiedere un’analisi della protezione aziendale\nIndichi tipo di locali, scorte e macchine principali e tempi realistici di ripresa."),
  more: {
    h2: "Approfondimenti",
    links: [["Assicurazione stabili", 'page:building']],
  },
}

export default body
