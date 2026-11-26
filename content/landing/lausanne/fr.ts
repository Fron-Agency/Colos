import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: FR-02 « courtier assurance lausanne », repositioned on 2026-11-25 from health-only to
// general brokerage (all insurance lines, owner decision of 2026-11-25). French source; DE and
// EN are translations. Facts used: sales office Rue de Lausanne 75, 1020 Renens; head office
// Route du Simplon 51, 1902 Evionnaz; no office in the city of Lausanne. No dated deadlines.
const body: LandingBody = {
  h1: 'Courtier en assurances près de Lausanne',
  intro: md(`
Vous habitez Lausanne ou sa région et souhaitez faire le point sur vos assurances ?
COLOS SA est un courtier en assurances qui vous accompagne depuis son bureau de vente à Renens, à proximité de Lausanne.
Assurance maladie, voiture, ménage, responsabilité civile privée, prévoyance, protection juridique, voyage ou animaux : expliquez-nous votre situation, nous vous aidons à clarifier vos besoins et les points à comparer.
Vous n'avez pas besoin de connaître les termes techniques ni d'avoir choisi un assureur avant de nous contacter.
> Demander un conseil
~ Votre demande est transmise à l'équipe COLOS. L'envoi du formulaire ne résilie ni ne souscrit aucune assurance.
`),
  sections: [],
  form: {
    id: 'demande-conseil',
    heading: 'Parlons de vos assurances, à Lausanne et dans la région',
    intro: [
      'Vous souhaitez faire examiner un contrat existant, assurer un nouveau véhicule ou un nouveau logement, ou préparer un changement d’assureur ?',
      'Choisissez le type d’assurance concerné et laissez-nous les coordonnées nécessaires pour vous répondre.',
    ],
    title: 'Demander un conseil en assurances',
    description: 'Indiquez votre demande et vos coordonnées. Ne communiquez pas de diagnostic médical dans ce formulaire.',
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: 'Envoyer ma demande',
    disclaimer: [
      'Vos informations sont utilisées pour traiter votre demande de contact. Consultez notre politique de confidentialité.',
    ],
  },
  after: sections(`
## Un courtier pour l'ensemble de vos assurances
Vos assurances sont souvent souscrites à des moments différents, auprès de plusieurs compagnies, sans vue d'ensemble.
Un courtier vous aide à regarder ces contrats ensemble : ce qui est couvert, ce qui se recoupe et ce qui manque peut-être.
COLOS SA vous conseille notamment pour :
- l'[assurance maladie](page:health), de base (LAMal) et complémentaire, avec notre [calculateur de primes](page:calculator) ;
- l'[assurance voiture](page:car) : responsabilité civile, casco partielle ou complète ;
- l'[assurance ménage](page:household) pour vos biens et la [responsabilité civile privée](page:liability) pour les dommages causés à des tiers ;
- l'[assurance vie et la prévoyance](page:life), dont le 3e pilier ;
- la [protection juridique](page:legal-protection), l'[assurance voyage](page:travel) et l'[assurance pour animaux](page:pets).
Vous pouvez venir avec une police actuelle, une offre reçue ou simplement une question.
> Faire examiner mes assurances

## Un bureau à Renens, près de Lausanne
COLOS SA possède son siège à Evionnaz, dans le canton du Valais, et un bureau de vente à la Rue de Lausanne 75, 1020 Renens, dans le canton de Vaud.
COLOS n'a pas d'agence dans la ville de Lausanne même : le bureau de Renens permet d'adresser votre demande à une équipe présente dans la région.
Si vous souhaitez vous déplacer, convenez au préalable des modalités d'un rendez-vous avec l'équipe.
> Contacter le bureau de Renens

## Les demandes que nous recevons le plus souvent
### Assurance maladie
Comprendre une nouvelle prime, choisir une franchise ou un modèle de soins, préparer un changement de caisse ou assurer un enfant.
Les primes de l'assurance de base dépendent notamment de votre commune de domicile (région de primes), de votre âge, de la franchise et du modèle choisi. Le [calculateur](page:calculator) les compare pour votre localité.
Pour un changement au 1er janvier, la résiliation de l'assurance de base doit parvenir à votre assureur au plus tard le 30 novembre. Les étapes sont détaillées dans notre guide [changer de caisse maladie](page:switch-health).
### Voiture et mobilité
Nouveau véhicule, leasing, hausse de prime ou hésitation entre casco partielle et complète.
La responsabilité civile des véhicules à moteur est obligatoire en Suisse ; les couvertures casco sont facultatives et dépendent de la valeur du véhicule et de votre situation.
### Logement, déménagement et famille
Un déménagement dans la région, l'arrivée d'un enfant ou une nouvelle vie à deux sont de bons moments pour revoir l'assurance ménage, la responsabilité civile privée et la prévoyance.
Si vous venez d'arriver en Suisse, notre guide pour les [nouveaux arrivants](page:health-newcomers) résume les obligations d'assurance maladie.

## Comment se déroule votre demande ?
### 1. Décrivez votre besoin
Choisissez le type d'assurance, indiquez vos coordonnées et, si vous le souhaitez, une courte explication. Quelques mots suffisent, par exemple « revoir mon assurance ménage après un déménagement ».
### 2. Votre demande arrive chez COLOS
Après l'envoi, votre demande est transmise à l'équipe afin qu'elle puisse vous contacter.
Ce formulaire ne génère ni police ni prime personnalisée.
### 3. Vous clarifiez les prochaines étapes
L'échange permet de préciser les informations utiles pour examiner les options pertinentes.
Les conditions définitives restent celles des documents de l'assureur, et la décision vous appartient.
> Envoyer ma demande maintenant

## Des informations d'entreprise vérifiables
Vous confiez des informations personnelles lorsque vous demandez un conseil : il est normal de vouloir savoir à qui vous vous adressez.
COLOS SA publie ses coordonnées professionnelles, son siège à Evionnaz, son bureau de vente à Renens et ses informations légales.
Consultez nos [mentions légales](page:legal) et notre [politique de confidentialité](page:privacy) avant de remplir le formulaire.
Nous ne promettons ni économie garantie ni offre instantanée.
`),
  faq: {
    h2: 'Questions fréquentes sur notre courtage en assurances près de Lausanne',
    items: faq(`
### Que fait un courtier en assurances ?
Un courtier vous aide à comprendre vos besoins, à lire vos contrats et à comparer des solutions d'assurance. Le choix final de votre assurance vous appartient.
### COLOS possède-t-elle une agence dans Lausanne même ?
Non. COLOS dispose d'un bureau de vente à Renens, Rue de Lausanne 75, 1020 Renens, près de Lausanne, et de son siège à Evionnaz.
Vous pouvez envoyer une demande depuis cette page, quel que soit votre quartier ou votre commune.
### Pour quelles assurances puis-je vous contacter ?
Assurance maladie (de base et complémentaire), voiture, ménage, responsabilité civile privée, vie et prévoyance, protection juridique, voyage et animaux.
### Le calculateur de primes concerne-t-il toutes les assurances ?
Non. Le calculateur compare les primes de l'assurance maladie de base publiées sur Priminfo. Pour les autres assurances, le formulaire vous pose quelques questions courtes selon le type d'assurance choisi.
### Quel est le prix d'un conseil ?
Les modalités de rémunération et les éventuels frais doivent être clarifiés avant tout engagement.
Si ce point est déterminant pour vous, mentionnez-le directement dans le formulaire.
### Le formulaire me donne-t-il une offre immédiatement ?
Non. Il transmet votre demande à COLOS pour permettre un contact et préciser vos besoins.
### L'envoi du formulaire résilie-t-il mon contrat actuel ?
Non. Envoyer une demande de contact ne résilie aucune assurance et n'en souscrit aucune nouvelle.
### Quelles informations dois-je préparer ?
Pour commencer, votre nom, un moyen de contact et l'objet de votre demande suffisent.
Lors de l'échange, votre police actuelle ou l'offre reçue peut être utile. Ne transmettez pas de données médicales dans le formulaire.
`),
  },
  closing: section(`
## Vous cherchez un courtier en assurances près de Lausanne ?
Expliquez ce que vous souhaitez comprendre ou revoir.
Avec COLOS SA, la première étape est simple : choisissez le type d'assurance, laissez vos coordonnées et envoyez le formulaire.
> Demander un conseil à COLOS
~ COLOS SA — Bureau de vente : Rue de Lausanne 75, 1020 Renens. Siège : Route du Simplon 51, 1902 Evionnaz.
`),
  more: {
    h2: 'Pour aller plus loin',
    links: [
      ['Nos assurances', 'page:services'],
      ['Assurance maladie en Suisse', 'page:health'],
      ['Calculateur de primes', 'page:calculator'],
      ['Nous contacter', 'page:contact'],
    ],
  },
}

export default body
