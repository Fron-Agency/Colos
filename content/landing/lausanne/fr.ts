import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: FR-02 « courtier assurance lausanne » (supplied editorial document, fr-CH). French only.
const body: LandingBody = {
  h1: 'Votre courtier en assurances près de Lausanne',
  intro: md(`
Vous recherchez un courtier en assurances à Lausanne pour comparer des couvertures, faire le point sur vos contrats ou choisir une nouvelle assurance ?
COLOS SA vous accompagne depuis son bureau de vente à Renens, à proximité de Lausanne. Expliquez-nous votre situation : nous vous aiderons à clarifier vos besoins et les options à examiner.
Assurance maladie, voiture, ménage, responsabilité civile, prévoyance ou protection juridique : une bonne décision commence par des informations compréhensibles.
Vous n'avez pas besoin de sélectionner un assureur ou de connaître les termes techniques avant de nous contacter.
> Demander un conseil en assurances
~ Votre demande est transmise à l'équipe COLOS. L'envoi du formulaire ne souscrit ni ne modifie aucune assurance.
`),
  sections: [],
  form: {
    id: 'demande-conseil',
    heading: 'Parlons de votre assurance à Lausanne et Renens',
    intro: [
      'Vous souhaitez recevoir un conseil sur votre couverture actuelle ou explorer d’autres possibilités ?',
      'Sélectionnez le sujet qui vous intéresse et laissez-nous les coordonnées nécessaires pour vous répondre.',
    ],
    title: 'Demander un conseil en assurances',
    description: 'Indiquez le type d’assurance qui vous intéresse et vos coordonnées.',
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: 'Envoyer ma demande',
    disclaimer: [
      'Vos informations sont utilisées pour traiter votre demande de contact. Consultez notre politique de confidentialité.',
    ],
  },
  after: sections(`
## Un conseil en assurances centré sur votre situation
Comparer les assurances ne se résume pas à repérer la prime la plus basse.
Deux contrats peuvent afficher un prix proche tout en prévoyant des franchises, prestations, plafonds ou exclusions très différents.
Pour choisir utilement, il faut partir de votre situation : composition du ménage, véhicule, besoins de santé, projets et couvertures déjà souscrites.
COLOS vous propose un interlocuteur pour examiner les questions qui comptent dans votre décision.
Vous pouvez venir avec une police existante, une offre reçue ou simplement une question.
L'objectif du premier contact est de comprendre votre demande et de préciser les points à examiner, sans vous imposer un choix dès le formulaire.
> Faire examiner mes assurances

## Quelles assurances souhaitez-vous examiner ?
### Assurance maladie et complémentaires
Pour l'assurance de base (LAMal), il est utile de comparer les primes, franchises, modèles de soins et modalités de changement.
Pour les assurances complémentaires, les prestations, exclusions et conditions d'admission peuvent varier. Il faut donc examiner les contrats séparément.
Consultez notre page consacrée à l'[assurance maladie en Suisse](page:health) ou transmettez directement votre demande.
### Assurance automobile
Une assurance voiture peut combiner la responsabilité civile obligatoire, une casco partielle ou complète et différentes protections optionnelles.
Le choix dépend notamment du véhicule, de son utilisation et du niveau de risque que vous souhaitez assumer.
Découvrez notre page [assurance automobile](page:car) et demandez un échange si vous hésitez entre plusieurs couvertures.
### Assurance ménage et responsabilité civile privée
Vous déménagez, fondez un foyer ou souhaitez vérifier vos contrats ?
L'assurance ménage concerne vos biens selon les risques couverts. La responsabilité civile privée peut intervenir pour certains dommages causés à des tiers, selon les conditions de la police.
Pour comprendre les différences et examiner les éventuels doublons, commencez par notre page [assurance habitation](page:household).
### Assurance vie et prévoyance
Les besoins de prévoyance changent avec la situation familiale et professionnelle.
Assurance vie, protection financière des proches et solutions liées au troisième pilier répondent à des objectifs distincts.
Les coûts et conditions doivent être étudiés avant toute décision à long terme.
Retrouvez les principaux sujets sur notre page [assurance vie et prévoyance](page:life).
### Protection juridique
Une assurance protection juridique peut apporter une assistance dans certains litiges, selon les domaines couverts et les conditions du contrat.
Les plafonds, exclusions et délais d'attente sont des éléments importants à examiner.
Découvrez notre page dédiée à l'[assurance protection juridique](page:legal-protection).
### Assurance voyage
Selon le contrat, une assurance voyage peut inclure des garanties liées à l'annulation, à l'assistance à l'étranger ou à d'autres imprévus.
Les garanties et exclusions varient selon les produits.
Consultez notre page [assurance voyage](page:travel).
### Assurance animaux
Vous souhaitez examiner une couverture pour votre chien ou votre chat ?
Les contrats peuvent prévoir différentes conditions concernant les frais vétérinaires, plafonds et exclusions.
Découvrez notre page [assurance animaux](page:pets).
> Poser ma question à COLOS

## Un courtier pour Lausanne, avec un bureau à Renens
COLOS SA possède son siège à Evionnaz, dans le canton du Valais, et indique un bureau de vente à la Rue de Lausanne 75, 1020 Renens, dans le canton de Vaud.
Si vous recherchez un courtier en assurances à Lausanne, cette implantation à Renens vous permet d'adresser votre demande à une équipe présente dans la région.
Que vous habitiez Lausanne, Renens ou une commune voisine, commencez par expliquer la démarche envisagée :
- Demander un conseil sur une nouvelle assurance.
- Faire examiner une police existante.
- Comprendre les garanties de votre couverture.
- Explorer différentes possibilités d'assurance.
- Préparer un changement de contrat.
Le formulaire facilite ce premier contact.
Si vous souhaitez vous déplacer, convenez au préalable des modalités d'un rendez-vous avec l'équipe.
> Contacter le bureau de Renens

## Comment se déroule votre demande ?
### 1. Décrivez votre besoin
Indiquez votre type d'assurance, vos coordonnées et, si vous le souhaitez, une courte explication.
Quelques mots suffisent :
- « Comparer mon assurance complémentaire »
- « Assurance pour une nouvelle voiture »
- « Revoir mes contrats ménage et RC »
Vous n'avez pas besoin de saisir des informations médicales ou financières détaillées dans ce premier formulaire.
### 2. Votre demande arrive chez COLOS
Après l'envoi, votre demande est transmise à l'équipe afin qu'elle puisse vous contacter.
Ce formulaire ne génère pas automatiquement une police ou un prix personnalisé.
Il permet d'ouvrir la conversation sur vos besoins.
### 3. Vous clarifiez les prochaines étapes
L'échange permet de préciser les informations utiles pour examiner les options pertinentes.
Avant de décider, prenez le temps de comprendre les garanties, exclusions, franchises, durée contractuelle et éventuels frais.
Les conditions définitives restent celles des documents remis pour chaque produit.
> Envoyer ma demande maintenant

## Des informations d'entreprise vérifiables
Vous confiez des informations personnelles lorsque vous demandez un conseil en assurances.
Il est donc normal de vouloir savoir à qui vous vous adressez.
COLOS SA publie ses coordonnées professionnelles, son siège à Evionnaz, son bureau de vente à Renens ainsi que ses informations légales.
Vous pouvez consulter nos [mentions légales](page:legal) et notre [politique de confidentialité](page:privacy) avant de remplir le formulaire.
Une comparaison utile doit aussi exposer ses limites : tous les contrats ne se valent pas, les conditions d'acceptation diffèrent et la solution la moins chère n'est pas toujours la plus appropriée.
Nous ne promettons ni économie garantie ni devis instantané.
Nous vous invitons plutôt à présenter votre situation pour obtenir une réponse adaptée.
`),
  faq: {
    h2: 'Questions fréquentes sur les courtiers en assurances à Lausanne',
    items: faq(`
### Pourquoi passer par un courtier en assurances près de Lausanne ?
Un courtier peut vous aider à clarifier vos besoins, à examiner les différences entre contrats et à préparer vos questions avant une décision.
C'est particulièrement utile lorsque vous avez plusieurs assurances ou des conditions difficiles à comparer.
Le choix final d'une assurance vous appartient.
### COLOS possède-t-elle une agence dans Lausanne même ?
COLOS indique un bureau de vente à Renens, Rue de Lausanne 75, 1020 Renens, près de Lausanne, ainsi qu'un siège à Evionnaz.
Vous pouvez envoyer une demande depuis cette page, quel que soit votre quartier.
### Dois-je déjà avoir reçu une offre d'assurance ?
Non. Vous pouvez contacter COLOS pour examiner un contrat existant, discuter d'une nouvelle couverture ou comprendre les points à comparer.
Si vous disposez déjà d'une offre, signalez-le simplement dans votre message. L'équipe pourra vous indiquer les informations nécessaires.
### Puis-je faire vérifier mes contrats actuels ?
Oui, vous pouvez demander un échange au sujet de vos couvertures actuelles.
Précisez les contrats concernés et ce que vous souhaitez comprendre : garanties, franchise, exclusion, renouvellement ou éventuel doublon.
Ne transmettez pas de documents sensibles dans le premier formulaire si ce n'est pas nécessaire.
### Quel est le prix d'un conseil ou d'un service de courtage ?
Les modalités de rémunération et les éventuels frais doivent être clarifiés pour votre demande avant tout engagement.
Si ce point est déterminant pour vous, mentionnez-le directement dans le formulaire afin de demander une explication explicite.
### Le formulaire me donne-t-il un devis immédiatement ?
Non. Il transmet votre demande à COLOS pour permettre un contact et préciser vos besoins.
Un devis, lorsqu'il est possible, dépend du type d'assurance, de votre situation et des informations nécessaires à l'étude de la couverture.
### L'envoi du formulaire m'engage-t-il à souscrire une assurance ?
Non. Envoyer une demande de contact n'équivaut pas à signer une proposition ni à modifier votre assurance actuelle.
Une éventuelle souscription fait l'objet d'étapes et de documents distincts.
### Quelles informations dois-je préparer ?
Pour commencer, votre nom, un moyen de contact et le type d'assurance suffisent.
Lors de l'échange, une police existante ou une offre peut être utile.
Les données personnelles sensibles ne doivent être communiquées que lorsqu'elles sont nécessaires, par un canal approprié.
### Puis-je demander un conseil pour plusieurs assurances à la fois ?
Oui. Mentionnez simplement les catégories concernées dans le champ libre, par exemple maladie, auto et responsabilité civile.
Cela aidera l'équipe à comprendre l'objet de votre demande avant de vous contacter.
`),
  },
  closing: section(`
## Vous cherchez un courtier en assurances près de Lausanne ?
Expliquez ce que vous souhaitez assurer ou revoir.
Avec COLOS SA, la première étape est simple : choisissez la catégorie, laissez vos coordonnées et envoyez votre demande.
Vous pourrez ensuite discuter de vos questions avec l'équipe, sans devoir prendre une décision dans l'immédiat.
> Demander un conseil à COLOS
~ COLOS SA — Bureau de vente : Rue de Lausanne 75, 1020 Renens. Siège : 1902 Evionnaz.
`),
  more: {
    h2: 'Pour aller plus loin',
    links: [
      ['Nous contacter', 'page:contact'],
      ['Découvrir les assurances proposées par COLOS', 'page:services'],
      ['À propos de COLOS', 'page:about'],
    ],
  },
}

export default body
