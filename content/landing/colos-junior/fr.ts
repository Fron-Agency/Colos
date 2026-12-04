import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "COLOS Junior : bilan d’assurances pour un enfant",
  intro: md("Faites le point sur les assurances de votre enfant après la naissance et préparez les dépenses à venir."),
  sections: sections(`
## Relire les garanties à mesure que l’enfant grandit
Rassemblez les contrats existants par enfant. Notez les postes qui vous préoccupent, par exemple les soins dentaires, les activités sportives ou les déplacements. Pour chaque poste, vérifiez si la couverture existe déjà, à quelles conditions et avec quels plafonds.

## Séparer protection et épargne
Assurer un risque et épargner pour des études sont deux décisions. Pour l’épargne, fixez un horizon et un montant réalistes. Pour l’assurance, demandez les conditions d’admission, les exclusions et les documents utiles. La consultation sert à établir vos priorités avant d’examiner des solutions.

[OFSP – assurances complémentaires](https://www.bag.admin.ch/fr/assurance-maladie-assurances-complementaires)
`),
  form: {
    id: 'colos-junior-advice',
    product: 'junior',
    heading: "Demander un bilan pour mon enfant",
    intro: [],
    title: "Demander un bilan pour mon enfant",
    description: "Indiquez la tranche d’âge et les garanties à examiner. N’envoyez ni nom de mineur ni document médical.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Faut-il fournir le nom de l’enfant ?
Pour un premier échange, sa tranche d’âge et vos questions suffisent. Communiquez les données nécessaires seulement auprès de l’interlocuteur et par le canal appropriés.
`),
  },
  closing: section("## Demander un bilan pour mon enfant\nIndiquez la tranche d’âge et les garanties à examiner. N’envoyez ni nom de mineur ni document médical."),
  more: {
    h2: "À consulter aussi",
    links: [["Assurance maladie pour la famille", 'page:health-family']],
  },
}

export default body
