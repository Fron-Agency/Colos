import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: FR-05 « devis assurance voyage » (supplied editorial document, fr-CH).
const body: LandingBody = {
  h1: "Devis d'assurance voyage : trouvez la couverture adaptée à votre départ",
  intro: md(`
Votre voyage est réservé. Les billets sont achetés. Vous avez choisi votre hôtel.
Mais si vous devez annuler à la dernière minute ? Si vous tombez malade à l'étranger ? Ou si un imprévu vous oblige à rentrer plus tôt ?
Une assurance voyage peut prendre en charge certains frais lorsque l'événement est couvert par votre contrat.
Vous préparez un voyage depuis la Suisse ? **Demandez un devis d'assurance voyage adapté à votre destination, à votre séjour et aux garanties souhaitées.**
COLOS SA peut vous accompagner dans l'examen des solutions disponibles.
> Demander mon devis voyage
~ Une demande de contact, sans engagement de souscription. Aucun tarif automatique n'est généré.
`),
  sections: sections(`
## Quel voyage préparez-vous ?
### Un week-end ou des vacances à l'étranger
Vous souhaitez principalement protéger vos réservations et disposer d'une assistance en cas d'imprévu.
### Un voyage coûteux, réservé plusieurs mois à l'avance
Vous avez engagé un budget important pour les vols, les hébergements ou les activités. La couverture des frais d'annulation mérite une attention particulière.
### Plusieurs voyages dans l'année
Vous partez régulièrement en vacances ou en déplacement. Une assurance annuelle peut être intéressante, à condition de vérifier ses limites.
### Un voyage en famille
Vous souhaitez savoir si tous les voyageurs sont couverts, y compris les enfants, et quelles conditions s'appliquent.
### Un séjour hors d'Europe
Vous voulez vérifier les frais médicaux, l'assistance et le rapatriement, notamment dans les pays où les soins peuvent coûter très cher.
Quelle que soit votre situation, commencez par nous transmettre votre demande.
`),
  form: {
    id: 'devis-voyage',
    heading: "Demandez votre devis d'assurance voyage",
    intro: [],
    title: 'Votre prochain voyage mérite une couverture adaptée',
    description: 'Indiquez-nous ce que vous souhaitez assurer. COLOS pourra vous contacter pour préciser votre besoin.',
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: 'Envoyer ma demande de devis',
    disclaimer: [
      'Ce formulaire transmet votre demande à COLOS. Il ne confirme aucune couverture et ne constitue pas une offre d’assurance immédiate.',
      'Dans votre message, vous pouvez indiquer la destination, les dates prévues ou les garanties recherchées.',
    ],
  },
  after: sections(`
## Annulation, assistance, rapatriement : quelle protection choisir ?
Ces garanties ne remplissent pas le même rôle.
| Garantie | À quoi sert-elle ? |
| Annulation | Protège certains frais non remboursables si vous ne pouvez pas partir pour un motif assuré |
| Interruption | Peut couvrir certaines conséquences financières d'un retour anticipé |
| Assistance | Prévoit une aide et certaines prestations en cas d'urgence pendant le voyage |
| Frais médicaux à l'étranger | Peut compléter la prise en charge existante selon la police |
| Rapatriement | Peut organiser et financer un retour médicalement nécessaire |
| Bagages | Peut couvrir certains vols, pertes ou dommages, selon les garanties |
### L'assurance annulation
Imaginez que vous deviez renoncer à des vacances déjà payées à cause d'une maladie soudaine.
Si le motif est couvert, l'assurance annulation peut intervenir pour les frais qui restent à votre charge.
En revanche, changer simplement d'avis n'est généralement pas un motif assuré.
### L'assistance pendant le séjour
Vous êtes à l'étranger et un événement imprévu perturbe votre voyage.
Selon le contrat, l'assistance peut notamment aider à organiser un retour anticipé ou certaines démarches d'urgence.
### Les bagages
Une assurance voyage ne couvre pas automatiquement tous les bagages perdus ou endommagés.
Cette garantie peut être facultative et soumise à des limites pour certains objets.
**Notre conseil :** vérifiez d'abord ce qui est déjà assuré, puis choisissez les garanties qui répondent à votre voyage.
> Vérifier les garanties dont j'ai besoin

## Voyage unique ou assurance annuelle : comment choisir ?
Vous partez une seule fois cette année ?
Une assurance pour un voyage déterminé peut suffire, si ses conditions correspondent à vos besoins.
Vous voyagez souvent ?
Une assurance annuelle peut simplifier la couverture de plusieurs déplacements.
Mais avant de choisir, vérifiez trois détails :
### La durée maximale de chaque séjour
Une police annuelle peut limiter le nombre de jours couverts pour un même voyage.
### La zone géographique
Une couverture valable en Europe n'est pas forcément adaptée à un séjour aux États-Unis ou en Asie.
### Les personnes assurées
Un contrat familial ne couvre pas nécessairement toutes les personnes qui voyagent avec vous.
Le choix dépend donc de vos déplacements réels, pas seulement du nombre de voyages.

## Votre caisse maladie suffit-elle à l'étranger ?
Pas toujours.
Dans l'Union européenne, l'AELE et au Royaume-Uni, les personnes assurées dans le système suisse bénéficient de certaines prestations médicalement nécessaires selon les règles applicables.
En dehors de ces pays, l'assurance obligatoire rembourse certains traitements d'urgence dans des limites légales.
Dans les pays où les soins sont particulièrement coûteux, cette prise en charge peut être insuffisante.
### Et le rapatriement médical ?
L'assurance maladie obligatoire ne couvre généralement pas le rapatriement médical vers la Suisse. Une assurance complémentaire ou voyage appropriée peut être nécessaire.
Avant de choisir une nouvelle police, vérifiez également les prestations de votre assurance complémentaire actuelle.
Pour mieux comprendre les couvertures de santé, consultez notre page [assurance maladie en Suisse](page:health).

## Cinq questions à vérifier avant de signer une assurance voyage
### 1. Les motifs d'annulation sont-ils clairement indiqués ?
Une maladie, un accident ou un événement familial grave peut être couvert sous certaines conditions.
Mais tous les imprévus ne donnent pas droit à un remboursement.
### 2. Quand commence la garantie ?
Les garanties d'annulation et d'assistance peuvent avoir des dates de prise d'effet différentes.
Une assurance conclue après la survenance d'un problème ne permet généralement pas de couvrir ce problème rétroactivement.
### 3. Quel montant peut être remboursé ?
Les plafonds, franchises et frais non assurés peuvent varier.
Pour des vacances coûteuses, vérifiez que la somme assurée correspond aux réservations concernées.
### 4. L'assistance fonctionne-t-elle dans le pays visité ?
Contrôlez le territoire couvert, les éventuelles exclusions et les modalités d'appel à la centrale d'assistance.
### 5. Avez-vous déjà certaines garanties ?
Une carte de crédit, une assurance maladie complémentaire ou un autre contrat peut déjà prévoir certaines prestations de voyage.
Éviter des doublons inutiles peut être aussi important que souscrire une nouvelle garantie.

## Trois exemples pour comprendre ce qui compte vraiment
### Votre enfant tombe malade avant le départ
Vous devez annuler des vacances familiales déjà payées.
L'assurance annulation peut être utile si la maladie constitue un motif assuré et que les conditions du contrat sont remplies.
Il faut notamment vérifier quelles personnes et quelles réservations sont couvertes.
### Vous êtes hospitalisé pendant un voyage aux États-Unis
Les frais médicaux peuvent être très élevés.
Une couverture complémentaire adaptée peut limiter le risque de frais importants non pris en charge par votre assurance obligatoire.
Vérifiez aussi les modalités d'assistance et de rapatriement.
### Votre valise n'arrive pas à destination
Vous devez acheter des affaires essentielles et souhaitez savoir quels frais peuvent être remboursés.
Les droits auprès de la compagnie aérienne et les garanties d'une assurance bagages sont deux choses différentes.
Conservez vos justificatifs et signalez rapidement le problème au transporteur.

## Combien coûte une assurance voyage en Suisse ?
Le tarif dépend principalement du type de protection demandé.
Une assurance annulation pour un seul séjour n'a pas nécessairement le même prix qu'une assurance annuelle avec assistance et garanties supplémentaires.
Pour préparer une offre, plusieurs éléments peuvent être utiles :
- Destination et durée du séjour
- Nombre de personnes à assurer
- Coût des réservations
- Voyage unique ou voyages réguliers
- Garanties souhaitées
- Activités particulières, notamment sportives
Les franchises et plafonds doivent aussi être pris en compte.
**Une assurance moins chère n'est intéressante que si elle protège les risques qui comptent pour vous.**
COLOS peut être contacté pour discuter des solutions disponibles. L'établissement d'une offre dépendra des informations nécessaires et des produits accessibles.
> Demander une offre pour mon voyage

## Vous avez déjà une assurance voyage ?
Une nouvelle police n'est pas toujours nécessaire.
Vous disposez peut-être déjà d'un contrat annuel, d'une protection liée à votre carte de crédit ou de prestations d'assistance dans votre assurance complémentaire.
Avant de payer deux fois pour une protection similaire, vérifiez les différences de couverture.
Il peut notamment y avoir des écarts concernant l'annulation, le rapatriement, les membres de la famille ou les montants assurés.
Vous pouvez aussi consulter notre page générale [assurance voyage](page:travel).
`),
  faq: {
    h2: "Questions fréquentes sur les devis d'assurance voyage",
    items: faq(`
### Peut-on souscrire une assurance voyage après avoir réservé ses billets ?
Oui, certains produits peuvent être souscrits après la réservation.
Toutefois, les conditions de prise d'effet et les événements déjà connus sont importants. Il est préférable de vérifier rapidement les garanties disponibles.
### Quelle assurance voyage choisir pour les États-Unis ?
Les frais médicaux et hospitaliers peuvent y être particulièrement élevés.
Vérifiez la couverture médicale à l'étranger, l'assistance, le rapatriement et les plafonds d'indemnisation.
### L'assurance voyage rembourse-t-elle une annulation sans motif ?
Une simple décision de ne plus partir n'est généralement pas couverte par une assurance annulation classique.
Seuls les événements définis dans la police peuvent donner droit aux prestations prévues.
### Une assurance voyage annuelle est-elle toujours moins chère ?
Non.
Elle peut devenir intéressante pour les personnes effectuant plusieurs déplacements, mais cela dépend des tarifs, des garanties et de la durée des voyages.
### Ma carte de crédit comprend-elle déjà une assurance voyage ?
Certaines cartes incluent une assurance annulation ou d'autres prestations.
Ces garanties peuvent dépendre de conditions, comme le paiement d'une partie du voyage avec la carte.
Vérifiez les documents de votre banque avant de souscrire une protection supplémentaire.
### Les frais de rapatriement sont-ils couverts par la LAMal ?
Le rapatriement médical vers la Suisse n'est généralement pas une prestation de l'assurance maladie obligatoire.
Une assurance complémentaire ou voyage peut prévoir cette protection selon les conditions du contrat.
### L'assurance voyage couvre-t-elle le ski ?
Certaines activités sportives peuvent être couvertes et d'autres soumises à des exclusions ou conditions particulières.
Ne supposez pas que toutes les pratiques du ski sont couvertes ou exclues : vérifiez le contrat et les activités prévues.
### Que se passe-t-il si la compagnie aérienne annule mon vol ?
Les droits du passager et les obligations de la compagnie aérienne doivent être examinés en premier.
L'assurance voyage peut éventuellement intervenir pour certains frais supplémentaires assurés, mais elle ne remplace pas automatiquement les obligations du transporteur.
### Une assurance voyage couvre-t-elle les maladies déjà connues ?
Les antécédents médicaux ou maladies préexistantes peuvent faire l'objet d'exclusions ou de conditions particulières.
Il est important de vérifier les règles du produit. Ne transmettez pas d'informations médicales sensibles dans un simple formulaire public de contact.
### Peut-on assurer toute la famille avec un seul contrat ?
Oui, certaines assurances proposent des formules familiales.
La définition des personnes assurées peut cependant varier selon les contrats, notamment pour les enfants majeurs ou les personnes vivant à une autre adresse.
### Peut-on acheter une assurance voyage une fois à l'étranger ?
Cela dépend du fournisseur.
Certains produits exigent une souscription avant le départ ou imposent des restrictions lorsque le voyage a déjà commencé.
Vérifiez les conditions avant de compter sur une nouvelle assurance.
### Combien de temps avant le départ faut-il demander une offre ?
Il est préférable de le faire dès que vous connaissez vos projets et les réservations que vous souhaitez protéger.
Plus vous attendez, plus vous risquez d'être confronté à un événement déjà connu ou à des conditions de souscription particulières.
### Une assurance voyage est-elle obligatoire ?
Elle n'est pas généralement obligatoire pour tous les voyages.
Cependant, certaines destinations ou procédures de visa peuvent exiger une couverture médicale répondant à des critères précis.
Il faut vérifier les exigences applicables à votre destination et à votre situation.
### Vais-je recevoir un prix immédiatement après avoir rempli le formulaire ?
Non.
Le formulaire permet de contacter COLOS. Une éventuelle offre personnalisée peut nécessiter des informations supplémentaires.
### Puis-je demander un devis si je suis déjà assuré ?
Oui, vous pouvez contacter COLOS pour discuter de vos besoins et des possibilités d'assurance.
Avant de remplacer un contrat existant, vérifiez ses garanties et les conditions de résiliation.
`),
  },
  closing: section(`
## Votre départ approche ?
Vous n'avez pas besoin de connaître tous les termes d'assurance pour poser une question.
Dites-nous où vous partez, ce que vous souhaitez protéger et si vous recherchez une couverture pour un seul voyage ou pour toute l'année.
> Demander mon devis d'assurance voyage
~ Votre demande sera transmise à COLOS SA. Aucun contrat n'est conclu lors de l'envoi.
`),
  more: {
    h2: 'Informations complémentaires',
    links: [
      ['Assurance voyage — COLOS', 'page:travel'],
      ['Assurance maladie', 'page:health'],
      ['Assurance protection juridique', 'page:legal-protection'],
      ['Nous contacter', 'page:contact'],
      ['Mentions légales', 'page:legal'],
    ],
  },
}

export default body
