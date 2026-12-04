import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Garanzia d’affitto in Svizzera",
  intro: md("Confronti deposito bancario e garanzia a pagamento in base a liquidità, durata e condizioni del locatore."),
  sections: sections(`
## Verificare il deposito bancario
Se la garanzia per un’abitazione è costituita in contanti, dev’essere depositata su un conto intestato al conduttore. L’articolo 257e del Codice delle obbligazioni limita la garanzia a tre mensilità per una locazione abitativa. Chieda alla gestione importo e modalità.

## Confrontare una garanzia a pagamento
Verifichi che il locatore la accetti. Sommi premi e costi sulla durata prevista. Chieda quando il garante può domandare al conduttore il rimborso di quanto versato al locatore e come termina la garanzia.

[Fedlex – Codice delle obbligazioni, art. 257e (francese)](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/fr)
`),
  form: {
    id: 'rental-guarantee-advice',
    product: 'rentDeposit',
    heading: "Richiedere una consulenza sulla garanzia d’affitto",
    intro: [],
    title: "Richiedere una consulenza sulla garanzia d’affitto",
    description: "Indichi importo, data di entrata e garanzia accettata. Non invii documenti d’identità.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta serve a ottenere una consulenza.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Il premio viene restituito come un deposito?
Il premio remunera la garanzia. Controlli costi, rinnovo e rivalsa nelle condizioni scritte.
`),
  },
  closing: section("## Richiedere una consulenza sulla garanzia d’affitto\nIndichi importo, data di entrata e garanzia accettata. Non invii documenti d’identità."),
  more: {
    h2: "Approfondimenti",
    links: [["Assicurazione economia domestica", 'page:household']],
  },
}

export default body
