import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Bienvenue en Suisse : assurances à l’arrivée",
  intro: md("Préparez vos démarches pour le logement, le véhicule, la santé et les accidents lors de votre installation."),
  sections: sections(`
## Organiser les premières démarches autour de vos dates
Inscrivez la date de votre arrivée, le début du bail, le premier jour de travail et, le cas échéant, la date à laquelle votre famille vous rejoint. Ces dates peuvent différer et les démarches ne commencent pas toutes au même moment. Contactez le contrôle des habitants de la nouvelle commune pour savoir comment annoncer votre arrivée et quelles pièces fournir. Le délai d’annonce est généralement de 14 jours après le déménagement lorsqu’il s’applique. Vérifiez votre cas auprès de la commune, notamment la procédure de séjour et les démarches à accomplir avant une prise d’emploi. [ch.ch – annonce de départ et d’arrivée](https://www.ch.ch/fr/logement/demenagement/annonce-de-depart-et-d-arrivee/)

| Situation | Première vérification | Interlocuteur |
| Arrivée dans la commune | Délai et pièces pour annoncer le domicile | Contrôle des habitants |
| Affiliation maladie | Début de l’obligation pour chaque personne et éventuelle exception | Autorité cantonale et assureur maladie |
| Prise d’emploi | Début de l’assurance accidents et couverture pendant les loisirs | Employeur et assureur accidents |
| Remise des clés | Exigences du bail, garantie de loyer et date de début des protections | Bailleur ou régie |
| Véhicule importé | Déclaration en douane, immatriculation et preuve d’assurance | Douane, service cantonal des automobiles et assureur |

## Vérifier l’assurance-maladie de chaque personne
Toute personne domiciliée en Suisse est en principe tenue de souscrire l’assurance-maladie de base dans les trois mois suivant le début de l’obligation. Lorsque l’affiliation est effectuée dans le délai applicable, la couverture et les primes remontent en général au début de l’obligation. Ce n’est donc pas une période de trois mois sans primes. Les membres d’un ménage sont assurés individuellement. Si une arrivée est échelonnée, inscrivez la situation et les dates de chacun dans votre calendrier.

Le régime applicable peut varier avec une activité dans plusieurs pays, des études, un détachement ou d’autres règles de coordination. Ne présumez pas que votre assurance étrangère vaut dispense et demandez à l’autorité cantonale de confirmer le régime et les éventuels justificatifs. Le [guide de l’assurance-maladie pour nouveaux arrivants](page:health-newcomers) détaille l’affiliation. [OFSP – obligation de s’assurer pour les personnes domiciliées en Suisse](https://www.bag.admin.ch/fr/assurance-maladie-obligation-de-sassurer-pour-les-assures-domicilies-en-suisse)

## Relier l’assurance accidents au début du contrat de travail
Demandez à votre employeur quand votre protection prend effet et si elle couvre les accidents non professionnels. La couverture LAA des accidents de loisirs s’applique en principe si vous travaillez au moins huit heures par semaine chez le même employeur. Si vous avez plusieurs emplois de courte durée, vérifiez la couverture pour chaque poste. Si vous ne disposez pas d’une couverture complète par l’assurance accidents, vérifiez le maintien du risque accident dans l’assurance-maladie de base. Demandez la suspension à votre caisse maladie seulement lorsque la couverture complète est établie et vérifiez sa prise d’effet. [OFSP – suspension du risque accidents dans l’assurance-maladie](https://www.bag.admin.ch/fr/assurance-maladie-assures-pouvant-suspendre-le-risque-accidents)

## Préparer le logement, la garantie de loyer et le véhicule
L’[assurance ménage](page:household) concerne vos biens. La [responsabilité civile privée](page:liability) peut intervenir pour certains dommages causés à autrui, selon les conditions. À la lecture du bail, vérifiez ce que la régie exige et renseignez-vous sur d’éventuelles règles cantonales relatives au logement. Pour la [garantie de loyer](page:rental-guarantee), demandez les formes acceptées avant de comparer un dépôt bancaire et une garantie payante. Comparez le montant immobilisé, les frais et les droits de recours.

Si vous amenez votre voiture, clarifiez les formalités avec la douane avant le passage de la frontière lié au déménagement. Le dédouanement et l’immatriculation sont des étapes distinctes. Demandez au service cantonal quels délais et papiers s’appliquent et quelle attestation d’assurance est exigée. La responsabilité civile automobile est obligatoire pour mettre un véhicule en circulation. Faites confirmer par l’assureur la protection applicable pendant la transition et consultez la page [assurance automobile](page:car) pour comparer les garanties. [OFDF – déménagement et dédouanement des véhicules](https://www.bazg.admin.ch/fr/dedouanement-vehicules-demenagement)

## Exemple : les clés avant le premier jour de travail
Un couple prend possession de son logement lundi, tandis que l’un des partenaires commence son emploi le mois suivant. Il vérifie d’abord la garantie acceptée par la régie et conserve l’état des lieux d’entrée. Chacun demande ensuite quelle assurance couvre les accidents avant et après la prise d’emploi. Le couple prépare l’affiliation maladie de chaque personne et réserve le montant des primes susceptibles d’être facturées depuis le début de l’obligation. Les protections du logement sont examinées selon la valeur des biens et le budget, sans présumer que la police de l’un s’applique automatiquement à l’autre.

Pour le premier échange avec COLOS, indiquez le canton, la période d’arrivée, la situation professionnelle et les assurances à préparer. Gardez les passeports, permis, contrats complets et données médicales en dehors du formulaire. Les décisions sur le séjour et les exemptions relèvent des autorités compétentes.
`),
  form: {
    id: 'welcome-switzerland-advice',
    heading: "Préparer mes assurances à l’arrivée",
    intro: [],
    title: "Préparer mes assurances à l’arrivée",
    description: "Indiquez le canton, la période d’arrivée et les assurances à préparer. Gardez vos documents d’identité.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Puis-je régler mon permis de séjour sur cette page ?
La commune ou l’autorité de migration traite les formalités de séjour. L’entretien COLOS sert à préparer vos assurances.

### L’affiliation maladie peut-elle attendre trois mois sans coût ?
En cas d’affiliation dans le délai, la prime est généralement due depuis le début de l’obligation. Préparez ce coût et faites confirmer votre date.

### Mon assurance étrangère suffit-elle ?
Cela dépend des règles applicables à votre statut. Faites vérifier la situation cantonale avant de compter sur une couverture étrangère ou d’en demander la résiliation.

### Mon emploi couvre-t-il automatiquement les accidents pendant les loisirs ?
Vérifiez votre horaire auprès d’un même employeur et la date de début de la protection. Sans couverture complète, clarifiez le risque accident dans l’assurance-maladie de base.

### La garantie de loyer remplace-t-elle la responsabilité civile ?
La garantie sécurise les obligations envers le bailleur. La responsabilité civile répond à certains dommages selon ses conditions. Vérifiez séparément les documents et couvertures demandés.

### Puis-je utiliser mon véhicule étranger après le déménagement ?
Vérifiez auprès de la douane, du service cantonal et de votre assureur les conditions de déclaration, d’immatriculation et d’assurance avant de l’utiliser.
`),
  },
  closing: section("## Préparer mes assurances à l’arrivée\nIndiquez le canton, la période d’arrivée et les assurances à préparer. Gardez vos documents d’identité."),
  more: {
    h2: "À consulter aussi",
    links: [["Affiliation à l’assurance-maladie", 'page:health-newcomers']],
  },
}

export default body
