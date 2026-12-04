import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance complémentaire ambulatoire en Suisse",
  intro: md("Une assurance complémentaire ambulatoire peut contribuer à certaines dépenses au-delà de l’assurance de base. Comparez les garanties que vous utiliserez réellement, leurs plafonds et les conditions d’admission. Pour savoir si une couverture correspond à vos besoins, partez de vos dépenses plutôt que du nombre de prestations annoncées."),
  sections: sections(`
## Séparer la base de la complémentaire
L’assurance de base LAMal et les complémentaires ont des règles différentes. La complémentaire est facultative. Ses prestations, exclusions, primes et conditions d’admission varient selon le contrat. Les prises en charge de lunettes, de prévention, de médicaments, de transports médicaux ou de soins à l’étranger ne sont donc jamais acquises du seul fait d’avoir un contrat ambulatoire.

## Vérifier les médecines complémentaires
L’assurance de base prend en charge certaines prestations, dont l’acupuncture, lorsqu’elles sont facturées par un médecin disposant des qualifications requises. Pour une séance chez un thérapeute non médecin, vérifiez la complémentaire. Demandez à l’assureur de confirmer par écrit la méthode exacte, le praticien et le lieu de consultation. Vérifiez ensuite le plafond par séance, le plafond annuel et les modalités de remboursement avant de réserver un suivi.

[OFSP – prestations de médecine complémentaire](https://www.bag.admin.ch/fr/medecines-complementaires-pratiquees-par-des-medecins)

## Comparer les limites poste par poste
Pour les lunettes ou lentilles, vérifiez le montant, le bénéficiaire et la fréquence de renouvellement. En prévention, contrôlez les activités et les prestataires reconnus. Pour les médicaments, demandez la liste des produits concernés et les éventuelles conditions de prescription. Pour le transport médical et les soins à l’étranger, examinez les territoires, les plafonds et l’autorisation préalable. Un prestataire reconnu ne garantit pas le remboursement de toutes ses prestations.

## Lire ensemble le pourcentage et le plafond
Dans un exemple fictif, une garantie rembourse 50 % d’une dépense admissible, avec un plafond annuel de CHF 150. Pour une facture de CHF 400, 50 % équivaut à CHF 200, mais le maximum payable au titre de cette garantie est CHF 150. Examinez également les plafonds communs à plusieurs prestations et comparez le remboursement possible à la prime annuelle. Cet exemple ne décrit ni un contrat ni une offre COLOS.

## Vérifier l’admission avant de remplacer un contrat
L’assureur peut demander des renseignements sur la santé et décider de l’admission. Avant de résilier une couverture existante, attendez la confirmation écrite de l’acceptation, de la date de début et des exclusions éventuelles. Vous pouvez conserver l’assurance de base auprès d’un autre assureur. Examinez néanmoins toute réduction qui dépend de la combinaison de plusieurs produits.

## Préparer votre comparaison
Relevez vos dépenses des douze derniers mois et distinguez les dépenses régulières des événements coûteux mais rares. Notez la prime, les plafonds et les remboursements de votre police actuelle. Examinez séparément une chambre privée à l’hôpital ou une couverture principalement dentaire. Indiquez dans la demande de conseil les garanties qui vous intéressent. Réservez les informations médicales au parcours sécurisé communiqué par l’assureur.

[OFSP – assurances complémentaires](https://www.bag.admin.ch/fr/primes-et-couts-reponses-aux-questions-frequentes)
`),
  form: {
    id: 'supplementary-advice',
    heading: "Demander un conseil sur les complémentaires ambulatoires",
    intro: [],
    title: "Demander un conseil sur les complémentaires ambulatoires",
    description: "Indiquez les prestations que vous souhaitez comparer.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Ce formulaire ne conclut aucun contrat. Ne transmettez ni diagnostic ni document médical.", "[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### La complémentaire est-elle obligatoire ?
Non. Elle complète la base selon vos besoins et le contrat.

### Les lunettes sont-elles toujours remboursées ?
Non. Vérifiez le montant, le rythme de renouvellement et les personnes admissibles.

### Une complémentaire ambulatoire couvre-t-elle une chambre privée ?
Vérifiez la garantie d’hospitalisation. Elle répond à un besoin différent de celui d’une complémentaire ambulatoire.

### Les montants inutilisés sont-ils reportés ?
Vérifiez la période de calcul et la clause de report de la police.

### Une demande de conseil change-t-elle ma caisse ?
Non. Elle permet de préciser votre besoin et ne résilie aucune couverture.
`),
  },
  closing: section("## Relire les conditions avant de décider\nDemandez un conseil si vous souhaitez examiner vos priorités et les clauses qui influencent le remboursement."),
  more: {
    h2: "À consulter aussi",
    links: [
      ["Assurance de base LAMal", 'page:health'],
      ["Toutes nos assurances", 'page:services'],
    ],
  },
}

export default body
