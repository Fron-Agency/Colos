import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (fr-CH) of DE-09 « krankenkassenofferte ». Not published until reviewed.
// Time-sensitive: section on the 30 November 2026 deadline.
const body: LandingBody = {
  h1: 'Demander une offre d’assurance maladie : que souhaitez-vous assurer ?',
  intro: md(`
Vous souhaitez trouver une nouvelle caisse maladie, vérifier votre prime mensuelle ou conclure une assurance complémentaire ?
Vous avez peut-être déjà reçu une offre et voulez savoir si les prestations correspondent à vos besoins.
Pour une **offre d’assurance maladie en Suisse**, tout dépend de ce que vous souhaitez réellement assurer. L’assurance de base et les assurances complémentaires facultatives fonctionnent en effet différemment.
COLOS SA est votre interlocuteur si vous souhaitez discuter d’offres d’assurance ou faire une demande personnelle.
> Demander une offre d’assurance maladie
~ Vous envoyez une demande de contact à COLOS. Il n’y a pas de calcul automatique de prime ni de conclusion d’assurance.
`),
  sections: sections(`
## De quelle offre avez-vous besoin ?
### Je cherche une nouvelle assurance de base
Vous souhaitez vérifier votre assurance maladie obligatoire ou changer de caisse maladie.
Les prestations de l’assurance de base sont fixées par la loi. Les primes varient toutefois selon la caisse, le domicile, la franchise et le modèle d’assurance.
Vous pouvez comparer directement les primes officielles sur [Priminfo](https://www.priminfo.admin.ch/fr/praemien).
Si vous avez ensuite des questions sur votre choix, vous pouvez contacter COLOS.
> Parler de l’assurance de base
### Je m’intéresse à une assurance complémentaire
Vous souhaitez peut-être des prestations supplémentaires pour les soins dentaires, certains séjours hospitaliers ou d’autres domaines de santé.
Une comparaison précise est ici particulièrement importante.
Les assurances complémentaires peuvent différer nettement en matière de prestations, de délais d’attente, de coûts et d’exclusions.
De plus, l’admission n’est pas garantie. Un assureur peut exiger un examen de l’état de santé.
> Demander une assurance complémentaire
### J’ai déjà une offre d’assurance maladie
Vous avez reçu une offre mais ne comprenez pas toutes les conditions ?
Vous voulez peut-être savoir si une franchise plus élevée est judicieuse, quelles restrictions comporte un modèle d’assurance ou en quoi deux assurances complémentaires diffèrent.
Décrivez votre question dans le formulaire. COLOS peut vous contacter pour clarifier la suite.
> Discuter d’une offre existante
`),
  form: {
    id: 'demande-offre-assurance-maladie',
    heading: 'Demander votre offre d’assurance maladie à COLOS',
    intro: [],
    title: 'Quelle assurance souhaitez-vous vérifier ?',
    description:
      'Choisissez votre demande et laissez vos coordonnées. COLOS peut ensuite vous contacter personnellement.',
    topicLabel: 'Ma demande',
    topics: [
      'Assurance de base',
      'Assurance complémentaire',
      'Vérifier une offre existante',
      'Assurance de base et complémentaire',
      'Je ne suis pas encore sûr',
    ],
    postcode: false,
    submit: 'Envoyer ma demande',
    disclaimer: [
      'En envoyant ce formulaire, vous autorisez COLOS à vous contacter au sujet de votre demande. Aucune assurance existante n’est résiliée, aucune nouvelle assurance n’est conclue et aucune offre automatique n’est établie.',
      'Merci de ne pas indiquer ici de diagnostics, de documents médicaux ou d’autres informations de santé sensibles.',
    ],
  },
  faq: {
    h2: 'Questions fréquentes sur l’offre d’assurance maladie',
    items: faq(`
### Comment demander une offre d’assurance maladie ?
Pour l’assurance de base obligatoire, vous pouvez comparer directement les primes approuvées, puis vous inscrire auprès d’une caisse maladie.
Pour une assurance complémentaire, vous pouvez demander une offre à un assureur.
Si vous avez besoin d’aide pour choisir ou examiner une offre, vous pouvez contacter COLOS.
### Une offre d’assurance maladie est-elle gratuite ?
Vous pouvez comparer gratuitement les primes officielles de l’assurance de base sur Priminfo.
Pour un conseil par un intermédiaire, la rémunération et d’éventuels coûts directs devraient être expliqués avant tout mandat.
### Quelle caisse maladie propose l’offre la moins chère pour 2027 ?
Cela dépend notamment de votre domicile, de votre âge, de votre franchise et de votre modèle d’assurance.
Une caisse peut être avantageuse dans une région et pas dans une autre.
Comparez donc les offres pour votre situation personnelle.
### Puis-je obtenir une offre sans questionnaire de santé ?
Pour l’assurance de base obligatoire, vous n’avez pas à passer d’examen médical de santé.
Pour les assurances complémentaires, en revanche, des questions de santé ou d’autres conditions d’admission peuvent s’appliquer.
### Ai-je besoin d’une offre pour changer de caisse maladie ?
Non, une offre préalable n’est pas nécessaire pour changer d’assurance de base obligatoire.
Vous pouvez vous inscrire directement auprès du nouvel assureur et résilier votre assurance de base actuelle dans les délais.
### Puis-je demander une offre pour toute la famille ?
Oui. Vous pouvez faire une demande concernant plusieurs membres de la famille.
Comme l’âge, le modèle d’assurance et la franchise influencent les primes, les données individuelles devront ensuite être examinées séparément.
### Puis-je changer uniquement d’assurance de base ?
Oui.
Vous pouvez conserver votre assurance complémentaire actuelle et conclure votre assurance de base obligatoire auprès d’un autre assureur.
### Pourquoi deux offres d’assurance complémentaire diffèrent-elles autant ?
Les assurances complémentaires peuvent comporter des prestations, plafonds de couverture, quotes-parts, exclusions et conditions différents.
Ne comparez donc pas uniquement la prime.
### Puis-je faire vérifier par COLOS une offre déjà reçue ?
Vous pouvez envoyer une demande de contact à COLOS et décrire les questions que vous vous posez sur votre offre.
L’équipe peut clarifier avec vous le type de soutien possible.
### Est-ce que je reçois immédiatement un prix après le formulaire ?
Non.
Le formulaire transmet d’abord votre demande à COLOS.
Une offre individuelle peut nécessiter d’autres informations. Vous pouvez consulter à tout moment les primes officielles de l’assurance de base directement sur Priminfo.
### Dois-je aussi conclure de nouvelles assurances complémentaires auprès d’une nouvelle caisse ?
Non.
L’assurance de base obligatoire et l’assurance complémentaire facultative sont des contrats distincts.
Elles peuvent être conclues auprès de compagnies différentes.
### Une assurance complémentaire peut-elle refuser ma demande ?
Oui.
Contrairement à l’assurance de base, il n’existe pas d’obligation générale d’admission pour les assurances complémentaires facultatives.
Un assureur peut refuser l’admission ou la proposer à certaines conditions.
`),
  },
  after: sections(`
## Quelles données influencent la prime d’assurance maladie ?
Pour l’assurance de base obligatoire, les données suivantes sont surtout déterminantes :
| Donnée | Pourquoi elle compte |
| Domicile | Les primes varient selon le canton et la région de primes |
| Âge | Des catégories de primes différentes s’appliquent aux enfants, jeunes adultes et adultes |
| Franchise | Une franchise plus élevée entraîne normalement une prime plus basse |
| Modèle d’assurance | Les modèles médecin de famille, HMO et télémédecine peuvent être moins chers |
| Couverture accidents | Elle peut être exclue à certaines conditions |
### Un exemple concret
Vous habitez à Berne et avez une franchise de 300 francs.
Une personne du même âge à Lausanne peut payer un autre montant pour un modèle comparable.
Même deux personnes au même domicile peuvent obtenir des primes différentes si elles choisissent des franchises ou des modèles d’assurance différents.
C’est pourquoi une affirmation générale comme « Cette caisse coûte 250 francs » n’est pas fiable sans autres informations.
! Important : les primes de l’assurance de base sont approuvées par l’Office fédéral de la santé publique. Vous n’avez pas besoin de donner d’abord vos coordonnées personnelles à un courtier pour les calculer.
Si vous souhaitez de l’aide pour choisir, notre demande de contact est prévue à cet effet.

## Assurance de base ou complémentaire : la différence pour l’offre
Pour l’assurance de base, vous pouvez vous inscrire auprès d’une caisse maladie qui propose l’assurance obligatoire des soins à votre domicile.
La caisse doit vous accepter quel que soit votre état de santé.
Vous n’avez pas besoin de demander d’abord une offre pour vous inscrire.
Pour les assurances complémentaires facultatives, la situation est différente.
Les assureurs peuvent y fixer leurs propres prestations, conditions d’admission et primes.
Avant de décider, vérifiez donc en particulier :
### Quelles prestations sont payées ?
Par exemple certains traitements ambulatoires, des prestations hospitalières supplémentaires ou d’autres prestations convenues.
### Quelles exclusions existent ?
Toutes les assurances complémentaires ne couvrent pas tous les traitements ni tous les besoins de santé existants.
### Quels sont les coûts ?
Tenez compte non seulement de la prime mensuelle, mais aussi d’éventuelles quotes-parts, limites de prestations et conditions.
### Quelle est la durée du contrat ?
Vérifiez la durée du contrat et les possibilités de résiliation ultérieure.
Ne choisissez pas une assurance complémentaire uniquement sur la base de son nom ou d’un message publicitaire.

## Déjà assuré ? Vérifiez ces trois points
Si vous êtes déjà assuré, vous n’avez pas à tout reconclure automatiquement.
### 1. Avez-vous la bonne franchise ?
Une franchise élevée peut réduire vos coûts mensuels.
Mais si vous avez besoin de prestations médicales imprévues, vous payez d’abord davantage vous-même.
Une franchise basse peut être judicieuse en cas de frais de santé plus élevés.
### 2. Votre modèle d’assurance vous convient-il ?
Avec un modèle médecin de famille, vous devez normalement d’abord vous adresser au cabinet convenu.
Avec un modèle de télémédecine, une première consultation téléphonique ou numérique est souvent prévue.
Si vous ne respectez pas ces règles, des inconvénients peuvent survenir selon le contrat.
Vérifiez que le modèle correspond à la prise en charge médicale que vous préférez.
### 3. Avez-vous déjà des couvertures complémentaires adaptées ?
Avant de demander une nouvelle assurance complémentaire, vérifiez vos prestations existantes.
Certaines prestations sont peut-être déjà assurées.
Une couverture existante qui ne serait plus disponible lors d’une nouvelle conclusion peut aussi avoir de la valeur.
Vous souhaitez discuter de votre situation de manière générale ? Notre page sur le [conseil en assurance maladie](page:health) explique en détail les franchises, les modèles et les assurances complémentaires.
> Faire vérifier mon assurance maladie actuelle

## Comment se déroule votre demande chez COLOS ?
### Vous faites une demande.
Vous choisissez si vous souhaitez parler de l’assurance de base, d’une assurance complémentaire ou d’une offre déjà reçue.
### COLOS clarifie votre demande.
Un membre de l’équipe peut vous contacter et vous demander quelles informations sont nécessaires.
### Vous discutez des prochaines étapes possibles.
Il peut s’agir de mieux comprendre une offre existante ou de clarifier quelles solutions d’assurance entrent en ligne de compte.
Les assureurs et produits que COLOS peut prendre en compte dans votre cas devraient être expliqués de manière transparente.
Une offre concrète dépend du type d’assurance et des informations nécessaires.
Vous décidez vous-même si vous souhaitez aller plus loin.

## Offre d’assurance maladie pour 2027 : pensez aux délais
Si vous souhaitez changer d’assurance de base au 1er janvier 2027, votre résiliation doit parvenir à votre caisse actuelle **au plus tard le 30 novembre 2026**.
C’est la date de réception par l’assureur qui fait foi.
Inscrivez-vous en même temps auprès de la nouvelle caisse souhaitée. Vous trouverez un guide étape par étape dans notre article [Changer de caisse maladie](page:switch-health).
Vous n’avez pas besoin d’attendre un conseil ou une offre pour préparer les démarches nécessaires au changement d’assurance de base.
Pour les assurances complémentaires, ce sont les délais de résiliation contractuels qui s’appliquent.
**Ne résiliez une assurance complémentaire existante qu’après avoir vérifié les conséquences et reçu par écrit la confirmation d’admission pour la nouvelle couverture souhaitée.**
Cette information concerne le changement au 1er janvier 2027. Pour les années suivantes, les dates en vigueur doivent être vérifiées.
`),
  closing: section(`
## Vous avez des questions sur une offre d’assurance maladie ?
Vous souhaitez peut-être surtout vérifier votre prime mensuelle. Vous cherchez peut-être une assurance complémentaire ou avez déjà une offre que vous voulez mieux comprendre.
Vous n’avez pas encore à prendre de décision.
Décrivez brièvement votre demande à COLOS. Il sera ainsi possible de clarifier le soutien qui vous convient.
> Demander une offre d’assurance maladie maintenant
~ Demande de contact personnelle. Pas de calcul automatique de prime, pas d’économie garantie et pas de conclusion d’assurance.
`),
  more: {
    h2: 'Plus d’informations',
    links: [
      ['Conseil en assurance maladie en Suisse', 'page:health'],
      ['Changer de caisse maladie pour 2027', 'page:switch-health'],
      ['Toutes les prestations d’assurance', 'page:services'],
      ['Contacter COLOS', 'page:contact'],
      ['À propos de COLOS', 'page:about'],
      ['Informations légales', 'page:legal'],
    ],
  },
}

export default body
