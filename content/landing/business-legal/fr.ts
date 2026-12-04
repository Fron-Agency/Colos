import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Protection juridique professionnelle",
  intro: md("Comparez les domaines de litige couverts et les conditions de prise en charge des frais juridiques."),
  sections: sections(`
## Identifier vos litiges possibles
Passez en revue les contrats avec clients et fournisseurs, le bail commercial et les relations de travail. Demandez quels domaines sont couverts, dans quels pays et quelles exclusions s’appliquent. Identifiez à part les demandes de dommages-intérêts traitées par la responsabilité civile.

## Vérifier comment engager les frais
Avant de mandater un avocat, vérifiez la déclaration, l’accord préalable, le choix du conseil et les plafonds. Comparez ce qui est prévu pour la médiation, l’expertise et la procédure. Demandez à quel événement se rattache le début du litige.

[AXA-ARAG – conditions et garanties](https://www.axa.ch/fr/clients-entreprises/offres/responsabilite/protection-juridique-entreprise.html)
`),
  form: {
    id: 'business-legal-advice',
    product: 'businessLegal',
    heading: "Demander un conseil en protection juridique",
    intro: [],
    title: "Demander un conseil en protection juridique",
    description: "Indiquez le secteur et les domaines à couvrir. N’envoyez ni pièces de litige ni données de tiers.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande ne conclut pas de contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Une affaire déjà en cours est-elle couverte ?
La date du fait à l’origine du litige et une éventuelle carence comptent. Faites confirmer la réponse pour votre cas avant d’engager des frais.
`),
  },
  closing: section("## Demander un conseil en protection juridique\nIndiquez le secteur et les domaines à couvrir. N’envoyez ni pièces de litige ni données de tiers."),
  more: {
    h2: "À consulter aussi",
    links: [["Protection juridique privée", 'page:legal-protection']],
  },
}

export default body
