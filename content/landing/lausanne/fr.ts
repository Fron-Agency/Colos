import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: FR-02 « courtier assurance lausanne », revised to health insurance only
// (COLOS_CH_FINAL_HEALTH_ONLY spec §8 #48). French only. The URL is kept until a slug
// change is approved; COLOS has a sales office in Renens, not in Lausanne itself.
const body: LandingBody = {
  h1: 'Conseil en assurance maladie près de Lausanne',
  intro: md(`
Vous habitez Lausanne ou sa région et souhaitez revoir votre assurance maladie ?
COLOS SA vous accompagne depuis son bureau de vente à Renens, à proximité de Lausanne. Expliquez-nous votre situation : nous vous aiderons à clarifier vos besoins et les points à comparer.
Prime 2027, franchise, modèle de soins, couverture accident ou changement de caisse : une bonne décision commence par des informations compréhensibles.
Vous n'avez pas besoin de choisir une caisse maladie ou de connaître les termes techniques avant de nous contacter.
> Demander un conseil en assurance maladie
~ Votre demande est transmise à l'équipe COLOS. L'envoi du formulaire ne résilie ni ne souscrit aucune assurance.
`),
  sections: [],
  form: {
    id: 'demande-conseil',
    heading: 'Parlons de votre assurance maladie à Lausanne et Renens',
    intro: [
      'Vous souhaitez faire examiner votre assurance de base actuelle ou préparer un changement de caisse ?',
      'Choisissez votre demande et laissez-nous les coordonnées nécessaires pour vous répondre.',
    ],
    title: 'Demander un conseil en assurance maladie',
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
## Un conseil en assurance maladie centré sur votre situation
Comparer l'assurance maladie ne se résume pas à repérer la prime la plus basse.
Deux offres peuvent afficher un prix proche tout en prévoyant une franchise, un modèle de soins ou une couverture accident différents.
Pour choisir utilement, il faut partir de votre situation : composition du ménage, enfants, fréquence des consultations, médecin de famille et assurances complémentaires déjà souscrites.
Vous pouvez venir avec votre police actuelle, votre nouvelle prime 2027 ou simplement une question.
L'objectif du premier contact est de comprendre votre demande et de préciser les points à examiner, sans vous imposer un choix dès le formulaire.
> Faire examiner mon assurance maladie

## Les sujets que nous pouvons examiner avec vous
### Assurance de base (LAMal)
Les prestations de l'assurance de base sont définies par la loi. Les primes varient notamment selon la région de primes, l'âge, la franchise, le modèle de soins et la couverture accident.
Consultez notre page consacrée à l'[assurance maladie en Suisse](page:health) pour les notions essentielles.
### Franchise et modèle de soins
Une franchise plus élevée réduit la prime, mais augmente votre participation aux coûts. Les modèles médecin de famille, HMO ou télémédecine peuvent réduire la prime en échange de règles d'accès aux soins.
Le [calculateur de primes](page:calculator) vous permet de comparer les primes 2027 publiées sur Priminfo pour votre localité, y compris pour plusieurs membres du foyer.
### Changer de caisse maladie
Pour un changement au 1er janvier 2027, votre assureur actuel doit recevoir la résiliation de l'assurance de base au plus tard le 30 novembre 2026.
Le changement au 1er juillet est soumis à des conditions particulières : franchise ordinaire et modèle standard avec libre choix du médecin.
Retrouvez les étapes et un modèle de lettre dans notre guide [changer de caisse maladie](page:switch-health).
### Assurances complémentaires
L'assurance de base et les complémentaires sont des contrats distincts. Les prestations, exclusions et conditions d'admission des complémentaires varient selon les produits.
Ne résiliez pas une complémentaire avant d'avoir obtenu une confirmation écrite d'une nouvelle couverture.
> Poser ma question à COLOS

## Un bureau à Renens, près de Lausanne
COLOS SA possède son siège à Evionnaz, dans le canton du Valais, et un bureau de vente à la Rue de Lausanne 75, 1020 Renens, dans le canton de Vaud.
COLOS n'a pas d'agence dans la ville de Lausanne même : le bureau de Renens permet d'adresser votre demande à une équipe présente dans la région.
Que vous habitiez Lausanne, Renens ou une commune voisine, commencez par expliquer la démarche envisagée :
- Comprendre votre nouvelle prime 2027.
- Choisir une franchise ou un modèle de soins.
- Préparer un changement de caisse maladie.
- Assurer un nouveau-né ou un enfant.
- S'assurer après une arrivée en Suisse.
Le formulaire facilite ce premier contact.
Si vous souhaitez vous déplacer, convenez au préalable des modalités d'un rendez-vous avec l'équipe.
> Contacter le bureau de Renens

## Comment se déroule votre demande ?
### 1. Décrivez votre besoin
Choisissez votre demande, indiquez vos coordonnées et, si vous le souhaitez, une courte explication.
Quelques mots suffisent :
- « Comparer ma prime 2027 »
- « Quelle franchise pour notre famille ? »
- « Changer de caisse au 1er janvier »
Ne saisissez pas de diagnostic ni d'informations médicales détaillées dans ce premier formulaire.
### 2. Votre demande arrive chez COLOS
Après l'envoi, votre demande est transmise à l'équipe afin qu'elle puisse vous contacter.
Ce formulaire ne génère pas automatiquement une police ni une prime personnalisée.
### 3. Vous clarifiez les prochaines étapes
L'échange permet de préciser les informations utiles pour examiner les options pertinentes.
Avant de décider, prenez le temps de comprendre la franchise, le modèle de soins, la quote-part et les éventuels frais.
Les conditions définitives restent celles des documents de l'assureur.
> Envoyer ma demande maintenant

## Des informations d'entreprise vérifiables
Vous confiez des informations personnelles lorsque vous demandez un conseil.
Il est donc normal de vouloir savoir à qui vous vous adressez.
COLOS SA publie ses coordonnées professionnelles, son siège à Evionnaz, son bureau de vente à Renens ainsi que ses informations légales.
Vous pouvez consulter nos [mentions légales](page:legal) et notre [politique de confidentialité](page:privacy) avant de remplir le formulaire.
Nous ne promettons ni économie garantie ni offre instantanée.
`),
  faq: {
    h2: 'Questions fréquentes sur le conseil en assurance maladie près de Lausanne',
    items: faq(`
### Pourquoi demander un conseil en assurance maladie ?
Un conseil peut vous aider à comprendre votre prime, votre franchise et votre modèle de soins, et à préparer vos questions avant une décision.
Le choix final de votre caisse maladie vous appartient.
### COLOS possède-t-elle une agence dans Lausanne même ?
Non. COLOS indique un bureau de vente à Renens, Rue de Lausanne 75, 1020 Renens, près de Lausanne, ainsi qu'un siège à Evionnaz.
Vous pouvez envoyer une demande depuis cette page, quel que soit votre quartier.
### Quelle est la date limite pour changer de caisse pour 2027 ?
Pour un changement au 1er janvier 2027, votre assureur actuel doit recevoir la résiliation au plus tard le 30 novembre 2026.
N'attendez pas la réponse à une demande de conseil pour respecter ce délai.
### La caisse maladie peut-elle me refuser en raison de mon état de santé ?
L'assurance de base ne peut en principe pas refuser une personne soumise à l'obligation d'assurance dans sa zone d'activité. Les complémentaires obéissent à d'autres conditions.
### Quel est le prix d'un conseil ?
Les modalités de rémunération et les éventuels frais doivent être clarifiés avant tout engagement.
Si ce point est déterminant pour vous, mentionnez-le directement dans le formulaire.
### Le formulaire me donne-t-il une offre immédiatement ?
Non. Il transmet votre demande à COLOS pour permettre un contact et préciser vos besoins.
Pour une estimation des primes 2027, vous pouvez utiliser notre calculateur, basé sur les primes publiées sur Priminfo.
### L'envoi du formulaire change-t-il ma caisse maladie ?
Non. Envoyer une demande de contact ne résilie pas votre assurance actuelle et ne souscrit aucune nouvelle assurance.
### Quelles informations dois-je préparer ?
Pour commencer, votre nom, un moyen de contact et l'objet de votre demande suffisent.
Lors de l'échange, votre police actuelle ou votre avis de prime 2027 peut être utile. Ne transmettez pas de données médicales dans le formulaire.
`),
  },
  closing: section(`
## Vous cherchez un conseil en assurance maladie près de Lausanne ?
Expliquez ce que vous souhaitez comprendre ou revoir.
Avec COLOS SA, la première étape est simple : choisissez votre demande, laissez vos coordonnées et envoyez le formulaire.
> Demander un conseil à COLOS
~ COLOS SA — Bureau de vente : Rue de Lausanne 75, 1020 Renens. Siège : 1902 Evionnaz.
`),
  more: {
    h2: 'Pour aller plus loin',
    links: [
      ['Assurance maladie en Suisse', 'page:health'],
      ['Changer de caisse maladie', 'page:switch-health'],
      ['Calculateur de primes', 'page:calculator'],
      ['Nous contacter', 'page:contact'],
    ],
  },
}

export default body
