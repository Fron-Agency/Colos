import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Responsabilité civile d’entreprise et professionnelle",
  intro: md("Vérifiez les activités assurées, les dommages aux tiers et les conséquences financières d’une erreur professionnelle."),
  sections: sections(`
## Distinguer activité d’exploitation et prestation professionnelle
Examinez d’un côté les blessures ou dégâts matériels causés à un tiers, par exemple chez un client pendant un montage. De l’autre, identifiez les conséquences financières d’une erreur de conseil sans dommage corporel ni matériel. Une couverture peut traiter ces risques différemment. Faites inscrire vos prestations et activités annexes dans les documents contractuels.

## Comparer les conditions de déclaration
Demandez quand une réclamation doit être déclarée, comment sont traités les travaux antérieurs et quels territoires sont couverts. Si vous engagez des sous-traitants, vérifiez à quel titre ils interviennent et ce qu’exigent vos clients. Comparez la franchise, les sous-limites et les exclusions sur les mêmes scénarios.

## Décrire les activités qui créent une responsabilité
Listez les prestations effectivement réalisées, les produits livrés et les interventions sur site. Incluez les activités annexes, les marchés à l’étranger et le travail confié à des sous-traitants. Comparez cette liste à la déclaration d’activité sur l’offre. Un libellé trop général peut laisser ouverte la question de savoir si l’activité à l’origine d’une prétention figure dans le périmètre assuré.

Un artisan qui abîme le sol d’un client pendant une installation, un consultant dont le conseil cause une perte financière et un fabricant confronté à un défaut après livraison n’examinent pas les mêmes garanties. Reprenez au moins un scénario vraisemblable de chaque catégorie pertinente pour votre entreprise.

## Comparer les limites et le moment de déclaration
| Point à comparer | Question à faire confirmer |
| Sommes et franchises | La limite vaut-elle par événement, pour l’année, ou les deux ? |
| Biens confiés et travaux livrés | La police comporte-t-elle une exclusion ou un sous-plafond pour ces dommages ? |
| Erreur de conseil | Une perte financière sans dommage corporel ou matériel est-elle admise ? |
| Changement d’assureur ou arrêt de l’activité | Quel événement fixe la date déterminante et que couvre la rétroactivité ? |

Pour une garantie liée à la date de réclamation, demandez comment sont traités les actes antérieurs, les faits déjà connus et les réclamations après la fin de la police. Comparez également ce qui se passe lorsque plusieurs prétentions résultent d’un même événement. Pour une exigence contractuelle d’un client, faites vérifier le territoire, le montant et le libellé de l’attestation. Les pénalités contractuelles ou le coût de refaire votre prestation nécessitent une vérification distincte.

## Préparer la déclaration et les pièces
En cas de prétention, conservez le contrat, les échanges, les photos et le calendrier des faits. Suivez les délais et le canal de déclaration de l’assureur. Demandez quelles mesures urgentes vous pouvez prendre et quelles décisions nécessitent son accord. Évitez de promettre une indemnité avant d’avoir clarifié les responsabilités et les garanties. Pour les litiges commerciaux et les coûts de procédure, consultez la [protection juridique professionnelle](page:business-legal). Pour une perte numérique, vérifiez aussi la [cyberassurance](page:cyber-insurance).
> Demander un conseil en RC professionnelle

[AXA – RC d’entreprise et RC professionnelle](https://www.axa.ch/fr/blog/entreprises/sicherheit-und-recht/difference-responsabilite-civile-entreprise-responsabilite-civile-professionnelle.html)
`),
  form: {
    id: 'business-liability-advice',
    product: 'businessLiability',
    heading: "Demander un conseil en RC professionnelle",
    intro: [],
    title: "Demander un conseil en RC professionnelle",
    description: "Indiquez le secteur, les prestations, la taille de l’entreprise et les exigences des clients. N’envoyez pas de dossiers de réclamation.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Le conseil ne conclut aucun contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Les frais de litige sont-ils toujours inclus ?
Vérifiez les frais de défense liés à une prétention assurée. Pour les litiges contractuels sans demande de dommages-intérêts couverte, examinez séparément la protection juridique.
`),
  },
  closing: section("## Demander un conseil en RC professionnelle\nIndiquez le secteur, les prestations, la taille de l’entreprise et les exigences des clients. N’envoyez pas de dossiers de réclamation."),
  more: {
    h2: "Responsabilité civile privée",
    links: [["Responsabilité civile privée", 'page:liability']],
  },
}

export default body
