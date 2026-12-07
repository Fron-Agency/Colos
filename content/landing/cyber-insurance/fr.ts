import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Cyberassurance pour entreprises en Suisse",
  intro: md("Vérifiez les garanties, limites et canaux d’assistance applicables après un incident numérique."),
  sections: sections(`
## Recenser les activités dépendantes du numérique
Identifiez les services dont l’arrêt empêcherait de vendre, livrer ou facturer. Distinguez les pertes de votre entreprise, les frais de remise en service et les réclamations de tiers. Demandez si la police traite les incidents touchant un prestataire informatique externe.

## Préparer les contacts avant un incident
Vérifiez le contact prévu par votre assureur, les délais, l’accord préalable et les prestataires admis. Lisez les franchises, sous-limites et exigences de sécurité. Conservez ces coordonnées dans un emplacement accessible à votre équipe.

## Comparer les dépenses que l’entreprise devrait financer
Quand un incident empêche de facturer ou d’accéder aux commandes, séparez les coûts de remise en service des pertes liées à l’arrêt. À part, notez les réclamations de clients ou de fournisseurs. Ces dépenses peuvent relever de garanties et de plafonds différents. Si un prestataire héberge les outils essentiels, vérifiez si une panne chez ce prestataire constitue un événement assuré et si le contrat le désigne.

| Poste de coût | Question à faire confirmer |
| Remise en service | Quels frais, prestataires et autorisations sont prévus ? |
| Interruption numérique | Quels déclencheurs, délais de carence et plafonds s’appliquent ? |
| Réclamations de tiers | Quelles responsabilités et quels frais de défense entrent dans la garantie ? |
| Manipulation de paiement | Existe-t-il une garantie distincte et quelles exclusions s’appliquent ? |

## Examiner les conditions avant la souscription
Comparez les questions de l’assureur avec les mesures réellement appliquées, par exemple les sauvegardes testées ou l’authentification renforcée. Si une protection est en cours de déploiement, indiquez son état réel. Demandez à qui signaler un changement important et ce qui se passe si un de vos services essentiels est confié à un tiers.

Exemple : un fournisseur indisponible interrompt les commandes pendant une journée. Même sans dommage à votre matériel, l’entreprise peut engager des frais de reprise et perdre des ventes. Demandez séparément si l’événement chez le fournisseur, les frais de reprise et la durée de l’arrêt satisfont chacun aux clauses. Comparez avec l’[interruption après dommage matériel](page:business-property).

## Relier la garantie à des dépenses concrètes
Pour les frais propres à l’entreprise, demandez si la police distingue l’intervention d’urgence, l’analyse de l’incident, la remise en état des systèmes et la restauration des données. Faites préciser si les heures supplémentaires internes, la réinstallation, le matériel de remplacement et la location d’outils temporaires sont admissibles. La remise en état et l’amélioration du système après l’incident peuvent être traitées différemment. Une facture unique d’un prestataire peut contenir plusieurs postes soumis à des règles distinctes.
Par exemple, un commerce doit restaurer son outil de commande et louer temporairement un environnement de travail. Il demande si le coût de vérification des données récupérées et celui de la location entrent dans le même plafond. Il vérifie aussi si les frais sont pris en charge lorsque le prestataire d’assistance est choisi par lui ou doit être mandaté par l’assureur. Une garantie de restauration finance des frais définis par le contrat. Elle ne permet pas de promettre que les données seront toutes retrouvées ou que les commandes reprendront immédiatement.

## Faire chiffrer un arrêt chez un prestataire
Un cabinet confie son application de facturation à un fournisseur. Si le service est indisponible pendant 48 heures, les factures peuvent être simplement retardées, tandis que certaines prestations peuvent devoir être annulées. Distinguez les opérations reportées des revenus réellement perdus et relevez les dépenses engagées pour assurer un service provisoire. Des chiffres de facturation plus faibles durant l’arrêt ne prouvent pas à eux seuls une perte indemnisable.
Pour ce scénario, demandez à chaque assureur si la police vise les fournisseurs externes, le lieu où le service est hébergé et la cause de l’arrêt. Vérifiez si un incident de sécurité est nécessaire ou si une panne non malveillante peut également être couverte. Relevez l’instant à partir duquel la durée est calculée et le traitement du délai d’attente. Une durée d’attente peut fonctionner comme seuil de déclenchement ou comme période laissée à votre charge selon le contrat. Faites préciser le montant maximal, la durée d’indemnisation et les règles en cas de rétablissement partiel.
Examinez les engagements du fournisseur en matière de disponibilité, d’assistance et de communication. Demandez si des avoirs contractuels ou d’autres remboursements sont déduits du calcul et s’ils modifient ce que vous devez déclarer à l’assureur. Si la dépendance est indirecte, par exemple lorsqu’un éditeur recourt lui-même à un hébergeur, faites confirmer ce périmètre séparément.

## Séparer responsabilité, fraude et frais d’assistance
Lorsqu’un client reproche à l’entreprise d’avoir compromis des données personnelles, vérifiez qui est assuré, quels types de réclamations entrent dans la garantie et comment les frais de défense sont décomptés. Ils peuvent être inclus dans le plafond ou traités autrement selon la police. Demandez si les obligations que votre société a acceptées par contrat avec un client dépassent la responsabilité autrement assurée. Vérifiez les règles d’accord préalable avant de reconnaître un montant ou de conclure un arrangement. Comparez également le périmètre avec votre [responsabilité civile professionnelle](page:business-liability).
Une perte liée à un virement frauduleux est une autre question. Demandez si les pertes d’argent sont couvertes par la cyberassurance ou par une garantie distincte. Utilisez un cas d’exemple où l’entreprise a elle-même approuvé un paiement après une demande trompeuse. Faites confirmer le traitement des paiements autorisés, les exigences de validation et la sous-limite par événement. Coordonnez le signalement par les canaux officiels de la banque et les contacts prévus dans les contrats. Un remboursement par la banque ou l’assureur dépend du dossier et des règles applicables.
Pour une situation d’extorsion, vérifiez si la police inclut l’assistance et sous quelles conditions. Identifiez les personnes habilitées à prendre des décisions avec la direction, l’assureur et les conseils compétents. Le contrat ne suffit pas à rendre une dépense licite ni à garantir qu’elle sera remboursée.

## Comparer prix et limites sur un même scénario
Demandez les franchises et limites de chaque garantie, ainsi que le plafond éventuellement partagé entre plusieurs frais d’un même événement. Si deux établissements subissent le même arrêt ou si plusieurs clients réclament une indemnisation, demandez comment ces demandes sont regroupées. Relevez le plafond par événement, le plafond annuel et les sous-limites. Pour les erreurs ou faits antérieurs à la souscription, vérifiez la période de couverture, les exclusions de circonstances connues et le point de départ applicable.
Pour comparer deux primes, présentez la même activité, le même périmètre géographique et la même liste de services critiques. Précisez quelles mesures de prévention s’appliquent réellement à chaque site et qui vérifie leur maintien. Un siège protégé et une filiale qui termine son déploiement ne présentent pas la même situation. Si vous changez d’hébergeur, ajoutez une entité ou modifiez votre activité, demandez quels changements doivent être déclarés, à qui et dans quel délai.
Calculez ce que l’entreprise devrait financer sans indemnité, notamment la franchise, l’attente et les frais qui excèdent un sous-plafond. Pour une équipe qui dépend presque entièrement d’un service externalisé, une garantie fournisseur ciblée peut compter davantage qu’une augmentation du plafond général. Demandez une réponse écrite sur le scénario qui entraînerait la perte la plus lourde.

## Répartir les décisions avant d’avoir à les prendre
Convenez de qui coordonne l’incident, qui avertit l’assureur, qui examine les obligations de protection des données et qui peut autoriser une dépense urgente. Conservez les coordonnées de remplacement à un endroit consultable sans la messagerie habituelle. Avec le prestataire informatique, définissez les informations qu’il peut fournir pour établir la chronologie et le rétablissement. Tenez un journal des décisions et conservez les confirmations, devis et factures par catégorie de coût dans un espace à accès restreint.
En présence d’une violation de la sécurité des données personnelles, le responsable du traitement examine l’article 24 LPD. Il doit notifier le PFPDT dans les meilleurs délais si la violation entraîne vraisemblablement un risque élevé pour la personnalité ou les droits fondamentaux des personnes concernées. Un sous-traitant annonce la violation au responsable du traitement dans les meilleurs délais. Les personnes concernées doivent être informées lorsque leur protection l’exige ou sur demande du PFPDT. Identifiez à l’avance qui effectue l’évaluation et qui peut la valider même lorsque l’entreprise ne dispose encore que d’informations partielles.
L’obligation de signaler certaines cyberattaques qui incombe aux exploitants d’infrastructures critiques est distincte. Les exploitants assujettis doivent signaler les attaques concernées à l’OFCS dans les 24 heures suivant leur découverte. Vérifiez si votre organisation entre dans le champ prévu et quelles obligations sectorielles ou contractuelles s’ajoutent. Une déclaration à l’assureur ne remplace pas ces démarches.
[PFPDT – Annonces de violations de la sécurité des données](https://www.edoeb.admin.ch/fr/databreach-2)
[OFCS – Bases légales de l’obligation de signaler](https://www.ncsc.admin.ch/ncsc/fr/home/meldepflicht/gesetzliche-grundlagen-mp.html)

## Préparer un entretien sans transmettre de données sensibles
Pour le premier rendez-vous, listez les fonctions qui s’arrêteraient si vos applications étaient indisponibles, les fournisseurs essentiels et le temps nécessaire pour retrouver une capacité de travail acceptable. Utilisez des catégories générales pour indiquer quelles données sont traitées. Apportez une vue d’ensemble des mesures de prévention et de la procédure interne, ainsi que la date de renouvellement de vos principales polices. Laissez les données de clients, les mots de passe et les pièces de sinistre en dehors de la demande initiale. Fixez un canal autorisé si un document sensible devient nécessaire.

> Demander un conseil en cyberassurance

[Zurich – conditions et garanties](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/cyberassurance)
`),
  form: {
    id: 'cyber-insurance-advice',
    product: 'cyber',
    heading: "Demander un conseil en cyberassurance",
    intro: [],
    title: "Demander un conseil en cyberassurance",
    description: "Indiquez le secteur, la taille et les services numériques essentiels. N’envoyez aucun accès, journal ou secret.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande ne conclut pas de contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Ce formulaire permet-il de déclarer un incident ?
Il sert à demander un conseil sur l’assurance. En cas d’incident, utilisez les coordonnées d’urgence indiquées dans votre contrat et votre procédure interne.

### La cyberassurance remplace-t-elle des sauvegardes testées ?
Conservez des sauvegardes dont la restauration peut être vérifiée. La police peut financer certains frais, mais l’entreprise doit pouvoir reprendre ses fonctions critiques et satisfaire aux conditions de prévention annoncées.

### Un virement frauduleux est-il couvert d’office ?
Vérifiez les garanties portant sur la perte d’argent, leur définition d’un paiement assuré et les contrôles exigés. La prise en charge d’une perturbation informatique ne détermine pas celle d’un paiement.

### Une panne chez un hébergeur déclenche-t-elle la couverture ?
Demandez si le fournisseur et la panne sont visés. Comparez aussi le début du délai d’attente, les coûts admissibles et le montant maximum propre à ce scénario.

### Faut-il annoncer toute violation au PFPDT ?
Le responsable du traitement doit évaluer si la violation présente vraisemblablement un risque élevé pour les personnes concernées. Le sous-traitant, lui, signale la violation au responsable du traitement dans les meilleurs délais.

### La responsabilité civile de l’entreprise suffit-elle ?
Comparez les exclusions numériques et la prise en charge des réclamations. Vérifiez séparément les propres dépenses de remise en service et les pertes d’interruption, qui répondent à d’autres clauses.

### Que se passe-t-il lorsqu’un fait est connu avant la souscription ?
Vérifiez les questions de déclaration, les circonstances connues et les dates pertinentes. Faites confirmer comment un événement découvert à proximité de l’échéance est traité avant de remplacer une police.
`),
  },
  closing: section("## Demander un conseil en cyberassurance\nIndiquez le secteur, la taille et les services numériques essentiels. N’envoyez aucun accès, journal ou secret."),
  more: {
    h2: "À consulter aussi",
    links: [["RC professionnelle", 'page:business-liability']],
  },
}

export default body
