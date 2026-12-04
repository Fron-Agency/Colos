import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Planifier sa retraite en Suisse",
  intro: md("Estimez l’écart entre revenus et dépenses à la retraite et préparez les décisions sur vos trois piliers."),
  sections: sections(`
## Mettre revenus et dépenses sur la même base
Rassemblez une estimation AVS et le certificat de votre caisse de pension. Ajoutez les avoirs privés que vous comptez utiliser. Convertissez les revenus et les dépenses à la même période. Comparez le logement, les primes, les impôts et les dépenses variables pour mesurer l’écart.

## Comparer deux dates de départ
Une retraite anticipée, ordinaire ou progressive modifie la durée de financement et peut modifier les prestations. Pour deux dates plausibles, demandez des projections actualisées. Vérifiez également les délais de la caisse pour choisir rente ou capital.

[OFAS – prévoyance vieillesse](https://www.bsv.admin.ch/fr/prevoyance-vieillesse)
`),
  form: {
    id: 'retirement-planning-advice',
    product: 'retirement',
    heading: "Demander un entretien de préparation à la retraite",
    intro: [],
    title: "Demander un entretien de préparation à la retraite",
    description: "Indiquez l’horizon, le sujet à examiner et le budget approximatif. Évitez d’envoyer des documents fiscaux ou de prévoyance.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Le conseil ne conclut aucun contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Que faut-il préparer pour un premier entretien ?
Notez une date de départ envisagée, votre budget approximatif et les prestations attendues. Les décisions doivent être confirmées auprès des organismes compétents.
`),
  },
  closing: section("## Demander un entretien de préparation à la retraite\nIndiquez l’horizon, le sujet à examiner et le budget approximatif. Évitez d’envoyer des documents fiscaux ou de prévoyance."),
  more: {
    h2: "Assurance vie",
    links: [["Assurance vie", 'page:life']],
  },
}

export default body
