import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Pilier 3a en Suisse",
  intro: md("Comparez le compte 3a, les placements et la police d’assurance selon votre horizon, vos cotisations et votre besoin de protection."),
  sections: sections(`
## Qui peut cotiser ?
Le pilier 3a est une prévoyance liée. En règle générale, il faut exercer une activité dont le revenu est soumis à l’AVS. Le plafond dépend notamment de votre affiliation à une caisse de pension. Vérifiez le montant applicable pour l’année du versement et le traitement fiscal du retrait.

## Comparer trois façons de constituer son épargne
Un compte 3a rémunère l’épargne selon ses conditions. Une solution en titres peut fluctuer et comporte des frais. Une police peut associer l’épargne à une protection en cas de décès ou d’incapacité selon le contrat. Demandez quelle part de la prime finance chaque garantie et ce qui arrive si vous réduisez ou interrompez les versements.

[OFAS – le troisième pilier](https://www.bsv.admin.ch/fr/le-troisieme-pilier)
`),
  form: {
    id: 'pillar-3a-advice',
    product: 'p3a',
    heading: "Demander un conseil sur le pilier 3a",
    intro: [],
    title: "Demander un conseil sur le pilier 3a",
    description: "Indiquez votre statut professionnel, votre horizon et le montant que vous souhaitez épargner. Évitez d’envoyer des documents fiscaux.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Le conseil ne déclenche aucune ouverture de compte ni souscription.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Quand puis-je accéder à l’avoir ?
L’avoir est lié jusqu’à la retraite, sous réserve des délais et exceptions prévus par la loi. Un achat de logement pour vos propres besoins peut constituer un motif de retrait anticipé. Faites confirmer les conditions avant de vous engager.
`),
  },
  closing: section("## Demander un conseil sur le pilier 3a\nIndiquez votre statut professionnel, votre horizon et le montant que vous souhaitez épargner. Évitez d’envoyer des documents fiscaux."),
  more: {
    h2: "Assurance vie et protection des proches",
    links: [["Assurance vie et protection des proches", 'page:life']],
  },
}

export default body
