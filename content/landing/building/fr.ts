import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance bâtiment en Suisse : structure et valeur de reconstruction",
  intro: md("Pour assurer un bâtiment, commencez par le canton où se trouve le bien et par les éléments fixes à protéger. La couverture de l’immeuble, le mobilier du ménage et la responsabilité du propriétaire répondent à des risques différents."),
  sections: sections(`
## Identifier la couverture déjà en place
Vérifiez auprès de l’établissement cantonal ou de votre assureur les règles applicables à l’adresse du bâtiment. Dans le canton de Vaud, l’ECA couvre notamment l’incendie et les éléments naturels selon son cadre légal. Ailleurs, vérifiez le régime local. N’en déduisez pas qu’une fuite de conduite ou un dommage à une installation extérieure sont automatiquement couverts.

## Distinguer la reconstruction du prix de vente
La valeur de reconstruction estime le coût de rebâtir. Elle ne se confond pas avec le prix de vente, qui peut inclure la valeur du terrain. Vérifiez quels éléments fixes entrent dans l’estimation et comment la valeur est actualisée. Signalez une extension, une transformation ou une nouvelle installation solaire et demandez si une réévaluation est nécessaire.

## Comparer les risques laissés en dehors de la couverture
Examinez séparément les fuites de conduites, les infiltrations et les événements naturels. Demandez quelles annexes et installations techniques sont assurées, à quelle franchise et selon quelle valeur. En copropriété, demandez la police de l’immeuble et vérifiez les aménagements privatifs avant de souscrire un complément.

## Préparer une demande d’examen
Notez le canton, le type de bâtiment, son usage, la valeur d’assurance connue, les rénovations et les couvertures existantes. Vous pourrez ainsi demander quelles exclusions et limites lire en priorité. Ne transmettez pas de dossiers sensibles dans le premier formulaire.

[ECA Vaud – assurance bâtiment](https://www.eca-vaud.ch/assurances/assurance-batiment/)
`),
  form: {
    id: 'building-advice',
    product: 'building',
    heading: "Demander un conseil pour mon bâtiment",
    intro: [],
    title: "Demander un conseil pour mon bâtiment",
    description: "Indiquez le canton, le type d’immeuble et les éléments à assurer.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande ne conclut pas de contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Le mobilier est-il assuré avec le bâtiment ?
Les biens mobiliers sont à vérifier dans l’assurance ménage. Demandez au prestataire comment sont classés les équipements fixés au bâtiment.

### Le prix d’achat suffit-il à fixer la somme assurée ?
Demandez une estimation du coût de reconstruction selon les règles applicables au bâtiment.

### Que faire après une rénovation ?
Déclarez les transformations à l’assureur et demandez si la valeur assurée et la liste des équipements doivent être révisées.
`),
  },
  closing: section("## Demander un conseil pour mon bâtiment\nIndiquez le canton, le type d’immeuble et les éléments à assurer."),
  more: {
    h2: "À consulter aussi",
    links: [["Assurance ménage", 'page:household']],
  },
}

export default body
