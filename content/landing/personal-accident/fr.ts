import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance accident pour particuliers en Suisse",
  intro: md("Vérifiez la couverture des accidents au travail et pendant les loisirs selon votre situation, avant de modifier votre assurance-maladie."),
  sections: sections(`
## Vérifier la couverture des loisirs
Si vous travaillez au moins huit heures par semaine chez le même employeur, son assurance couvre aussi les accidents non professionnels. En dessous de ce seuil, le trajet direct lié au travail est en principe un accident professionnel. Vérifiez votre couverture de loisirs auprès de l’assurance-maladie de base.

## Anticiper un changement d’emploi
Avant de quitter un poste ou de réduire vos heures, demandez à l’assureur actuel la date de fin de votre couverture et vérifiez la date d’entrée en vigueur de la suivante. Si vous aviez suspendu le risque accident dans votre assurance-maladie, contactez votre caisse pour le réactiver au besoin.

[OFSP – assurance-accidents obligatoire](https://www.bag.admin.ch/fr/assurance-accidents-qui-est-assure-a-titre-obligatoire)
`),
  form: {
    id: 'personal-accident-advice',
    product: 'accident',
    heading: "Vérifier ma couverture accident",
    intro: [],
    title: "Vérifier ma couverture accident",
    description: "Précisez votre situation professionnelle et vos heures hebdomadaires auprès de chaque employeur. Évitez de transmettre des informations médicales.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Puis-je retirer l’accident de l’assurance-maladie ?
Demandez la suspension à votre caisse si vous êtes entièrement couvert selon la LAA. Faites confirmer par écrit la date applicable.
`),
  },
  closing: section("## Vérifier ma couverture accident\nPrécisez votre situation professionnelle et vos heures hebdomadaires auprès de chaque employeur. Évitez de transmettre des informations médicales."),
  more: {
    h2: "Assurance accident",
    links: [["Assurance-maladie de base", 'page:health']],
  },
}

export default body
