import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: COLOS 5-page package, Article FR 3/5 « Franchise » (fr-CH source draft, 25 Nov 2026).
// The worked example uses fictitious premiums (labelled as such); its arithmetic is checked in
// docs/health-landing-pages-2026-11-25.md. Draft until owner, legal and editorial approval.
const body: LandingBody = {
  h1: 'Franchise assurance-maladie en Suisse : choisir entre CHF 300 et CHF 2’500',
  intro: md(`
Vous regardez votre nouvelle prime d’assurance-maladie et vous constatez une différence importante entre la franchise CHF 300 et la franchise CHF 2’500. La seconde option affiche généralement une prime mensuelle plus basse.
Cette économie apparente ne suffit pourtant pas à décider. Cette page explique comment comparer le coût annuel total, avec un exemple chiffré et les règles officielles.
`),
  sections: sections(`
## La franchise la plus haute n’est pas automatiquement le meilleur choix
Pour décider, il faut également tenir compte de la participation aux frais médicaux, du modèle de soins et de la capacité à payer des dépenses inattendues. Une franchise élevée peut être appropriée dans certaines situations, mais coûteuse dans d’autres.
En Suisse, la franchise est le montant annuel de coûts de santé couverts que vous prenez d’abord à votre charge dans l’assurance obligatoire des soins (LAMal). Pour les adultes, la franchise ordinaire est de **CHF 300**. Les franchises à option sont CHF 500, CHF 1’000, CHF 1’500, CHF 2’000 et **CHF 2’500**. Tous les assureurs ne sont pas obligés de proposer toutes les options.
Les règles pour les enfants sont différentes : la franchise ordinaire est CHF 0 et les franchises à option vont jusqu’à CHF 600. Ces montants et leurs conditions sont expliqués par l’[OFSP – franchises à option](https://www.bag.admin.ch/fr/assurance-maladie-franchises-a-option).
Cette page vous aide à comprendre la différence entre la prime et vos frais possibles. Elle ne remplace pas le [calculateur de primes](page:calculator), qui recherche des offres selon votre domicile et votre profil. Ici, l’intention est autre : prendre une décision éclairée sur le niveau de franchise, y compris si vous préférez conserver la même caisse-maladie.

## Comment fonctionnent franchise, quote-part et prime ?
Il faut distinguer trois éléments. D’abord, la **prime** est la somme due régulièrement à l’assureur pour la couverture, même si vous ne consultez aucun médecin pendant l’année. Ensuite, la **franchise** est votre première participation annuelle aux frais de soins couverts. Enfin, une **quote-part** est généralement due sur les coûts couverts après épuisement de la franchise. Pour les adultes, cette quote-part est en principe de 10 %, plafonnée à CHF 700 par année civile, sous réserve des exceptions applicables.
Ces éléments sont liés, mais ne doivent pas être confondus. La prime existe indépendamment des consultations. La franchise et la quote-part concernent la participation aux coûts des soins couverts, sous réserve des règles particulières. Certaines prestations peuvent suivre des règles différentes. Une éventuelle contribution aux frais de séjour hospitalier est également un sujet distinct qui peut compter dans le coût total selon le profil. Source : [OFSP – participation aux coûts](https://www.bag.admin.ch/fr/assurance-maladie-participation-aux-couts-pour-assures-domicilies-en-suisse).
La bonne comparaison ne consiste donc pas à soustraire deux primes mensuelles et à annoncer une « économie garantie ». Il faut regarder le coût annuel total dans plusieurs scénarios de santé, avec la même année, la même caisse ou des offres véritablement comparables et la même région. Si le modèle change en plus de la franchise, il faut analyser séparément les obligations de premier contact et les réseaux de soins.

## Exemple pédagogique : deux franchises, les mêmes soins
Imaginons deux polices fictives pour un adulte. Dans le premier scénario, la prime annuelle serait de CHF 6’000 avec une franchise de CHF 300. Dans le second, elle serait de CHF 4’800 avec une franchise de CHF 2’500.
! Ces deux primes sont inventées pour illustrer le calcul : ce ne sont ni des offres de COLOS, ni des offres d’un assureur, ni des primes approuvées pour votre domicile.
Supposons ensuite CHF 4’000 de coûts de soins entièrement couverts, soumis aux règles ordinaires de franchise et de quote-part pendant une même année.
| Exemple fictif (adulte, CHF 4’000 de soins couverts) | Franchise CHF 300 | Franchise CHF 2’500 |
| Prime annuelle fictive | CHF 6’000 | CHF 4’800 |
| Franchise payée | CHF 300 | CHF 2’500 |
| Quote-part (10 % du solde) | CHF 370 | CHF 150 |
| Participation aux coûts | CHF 670 | CHF 2’650 |
| Coût annuel total | CHF 6’670 | CHF 7’450 |
Avec la franchise CHF 300, vous supportez d’abord CHF 300, puis 10 % des CHF 3’700 restants, soit CHF 370 ; votre participation est donc CHF 670, hors éventuels frais particuliers. Avec la franchise CHF 2’500, vous supportez CHF 2’500, puis 10 % des CHF 1’500 restants, soit CHF 150 ; votre participation est CHF 2’650.
Dans cet exemple précis, la franchise CHF 300 aboutit donc au coût total inférieur, malgré sa prime plus haute. Si les coûts médicaux couverts étaient nuls, le scénario à prime plus faible serait au contraire moins cher. Le résultat varie avec la différence réelle de primes, l’utilisation des soins, les paramètres du contrat et les coûts non couverts.
Cet exemple n’est pas un simulateur certifié : il sert à montrer pourquoi un tarif mensuel isolé peut donner une fausse impression. Pour calculer une situation réelle, utilisez les primes officielles de l’année et de la région concernées, puis les règles exactes de participation. Priminfo propose aussi un [calculateur officiel de franchise](https://www.priminfo.admin.ch/fr/sparen/franchisenrechner).

## Quand une franchise CHF 300 mérite-t-elle d’être examinée ?
Une franchise basse peut être pertinente lorsque vous prévoyez des dépenses médicales couvertes régulières, des consultations fréquentes ou un traitement récurrent. Elle peut également simplifier le budget d’une personne qui préfère des coûts plus prévisibles et dispose d’une marge financière limitée pour absorber une forte dépense imprévue. Cela ne signifie pas que CHF 300 est automatiquement la meilleure option dans tous ces cas : seule une comparaison des primes et des dépenses possibles permet de juger.
La planification des coûts ne doit pas se transformer en collecte de données médicales. Vous pouvez discuter de votre niveau de dépenses annuel de manière approximative sans inscrire de diagnostic dans un formulaire de contact. Pour un premier échange avec COLOS, votre code postal, l’année de couverture, votre franchise actuelle et une indication générale de votre besoin suffisent.
Un autre point mérite attention : si vous changez uniquement de franchise et non d’assureur, la démarche est différente d’une résiliation complète. Pour un changement de caisse, utilisez notre guide [changer de caisse-maladie](page:switch-health), qui traite séparément les dates de réception de la résiliation et les étapes contractuelles.

## Quand une franchise CHF 2’500 peut-elle être intéressante ?
Une franchise haute peut convenir à une personne qui souhaite réduire la prime régulière et qui peut payer sans difficulté une participation annuelle nettement plus élevée si des soins deviennent nécessaires. L’économie de prime n’équivaut pas à une réduction certaine du coût total. Le niveau de réserve disponible est donc un critère essentiel. Il vaut mieux prévoir explicitement les dépenses possibles au lieu de supposer que l’on n’aura jamais besoin de soins.
Un choix fondé sur les seules dépenses de l’année passée reste fragile : l’état de santé et les besoins peuvent évoluer. Un accident ou une maladie inattendus modifient le montant des frais. La franchise ne change pas les prestations légales de l’assurance de base, mais elle modifie la part de coûts que l’assuré assume d’abord. Le choix doit être fait à partir de scénarios raisonnables, non d’une promesse de rendement.
La réduction de prime accordée pour une franchise à option est plafonnée par la réglementation ; elle ne permet pas de déduire à l’avance votre économie réelle. Le calcul doit tenir compte de la prime exacte de la caisse et du modèle retenus. Méfiez-vous des tableaux qui affichent une économie « jusqu’à CHF X » sans profil, année et méthode vérifiables.

## Franchise et modèle de soins : deux décisions distinctes
Un assureur peut proposer le même niveau de franchise dans plusieurs modèles, par exemple avec libre choix du prestataire ou avec un premier point de contact déterminé. Une prime plus basse peut provenir du modèle, de la franchise, ou des deux. Pour comprendre une différence de coût, comparez une variable à la fois.
Si vous êtes attaché à un cabinet précis, vérifiez les conditions du modèle avant de privilégier une prime plus basse. Les modèles de médecin de famille, de télémédecine, de centre médical ou d’autres formes peuvent prévoir des règles particulières. Le but n’est pas de classer un modèle comme universellement meilleur, mais de savoir si ses contraintes correspondent à votre façon de vous soigner.
Cette page se concentre sur la franchise. Les différences entre modèles sont expliquées dans notre guide des [modèles d’assurance-maladie](page:health-models), les principes généraux sur notre page [assurance-maladie en Suisse](page:health) et les primes de votre région dans le [calculateur](page:calculator).

## Peut-on changer de franchise chaque année ?
Les règles dépendent du sens du changement. Pour passer à une franchise **plus basse** (ou à la franchise ordinaire) au 1er janvier, vous devez en informer votre caisse **par écrit au plus tard le dernier jour ouvrable de novembre** ; ce changement est possible indépendamment de votre état de santé. Une franchise **plus élevée** peut être choisie pour le début d’une année civile ; il est recommandé d’en avertir la caisse par écrit **au plus tard à la mi-décembre**. Source : [FAQ officielle de Priminfo](https://www.priminfo.admin.ch/fr/faq).
Le passage à une franchise plus élevée n’est possible qu’au début d’une année civile, même si vous changez d’assureur en cours d’année. Le calendrier d’une adaptation de franchise n’est pas celui d’un changement de caisse : vérifiez chaque année les délais dans les documents de votre assureur.
Si vous prévoyez de modifier votre franchise, demandez une confirmation écrite du montant et de la date d’effet. Si votre situation change, vérifiez si le modèle de soins et la couverture accident sont également adaptés. Un changement demandé par e-mail ou formulaire n’est pas accompli tant que les conditions et confirmations appropriées ne sont pas réunies.

## Réduire ses primes sans se tromper de calcul
La franchise est une piste parmi d’autres pour examiner la prime. Il peut aussi être pertinent de revoir le modèle de soins, la couverture accident lorsque les conditions légales le permettent et les primes officielles proposées dans votre région. Chaque changement doit être analysé indépendamment. Une simple comparaison de deux chiffres affichés dans un graphique commercial ne suffit pas.
Commencez par les données de l’année correcte sur [Priminfo](https://www.priminfo.admin.ch/fr). Les exemples de cette page sont fictifs et signalés comme tels ; aucun montant affiché ici ne constitue une offre. Aucune économie précise ne peut être promise sans comparaison vérifiable pour la personne concernée.
Si vous pensez changer de caisse pour obtenir une prime différente, passez au guide [changer de caisse-maladie](page:switch-health). Si vous souhaitez seulement comprendre comment la franchise influe sur votre budget, restez sur cette page et préparez les informations utiles pour une discussion.

## Les quatre questions à préparer avant de demander conseil
Premièrement : quel est votre canton et votre code postal ? Deuxièmement : quelle franchise avez-vous actuellement, et quel modèle utilisez-vous ? Troisièmement : quelle est la prime annuelle correspondant à votre police et à l’année examinée ? Quatrièmement : préférez-vous une dépense mensuelle plus basse avec davantage de risque de frais variables, ou un budget plus stable ?
Vous pouvez préparer des estimations générales de frais médicaux couverts sans transmettre de détails de santé. L’objectif est de comparer des scénarios réalistes, puis de vérifier les conditions particulières du contrat. Une discussion avec COLOS peut clarifier les différences, mais elle ne garantit ni une économie ni une affiliation à une nouvelle caisse.
> Demander un conseil sur ma franchise
`),
  form: {
    id: 'demande-conseil',
    heading: 'Vous hésitez entre CHF 300 et CHF 2’500 ?',
    intro: [
      'Demandez un conseil sur votre franchise ou utilisez d’abord le calculateur de primes.',
      'Le calculateur reprend les primes publiées sur Priminfo ; les montants restent indicatifs.',
    ],
    title: 'Demander un conseil sur ma franchise',
    description: 'Choisissez votre demande et laissez un moyen de contact. Aucun détail médical n’est nécessaire.',
    topicLabel: 'Votre question',
    topics: [
      'Choisir ma franchise pour l’année prochaine',
      'Comparer CHF 300 et CHF 2’500',
      'Franchise et modèle de soins',
    ],
    postcode: true,
    submit: 'Envoyer ma demande',
    disclaimer: [
      'L’envoi du formulaire ne modifie pas votre franchise : seule la confirmation de l’assureur fait foi.',
    ],
  },
  faq: {
    h2: 'Questions fréquentes — franchise assurance-maladie',
    items: faq(`
### Quelle est la franchise ordinaire d’un adulte en Suisse ?
CHF 300 par année civile en assurance de base. Des franchises à option de CHF 500, 1’000, 1’500, 2’000 et 2’500 existent, selon les offres de l’assureur.
### Une franchise CHF 2’500 réduit-elle toujours le coût total ?
Non. Elle peut réduire la prime, mais elle augmente les frais que vous assumez avant une participation de l’assureur. Le résultat dépend des soins et de la différence de prime.
### Que signifie « quote-part » ?
C’est généralement 10 % de certains frais de soins couverts au-delà de la franchise, dans les limites fixées par la loi. Pour les adultes, son plafond annuel ordinaire est CHF 700.
### Dois-je payer la franchise même si je ne consulte aucun médecin ?
Non. La prime reste due, mais la franchise correspond à votre participation à des frais de soins couverts ; sans frais concernés, il n’y a pas de franchise à payer au titre de ces soins.
### Puis-je changer de franchise sans changer de caisse ?
Oui. Pour une franchise plus basse au 1er janvier, informez votre caisse par écrit au plus tard le dernier jour ouvrable de novembre. Une franchise plus élevée peut être choisie pour le début de l’année ; prévenez la caisse par écrit au plus tard à la mi-décembre. Conservez la confirmation écrite.
### Les enfants choisissent-ils aussi entre CHF 300 et CHF 2’500 ?
Non. Les franchises pour enfants suivent d’autres montants : CHF 0 ordinaire et options jusqu’à CHF 600. Notre guide sur l’assurance-maladie bébé explique les particularités des nouveau-nés.
### Une franchise plus élevée modifie-t-elle les prestations obligatoires ?
Non, les prestations légales de l’assurance de base restent définies par la LAMal. La franchise modifie votre participation initiale aux coûts, tandis que le modèle peut modifier le parcours de soins.
### Comment savoir si les chiffres présentés sont actuels ?
Vérifiez l’année, le domicile, la catégorie d’âge, la couverture accident, la franchise, le modèle et la source officielle. Consultez Priminfo.
### Puis-je choisir CHF 2’500 si je suis suivi médicalement ?
Le niveau de franchise n’est pas interdit en raison d’un suivi médical dans la LAMal, mais son intérêt financier dépend des dépenses prévues et de votre capacité à supporter les coûts.
### COLOS propose-t-il automatiquement la franchise la moins chère ?
Non. Une demande de conseil permet d’examiner plusieurs paramètres et des scénarios, sans garantie d’économie ni souscription automatique.
`),
  },
  closing: section(`
## Comparer le coût total, pas seulement la prime
Une franchise se choisit avec la prime annuelle, la participation aux coûts et votre marge financière en tête. Utilisez les primes officielles de votre région et, si vous le souhaitez, discutez de vos scénarios avec COLOS.
> Demander un conseil à COLOS
~ Sources : OFSP – franchises à option et participation aux coûts ; Priminfo – calculateur de franchise. Informations vérifiées le 25 novembre 2026.
`),
  more: {
    h2: 'Pour aller plus loin',
    links: [
      ['Calculateur de primes 2027', 'page:calculator'],
      ['Modèles d’assurance-maladie', 'page:health-models'],
      ['Assurance-maladie en Suisse (LAMal)', 'page:health'],
      ['Nous contacter', 'page:contact'],
    ],
  },
}

export default body
