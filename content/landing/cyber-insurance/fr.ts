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

## Comparer les dépenses que l’entreprise devrait financer
Quand un incident empêche de facturer ou d’accéder aux commandes, séparez les coûts de remise en service des pertes liées à l’arrêt. À part, notez les réclamations de clients ou de fournisseurs. Ces dépenses peuvent relever de garanties et de plafonds différents. Si un prestataire héberge les outils essentiels, vérifiez si une panne chez ce prestataire constitue un événement assuré et si le contrat le désigne.

| Poste de coût | Question à faire confirmer |
| Remise en service | Quels frais, prestataires et autorisations sont prévus ? |
| Interruption numérique | Quels déclencheurs, délais de carence et plafonds s’appliquent ? |
| Réclamations de tiers | Quelles responsabilités et quels frais de défense entrent dans la garantie ? |
| Manipulation de paiement | Existe-t-il une garantie distincte et quelles exclusions s’appliquent ? |

## Examiner les conditions avant la souscription
Comparez les questions de l’assureur avec les mesures réellement appliquées, par exemple les sauvegardes testées ou l’authentification renforcée. Si une protection est en cours de déploiement, indiquez son état réel. Demandez à qui signaler un changement important et ce qui se passe si un de vos services essentiels est confié à un tiers.

Exemple : un fournisseur indisponible interrompt les commandes pendant une journée. Même sans dommage à votre matériel, l’entreprise peut engager des frais de reprise et perdre des ventes. Demandez séparément si l’événement chez le fournisseur, les frais de reprise et la durée de l’arrêt satisfont chacun aux clauses. Comparez avec l’[interruption après dommage matériel](page:business-property).
> Demander un conseil en cyberassurance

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
