import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: COLOS 5-page package, Article FR 2/5 « Newborn » (fr-CH source draft, 25 Nov 2026).
// Editorial/developer notes from the source are not rendered. Draft until owner, legal and editorial approval.
const body: LandingBody = {
  h1: 'Assurance-maladie pour bébé en Suisse : préparer l’inscription avant et après la naissance',
  intro: md(`
Préparer la naissance d’un enfant implique de nombreuses décisions, et l’assurance-maladie est parfois reléguée derrière les démarches médicales et familiales.
Cette page explique le délai d’affiliation, la franchise de l’enfant, les critères à comparer et les étapes à prévoir avant et après l’accouchement.
`),
  sections: sections(`
## Assurer bébé dès la naissance
En Suisse, les parents doivent en principe affilier leur nouveau-né à l’assurance obligatoire des soins dans les trois mois suivant la naissance. Si l’affiliation est faite à temps, la couverture prend effet à la naissance et les primes sont dues à partir de cette date. Votre bébé a sa propre police, même si vous choisissez votre caisse. Un assureur de base actif au lieu de domicile doit accepter l’enfant indépendamment de son état de santé. Le choix d’une complémentaire ne doit donc pas retarder l’affiliation LAMal.

Si les trois mois sont déjà écoulés, contactez immédiatement la caisse et, si nécessaire, l’autorité cantonale compétente. L’assurance débute en principe à l’affiliation tardive. Un supplément de prime peut s’appliquer si le retard est injustifié. Faites confirmer les dates et demandez comment traiter les factures reçues entre la naissance et l’affiliation. Si votre bébé naît à l’étranger, si la famille déménage ou relève d’un régime transfrontalier, vérifiez les règles propres au domicile et à la situation d’assurance.

[OFSP — Obligation de s’assurer et début de la couverture](https://www.bag.admin.ch/fr/assurance-maladie-obligation-de-sassurer-pour-les-assures-domicilies-en-suisse)

## Préparer les démarches avant et après l’accouchement
| Moment | Ce qu’il faut faire | Confirmation à conserver |
| Avant la naissance | Comparer les primes de base et les modèles pour le domicile prévu. Demander les délais de chaque complémentaire envisagée. | Coordonnées, liste des pièces et éventuelle décision écrite. |
| Dès la naissance | Communiquer le nom, la date de naissance, le domicile et les justificatifs demandés. | Envoi et réception des documents par l’assureur. |
| Avant la fin des trois mois | Vérifier que l’affiliation de base est enregistrée et que la date d’effet correspond à la naissance. | Police ou confirmation de couverture au nom de l’enfant. |
| Au fil de la croissance | Revoir les besoins en soins ambulatoires, dentaires et hospitaliers. | Conditions de chaque contrat et limites actuellement applicables. |

Imaginons qu’un bébé naisse le 24 décembre et que la caisse confirme son affiliation en janvier dans le délai légal. Le contrat de base remonte à décembre et les primes sont dues dès la naissance. Les primes sont calculées au jour près pour une naissance en cours de mois. Comparez séparément les primes des deux années si la période chevauche le Nouvel An. Conservez les premières factures, même si la carte de l’enfant n’est pas encore arrivée. Pour un soin couvert, demandez à la caisse comment faire parvenir les justificatifs après la confirmation.

## Comparer la base pour le profil concret de l’enfant
Utilisez le domicile, l’année de couverture, la tranche d’âge et le même réglage accident dans chaque calcul. Un bébé ne relève en général pas d’une assurance-accidents professionnelle. Gardez le risque accident dans la base, sauf si une couverture complète distincte permet sa suspension confirmée. Le [calculateur de primes COLOS](page:calculator) s’appuie sur les primes publiées sur [Priminfo](https://www.priminfo.admin.ch/fr/praemien). La proposition de la caisse reste déterminante.

La franchise ordinaire pour les enfants est de CHF 0. Selon les possibilités de l’assureur, une franchise à option peut aller jusqu’à CHF 600. Pour les prestations concernées, la quote-part ordinaire est de 10 % au-delà de la franchise et elle est généralement plafonnée à CHF 350 par an pour un enfant, sous réserve des règles particulières. Comparez la prime annuelle et la somme que vous devriez pouvoir avancer si des consultations ou des traitements s’enchaînent.

Avec deux offres fictives pour le même modèle, supposez qu’une franchise de CHF 300 réduise la prime de CHF 10 par mois par rapport à CHF 0. Sur une année entière, cela représente CHF 120 de prime en moins. Pour CHF 500 de soins admis, avec la quote-part ordinaire, la participation serait de CHF 50 sans franchise et de CHF 320 avec la franchise de CHF 300 : CHF 300 plus 10 % des CHF 200 restants. La différence de participation, CHF 270, dépasse ici l’économie de prime. Cette simulation sert à comparer votre marge financière. Elle ne correspond pas à un tarif ni à un décompte assuré.

Vérifiez le parcours de soins avant de retenir un modèle : qui contacter en premier, quelles pratiques pédiatriques sont admises, que se passe-t-il en urgence ou si la consultation spécialisée exige une orientation ? Demandez aussi comment les factures sont transmises et si les parents ont accès au dossier administratif de l’enfant. Les conditions du modèle comptent autant que la facilité d’utiliser une application. Pour comparer plusieurs membres du foyer, consultez l’[assurance maladie famille](page:health-family).

[OFSP — Franchises à option et montants pour enfants](https://www.bag.admin.ch/fr/assurance-maladie-franchises-a-option)

## Examiner les complémentaires prénatales à part
Une demande avant la naissance peut être utile pour clarifier une [complémentaire ambulatoire](page:supplementary-outpatient) ou une [complémentaire hospitalisation](page:supplementary-hospital). Il s’agit de contrats facultatifs. Les délais prénataux, pièces, questions de santé, réserves et dates d’effet varient selon le produit. Demandez si une démarche et une communication de la date d’accouchement sont encore nécessaires après la naissance. Une réception du dossier ou une offre préliminaire ne garantit pas l’admission. Attendez la décision écrite et vérifiez la date de début, les conditions et les prestations exactes avant de considérer la garantie comme acquise.

Distinguez l’assurance de la mère et celle du bébé. En principe, l’assurance de la mère couvre le séjour du nouveau-né en bonne santé à l’hôpital avec elle. Lorsque le nouveau-né est malade et a besoin d’un traitement, c’est son assurance qui intervient selon les règles applicables. Une complémentaire de maternité ne remplace donc pas la police de l’enfant. Pour une garantie hospitalière de bébé, vérifiez les établissements reconnus, les modalités d’admission et les frais concernés auprès de la caisse.

[ch.ch — Prestations d’assurance maladie en cas de grossesse et de naissance](https://www.ch.ch/fr/assurances/assurance-maladie/prestations-de-l-assurance-maladie/)

## Préparer une demande COLOS Baby
Notez le mois prévu de l’accouchement, ou la date de naissance, le canton ou le NPA et les garanties à comparer. Laissez les diagnostics, résultats d’examens et documents médicaux au canal prévu par l’assureur. Le formulaire sert à demander conseil. L’inscription et les garanties doivent être confirmées par la caisse. Quand l’enfant grandit, [COLOS Junior](page:colos-junior) aborde la réévaluation des besoins pendant l’enfance. Pour le bébé, la priorité reste la date d’effet de sa propre assurance de base.
> Préparer l’assurance-maladie de mon bébé avec COLOS
`),
  form: {
    id: 'demande-conseil',
    heading: 'Votre enfant va bientôt naître ou vient de naître ?',
    intro: [
      'Demandez un échange sur l’assurance-maladie de base et les prochaines démarches.',
      'Ne communiquez aucune information médicale dans ce formulaire.',
    ],
    title: 'Préparer l’assurance-maladie de mon bébé',
    description: 'Indiquez votre situation et un moyen de contact. L’équipe COLOS pourra vous recontacter.',
    topicLabel: 'Votre situation',
    topics: [
      'Bébé attendu',
      'Nouveau-né (moins de trois mois)',
      'Question sur la franchise de l’enfant',
    ],
    postcode: true,
    submit: 'Envoyer ma demande',
    disclaimer: [
      'L’envoi du formulaire n’affilie pas votre enfant : seule la confirmation de l’assureur fait foi.',
    ],
  },
  faq: {
    h2: 'Questions fréquentes — assurance-maladie bébé',
    items: faq(`
### Mon bébé est-il automatiquement couvert par ma caisse-maladie ?
Non. En Suisse, chaque enfant doit avoir sa propre assurance de base. Les parents doivent organiser son affiliation ; il n’est pas automatiquement couvert comme personne assurée dans leur police.
### Quel est le délai légal après la naissance ?
L’affiliation doit en règle générale intervenir dans les trois mois suivant la naissance. Lorsqu’elle est effectuée dans les délais, la couverture de base s’applique depuis la naissance et les primes sont dues dès cette date.
### Puis-je préparer l’assurance avant la naissance ?
Oui, il est généralement possible d’anticiper les démarches auprès des assureurs. Demandez toutefois quelles confirmations et quelles informations doivent être complétées après la naissance.
### La caisse peut-elle refuser mon bébé en assurance de base ?
Une caisse active dans la région doit accepter l’enfant soumis à l’assurance de base selon les règles légales, indépendamment de son état de santé. Les conditions des assurances complémentaires sont différentes.
### Quelle franchise choisir pour un nouveau-né ?
La franchise ordinaire de l’enfant est CHF 0. Des franchises à option existent jusqu’à CHF 600. Comparez la réduction de prime et le risque de dépenses supplémentaires avant de décider.
### Mon enfant doit-il être assuré chez le même assureur que moi ?
Non. Les membres d’une famille peuvent choisir des assureurs de base différents. L’organisation administrative et les conditions concrètes peuvent entrer dans votre décision.
### Un modèle avec pédiatre de référence peut-il être intéressant ?
Cela dépend des règles du modèle, de la disponibilité du pédiatre et des besoins de votre famille. Vérifiez que le cabinet souhaité est admissible et comment les urgences sont traitées.
### Faut-il prendre une assurance complémentaire avant l’accouchement ?
Cela dépend de vos besoins et des conditions du produit. Une complémentaire est facultative ; ne présumez pas d’une acceptation ou d’une absence de questionnaire médical sans confirmation écrite de l’assureur.
### Peut-on comparer les primes d’un bébé sur Internet ?
Oui, à condition d’utiliser le bon domicile, la bonne année, la bonne catégorie d’âge et les autres paramètres. Priminfo affiche les primes de base approuvées.
### L’envoi d’une demande à COLOS assure-t-il immédiatement mon enfant ?
Non. Il s’agit d’une demande de conseil. Une affiliation prend effet selon les règles applicables et les confirmations de l’assureur, pas à la validation d’un formulaire.
`),
  },
  closing: section(`
## L’essentiel pour l’assurance de votre bébé
Votre enfant a besoin de sa propre assurance de base, à organiser dans les trois mois suivant la naissance. Comparez la prime, la franchise et le modèle pour son profil, gardez la confirmation de l’assureur et, si vous le souhaitez, préparez vos questions avec COLOS.
> Demander un conseil à COLOS
~ Sources : OFSP – obligation de s’assurer ; Priminfo – FAQ et comparateur officiel. Informations vérifiées le 25 novembre 2026.
`),
  more: {
    h2: 'Pour aller plus loin',
    links: [
      ['Assurance-maladie pour la famille', 'page:health-family'],
      ['Assurance-maladie pour les nouveaux arrivants', 'page:health-newcomers'],
      ['Calculateur de primes 2027', 'page:calculator'],
      ['Nous contacter', 'page:contact'],
    ],
  },
}

export default body
