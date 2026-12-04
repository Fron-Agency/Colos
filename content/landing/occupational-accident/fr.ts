import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance-accidents LAA pour les employeurs en Suisse",
  intro: md("La couverture LAA se prépare au moment où vous engagez du personnel. Pour éviter des lacunes, identifiez les personnes à assurer, leurs horaires auprès de votre entreprise et l’assureur compétent."),
  sections: sections(`
## Accidents professionnels et non professionnels
Les salariés occupés en Suisse sont assurés contre les accidents et les maladies professionnels. À partir de huit heures par semaine chez le même employeur, ils sont aussi assurés contre les accidents non professionnels. Sous ce seuil, le trajet direct lié au travail relève en principe des accidents professionnels. Les heures de différents employeurs ne se totalisent pas pour ce seuil.

## Deux horaires, deux situations
Exemple : une personne travaille six heures par semaine dans votre entreprise et une autre dix heures. Toutes deux doivent être couvertes pour les accidents professionnels. La seconde relève aussi de la couverture des accidents non professionnels auprès de votre entreprise. Pour un horaire irrégulier, faites confirmer par l’assureur la méthode applicable.

## Identifier l’assureur et préparer un dossier
Vérifiez si votre activité relève de la Suva ou d’un autre assureur autorisé. Préparez l’activité de l’entreprise, les lieux de travail, la date d’engagement, l’effectif et les heures hebdomadaires prévues. Pour des personnes détachées ou des statuts particuliers, faites vérifier la situation par l’assureur. N’envoyez pas de dossiers médicaux ou de données salariales nominatives via ce formulaire.

## Suivre les changements après l’engagement
Définissez qui actualise les horaires et la masse salariale, qui déclare les accidents et qui informe les salariés des changements de couverture. Faites distinguer le régime obligatoire des prestations complémentaires éventuellement proposées et demandez une confirmation écrite.

[OFSP – assurance-accidents obligatoire](https://www.bag.admin.ch/fr/assurance-accidents-qui-est-assure-a-titre-obligatoire)
`),
  form: {
    id: 'employer-accident-advice',
    product: 'laa',
    heading: "Demander un conseil LAA pour mon entreprise",
    intro: [],
    title: "Demander un conseil LAA pour mon entreprise",
    description: "Indiquez l’activité et la date d’engagement prévue.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande ne conclut pas de contrat.", "[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### La règle des huit heures vaut-elle pour le même employeur ?
Oui. Le seuil de la couverture non professionnelle s’apprécie auprès du même employeur.

### Une entreprise peut-elle toujours choisir son assureur ?
Cela dépend notamment de son activité. Vérifiez si elle doit s’affilier à la Suva.

### La demande conclut-elle une assurance ?
Non. Demandez ensuite une confirmation de l’assureur pour la date d’effet et les personnes assurées.
`),
  },
  closing: section("## Demander un conseil LAA pour mon entreprise\nIndiquez l’activité et la date d’engagement prévue."),
  more: {
    h2: "À consulter aussi",
    links: [["Toutes nos assurances", 'page:services']],
  },
}

export default body
