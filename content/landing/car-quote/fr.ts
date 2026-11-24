import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: FR-04 « devis assurance auto » (COLOS_CH_SEO_15_PAGES_COMPLETE, fr-CH).
// Quote-request intent; the general page stays /services/assurance-voiture.
const body: LandingBody = {
  h1: 'Devis d’assurance auto en Suisse : quelle couverture choisir ?',
  intro: md(`
Vous venez d’acheter une voiture ? Votre prime d’assurance a augmenté ? Ou vous souhaitez vérifier si votre assurance automobile actuelle correspond toujours à vos besoins ?
Avant de demander un devis d’assurance auto, il est important de savoir ce que vous souhaitez protéger. En Suisse, les garanties, les franchises et les conditions d’assurance peuvent varier d’un contrat à l’autre. Une prime moins élevée ne signifie donc pas nécessairement que vous disposez d’une meilleure couverture.
COLOS SA vous permet de transmettre votre demande afin d’examiner votre situation et de discuter des possibilités d’assurance qui pourraient vous convenir.
Que vous recherchiez une responsabilité civile automobile, une casco partielle ou une casco complète, commencez par nous expliquer votre besoin.
> Demander mon devis d’assurance auto
~ Votre demande est transmise à COLOS. Elle ne génère pas automatiquement un tarif et ne constitue pas une souscription.
`),
  sections: sections(`
## Dans quelle situation recherchez-vous une assurance auto ?
### Je viens d’acheter une nouvelle voiture
Vous souhaitez assurer un véhicule neuf ou d’occasion avant sa mise en circulation.
La couverture à envisager dépend notamment de la valeur de la voiture, de son financement et de l’utilisation prévue.
La responsabilité civile automobile est nécessaire pour immatriculer le véhicule en Suisse. Les garanties casco peuvent ensuite être examinées selon votre situation.
> Demander une offre pour ma nouvelle voiture
### Je trouve ma prime actuelle trop élevée
Vous avez reçu votre nouvelle facture et souhaitez savoir si votre assurance reste adaptée.
Il peut être utile de comparer les garanties, les franchises, les prestations complémentaires et les conditions de résiliation.
Une prime inférieure doit toujours être examinée avec le niveau de protection correspondant.
### Je souhaite changer d’assurance auto
Vous disposez déjà d’une police, mais envisagez un autre assureur ou une couverture différente.
Avant toute décision, vérifiez la durée de votre contrat, les délais de résiliation et les éventuels droits de résiliation particuliers.
Ne résiliez pas votre couverture actuelle sans avoir clarifié la continuité de votre assurance obligatoire.
### Je ne sais pas quelle casco choisir
Vous hésitez entre une casco partielle et une casco complète.
La valeur actuelle du véhicule, le risque de collision, votre budget et votre capacité à financer vous-même une réparation importante sont autant de facteurs à considérer.
### Je souhaite faire vérifier une offre déjà reçue
Vous avez reçu un devis d’assurance automobile et souhaitez mieux comprendre ses garanties.
Vous pouvez contacter COLOS pour demander quelles informations seraient nécessaires à l’examen de votre proposition.
> Faire examiner ma situation
`),
  form: {
    id: 'devis-auto',
    heading: 'Demandez votre devis d’assurance auto',
    intro: [],
    title: 'Votre demande d’assurance automobile',
    description:
      'Indiquez-nous quelques informations sur votre véhicule et sur la couverture recherchée. L’équipe COLOS pourra vous contacter afin de préciser votre demande.',
    topicLabel: 'Type de demande',
    topics: [
      'Assurer une nouvelle voiture',
      'Comparer mon assurance actuelle',
      'Changer d’assurance automobile',
      'Vérifier une offre existante',
      'Autre question',
    ],
    postcode: true,
    submit: 'Envoyer ma demande d’assurance auto',
    disclaimer: [
      'Dans votre message, vous pouvez indiquer la marque et le modèle du véhicule ainsi que la couverture recherchée (responsabilité civile, casco partielle, casco complète ou je ne sais pas encore).',
      'L’envoi du formulaire constitue une demande de contact. Il ne produit pas automatiquement un devis personnalisé, ne garantit pas une prime et ne conclut aucun contrat.',
      'Évitez de transmettre des documents personnels sensibles lors de cette première prise de contact.',
    ],
  },
  after: sections(`
## Responsabilité civile, casco partielle ou casco complète : quelles différences ?
Toutes les assurances automobiles ne couvrent pas les mêmes dommages. Avant de demander une offre, il est utile de distinguer les principales protections proposées en Suisse.
| Couverture | Rôle principal |
| Responsabilité civile automobile | Couvrir certains dommages causés à des tiers avec votre véhicule ; obligatoire pour l’immatriculation |
| Casco partielle | Protéger le véhicule contre certains événements extérieurs assurés ; garanties et exclusions variables |
| Casco complète | Ajouter notamment une protection contre certaines collisions du véhicule assuré ; à évaluer selon la valeur du véhicule et le contrat |
### Responsabilité civile automobile
La responsabilité civile automobile couvre, dans les limites légales et contractuelles applicables, les dommages corporels et matériels que l’utilisation de votre véhicule cause à des tiers.
Elle constitue la couverture obligatoire pour l’immatriculation d’un véhicule automobile en Suisse.
En revanche, elle ne prend généralement pas en charge les dommages subis par votre propre voiture lors d’un accident dont vous êtes responsable.
### Casco partielle
La casco partielle protège votre véhicule contre certains dommages qui ne relèvent pas d’une collision provoquée par votre conduite.
Selon les conditions d’assurance, elle peut inclure des événements tels que :
- Le vol du véhicule
- Certains dommages liés à la grêle ou à d’autres événements naturels
- Le bris de glace
- L’incendie
- Certains dommages provoqués par des animaux
- D’autres événements spécifiquement mentionnés dans la police
Toutes les assurances casco partielles n’incluent pas les mêmes prestations. Les plafonds d’indemnisation, franchises et exclusions doivent être examinés.
### Casco complète
La casco complète inclut habituellement les garanties de casco partielle et une protection complémentaire pour certains dommages de collision causés à votre propre véhicule.
Elle peut présenter un intérêt particulier pour une voiture neuve, récente, de valeur élevée ou financée par leasing.
Cependant, elle n’est pas systématiquement nécessaire dans toutes les situations. La décision dépend notamment du véhicule, du coût de l’assurance et du risque financier que vous souhaitez supporter.
> Discuter de la couverture adaptée à ma voiture

## Combien coûte une assurance auto en Suisse ?
Il n’existe pas de prime annuelle unique valable pour tous les conducteurs. Le prix dépend de plusieurs éléments.
### Le véhicule
La marque, le modèle, la motorisation, la puissance, l’âge et la valeur du véhicule peuvent influencer le montant de la prime.
Deux voitures de prix comparable ne présentent pas nécessairement le même profil de risque.
### Le conducteur
Les caractéristiques prises en compte peuvent notamment comprendre l’expérience de conduite et l’historique des sinistres, selon l’assureur et le produit.
### Le lieu de résidence
Le domicile peut influencer l’évaluation du risque et donc le montant proposé.
Une offre calculée pour un autre code postal ne correspond pas nécessairement à votre situation.
### L’utilisation du véhicule
Le kilométrage annuel prévu, l’usage privé ou professionnel et certaines conditions de stationnement peuvent être pertinents.
### Les garanties choisies
Une couverture de responsabilité civile seule ne correspond pas à une assurance incluant plusieurs garanties casco.
Les prestations supplémentaires peuvent également augmenter la prime.
### La franchise
Une franchise plus élevée peut parfois réduire le montant de la prime. En contrepartie, vous prenez en charge une part plus importante des coûts lorsqu’un sinistre assuré survient.
Le bon devis est celui qui permet de comprendre à la fois le prix, la protection et les frais que vous pourriez devoir supporter.
> Demander une offre adaptée à ma situation

## Que faut-il comparer entre deux devis d’assurance auto ?
Vous avez reçu deux propositions avec des primes différentes ? Avant de choisir, examinez les éléments suivants.
### 1. Les garanties réellement incluses
Vérifiez si chaque offre comprend les mêmes couvertures : responsabilité civile, casco partielle, casco complète et éventuelles garanties complémentaires.
Deux contrats portant un nom similaire peuvent prévoir des prestations différentes.
### 2. La franchise
Une proposition moins chère peut prévoir une franchise plus élevée.
Comparez le coût annuel de la prime et votre participation éventuelle en cas de sinistre.
### 3. Les exclusions
Certaines situations peuvent être exclues de la couverture ou soumises à des conditions particulières.
Les exclusions sont aussi importantes que la liste des garanties.
### 4. L’indemnisation en cas de dommage total
Demandez comment est déterminée la valeur de votre voiture en cas de dommage total assuré.
La valeur actuelle du véhicule et les règles d’indemnisation influencent le montant qui pourrait être versé.
### 5. Les garanties supplémentaires
Assistance dépannage, dommages de parcage, protection du bonus ou protection en cas de faute grave : vérifiez leur utilité et les conditions de prise en charge.
Certaines prestations peuvent déjà figurer dans un autre contrat ou une adhésion existante.
### 6. Les conditions contractuelles
Contrôlez la durée du contrat, les renouvellements, les délais de résiliation et les possibilités d’adaptation.
Il vaut mieux comprendre ces conditions avant de signer.
> Faire examiner les différences entre deux offres

## Assurance auto pour une voiture en leasing
Si votre véhicule fait l’objet d’un leasing, les exigences de votre contrat de financement doivent être prises en considération.
De nombreux contrats de leasing imposent une couverture casco complète. Cette obligation découle des conditions contractuelles du leasing et non d’une obligation légale générale de souscrire une casco complète pour chaque voiture.
Avant de demander un devis, vérifiez :
- Les garanties exigées par le contrat de leasing
- La franchise autorisée ou recommandée
- Les conditions applicables en cas de dommage total
- Les éventuelles garanties complémentaires nécessaires
- La durée de la couverture attendue
Vous pouvez indiquer dans votre demande que le véhicule est financé par leasing afin que ce point soit pris en compte lors du contact.
> Demander un devis pour une voiture en leasing

## Peut-on réduire sa prime d’assurance auto ?
Une prime élevée mérite parfois un nouvel examen, mais réduire le prix ne doit pas conduire à supprimer une protection importante sans en comprendre les conséquences.
### Réexaminer la casco
La valeur d’un véhicule change avec le temps. Une couverture adaptée à une voiture neuve peut ne plus correspondre aux mêmes besoins plusieurs années plus tard.
### Vérifier les options complémentaires
Certaines garanties sont utiles pour un conducteur, mais moins pertinentes pour un autre. Examinez ce qui est nécessaire et ce qui fait éventuellement double emploi avec d’autres contrats.
### Adapter la franchise
Une franchise plus élevée peut avoir un effet sur la prime. Assurez-vous toutefois de pouvoir supporter ce montant si un sinistre survient.
### Comparer des offres équivalentes
Une comparaison sérieuse doit porter sur des garanties comparables. Une assurance moins chère avec moins de prestations n’est pas automatiquement une meilleure solution.
### Vérifier votre contrat actuel
Il n’est pas toujours nécessaire de changer d’assureur. Certaines modifications de couverture peuvent éventuellement être discutées avec votre compagnie actuelle.
> Faire vérifier ma prime actuelle

## Comment se déroule votre demande chez COLOS ?
### Étape 1 — Décrivez votre véhicule et votre besoin
Utilisez le formulaire pour indiquer si vous recherchez une nouvelle assurance, souhaitez changer de contrat ou voulez faire examiner une offre.
Quelques informations suffisent pour établir un premier contact.
### Étape 2 — COLOS prend connaissance de votre demande
L’équipe peut vous contacter afin de préciser les caractéristiques du véhicule, les garanties souhaitées et les informations nécessaires à la suite de la démarche.
Si vous disposez déjà d’une police, vous pourrez demander comment la faire examiner par un moyen de transmission approprié.
### Étape 3 — Examinez les possibilités proposées
Selon votre situation et les produits accessibles, un échange peut vous aider à mieux comprendre les options envisageables.
Vérifiez toujours les garanties, les exclusions, les franchises et les conditions de l’offre définitive.
### Étape 4 — Vous prenez votre décision
L’envoi d’un formulaire ne vous engage pas à souscrire un contrat. Une éventuelle souscription nécessite des démarches et documents distincts.
> Commencer ma demande d’assurance auto

## Pourquoi demander un devis d’assurance auto avec COLOS ?
Demander un devis ne consiste pas uniquement à rechercher le montant le plus bas.
Avant de prendre une décision, il peut être utile de clarifier les risques qui vous préoccupent et la couverture dont vous avez réellement besoin.
COLOS SA reçoit votre demande et peut échanger avec vous sur les possibilités d’assurance à examiner.
Vous n’avez pas besoin de connaître tous les termes techniques avant le premier contact. Vous pouvez également demander à faire examiner votre assurance actuelle au lieu d’en changer immédiatement.
Le périmètre des offres examinées, les éventuels frais de conseil et les modalités de rémunération applicables doivent être clarifiés avant tout engagement.
> Contacter COLOS pour mon assurance automobile
`),
  faq: {
    h2: 'Questions fréquentes sur les devis d’assurance auto en Suisse',
    items: faq(`
### Comment obtenir un devis d’assurance auto en Suisse ?
Pour obtenir une offre personnalisée, il faut généralement fournir des informations sur le véhicule, son utilisation, le conducteur et la couverture souhaitée.
Vous pouvez commencer par transmettre une demande à COLOS. L’équipe pourra vous indiquer les prochaines étapes et les renseignements nécessaires.
### Est-ce que la demande de devis est gratuite ?
Le formulaire permet d’envoyer une demande de contact sans souscription automatique.
Les éventuels frais d’un service de conseil ou les modalités de rémunération doivent être clarifiés avant tout engagement.
### Vais-je recevoir un prix immédiatement ?
Non. Le formulaire COLOS ne calcule pas automatiquement une prime.
Une éventuelle offre personnalisée nécessite des informations complémentaires et dépend des produits disponibles et des conditions de souscription.
### Quelle assurance auto est obligatoire en Suisse ?
La responsabilité civile automobile est nécessaire pour l’immatriculation d’un véhicule automobile.
Les assurances casco sont des couvertures supplémentaires, qui peuvent toutefois être exigées par certains contrats, notamment de leasing.
### Quelle est la différence entre casco partielle et casco complète ?
La casco partielle couvre certains événements assurés, comme le vol ou la grêle, selon le contrat.
La casco complète y ajoute habituellement une couverture pour certaines collisions du véhicule assuré. Les prestations exactes doivent être vérifiées dans les conditions de la police.
### Peut-on assurer une voiture avec uniquement la responsabilité civile ?
Oui, en principe, lorsque vous n’avez pas d’obligation contractuelle imposant une couverture complémentaire.
Cette solution ne couvre cependant pas automatiquement les dommages à votre propre véhicule.
### La casco complète est-elle nécessaire pour une voiture d’occasion ?
Pas nécessairement.
Tout dépend de la valeur du véhicule, du prix de la couverture, de votre capacité financière à supporter un dommage et d’éventuelles obligations contractuelles.
### Une assurance auto moins chère est-elle forcément meilleure ?
Non. Il faut également comparer les franchises, les limites de prestations, les exclusions et les conditions contractuelles.
### Puis-je changer d’assurance automobile à tout moment ?
Pas systématiquement.
La possibilité de résilier dépend notamment de votre contrat, de son échéance et d’éventuels droits de résiliation particuliers. Vérifiez les conditions avant toute démarche.
### Dois-je déjà posséder une voiture pour demander un devis ?
Non. Vous pouvez préparer une demande pour un véhicule que vous envisagez d’acheter.
Une offre définitive pourra nécessiter des renseignements précis sur le véhicule concerné.
### Puis-je demander un devis pour une voiture en leasing ?
Oui. Précisez simplement que votre véhicule est financé par leasing.
Les garanties exigées par le contrat de leasing devront être prises en compte.
### Quels documents faut-il préparer ?
Selon la demande, des informations figurant sur le permis de circulation, votre police actuelle ou une offre existante peuvent être utiles.
Il n’est pas nécessaire de transmettre tous ces documents dans le premier formulaire.
### Puis-je demander un devis si je suis déjà assuré ?
Oui. Vous pouvez demander à discuter de votre couverture actuelle et des possibilités d’adaptation ou de changement.
### L’envoi du formulaire m’engage-t-il à changer d’assurance ?
Non. Votre demande ne résilie pas votre contrat actuel et ne conclut aucune nouvelle assurance.
### COLOS compare-t-elle toutes les compagnies d’assurance en Suisse ?
Il ne faut pas supposer qu’un intermédiaire dispose automatiquement des offres de toutes les compagnies.
Le périmètre des produits et assureurs examinés peut être clarifié avec COLOS lors de votre demande.
`),
  },
  closing: section(`
## Votre voiture mérite une couverture adaptée à vos besoins
Vous venez d’acheter un véhicule, souhaitez examiner votre prime actuelle ou cherchez une autre assurance automobile ?
Commencez par une demande simple. Expliquez-nous votre situation et les garanties qui vous intéressent. COLOS SA pourra vous contacter afin de préciser les prochaines étapes.
> Demander mon devis d’assurance auto
~ Demande de contact sans engagement de souscription. Aucun tarif automatique ni économie garantie.
`),
  more: {
    h2: 'Informations complémentaires',
    links: [
      ['Assurance automobile', 'page:car'],
      ['Toutes nos assurances', 'page:services'],
      ['Nous contacter', 'page:contact'],
      ['Politique de confidentialité', 'page:privacy'],
    ],
  },
}

export default body
