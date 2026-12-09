import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "LPP Finder : rechercher un avoir oublié",
  intro: md("Identifiez les institutions où un ancien avoir du deuxième pilier pourrait être conservé et accédez à la procédure officielle."),
  sections: sections(`
## Déterminer si une recherche est utile
Vous avez travaillé en Suisse pour plusieurs employeurs, interrompu votre activité ou quitté le pays, et vous ne savez plus où une ancienne caisse a envoyé votre avoir. Commencez par identifier la période concernée. Le deuxième pilier correspond à la prévoyance professionnelle liée à vos emplois. Il se distingue de l’AVS et de votre épargne privée. Une ancienne fiche de salaire peut aider à retrouver le nom d’une caisse, mais elle ne démontre pas qu’un montant demeure disponible à votre nom.

Si vous avez déjà le nom de l’institution qui détient l’avoir, contactez-la directement par ses coordonnées officielles. Demandez-lui de confirmer la situation et les modalités d’identification. Si vous avez seulement le nom d’une ancienne caisse, demandez si un transfert a eu lieu et si elle peut vous indiquer le destinataire. Lorsque la piste s’arrête ou que l’institution reste inconnue, adressez votre demande à la Centrale du 2e pilier du Fonds de garantie LPP. L’OFAS indique que cette recherche officielle est gratuite. [OFAS – démarches avant la retraite](https://www.bsv.admin.ch/fr/partir-a-la-retraite)

| Votre situation | Premier interlocuteur | Résultat à demander |
| Un certificat récent identifie l’institution détentrice | L’institution indiquée | Confirmation de l’avoir et de la démarche suivante |
| Vous connaissez une caisse précédente | L’ancienne caisse | Confirmation du transfert et du destinataire, s’ils sont connus |
| Aucun document ne permet d’identifier le détenteur | La Centrale du 2e pilier | Liste des institutions qui correspondent à la recherche |
| La réponse officielle indique une ou plusieurs institutions | Les institutions signalées | Vérification du dossier et des droits éventuels |

## Rassembler les indices utiles
Dressez une liste des anciens employeurs avec les dates approximatives de début et de fin de contrat. Rapprochez les certificats de prévoyance, les décomptes de sortie, les attestations de libre passage et les lettres de transfert. Un certificat peut montrer où vous étiez assuré durant une période donnée, tandis qu’un décompte de sortie peut expliquer le mouvement de l’argent vers une autre institution. Notez les changements de nom ou d’adresse qui pourraient être utiles à la vérification. Conservez ces pièces chez vous jusqu’à ce qu’un interlocuteur officiel indique les justificatifs nécessaires.

Imaginez un départ en 2018 suivi d’une année sans emploi, puis une nouvelle affiliation en 2019. Vous avez un certificat de 2018, mais aucune trace de l’arrivée du montant auprès de la caisse suivante. Demandez à l’ancienne caisse les renseignements dont elle dispose sur le transfert. Si cela ne permet pas d’identifier le détenteur, la Centrale peut comparer vos données avec les annonces des institutions. Le parcours de travail aide à formuler la recherche, mais il ne permet pas de déduire l’existence d’un avoir ni de calculer sa valeur.

## Envoyer la demande officielle à la Centrale
Utilisez le [formulaire officiel de recherche en français](https://sfbvg.ch/fr/missions/recherche-davoirs-de-la-prevoyance-professionnelle/formulaire-online). Le remplir en ligne ne suffit pas à transmettre la demande. Suivez les instructions de la Centrale pour l’imprimer, le signer et l’envoyer par courriel ou par courrier postal à l’adresse indiquée. La Centrale traite les demandes signées et communique les résultats par écrit. Si elle demande des justificatifs, transmettez des copies selon ses consignes et conservez vos originaux. [Fonds de garantie LPP – procédure de recherche](https://sfbvg.ch/fr/missions/procedure-de-recherche)

## Faire confirmer les droits par l’institution
La réponse de la Centrale indique les institutions qui pourraient détenir un avoir. Prenez contact avec chacune aux coordonnées officielles. Demandez comment prouver votre identité, quels documents elle peut vous remettre et comment vérifier qu’il s’agit du même avoir que celui figurant sur vos pièces. Une correspondance ne fixe ni le solde ni les possibilités de versement. Si aucune correspondance ne ressort, relisez les données utilisées et demandez à la Centrale s’il manque un renseignement utile. Une réponse sans résultat ne permet pas d’attribuer un montant à votre budget.

Une fois le détenteur et le montant confirmés, le guide du [libre passage LPP](page:vested-benefits) explique la conservation et le transfert. La [prévoyance professionnelle](page:employer-pension) concerne le régime de votre emploi actuel. Pour intégrer un avoir confirmé dans vos revenus futurs, consultez la [planification de la retraite](page:retirement-planning). Un avoir retrouvé reste soumis aux règles applicables à sa destination, à son transfert et à un éventuel versement.

## Poser une question générale à COLOS
Le formulaire COLOS sert à demander un entretien sur les démarches. COLOS ne reçoit pas automatiquement les résultats, ne peut pas consulter votre dossier auprès de la Centrale et ne procède à aucun transfert sur la base de ce message. Indiquez seulement le point où vous en êtes. Réservez le numéro AVS, les pièces d’identité, les certificats de prévoyance et tout autre document nominatif au canal officiel demandé pour la vérification.
`),
  form: {
    id: 'pension-assets-finder-advice',
    heading: "Poser une question sur la démarche",
    intro: [],
    title: "Poser une question sur la démarche",
    description: "Décrivez la question générale. N’envoyez ni numéro AVS ni pièce d’identité.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Puis-je lancer la recherche moi-même ?
Oui. La recherche auprès de la Centrale du 2e pilier est gratuite. Vous pouvez utiliser son formulaire sans passer par un intermédiaire.

### Le formulaire officiel est-il transmis dès que je le remplis en ligne ?
Non. Imprimez-le, signez-le puis envoyez-le à la Centrale suivant ses instructions de transmission.

### Si je connais déjà l’institution, dois-je saisir la Centrale ?
Contactez directement l’institution détentrice. Elle peut vérifier le dossier et vous indiquer la suite selon sa procédure officielle.

### La réponse indique-t-elle combien je peux recevoir ?
Elle signale les institutions susceptibles de détenir un avoir. Seule l’institution concernée peut vérifier les droits, le solde et les modalités.

### Puis-je retirer immédiatement un avoir retrouvé ?
Sa disponibilité dépend des règles du libre passage et de votre situation. Demandez à l’institution quelles démarches sont possibles avant de prévoir une dépense.

### Puis-je envoyer mon numéro AVS à COLOS pour accélérer la recherche ?
Gardez ces données pour le canal officiel qui vous les demande. La consultation COLOS ne lance pas la recherche et ne donne pas d’autorisation d’agir sur votre avoir.
`),
  },
  closing: section("## Poser une question sur la démarche\nDécrivez la question générale. N’envoyez ni numéro AVS ni pièce d’identité."),
  more: {
    h2: "À consulter aussi",
    links: [["Transférer un avoir de libre passage", 'page:vested-benefits']],
  },
}

export default body
