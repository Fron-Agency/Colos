import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance flotte automobile en Suisse",
  intro: md("Préparez la couverture de votre parc selon les véhicules, les usages professionnels et vos besoins de remplacement."),
  sections: sections(`
## Dresser l’inventaire du parc
Recensez les voitures, utilitaires, poids lourds et remorques avec leur usage réel. Indiquez les véhicules en leasing, les trajets à l’étranger et les usages privés autorisés. Comparez la responsabilité civile, la casco et l’assistance par groupe de véhicules.

## Préparer les changements et les sinistres
Demandez comment ajouter ou retirer un véhicule, dès quelle date une modification est prise en compte et qui peut la déclarer. Pour un utilitaire indispensable, vérifiez le délai et la catégorie de remplacement. Faites préciser par écrit les franchises et le traitement d’une collision entre deux véhicules du parc.

[Conditions de flotte AXA (anglais)](https://www.axa.ch/servlets/external/docstoredocument?accesscode=ajnxj)
`),
  form: {
    id: 'motor-fleet-advice',
    product: 'fleet',
    heading: "Demander un conseil pour ma flotte",
    intro: [],
    title: "Demander un conseil pour ma flotte",
    description: "Indiquez le nombre et le type de véhicules, leur usage et les éventuels leasings. Évitez d’envoyer les permis ou les données des conducteurs.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Le conseil ne conclut aucun contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Le nombre de véhicules suffit-il pour obtenir une offre ?
Le nombre et la composition du parc comptent, avec l’activité, les usages et l’historique des sinistres. Les critères varient selon l’assureur.
`),
  },
  closing: section("## Demander un conseil pour ma flotte\nIndiquez le nombre et le type de véhicules, leur usage et les éventuels leasings. Évitez d’envoyer les permis ou les données des conducteurs."),
  more: {
    h2: "Assurance automobile",
    links: [["Assurance automobile", 'page:car']],
  },
}

export default body
