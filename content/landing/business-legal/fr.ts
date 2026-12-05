import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Protection juridique professionnelle",
  intro: md("Comparez les domaines de litige couverts et les conditions de prise en charge des frais juridiques."),
  sections: sections(`
## Identifier vos litiges possibles
Passez en revue les contrats avec clients et fournisseurs, le bail commercial et les relations de travail. Demandez quels domaines sont couverts, dans quels pays et quelles exclusions s’appliquent. Identifiez à part les demandes de dommages-intérêts traitées par la responsabilité civile.

## Vérifier comment engager les frais
Avant de mandater un avocat, vérifiez la déclaration, l’accord préalable, le choix du conseil et les plafonds. Comparez ce qui est prévu pour la médiation, l’expertise et la procédure. Demandez à quel événement se rattache le début du litige.

## Évaluer les litiges possibles dans votre activité
Un commerce peut contester une livraison, un employeur une demande liée au contrat de travail, et un locataire des travaux dans ses locaux. Pour chaque situation, notez le contrat, les entités concernées et les pays en jeu. Vérifiez que la société qui signerait le contrat figure parmi les assurés. Une filiale peut être traitée différemment.

| Point à comparer | Question à poser |
| Domaine assuré | Le bail, les rapports de travail et les contrats fournisseurs sont-ils couverts ? |
| Début du litige | Quel fait déclenche la garantie et existe-t-il un délai de carence ? |
| Frais | Quels plafonds s’appliquent à la médiation, à l’expertise et aux recours ? |
| Choix de l’avocat | Quelles démarches faut-il effectuer avant de mandater le conseil ? |

## Exemple : une facture fournisseur contestée
Le fournisseur réclame un paiement et le client conteste la conformité de la livraison. Conservez commande, preuve de livraison, correspondance et échéances de procédure. Prévenez l’assureur selon ses instructions avant des frais non urgents. Vérifiez qui peut vous assister en cas de délai imminent. La couverture des frais ne présume ni l’issue de la procédure ni le paiement de la dette.

Si un tiers réclame des dommages-intérêts pour un préjudice causé par votre activité, examinez aussi la [RC professionnelle](page:business-liability). Préparez vos catégories de contrats et les territoires à discuter. Gardez les dossiers et données de tiers pour le canal qui vous sera indiqué.
> Demander un conseil en protection juridique

[AXA-ARAG – conditions et garanties](https://www.axa.ch/fr/clients-entreprises/offres/responsabilite/protection-juridique-entreprise.html)
`),
  form: {
    id: 'business-legal-advice',
    product: 'businessLegal',
    heading: "Demander un conseil en protection juridique",
    intro: [],
    title: "Demander un conseil en protection juridique",
    description: "Indiquez le secteur et les domaines à couvrir. N’envoyez ni pièces de litige ni données de tiers.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande ne conclut pas de contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Une affaire déjà en cours est-elle couverte ?
La date du fait à l’origine du litige et une éventuelle carence comptent. Faites confirmer la réponse pour votre cas avant d’engager des frais.
`),
  },
  closing: section("## Demander un conseil en protection juridique\nIndiquez le secteur et les domaines à couvrir. N’envoyez ni pièces de litige ni données de tiers."),
  more: {
    h2: "À consulter aussi",
    links: [["Protection juridique privée", 'page:legal-protection']],
  },
}

export default body
