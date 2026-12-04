import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance choses et interruption d’activité",
  intro: md("Vérifiez la couverture des stocks, des équipements et des pertes liées à l’arrêt de l’activité."),
  sections: sections(`
## Évaluer les biens par site
Dressez un inventaire par adresse. Distinguez les stocks saisonniers, les marchandises de tiers et les machines essentielles. Vérifiez la base d’évaluation et le traitement des biens loués ou hors site.

## Chiffrer le temps de reprise
Après un incendie couvert, remplacer les machines et retrouver un local peut prendre plus de temps que la réparation elle-même. Demandez quels événements déclenchent l’indemnisation, quels frais supplémentaires sont admissibles et combien de temps court la garantie.

[Zurich – conditions et garanties](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/assurance-choses/assurance-choses-modulaire)
`),
  form: {
    id: 'business-property-advice',
    product: 'property',
    heading: "Demander un bilan de protection de mon entreprise",
    intro: [],
    title: "Demander un bilan de protection de mon entreprise",
    description: "Indiquez le type de locaux, les principaux stocks et machines et le délai de reprise réaliste.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande ne conclut pas de contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### L’indemnité correspond-elle au chiffre d’affaires ?
La police définit la base de calcul. Demandez comment sont traitées les charges économisées et les dépenses engagées pour maintenir l’exploitation.
`),
  },
  closing: section("## Demander un bilan de protection de mon entreprise\nIndiquez le type de locaux, les principaux stocks et machines et le délai de reprise réaliste."),
  more: {
    h2: "À consulter aussi",
    links: [["Assurance bâtiment", 'page:building']],
  },
}

export default body
