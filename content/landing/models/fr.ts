import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: COLOS 5-page package, Article FR 5/5 « Models » (fr-CH source draft, 25 Nov 2026).
// The 2027 Priminfo categories (BASE, PRAXIS, PHARM, TEL_DIG, FLEX) were checked on priminfo.admin.ch;
// the one-line descriptions of each category still need editorial review. Draft until approval.
const body: LandingBody = {
  h1: 'Modèles d’assurance-maladie en Suisse : comprendre les différences avant de choisir',
  intro: md(`
Quand on compare une caisse-maladie, la première information regardée est souvent la prime mensuelle. Pourtant, deux offres présentant des franchises similaires et des prestations de base définies par la même loi peuvent fonctionner différemment au quotidien.
La raison tient souvent au modèle d’assurance. Cette page explique les modèles standard, médecin de famille, HMO, télémédecine et pharmacie, ainsi que les catégories utilisées en 2027.
`),
  sections: sections(`
## Le modèle d’assurance influence votre parcours de soins
Certains modèles permettent une liberté de premier contact plus large ; d’autres demandent de consulter d’abord un cabinet de médecine de famille, un centre médical, une ligne téléphonique ou un service numérique. En échange de règles de coordination, les assureurs peuvent proposer une prime plus basse.
Ce choix ne doit pas être réduit à « standard = cher » et « alternatif = bon marché ». Un modèle qui semble attractif sur la prime peut être peu pratique si votre médecin habituel n’en fait pas partie ou si vous n’êtes pas à l’aise avec une première consultation numérique. À l’inverse, une procédure de premier contact structurée peut convenir à une personne qui cherche de la simplicité et accepte d’en respecter les règles. La valeur du modèle dépend de votre manière de consulter, du réseau disponible et des conditions du contrat.
Cette page explique les principes des modèles de l’assurance obligatoire des soins (LAMal). Elle ne constitue pas un second comparateur de primes : pour obtenir des résultats chiffrés par domicile et année, utilisez notre [calculateur de primes](page:calculator) et vérifiez les données officielles sur [Priminfo](https://www.priminfo.admin.ch/fr).

## Ce qui reste identique dans l’assurance de base
L’assurance obligatoire des soins suisse repose sur un catalogue légal de prestations. Le passage d’un modèle standard à un modèle avec choix limité des fournisseurs ne transforme pas l’assurance de base en produit de couverture entièrement différent. En revanche, les conditions d’accès, les prestataires de premier recours, certaines exceptions aux règles de contact et les démarches à effectuer peuvent varier. Avant d’affirmer qu’un médecin ou un traitement est accessible de la même façon, il faut vérifier les documents du modèle précis.
La prime dépend également d’autres facteurs : assureur, domicile et région de primes, âge, franchise, couverture accident et année de couverture. Comparer deux primes sans harmoniser ces paramètres peut induire en erreur. Par exemple, une offre avec franchise CHF 2’500 n’est pas directement comparable à une offre avec franchise CHF 300 ; et un prix pour une commune ne vaut pas nécessairement pour une autre commune.
Le conseil le plus sûr est simple : séparez d’abord le choix du modèle de la comparaison de la franchise, puis rapprochez les deux paramètres pour examiner le coût annuel et les contraintes. Notre page sur la [franchise d’assurance-maladie](page:health-franchise) détaille cette seconde question. Ici, l’analyse porte sur la manière dont vous accédez aux soins.

## Modèle standard : la référence pour comprendre les autres
Dans l’assurance de base ordinaire, ou modèle standard, l’assuré dispose en principe du libre choix du médecin parmi les prestataires admis, conformément aux règles légales et à la couverture applicable. Cette flexibilité peut être utile à quelqu’un qui souhaite consulter directement plusieurs spécialistes, voyage souvent entre des régions suisses ou ne veut pas suivre une procédure préalable particulière. Elle peut s’accompagner d’une prime plus élevée qu’une formule avec choix limité, à paramètres comparables.
Le modèle standard ne signifie pas que tous les soins imaginables sont remboursés sans conditions. Les prestations doivent rester couvertes selon la LAMal et les règles en vigueur. Les limitations propres à certains soins, les ordonnances nécessaires ou les questions de tarifs continuent de s’appliquer. Ce modèle sert surtout de point de comparaison pour mesurer les obligations supplémentaires des solutions alternatives.

## Modèle du médecin de famille : premier contact organisé
Dans de nombreux modèles dits du médecin de famille, l’assuré accepte de passer en principe par un cabinet désigné pour les problèmes de santé qui nécessitent une consultation, sous réserve des exceptions prévues par le contrat. Le cabinet coordonne le traitement et oriente, si nécessaire, vers un spécialiste. Cela peut faciliter le suivi des soins et permettre une réduction de prime. Mais le nom commercial du modèle et le réseau de cabinets sont propres à l’assureur.
Avant de choisir, demandez si votre médecin figure bien dans la liste, ce qui se passe lorsqu’il prend sa retraite, comment demander un changement et quelles règles s’appliquent en urgence. Il faut aussi vérifier si certains spécialistes peuvent être consultés directement et comment sont traitées les situations pendant lesquelles le cabinet est fermé. Ne présumez pas que tous les modèles « médecin de famille » sont identiques.

## Modèle HMO ou centre médical : un réseau à vérifier
Dans une organisation de type HMO, un centre ou réseau coordonne le parcours de soins. Cela peut être pratique lorsqu’un centre de santé accessible rassemble plusieurs prestations et offre une prise en charge organisée. Mais la disponibilité locale du réseau, les délais de rendez-vous et les règles de transfert comptent beaucoup. Pour une famille dont les membres vivent et étudient dans des régions différentes, la compatibilité géographique mérite une attention particulière.
Un HMO ne devrait jamais être choisi uniquement en regardant une prime nationale indicative. Prenez l’adresse du centre, vérifiez l’offre locale, les horaires et les exceptions contractuelles. Un réseau qui fonctionne très bien dans une ville peut être moins pratique dans un autre secteur. Si un modèle demande de respecter un parcours spécifique, il faut comprendre les conséquences possibles en cas de non-respect de ses règles.

## Télémédecine et accès numérique : le premier contact change
Les formules de télémédecine demandent, selon le produit, de contacter un service médical par téléphone, application ou autre canal numérique avant d’organiser certains soins. Cela peut convenir à une personne à l’aise avec les consultations à distance, qui apprécie un premier triage ou qui ne souhaite pas forcément se déplacer pour chaque question. Certaines personnes préfèrent au contraire voir d’abord un cabinet physique, en particulier si la connexion, la langue ou les outils numériques leur posent problème.
Posez des questions concrètes : le service est-il disponible dans la langue souhaitée ? Faut-il appeler à chaque nouvel épisode de soins ? Les applications exigent-elles un smartphone compatible ? Quelles sont les procédures pour les enfants, les urgences ou les spécialistes ? Les réponses doivent provenir des conditions du produit choisi ; le seul mot « Telmed » ne suffit pas à définir les obligations.

## Premier recours en pharmacie : pratique, mais pas universel
Certains modèles font de la pharmacie un premier point de contact pour certaines situations. Ils peuvent être intéressants lorsque les pharmacies participantes sont facilement accessibles et que les personnes du foyer sont à l’aise avec cette organisation. Pourtant, il ne faut pas présumer que toute pharmacie participe, que tout problème de santé peut y être traité ou que l’on peut toujours contourner l’étape de premier recours.
Vérifiez la liste de pharmacies, les horaires, les règles de transfert vers un médecin, les urgences et les particularités applicables. Si votre situation exige un suivi régulier chez un praticien précis, demandez comment le modèle traite cette continuité. Un conseil adapté reconnaît les limites des modèles plutôt que de chercher systématiquement la prime la plus faible.

## Les catégories de modèles 2027 dans Priminfo : PRAXIS, PHARM, TEL_DIG et FLEX
Pour l’année de primes 2027, le comparateur officiel Priminfo classe les modèles avec choix limité des fournisseurs dans de nouvelles catégories : PRAXIS, PHARM, TEL_DIG et FLEX, à côté du modèle standard. Ces catégories facilitent la lecture et la comparaison de différentes formes de premier recours. Elles ne signifient pas pour autant que tous les assureurs utilisent les mêmes noms commerciaux ou que deux produits d’une même catégorie ont des conditions identiques. Source : [Priminfo – assurance de base](https://www.priminfo.admin.ch/fr/versicherungen/grundversicherung) et [OFSP – choix limité des fournisseurs](https://www.bag.admin.ch/fr/assurance-maladie-assurances-impliquant-un-choix-limite-des-fournisseurs-de-prestations).
En résumé, PRAXIS renvoie aux modèles organisés autour d’un cabinet médical ou d’un centre de premier recours ; PHARM concerne l’entrée par la pharmacie ; TEL_DIG correspond aux formes fondées sur des contacts téléphoniques ou numériques ; FLEX regroupe des approches offrant plusieurs possibilités de premier contact selon les modalités prévues. Ces descriptions servent de repères. Elles ne remplacent pas le règlement et les conditions d’un produit particulier, qui déterminent les obligations réelles de l’assuré.
Lorsque vous comparez des offres 2027, utilisez l’année correcte dans Priminfo et vérifiez les catégories effectivement affichées pour votre profil. Ne transposez pas automatiquement les catégories d’une année antérieure. Il faut aussi distinguer la catégorie officielle du nom de la police vendu par l’assureur : c’est la combinaison des deux qui permet de comprendre l’offre.

## Comment comparer deux modèles sans vous tromper ?
Commencez par construire un tableau court. Pour chaque option, notez la prime annuelle, la franchise, la couverture accident, la première étape de consultation, les exceptions, le réseau local, la langue du service, les outils numériques indispensables et la procédure de référence vers les spécialistes. Ajoutez les conditions de changement de médecin ou de prestataire et les coordonnées d’assistance. Si l’information est floue, demandez le document contractuel avant de signer.
Ensuite, examinez votre situation. Une personne avec un médecin de famille de confiance peut préférer un modèle qui permet de le conserver. Une autre, qui déménage régulièrement, vérifiera davantage les réseaux ou la télémédecine. Une famille avec des enfants voudra s’assurer que les règles sont simples à respecter pour chacun ; notre page [assurance-maladie pour la famille](page:health-family) aborde ce point.
Il est possible qu’une offre semble moins chère parce qu’elle combine un modèle contraignant et une franchise haute. Pour mesurer l’économie potentielle, comparez des scénarios à paramètres identiques. La participation aux frais médicaux et le confort d’utilisation sont deux dimensions distinctes.

## Peut-on changer de modèle sans changer de caisse ?
Dans certains cas, on peut demander à modifier son modèle au sein de son assureur actuel, mais les conditions et délais varient selon le changement et la réglementation applicable. Ne présumez pas qu’un changement peut prendre effet immédiatement ni que toutes les options sont proposées dans toutes les régions. Vérifiez les modalités auprès de l’assureur, idéalement avant la fin de l’année et avant les échéances pertinentes.
Si vous envisagez aussi de changer de caisse, la démarche requiert une lecture séparée des délais de résiliation et de l’affiliation suivante. Notre guide pour [changer de caisse-maladie](page:switch-health) explique la procédure.

## Quel rôle peut jouer COLOS ?
COLOS peut proposer un échange sur les paramètres de votre assurance de base : domicile, franchise, souhait de conserver un praticien, préférence pour le cabinet, la pharmacie ou une première consultation à distance, et besoin d’un conseil sur la comparaison. Demandez à l’équipe quels assureurs et produits sont pris en considération et comment COLOS est rémunérée.
Le formulaire ci-dessous ne vous demande aucun diagnostic ni information médicale détaillée. Des préférences générales suffisent pour orienter la demande : modèle actuel, code postal, type de consultation privilégié et coordonnées. Une demande de renseignements n’est ni une adhésion automatique ni une garantie de réduction de prime.
> Demander une consultation sur les modèles
`),
  form: {
    id: 'demande-conseil',
    heading: 'Vous hésitez entre standard, médecin de famille, pharmacie ou télémédecine ?',
    intro: [
      'Demandez une consultation sur le modèle qui correspond à votre façon de vous soigner.',
      'Ne communiquez aucune information médicale dans ce formulaire.',
    ],
    title: 'Demander une consultation sur les modèles',
    description: 'Choisissez votre question et laissez un moyen de contact. L’équipe COLOS pourra vous recontacter.',
    topicLabel: 'Votre question',
    topics: [
      'Choisir un modèle de soins',
      'Garder mon médecin de famille',
      'Comprendre les catégories 2027',
    ],
    postcode: true,
    submit: 'Envoyer ma demande',
    disclaimer: [
      'L’envoi du formulaire ne modifie pas votre modèle : seule la confirmation de l’assureur fait foi.',
    ],
  },
  faq: {
    h2: 'Questions fréquentes — modèles d’assurance-maladie',
    items: faq(`
### Les prestations de base changent-elles selon le modèle ?
Les prestations de l’assurance obligatoire des soins sont définies légalement. Les règles d’accès aux prestataires et les obligations de premier contact peuvent toutefois différer selon le modèle et le contrat choisi.
### Le modèle HMO est-il toujours moins cher ?
Il peut réduire la prime par rapport à une option standard comparable, mais le résultat dépend de l’assureur, de la région, de l’année, de la franchise et des options. Il faut regarder les offres effectives.
### Puis-je garder mon médecin de famille ?
Cela dépend du modèle et du réseau. Vérifiez si votre médecin est reconnu et quelles sont les règles de changement ou de référence vers des spécialistes.
### Un modèle Telmed permet-il toujours de consulter directement un spécialiste ?
Pas nécessairement. Les conditions de premier contact et les exceptions sont propres au produit. Consultez les règles écrites avant de choisir.
### Que signifient PRAXIS, PHARM, TEL_DIG et FLEX en 2027 ?
Ce sont des catégories utilisées dans le comparateur officiel Priminfo pour décrire des approches de premier recours. Les obligations détaillées restent déterminées par le modèle commercial et ses conditions.
### Les modèles de pharmacie sont-ils adaptés aux familles ?
Ils peuvent l’être si les conditions, les pharmacies participantes et les procédures pour les enfants correspondent aux besoins du foyer. Il faut vérifier ces éléments avant de choisir.
### Peut-on garder la même franchise avec un autre modèle ?
Souvent oui, selon les possibilités offertes par l’assureur. Comparez à franchise identique avant d’attribuer toute différence de prime au seul modèle.
### Puis-je changer de modèle au milieu de l’année ?
Cela dépend du type de changement, des règles applicables et des conditions de l’assureur. Ne prenez pas une date d’effet pour acquise sans confirmation.
### Un modèle alternatif convient-il en cas de suivi régulier ?
La réponse dépend des réseaux, des praticiens impliqués, des procédures et des contraintes. Il est préférable de vérifier le parcours de soins avant la souscription, sans envoyer de détails médicaux dans un formulaire.
### Où trouver les primes officielles des modèles ?
Le site Priminfo permet de comparer les primes approuvées correspondant aux profils, régions et années proposés. Ne vous fiez pas à un prix promotionnel sans contexte.
`),
  },
  closing: section(`
## Choisissez un parcours que vous pourrez réellement suivre
Un bon modèle d’assurance-maladie n’est pas seulement celui qui affiche le prix mensuel le plus bas. C’est celui dont vous comprenez les règles, dont les prestataires sont accessibles et qui correspond à votre quotidien. Comparez le modèle, la franchise et la prime comme trois paramètres liés mais différents, puis demandez une clarification lorsque les conditions sont ambiguës.
> Demander une consultation à COLOS
~ Sources : OFSP – choix limité des fournisseurs de prestations ; Priminfo – assurance de base et comparateur des primes. Informations vérifiées le 25 novembre 2026.
`),
  more: {
    h2: 'Pour aller plus loin',
    links: [
      ['Franchise d’assurance-maladie', 'page:health-franchise'],
      ['Calculateur de primes 2027', 'page:calculator'],
      ['Assurance-maladie en Suisse (LAMal)', 'page:health'],
      ['Nous contacter', 'page:contact'],
    ],
  },
}

export default body
