import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Troisième pilier 3b en Suisse",
  intro: md("Comparez les solutions de prévoyance libre selon l’accès au capital, les frais et la protection recherchée."),
  sections: sections(`
## Choisir en fonction du projet
Une réserve pour un projet familial dans trois ans et un capital à long terme n’exigent pas la même disponibilité. Un compte d’épargne, un placement et une police n’ont pas les mêmes risques ni les mêmes modalités de sortie. Gardez une réserve disponible avant de vous engager sur des primes de longue durée.

## Si vous envisagez une police
Demandez par écrit quelles prestations sont garanties et quelles valeurs sont illustratives. Vérifiez les frais, les garanties décès, l’effet d’une interruption de primes et la valeur de rachat aux dates qui comptent pour votre projet.

[OFAS – le troisième pilier](https://www.bsv.admin.ch/fr/le-troisieme-pilier)
`),
  form: {
    id: 'pillar-3b-advice',
    product: 'p3b',
    heading: "Demander un conseil en prévoyance libre",
    intro: [],
    title: "Demander un conseil en prévoyance libre",
    description: "Décrivez votre projet, votre horizon et votre besoin d’accès à l’épargne. Évitez d’envoyer des coordonnées bancaires.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Le conseil ne déclenche aucune ouverture de compte ni souscription.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Les avantages fiscaux du 3a s’appliquent-ils ?
La prévoyance libre ne relève pas des règles de déduction propres au 3a. Le traitement d’un contrat dépend notamment de sa forme et de votre situation. Faites vérifier le cas concret avant la signature.
`),
  },
  closing: section("## Demander un conseil en prévoyance libre\nDécrivez votre projet, votre horizon et votre besoin d’accès à l’épargne. Évitez d’envoyer des coordonnées bancaires."),
  more: {
    h2: "Comparer avec le pilier 3a",
    links: [["Comparer avec le pilier 3a", 'page:pillar-3a'], ["Assurance vie et protection des proches", 'page:life']],
  },
}

export default body
