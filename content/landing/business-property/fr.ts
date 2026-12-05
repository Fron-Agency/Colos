import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance choses et interruption d’activité",
  intro: md("Vérifiez la couverture des stocks, des équipements et des pertes liées à l’arrêt de l’activité."),
  sections: sections(`
## Évaluer les biens par site
Dressez un inventaire par adresse. Distinguez les stocks saisonniers, les marchandises de tiers et les machines essentielles. Vérifiez la base d’évaluation et le traitement des biens loués ou hors site.

## Chiffrer le temps de reprise
Après un incendie couvert, remplacer les machines et retrouver un local peut prendre plus de temps que la réparation elle-même. Demandez quels événements déclenchent l’indemnisation, quels frais supplémentaires sont admissibles et combien de temps court la garantie.

## Cartographier les biens et les sites
Commencez par une liste des adresses où vous exploitez des locaux ou entreposez des biens. Pour chaque site, distinguez les stocks, les machines, les installations, les aménagements et les biens qui vous sont confiés. Identifiez le propriétaire de chaque élément. Dans un atelier loué, le bailleur peut assurer le bâtiment alors que les aménagements réalisés par votre entreprise relèvent d’un autre contrat. Demandez où cette limite est décrite et qui doit financer la remise en état après un sinistre.

Estimez ce qu’il faut réellement pour remplacer les biens, y compris la livraison et le montage lorsque ces frais sont pertinents. Un prix d’achat ancien ne reflète pas toujours le coût de remplacement. Notez les pics de stocks et les équipements provisoirement hors site. Demandez si la police prévoit une valeur de remplacement, une valeur actuelle ou une autre base selon la catégorie, puis vérifiez comment modifier la somme assurée après un achat important.

## Comparer les garanties sur les mêmes scénarios
| Situation | Question à poser |
| Incendie ou dégât d’eau dans un atelier | Quels biens, frais de déblaiement et dépenses de remise en état sont admissibles ? |
| Machine essentielle en panne | Faut-il une garantie technique distincte pour le bris interne ou le dommage électrique ? |
| Marchandises confiées ou conservées ailleurs | Quels biens de tiers et quels emplacements sont déclarés et assurés ? |
| Interruption après un dommage matériel | Quel événement déclenche les prestations et quelles pertes entrent dans le calcul ? |

Vérifiez d’abord les couvertures et exigences cantonales applicables à l’adresse et au bien. Demandez ensuite comment la police privée complète la protection. L’usure, un défaut interne, un vol sans effraction ou une fermeture administrative peuvent relever de conditions différentes. Demandez les exclusions écrites et vérifiez les franchises et sous-limites pour chaque scénario. Pour le périmètre immobilier, consultez l’[assurance bâtiment](page:building). Pour les dépendances numériques, consultez la [cyberassurance](page:cyber-insurance).

## Évaluer la reprise et les dépenses en période d’arrêt
Pour estimer la durée d’arrêt, additionnez les étapes qui se succèdent réellement : sécurisation, autorisations, livraison d’une machine, installation, essais et reprise des commandes. Demandez ce que la police entend par reprise, surtout si le chiffre d’affaires se rétablit plus lentement que la capacité de production. Comparez la durée maximale, le délai de carence et la méthode de calcul sur une base identique.

Exemple illustratif : après un incendie, un atelier prévoit huit semaines avant de redémarrer. Il estime à CHF 15’000 par mois les charges à financer, soit environ CHF 30’000 sur deux mois. Les réparations, la perte de marge et la location temporaire sont à examiner séparément. Les CHF 30’000 servent à établir un scénario de trésorerie. Le montant indemnisable dépend de la police, de la cause de l’arrêt et des justificatifs.

## Préparer les informations à discuter
Apportez une liste des sites, des biens essentiels et de leurs valeurs approximatives. Identifiez les activités dont l’arrêt serait le plus coûteux, les fournisseurs difficiles à remplacer et les alternatives temporaires. Demandez à l’assureur comment déclarer un dommage et quels justificatifs conserver. Gardez les inventaires nominatifs et les pièces sensibles pour le canal convenu avec l’interlocuteur.
> Demander un bilan de protection de mon entreprise

[Zurich – conditions et garanties](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/assurance-choses/assurance-choses-modulaire)
`),
  form: {
    id: 'business-property-advice',
    product: 'property',
    heading: "Demander un bilan de protection de mon entreprise",
    intro: [],
    title: "Demander un bilan de protection de mon entreprise",
    description: "Indiquez le type de locaux, les principaux stocks et machines et le délai de reprise réaliste.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande ne conclut pas de contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### L’indemnité correspond-elle au chiffre d’affaires ?
La police définit la base de calcul. Demandez comment sont traitées les charges économisées et les dépenses engagées pour maintenir l’exploitation.

### Comment modifier la couverture après un investissement ?
Mettez l’inventaire à jour avec l’adresse, la valeur et la date de mise en service du nouveau bien. Demandez une confirmation écrite de la valeur retenue et de la date d’effet.

### Une fermeture administrative ou la panne d’un fournisseur est-elle couverte ?
Demandez si le contrat prévoit une extension pour ce scénario et sous quelles conditions. Vérifiez l’événement déclencheur, les établissements concernés et les sous-limites.
`),
  },
  closing: section("## Demander un bilan de protection de mon entreprise\nIndiquez le type de locaux, les principaux stocks et machines et le délai de reprise réaliste."),
  more: {
    h2: "À consulter aussi",
    links: [["Assurance bâtiment", 'page:building']],
  },
}

export default body
