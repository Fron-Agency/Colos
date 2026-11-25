import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: COLOS 5-page package, Article FR 1/5 « Newcomers » (fr-CH source draft, 25 Nov 2026).
// Editorial/developer notes from the source are not rendered. Draft until owner, legal and editorial approval.
const body: LandingBody = {
  h1: 'Assurance-maladie pour les nouveaux arrivants en Suisse : les étapes essentielles',
  intro: md(`
Un déménagement en Suisse implique une série de démarches : chercher un logement, annoncer son arrivée à la commune, commencer un emploi ou une formation, organiser les services essentiels. L’assurance-maladie fait partie de ces décisions qu’il vaut mieux anticiper.
Cette page explique qui doit s’assurer, dans quel délai, ce qui est réellement comparable dans l’assurance de base et comment préparer votre choix sans précipitation.
`),
  sections: sections(`
## Vous vous installez en Suisse ? Commencez par clarifier votre assurance-maladie
Une police choisie trop vite peut être mal adaptée à votre budget, à votre lieu de résidence ou à votre manière de consulter un médecin. À l’inverse, attendre sans comprendre les règles peut créer une situation administrative et financière compliquée.
En règle générale, une personne qui s’établit en Suisse doit prendre une assurance obligatoire des soins, appelée assurance de base ou LAMal, dans les **trois mois** suivant le début de son obligation d’assurance. Cette obligation dépend de la situation réelle et des règles applicables ; elle ne se résume pas à la date de réception d’un permis.
Des exceptions existent, notamment pour certaines personnes couvertes à l’étranger et certains étudiants étrangers. Elles ne sont jamais à présumer : elles doivent être vérifiées avec l’autorité cantonale compétente. Source officielle : [OFSP – obligation de s’assurer](https://www.bag.admin.ch/fr/assurance-maladie-obligation-de-sassurer-pour-les-assures-domicilies-en-suisse).
Chez COLOS, le premier objectif n’est pas de vous annoncer une prime « garantie ». Il est de comprendre votre situation, de vous aider à identifier les paramètres pertinents et de préparer une demande de conseil. Vous pouvez ensuite comparer les données officielles disponibles sur [Priminfo](https://www.priminfo.admin.ch/fr) et, si vous le souhaitez, utiliser notre [calculateur de primes](page:calculator).

## Qui doit s’assurer et à partir de quand ?
L’obligation concerne en principe les personnes qui prennent domicile en Suisse, y compris les enfants. Il faut examiner plus précisément les cas des frontaliers, des salariés détachés, de certains bénéficiaires d’une couverture étrangère et des étudiants qui peuvent demander une exemption.
Une assurance privée internationale ou une carte européenne d’assurance-maladie ne dispense pas automatiquement de l’obligation suisse. Une exemption éventuelle se demande selon une procédure définie et doit être acceptée par l’autorité compétente.
La date décisive est celle à laquelle l’obligation commence. Si l’inscription est faite dans le délai légal, la couverture de base prend généralement effet rétroactivement à cette date, avec les primes correspondantes à régler. Le délai de trois mois n’est donc pas une période d’assurance gratuite.
En cas d’affiliation tardive, la couverture ne fonctionne pas de la même manière : une prise d’effet seulement à la date d’adhésion et un supplément de prime peuvent entrer en jeu, selon la situation et les justifications reconnues. Vérifiez toujours le cas concret.
Pour une installation avec conjoint ou enfants, n’imaginez pas qu’une seule police familiale couvre automatiquement tout le foyer. En Suisse, l’assurance de base est individuelle. Chaque membre doit disposer de sa propre couverture, même si la comparaison et les démarches peuvent être organisées ensemble. Si un enfant doit bientôt naître, notre page dédiée à l’[assurance-maladie pour bébé](page:health-newborn) traite ce cas séparément.

## Assurance de base LAMal : qu’est-ce qui est réellement comparable ?
Les prestations obligatoires de l’assurance de base sont fixées par le droit fédéral. Une caisse ne peut pas refuser une personne soumise à l’assurance obligatoire pour des raisons de santé dans son domaine d’activité, ni poser des conditions médicales comme pour une assurance complémentaire facultative.
Cela ne signifie pas que toutes les expériences d’utilisation se ressemblent. La prime, les modèles de soins, les réseaux disponibles et les démarches pratiques peuvent varier.
La prime mensuelle dépend entre autres de votre région de primes, de votre catégorie d’âge, de la franchise choisie, de la couverture accident applicable et du modèle. Deux personnes habitant dans des communes différentes peuvent recevoir des offres différentes. C’est pourquoi les comparaisons faites à partir d’un prix affiché sur une publicité ou d’une moyenne nationale ont une utilité limitée pour une décision personnelle.
Vérifiez d’abord vos coordonnées de domicile et votre situation d’assurance accident. Un salarié couvert pour les accidents professionnels et non professionnels par son employeur dans les conditions requises peut, après justificatif, demander la suspension de la couverture accident dans la LAMal. Pour quelqu’un qui ne remplit pas ces conditions, supprimer cette couverture serait une erreur. Il faut également comparer les modèles de soins selon leurs contraintes et vérifier les professionnels autorisés dans le réseau.

## Choisir une franchise sans se laisser guider uniquement par une prime basse
La franchise est le montant annuel de frais médicaux couverts que l’assuré prend d’abord à sa charge avant que la caisse participe aux frais selon les règles applicables. Pour les adultes, la franchise ordinaire est de CHF 300 et les options vont jusqu’à CHF 2’500. Après la franchise, une quote-part s’applique en principe, avec un plafond annuel fixé par la loi. Le montant de la franchise ne détermine pas, à lui seul, la meilleure assurance.
Une franchise haute peut réduire la prime mensuelle, mais elle expose à davantage de dépenses si vous avez besoin de soins. Une franchise basse coûte souvent davantage en primes tout en limitant une partie de cette exposition. Il faut comparer la prime annuelle et les frais restant potentiellement à votre charge, et non la prime mensuelle uniquement.
Pour comprendre ce calcul et éviter les comparaisons trompeuses, consultez notre guide sur la [franchise d’assurance-maladie](page:health-franchise) ou la [FAQ officielle de Priminfo](https://www.priminfo.admin.ch/fr/faq) sur la participation aux coûts.
Si vous arrivez avec un traitement régulier, une question sur les franchises ou un besoin de continuité des soins, vous pouvez le signaler de manière générale lors d’une consultation. Ne transmettez pas de diagnostic ou de documents médicaux dans le formulaire de COLOS. Les questions de santé sensibles doivent être traitées seulement par des canaux adaptés, lorsque cela est réellement nécessaire.

## Les modèles d’assurance : standard, médecin de famille et autres parcours
Dans un modèle standard, l’accès aux prestataires peut être plus libre, dans le cadre des règles légales et contractuelles. D’autres modèles prévoient un premier interlocuteur, par exemple le médecin de famille, un centre médical ou un service de télémédecine. Une prime moins élevée peut s’accompagner de règles spécifiques sur la façon de consulter un spécialiste. Leur non-respect peut avoir des conséquences selon le modèle.
Pour une personne qui vient de s’installer, il faut vérifier si le cabinet recherché fait partie du réseau, si les consultations sont possibles dans la région et si le processus de prise de rendez-vous correspond à ses habitudes. Les désignations et catégories des modèles évoluent : privilégiez la documentation exacte de l’offre et les comparateurs officiels plutôt qu’une étiquette commerciale résumée. Notre guide des [modèles d’assurance-maladie](page:health-models) détaille ces différences.
À ce stade, votre décision doit répondre à trois questions pratiques : où vais-je vivre, comment vais-je accéder aux soins et combien puis-je supporter de dépenses variables ? Une bonne démarche consiste à comparer deux ou trois scénarios cohérents, et pas seulement à choisir la première prime affichée.

## Les démarches conseillées, étape par étape
### 1. Clarifier la date de début d’obligation
Notez votre date d’installation et vérifiez votre situation auprès du canton si elle est particulière. Ne supposez pas que l’assurance d’un autre pays reste suffisante sans confirmation. Gardez les attestations pertinentes et les communications administratives, mais évitez d’envoyer des pièces sensibles dans un simple formulaire de contact.
### 2. Préparer les données nécessaires à la comparaison
Rassemblez le code postal de votre résidence, les années de naissance des personnes à assurer, la date souhaitée d’affiliation, le type de couverture accident et les contraintes liées aux médecins ou aux modèles. Pour un ménage, distinguez clairement les profils des adultes et ceux des enfants. Ces informations suffisent souvent à établir une première comparaison indicative.
### 3. Comparer des configurations équivalentes
Examinez les primes de la même année et du même lieu pour une franchise, un modèle et une couverture accident équivalents. Consultez [Priminfo](https://www.priminfo.admin.ch/fr), l’outil public de comparaison des primes approuvées, puis ouvrez le [calculateur COLOS](page:calculator) si vous souhaitez préparer votre demande. Il reprend les primes publiées sur Priminfo pour votre profil ; les montants restent indicatifs et seule l’offre de l’assureur fait foi.
### 4. Poser vos questions avant de signer
Demandez si le médecin souhaité est accepté, quelles sont les règles de premier contact, comment fonctionnent les factures et quelles pièces l’assureur demande. Pour une assurance complémentaire, vérifiez séparément la souscription, les exclusions et l’acceptation. L’assurance complémentaire n’est pas obligatoire et son admission peut dépendre de conditions propres au produit.
### 5. Conserver les confirmations
Une demande de conseil envoyée à COLOS ne vaut pas affiliation à une caisse. Une fois votre choix confirmé auprès de l’assureur, conservez la police, la date d’effet, les modalités de paiement et les communications officielles. Si votre situation change rapidement, par exemple votre commune ou votre emploi, signalez-le à l’assureur.

## Quelles erreurs faut-il éviter ?
La première erreur consiste à attendre la fin du troisième mois pour commencer à comparer sans tenir compte du temps nécessaire pour rassembler les informations. La deuxième est d’évaluer un assureur uniquement sur une prime de publicité : la prime effective dépend du profil et du lieu. La troisième est de prendre le modèle le moins cher sans vérifier ses contraintes. La quatrième est d’additionner l’assurance de base et une complémentaire comme s’il s’agissait d’un seul contrat avec les mêmes droits d’admission et de résiliation.
Une autre confusion fréquente concerne l’aide financière. Selon le canton et la situation économique, une réduction individuelle des primes peut être disponible. Les conditions et la procédure relèvent des autorités compétentes ; COLOS ne peut pas promettre qu’une demande sera acceptée. Si vous pensez être éligible, contactez le service cantonal approprié.
Enfin, attention aux comparaisons rédigées pour une année antérieure. Les primes et parfois les offres changent. Pour votre décision, l’année de couverture, la source des chiffres et la date de mise à jour doivent être visibles. Les conseils généraux restent utiles, mais ils ne remplacent pas les données approuvées pour votre profil.

## Préparer une demande de conseil adaptée à votre installation
Vous pouvez contacter COLOS si vous avez besoin d’aide pour formuler votre demande d’assurance-maladie en Suisse. Le formulaire ci-dessous vous demande seulement l’objet de votre demande, un moyen de contact et, si vous le souhaitez, votre code postal. Il ne vous demande ni diagnostic médical, ni numéro AVS, ni copie de permis.
Le contact sert à déterminer si votre demande concerne l’assurance de base, une comparaison de prime, un nouveau ménage ou une situation particulière à clarifier. Demandez à l’équipe quels assureurs et produits sont pris en considération et comment COLOS est rémunérée, avant tout engagement. L’envoi du formulaire ne déclenche aucune souscription automatique.
> Demander un conseil à COLOS
`),
  form: {
    id: 'demande-conseil',
    heading: 'Vous venez d’arriver en Suisse ?',
    intro: [
      'Décrivez brièvement votre situation et demandez un échange sur votre assurance-maladie.',
      'Ne communiquez pas de diagnostic médical ni de numéro AVS dans ce formulaire.',
    ],
    title: 'Demander un conseil pour votre installation',
    description: 'Choisissez votre demande et laissez un moyen de contact. L’équipe COLOS pourra vous recontacter.',
    topicLabel: 'Votre situation',
    topics: [
      'Je viens d’arriver en Suisse',
      'J’arrive prochainement en Suisse',
      'Installation avec ma famille',
      'Question sur une exemption',
    ],
    postcode: true,
    submit: 'Envoyer ma demande',
    disclaimer: [
      'L’envoi du formulaire ne vous affilie à aucune caisse-maladie et ne remplace pas la démarche auprès de l’assureur.',
    ],
  },
  faq: {
    h2: 'Questions fréquentes — assurance-maladie pour les nouveaux arrivants',
    items: faq(`
### Combien de temps ai-je pour prendre une assurance-maladie en Suisse ?
En règle générale, trois mois dès le début de l’obligation d’assurance. Ce délai ne correspond pas à trois mois gratuits ; en cas d’affiliation dans les délais, les primes sont dues pour la période couverte rétroactivement.
### Dois-je attendre de recevoir mon permis B ?
Pas nécessairement. L’obligation dépend de votre situation juridique et du début de votre résidence ou activité, pas simplement de l’arrivée physique de la carte de permis. Vérifiez votre cas auprès de l’autorité cantonale.
### Puis-je rester assuré uniquement dans mon pays d’origine ?
Une couverture étrangère n’autorise pas automatiquement une exemption. Certains statuts et accords permettent des exceptions ou une demande d’exemption ; l’autorité compétente doit le confirmer.
### Puis-je choisir une caisse différente de celle de mon conjoint ?
Oui. L’assurance de base est individuelle en Suisse. Les personnes d’un même foyer peuvent être assurées auprès de caisses différentes.
### Une maladie existante empêche-t-elle l’affiliation à la LAMal ?
Non, un assureur actif dans l’assurance de base doit accepter les personnes soumises à l’obligation dans sa zone d’activité, sans questionnaire médical de sélection pour la LAMal. Les assurances complémentaires obéissent à d’autres règles.
### Que dois-je comparer en premier ?
Le lieu de domicile, la prime applicable, la franchise, le modèle de soins, la couverture accident et les professionnels accessibles. Comparez des configurations équivalentes.
### Puis-je exclure les accidents de l’assurance de base ?
Cela dépend notamment de votre couverture accident par l’employeur. Ne supprimez jamais ce volet sans justificatif et vérification des conditions.
### COLOS me donne-t-il une prime définitive en remplissant le formulaire ?
Non. Une demande de contact n’est ni une offre contractuelle ferme ni une affiliation. Une prime doit être vérifiée à partir des données approuvées pour votre profil et de l’offre de l’assureur.
### Et si je m’installe en Suisse avec un bébé ?
Chaque enfant a besoin de sa propre assurance de base. Pour un nouveau-né, consultez la page spécifique sur l’assurance-maladie bébé et les règles applicables à la naissance.
### Où trouver les primes officielles ?
Sur Priminfo, le comparateur neutre de la Confédération, avec l’année et les paramètres correspondant à votre situation.
`),
  },
  closing: section(`
## Une installation bien préparée, une assurance comprise
L’essentiel est de respecter le délai de trois mois, de comparer des configurations équivalentes et de garder les confirmations de l’assureur. Si vous souhaitez en parler, COLOS peut vous aider à préparer votre demande.
> Demander un conseil à COLOS
~ Sources : OFSP – obligation de s’assurer ; Priminfo – comparateur officiel des primes. Informations vérifiées le 25 novembre 2026.
`),
  more: {
    h2: 'Pour aller plus loin',
    links: [
      ['Assurance-maladie en Suisse (LAMal)', 'page:health'],
      ['Calculateur de primes 2027', 'page:calculator'],
      ['Assurance-maladie pour bébé', 'page:health-newborn'],
      ['Nous contacter', 'page:contact'],
    ],
  },
}

export default body
