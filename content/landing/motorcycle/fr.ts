import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance moto en Suisse : RC et casco",
  intro: md("Pour un scooter utilisé chaque jour ou une moto qui roule seulement l’été, comparez la protection du véhicule, des accessoires et des trajets réels. La prime seule ne dit pas ce qui se passe en cas de chute, de vol ou d’immobilisation."),
  sections: sections(`
## Séparer la RC de la couverture de votre moto
Un deux-roues soumis à immatriculation doit disposer de la responsabilité civile requise. Elle vise les dommages causés à des tiers. Pour votre propre moto, examinez la casco partielle pour les événements prévus, comme le vol ou la grêle, et la casco collision pour une chute ou un choc couvert. Vérifiez les franchises et la valeur d’indemnisation.

## Déclarer l’usage et les équipements
Indiquez à l’assureur si la moto sert aux trajets quotidiens, aux loisirs ou à une activité professionnelle. Signalez les modifications et vérifiez les exclusions de circuit avant de comparer. Demandez quels accessoires fixés, bagages, vêtements et casques sont couverts et sous quels plafonds. La couverture du conducteur et du passager se vérifie séparément.

## Anticiper l’hiver et les trajets à l’étranger
En cas de dépôt des plaques, demandez par écrit si le vol au garage reste couvert pendant l’immobilisation et à quelles conditions reprendre la route. Pour un déplacement à l’étranger, comparez les pays admis, le remorquage et le retour du véhicule. Notez le modèle, la date de première mise en circulation, la valeur des accessoires et le lieu de stationnement pour préparer votre demande.

[Assurance moto – exemple de conditions d’un assureur](https://www.axa.ch/fr/particuliers/offres/vehicules-voyages/assurance-moto.html)
`),
  form: {
    id: 'motorcycle-advice',
    heading: "Demander un conseil pour ma moto",
    intro: [],
    title: "Demander un conseil pour ma moto",
    description: "Indiquez le modèle de votre deux-roues et l’usage prévu.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande ne conclut pas de contrat.", "[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Une RC suffit-elle pour protéger ma moto ?
La RC concerne les tiers. Vérifiez séparément le vol, la collision et les autres dommages à votre propre véhicule.

### Un casque est-il compris dans la casco ?
Cela dépend des clauses. Demandez si la protection couvre le casque, les vêtements et les équipements amovibles.

### Puis-je déposer les plaques l’hiver ?
Renseignez-vous sur la procédure cantonale et faites confirmer par l’assureur les garanties maintenues pendant l’arrêt.
`),
  },
  closing: section("## Demander un conseil pour ma moto\nIndiquez le modèle de votre deux-roues et l’usage prévu."),
  more: {
    h2: "À consulter aussi",
    links: [["Assurance auto", 'page:car']],
  },
}

export default body
