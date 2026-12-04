import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance complémentaire hospitalisation en Suisse",
  intro: md("Une complémentaire hospitalisation peut répondre à un besoin de confort, de choix d’établissement ou de choix de médecin lors d’un séjour stationnaire. Avant de comparer les primes, identifiez la division souhaitée et vérifiez les conditions qui s’appliquent dans l’établissement où vous aimeriez être soigné."),
  sections: sections(`
## Choisir entre division commune, semi-privée et privée
Un libellé de division ne suffit pas à établir ce que paie le contrat. Demandez quel type de chambre est prévu, à quelles conditions le choix du médecin s’applique et si l’établissement figure sur la liste de l’assureur pour la prestation envisagée. La disponibilité d’une chambre et les conditions d’admission restent à vérifier.

## Distinguer le tarif de base et le supplément
L’assurance de base couvre les traitements hospitaliers selon les règles de la LAMal. Pour un séjour hors canton choisi sans nécessité médicale, une différence de tarif peut rester à votre charge selon la situation. Demandez une estimation écrite de la part de l’assurance de base, du complément prévu par votre police et des frais qui resteraient à payer.

## Lire le coût d’un changement de division
Une formule flexible peut permettre de choisir la division avant l’admission, avec une participation aux frais définie par le contrat. Vérifiez si le plafond s’applique par séjour ou par année. Exemple fictif : sur CHF 3’000 de frais supplémentaires admissibles et une participation contractuelle de 25 %, votre part serait de CHF 750 avant les autres règles. Ce calcul n’est ni un tarif ni une offre.

## Préparer une demande de conseil
Notez le canton, les établissements à examiner et vos priorités : chambre, choix du médecin ou coût maximal à votre charge. Si vous changez de complémentaire, vérifiez les exclusions et attendez la confirmation écrite de l’admission avant toute résiliation. Ne transmettez pas d’informations médicales dans le formulaire de contact.

[OFSP – traitements hospitaliers](https://www.bag.admin.ch/fr/traitements-hospitaliers)
`),
  form: {
    id: 'hospital-advice',
    heading: "Demander un conseil sur l’hospitalisation",
    intro: [],
    title: "Demander un conseil sur l’hospitalisation",
    description: "Indiquez la division et les établissements à examiner.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Ce formulaire ne conclut aucun contrat. Ne transmettez ni diagnostic ni document médical.", "[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Une chambre privée est-elle toujours disponible ?
Non. Vérifiez la disponibilité auprès de l’hôpital et les conditions de prise en charge auprès de l’assureur.

### Puis-je choisir le médecin qui m’opérera ?
Vérifiez si le choix est prévu pour le médecin et l’établissement concernés, puis demandez confirmation avant une admission planifiée.

### Une couverture ambulatoire suffit-elle ?
Elle répond à d’autres besoins. Vérifiez séparément les conditions d’un séjour stationnaire.

### La police verse-t-elle une indemnité en espèces par jour ?
Ne le supposez pas. Une prestation forfaitaire en espèces répond à une logique distincte du remboursement de frais d’hospitalisation.
`),
  },
  closing: section("## Demander un conseil sur l’hospitalisation\nIndiquez la division et les établissements à examiner."),
  more: {
    h2: "À consulter aussi",
    links: [
      ["Assurance de base LAMal", 'page:health'],
      ["Complémentaire ambulatoire", 'page:supplementary-outpatient'],
    ],
  },
}

export default body
