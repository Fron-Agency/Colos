import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Bienvenue en Suisse : assurances à l’arrivée",
  intro: md("Préparez vos démarches pour le logement, le véhicule, la santé et les accidents lors de votre installation."),
  sections: sections(`
## Établir un calendrier avec vos dates
Notez votre date d’arrivée, le début du travail et la remise des clés. Demandez à l’employeur quand commence sa couverture accident. Vérifiez votre obligation d’assurance-maladie en fonction de votre situation et utilisez le guide dédié pour l’affiliation.

## Vérifier le logement et le véhicule
Demandez au bailleur ce qu’il attend pour la garantie de loyer. Séparez les biens personnels de la responsabilité envers les tiers. Si vous importez un véhicule, confirmez les formalités auprès des autorités et l’assurance nécessaire avant de l’utiliser.

[ch.ch – formalités du déménagement (anglais)](https://www.ch.ch/en/foreign-nationals-in-switzerland/living-in-switzerland/moving-to-switzerland/)
`),
  form: {
    id: 'welcome-switzerland-advice',
    heading: "Préparer mes assurances à l’arrivée",
    intro: [],
    title: "Préparer mes assurances à l’arrivée",
    description: "Indiquez le canton, la période d’arrivée et les assurances à préparer. Gardez vos documents d’identité.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Puis-je régler mon permis sur cette page ?
Pour les formalités de séjour, adressez-vous aux autorités. Ici, le conseil concerne la préparation de vos assurances.
`),
  },
  closing: section("## Préparer mes assurances à l’arrivée\nIndiquez le canton, la période d’arrivée et les assurances à préparer. Gardez vos documents d’identité."),
  more: {
    h2: "À consulter aussi",
    links: [["Affiliation à l’assurance-maladie", 'page:health-newcomers']],
  },
}

export default body
