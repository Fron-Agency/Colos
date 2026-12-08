import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Résiliation et sinistres : préparer ses démarches",
  intro: md("Identifiez le bon destinataire, les délais et les pièces utiles avant d’agir sur une police ou un sinistre."),
  sections: sections(`
## Identifier la démarche et son destinataire
Une résiliation fixe la fin d’un contrat. Une déclaration de sinistre présente un événement qui pourrait ouvrir droit à une prestation. Un même accident peut soulever les deux questions, mais il faut traiter chaque démarche avec son propre destinataire et son propre calendrier. Relisez la police et les conditions à jour, puis notez la référence du contrat, les dates et les réponses reçues. Si une échéance est proche, contactez directement l’organisme compétent sans attendre la réponse à votre demande de conseil.

| Situation | Première vérification | Pièces à conserver |
| Résiliation de l’assurance maladie de base | Date de réception du préavis et affiliation auprès de la nouvelle caisse | Copie de la résiliation, preuve de réception et confirmation d’affiliation |
| Remplacement d’une assurance complémentaire ou privée | Échéance, droit applicable et acceptation écrite de la nouvelle couverture | Conditions, confirmation d’acceptation et dates d’effet |
| Déclaration de sinistre | Sécurité, délai et canal direct de l’assureur | Chronologie, photos, factures, référence de dossier |
| Désaccord sur le traitement | Motifs écrits, voie de contestation et délai éventuel | Décision, correspondance et conditions citées |

## Vérifier le préavis et éviter une interruption
Pour l’assurance de base, la LAMal fixe les règles du changement de caisse. L’OFSP indique que, pour un changement au 1er janvier après communication des nouvelles primes, la résiliation doit parvenir à l’assureur actuel au plus tard le 30 novembre. Vérifiez les règles applicables à votre situation, notamment si vous envisagez un changement en cours d’année. Inscrivez-vous en parallèle auprès de la nouvelle caisse et contrôlez que l’affiliation a été confirmée aux parties concernées. Consultez notre guide pour [changer de caisse maladie](page:switch-health). [OFSP – changer de caisse et délais](https://www.bag.admin.ch/fr/primes-et-couts-reponses-aux-questions-frequentes)

Pour une complémentaire ou une autre assurance privée, identifiez le régime, l’échéance et les droits de résiliation prévus par les règles applicables et le contrat. Un délai lu sur une autre police peut être trompeur. Vérifiez à quelle adresse transmettre le courrier, quelle forme est admise et quelle date fait foi. Si vous changez d’assureur, faites confirmer par écrit l’acceptation, les éventuelles réserves et la prise d’effet avant de renoncer à l’ancienne couverture. En cas de doute sur l’étendue de vos garanties, le [bilan d’assurances](page:insurance-review) peut vous aider à repérer les contrats à comparer. Si vous remplacez votre police automobile, consultez le guide [changer d’assurance voiture](page:switch-car) pour préparer la transition et les démarches propres au véhicule.

Dans votre communication, identifiez clairement le contrat, la personne assurée et la date de fin demandée. Conservez une copie intégrale et une preuve adaptée du dépôt ou de la remise. Contrôlez la date de réception lorsque celle-ci est déterminante et demandez une réponse écrite sur la date effective de fin. Si la confirmation n’arrive pas, vérifiez l’état du dossier sans confondre l’envoi de la demande et l’acceptation de la date souhaitée.

## En cas de sinistre, sécuriser puis déclarer
En cas de danger, appelez les services compétents et prenez les mesures raisonnables de sécurité. Contactez l’assureur rapidement par le canal prévu et demandez une référence de dossier. Notez où, quand et comment les faits se sont déroulés, puis conservez les photos, les factures et les échanges. Si des travaux non urgents sont envisagés, demandez d’abord les instructions de l’assureur sur le devis, le constat et la conservation des biens endommagés.

Par exemple, après une fuite dans un logement loué, éloignez-vous si l’eau présente un risque électrique. Si l’intervention peut se faire en sécurité, faites arrêter l’arrivée d’eau et avertissez la régie ou le propriétaire. Prenez des photos des zones et des objets touchés et notez l’heure de vos appels. Demandez quel assureur contacter pour le bâtiment, les objets du ménage et une éventuelle responsabilité de tiers. Conservez les factures du dépannage et listez les dépenses urgentes séparément des réparations à chiffrer. Les garanties de chaque contrat et les circonstances du dommage seront examinées individuellement.

## Faire préciser la décision de l’assureur
Demandez une explication écrite si le montant ou la décision vous surprend. Relisez les clauses citées et préparez les documents manquants. Vérifiez les délais d’une contestation auprès de l’organisme compétent. En cas de litige d’assurance privée, la FINMA oriente vers les services de médiation appropriés. La procédure en assurance maladie de base relève d’un cadre distinct. Une démarche auprès d’un médiateur ne doit pas être présumée suspendre un délai légal. COLOS peut aider à organiser le dossier et préparer vos questions dans le périmètre convenu. L’assureur examine la garantie, les limites et la franchise. [FINMA – problèmes d’assurance et médiation](https://www.finma.ch/fr/finma-public/fragen-und-probleme/zu-einer-versicherung/)
`),
  form: {
    id: 'cancellation-claims-advice',
    product: 'claims',
    heading: "Demander un conseil sur mes démarches",
    intro: [],
    title: "Demander un conseil sur mes démarches",
    description: "Indiquez le type de démarche et s’il existe une échéance proche. N’envoyez pas de dossier ou de document sensible.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Cette demande transmet-elle ma résiliation ou ma déclaration ?
Le formulaire ouvre une demande de conseil. Adressez la résiliation ou la déclaration à son destinataire officiel et gardez votre preuve de réception.

### Puis-je résilier à tout moment ?
Identifiez le régime, la durée du contrat et le motif de résiliation. Vérifiez l’échéance et le préavis applicables à votre cas.

### Puis-je arrêter mon ancienne complémentaire immédiatement ?
Attendez la confirmation écrite de la nouvelle assurance, y compris les réserves éventuelles et la date de début. Comparez-la avec la fin de la couverture actuelle.

### Puis-je faire réparer les dégâts avant l’accord ?
Traitez les urgences de sécurité et évitez l’aggravation du dommage. Pour les réparations non urgentes, demandez les consignes et gardez les devis.

### Qui décide du remboursement ?
L’assureur examine les faits et les conditions applicables. COLOS peut vous aider à préparer vos échanges. Une déclaration ou un entretien ne garantit pas une indemnité.

### Puis-je joindre des pièces sensibles au formulaire ?
Indiquez uniquement la démarche et l’échéance. Demandez au destinataire le canal adapté pour transmettre des documents médicaux, bancaires ou confidentiels.
`),
  },
  closing: section("## Demander un conseil sur mes démarches\nIndiquez le type de démarche et s’il existe une échéance proche. N’envoyez pas de dossier ou de document sensible."),
  more: {
    h2: "À consulter aussi",
    links: [["Changer de caisse-maladie", 'page:switch-health']],
  },
}

export default body
