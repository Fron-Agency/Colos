import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione stabili in Svizzera: struttura e ricostruzione",
  intro: md("Parta dal Cantone in cui si trova l’immobile e dagli elementi fissi da proteggere. Assicurazione dello stabile, mobilio e responsabilità del proprietario riguardano rischi diversi."),
  sections: sections(`
## Individuare le coperture esistenti
Chieda all’ente cantonale o all’assicuratore quali regole si applicano all’indirizzo. Nel Canton Vaud l’ECA copre, tra l’altro, incendi ed eventi naturali secondo il quadro cantonale. Per gli altri Cantoni verifichi le disposizioni locali. Non presuma che perdite dalle tubazioni o danni a impianti esterni siano automaticamente inclusi.

## Distinguere ricostruzione e prezzo d’acquisto
Il valore di ricostruzione riguarda il costo per ripristinare l’edificio. Non coincide con il prezzo d’acquisto, che può includere il valore del terreno. Verifichi quali elementi fissi rientrano nella stima e come si aggiorna. Segnali ampliamenti, ristrutturazioni o nuovi impianti solari e chieda se occorre una nuova stima.

## Verificare eventuali lacune
Confronti separatamente perdite dalle tubazioni, infiltrazioni ed eventi naturali. Chieda quali annessi e impianti tecnici sono inclusi, con quale franchigia e secondo quale valore. In condominio esamini la polizza dello stabile e gli interventi privati prima di acquistare una copertura aggiuntiva.

## Preparare la richiesta
Annoti Cantone, tipo di stabile, utilizzo, valore assicurato noto, ristrutturazioni e contratti in corso. Queste informazioni aiutano a individuare le esclusioni e i limiti da controllare. Non invii documenti riservati nel primo modulo.

[ECA Vaud – assicurazione stabili (in francese)](https://www.eca-vaud.ch/assurances/assurance-batiment/)
`),
  form: {
    id: 'building-advice',
    product: 'building',
    heading: "Richiedere una consulenza per lo stabile",
    intro: [],
    title: "Richiedere una consulenza per lo stabile",
    description: "Indichi il Cantone, il tipo di stabile e le parti da assicurare.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Il mobilio è incluso nella polizza dello stabile?
Verifichi i beni mobili nell’assicurazione dell’economia domestica. Chieda come vengono classificati gli elementi fissi.

### Posso usare il prezzo d’acquisto come somma assicurata?
Chieda una stima di ricostruzione secondo le regole applicabili allo stabile.

### Che cosa fare dopo una ristrutturazione?
Comunichi i lavori e chieda se devono essere aggiornati il valore assicurato e l’elenco degli impianti.
`),
  },
  closing: section("## Richiedere una consulenza per lo stabile\nIndichi il Cantone, il tipo di stabile e le parti da assicurare."),
  more: {
    h2: "Approfondimenti",
    links: [["Assicurazione economia domestica", 'page:household']],
  },
}

export default body
