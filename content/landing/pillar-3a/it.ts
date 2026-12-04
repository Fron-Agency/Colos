import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Pilastro 3a in Svizzera",
  intro: md("Confronti conto 3a, investimenti e polizza secondo l’orizzonte, i versamenti e il bisogno di protezione."),
  sections: sections(`
## Chi può versare contributi?
Il pilastro 3a è previdenza vincolata. Di regola occorre un reddito da attività lucrativa soggetto all’AVS. Il limite dipende anche dall’affiliazione a una cassa pensioni. Verifichi il limite dell’anno del versamento e la tassazione al prelievo.

## Tre modi per costituire il risparmio
Un conto 3a remunera il deposito secondo le sue condizioni. Una soluzione in titoli può oscillare e prevede costi. Una polizza può abbinare al risparmio una copertura in caso di decesso o incapacità di guadagno, secondo il contratto. Chieda come si ripartisce il premio e cosa succede se riduce o sospende i versamenti.

[UFAS – terzo pilastro (francese)](https://www.bsv.admin.ch/fr/le-troisieme-pilier)
`),
  form: {
    id: 'pillar-3a-advice',
    product: 'p3a',
    heading: "Richiedere una consulenza sul pilastro 3a",
    intro: [],
    title: "Richiedere una consulenza sul pilastro 3a",
    description: "Indichi la situazione lavorativa, l’orizzonte e quanto vuole risparmiare. Non invii documenti fiscali.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non apre un conto e non conclude alcun contratto.","[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### Quando posso disporre del capitale?
Il capitale è vincolato fino alla pensione, salvo i termini e le eccezioni di legge. L’acquisto di un’abitazione ad uso proprio può consentire un prelievo anticipato. Si faccia confermare le condizioni prima di impegnarsi.
`),
  },
  closing: section("## Richiedere una consulenza sul pilastro 3a\nIndichi la situazione lavorativa, l’orizzonte e quanto vuole risparmiare. Non invii documenti fiscali."),
  more: {
    h2: "Assicurazione vita e protezione dei familiari",
    links: [["Assicurazione vita e protezione dei familiari", 'page:life']],
  },
}

export default body
