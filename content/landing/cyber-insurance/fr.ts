import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Cyberassurance pour entreprises en Suisse",
  intro: md("Vérifiez les garanties, limites et canaux d’assistance applicables après un incident numérique."),
  sections: sections(`
## Recenser les activités dépendantes du numérique
Identifiez les services dont l’arrêt empêcherait de vendre, livrer ou facturer. Distinguez les pertes de votre entreprise, les frais de remise en service et les réclamations de tiers. Demandez si la police traite les incidents touchant un prestataire informatique externe.

## Préparer les contacts avant un incident
Vérifiez le contact prévu par votre assureur, les délais, l’accord préalable et les prestataires admis. Lisez les franchises, sous-limites et exigences de sécurité. Conservez ces coordonnées dans un emplacement accessible à votre équipe.

[Zurich – conditions et garanties](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/cyberassurance)
`),
  form: {
    id: 'cyber-insurance-advice',
    product: 'cyber',
    heading: "Demander un conseil en cyberassurance",
    intro: [],
    title: "Demander un conseil en cyberassurance",
    description: "Indiquez le secteur, la taille et les services numériques essentiels. N’envoyez aucun accès, journal ou secret.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande ne conclut pas de contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Ce formulaire permet-il de déclarer un incident ?
Il sert à demander un conseil sur l’assurance. En cas d’incident, utilisez les coordonnées d’urgence indiquées dans votre contrat et votre procédure interne.
`),
  },
  closing: section("## Demander un conseil en cyberassurance\nIndiquez le secteur, la taille et les services numériques essentiels. N’envoyez aucun accès, journal ou secret."),
  more: {
    h2: "À consulter aussi",
    links: [["RC professionnelle", 'page:business-liability']],
  },
}

export default body
