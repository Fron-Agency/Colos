import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Résiliation et sinistres : préparer ses démarches",
  intro: md("Identifiez le bon destinataire, les délais et les pièces utiles avant d’agir sur une police ou un sinistre."),
  sections: sections(`
## Vérifier avant de résilier
Identifiez le contrat et le régime applicable. Vérifiez la date d’échéance, le délai et la forme demandée. Gardez une preuve de réception. Si vous remplacez une police, faites confirmer par écrit la nouvelle couverture et sa date d’effet.

## Préparer un dossier de sinistre
Contactez rapidement l’assureur par le canal prévu dans le contrat. Notez la date des faits, prenez les mesures raisonnables pour limiter les dommages et conservez preuves et factures. Vérifiez les consignes avant une réparation non urgente.

[Zurich – exemple de déclaration directe](https://www.zurich.ch/fr/clientele-entreprises/declaration-de-sinistre)
`),
  form: {
    id: 'cancellation-claims-advice',
    product: 'claims',
    heading: "Demander un conseil sur mes démarches",
    intro: [],
    title: "Demander un conseil sur mes démarches",
    description: "Indiquez le type de démarche et s’il existe une échéance proche. N’envoyez pas de dossier ou de document sensible.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Cette demande respecte-t-elle un délai ?
Une demande de conseil ne déclare pas un sinistre et ne résilie pas un contrat. Adressez les actes qui ont un délai au destinataire désigné.
`),
  },
  closing: section("## Demander un conseil sur mes démarches\nIndiquez le type de démarche et s’il existe une échéance proche. N’envoyez pas de dossier ou de document sensible."),
  more: {
    h2: "À consulter aussi",
    links: [["Changer de caisse-maladie", 'page:switch-health']],
  },
}

export default body
