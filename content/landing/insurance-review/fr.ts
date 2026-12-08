import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Bilan d’assurances en Suisse",
  intro: md("Passez en revue vos contrats, leurs échéances et les risques à traiter en priorité."),
  sections: sections(`
## Quand faire le point sur ses assurances ?
Un bail signé à deux, une naissance, l’achat d’un véhicule ou le début d’une activité indépendante peuvent changer les personnes, les biens et les revenus à protéger. Un bilan réunit les contrats concernés et les compare à la situation actuelle. Il permet de repérer les garanties qui répondent déjà au besoin, celles dont la portée reste incertaine et les risques qui méritent une décision. Un contrat peut être conservé, adapté ou comparé à une autre offre.

## Dresser l’inventaire avant de comparer les primes
Pour chaque police, relevez la catégorie, les personnes et biens assurés, la somme assurée, les principaux plafonds, la franchise et la prime annuelle. Ajoutez l’échéance, le délai de résiliation indiqué dans le contrat et les avenants en vigueur. Si des contrats ont été souscrits à des dates différentes, vérifiez que les adresses et la composition du ménage correspondent encore à la réalité. Identifiez aussi les couvertures obtenues par l’employeur, une carte de paiement ou un autre contrat, puis demandez les conditions quand vous ignorez ce qu’elles prévoient.

| Point à examiner | À relever | Question pour le bilan |
| Personnes et biens | Assurés, adresse, objets ou activité déclarée | La situation depuis la souscription a-t-elle changé ? |
| Étendue de la garantie | Événements couverts, territoire, plafonds et exclusions | Quels dommages importants resteraient à votre charge ? |
| Participation aux frais | Franchise et limites par événement ou par objet | Quel montant pourriez-vous payer vous-même ? |
| Coût et calendrier | Prime annuelle, échéance, délai de résiliation | Quand une adaptation pourrait-elle prendre effet ? |

## Distinguer un doublon d’une lacune
Imaginez un foyer qui se réunit à une nouvelle adresse. Les deux partenaires ont chacun un contrat associant assurance ménage et responsabilité civile privée. Pour déterminer si l’une des protections fait double emploi, vérifiez le nouveau domicile, les personnes assurées et la définition du ménage. Comparez les plafonds, franchises et exclusions pour le même événement. Devoir indemniser un tiers et remplacer vos propres biens correspondent à des besoins différents, même si les garanties sont réunies dans une seule police. Ne présumez ni qu’une prime est inutile ni que les prestations se cumulent. Les guides sur l’[assurance ménage](page:household) et la [responsabilité civile privée](page:liability) expliquent ces deux périmètres.

Supposons que l’un des partenaires lance en parallèle une activité rémunérée à domicile. Une responsabilité liée au travail ou du matériel utilisé professionnellement peut relever d’autres conditions. Demandez par écrit si l’activité et les biens correspondants sont couverts. Une vraie lacune peut coûter davantage que le chevauchement apparent de deux primes. Commencez par les impacts que votre budget aurait du mal à absorber, par exemple un dommage important causé à autrui. Un contrôle du vol ou des frais déjà couverts par une [assurance voyage](page:travel) peut venir ensuite.

## Demander des options écrites, puis décider
Comparez des offres à périmètre équivalent. Une prime plus basse peut s’accompagner d’une franchise plus élevée, d’un plafond différent ou d’une exclusion importante pour vous. Faites préciser les hypothèses utilisées, la date de validité de l’offre et les conditions d’admission. Demandez quelles garanties seraient perdues en remplaçant le contrat et lesquelles peuvent être adaptées chez l’assureur actuel. Une ancienne police peut contenir des conditions difficiles à retrouver. L’analyse ne garantit ni une économie ni l’acceptation d’une nouvelle couverture.

Pour l’intermédiation, la FINMA précise les obligations d’information avant la conclusion d’un contrat, ainsi que les règles de transparence sur la rémunération applicables aux intermédiaires non liés. Demandez des informations claires sur le rôle de l’intermédiaire, le périmètre des offres examinées et les frais ou rémunérations pertinents. [FINMA – obligations des intermédiaires d’assurance](https://www.finma.ch/fr/surveillance/versicherungsvermittler/pflichten-fuer-versicherungsvermittlerinnen-und--vermittler/)

Notez votre décision pour chaque contrat et les points à confirmer. Si vous envisagez un remplacement, vérifiez le délai de résiliation, l’acceptation et la prise d’effet du nouveau contrat avant d’envoyer une résiliation. Si vous avez déjà un sinistre ou une échéance proche, indiquez-le dès le premier échange et consultez le guide [résiliation et sinistres](page:cancellation-claims) sans attendre de terminer le bilan.

## Préparer le premier entretien
Indiquez les catégories d’assurance à examiner, l’objectif et les changements récents. Une liste des contrats suffit pour démarrer. Gardez les polices complètes, les pièces d’identité, les coordonnées bancaires et les données médicales en dehors du formulaire de contact. Si des pièces sont nécessaires, demandez quels éléments transmettre et par quel canal adapté. Une demande de bilan ne déclenche aucune souscription, résiliation ou prise en charge de la gestion de vos polices.
`),
  form: {
    id: 'insurance-review-advice',
    product: 'review',
    heading: "Demander un bilan d’assurances",
    intro: [],
    title: "Demander un bilan d’assurances",
    description: "Décrivez votre situation et les catégories à examiner. Gardez vos contrats et identifiants pour un échange approprié.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Dois-je changer toutes mes assurances après le bilan ?
Vous pouvez conserver un contrat qui reste adapté ou choisir de ne rien modifier. Une demande d’offre peut aussi servir à vérifier un point précis avant de décider.

### Le bilan garantit-il une prime plus basse ?
Le résultat dépend des garanties, de la franchise et des offres accessibles. Comparez le coût avec les risques que vous garderiez à votre charge.

### Puis-je commencer sans retrouver toutes mes polices ?
Indiquez les contrats et les dates dont vous disposez. Pour les informations manquantes, notez l’assureur connu et demandez une copie ou une confirmation.

### Deux garanties au même nom constituent-elles un doublon ?
Vérifiez les événements, les personnes, les plafonds et les exclusions pour la même situation. Deux intitulés similaires peuvent correspondre à des protections différentes.

### Dois-je signer un mandat pour demander un bilan ?
La demande ouvre un échange. Toute délégation de gestion et toute autorisation d’agir sur un contrat suivent une démarche distincte.

### Le bilan peut-il inclure une assurance professionnelle ?
Indiquez l’activité et le sujet à examiner au premier contact pour faire confirmer le périmètre. Séparez les risques professionnels de ceux du ménage dans votre inventaire.
`),
  },
  closing: section("## Demander un bilan d’assurances\nDécrivez votre situation et les catégories à examiner. Gardez vos contrats et identifiants pour un échange approprié."),
  more: {
    h2: "À consulter aussi",
    links: [["Contacter COLOS", 'page:contact']],
  },
}

export default body
