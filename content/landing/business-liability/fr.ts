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

## Vérifier l’obligation d’assurance et le périmètre du mandat
Certaines activités sont soumises à une obligation d’assurance. Renseignez-vous auprès de l’autorité compétente avant de commencer et relevez séparément les conditions posées par le client. Faites correspondre l’attestation demandée à la société qui signe le contrat, aux prestations, au territoire, aux montants et à la durée. Si une autre entité facture ou intervient sur place, faites préciser si elle figure parmi les assurés.

## Trois dossiers à soumettre à l’assureur
Un installateur endommage à la fois l’appareil qu’il manipule et le parquet du client. Demandez comment sont traités l’objet sur lequel porte le travail, les autres biens et les frais de reprise de l’installation. Si une partie du montage est sous-traitée, faites préciser comment votre propre responsabilité est assurée et quel justificatif demander au sous-traitant.

Un client engage des frais sur la base d’un conseil professionnel erroné et en demande le remboursement. Faites confirmer que l’activité et le préjudice financier sans dommage matériel ou corporel entrent dans le périmètre. Si le conseil a été donné sous une autre police, indiquez les dates de prestation, de découverte du problème et de réclamation pour clarifier à qui annoncer le dossier.

Un composant livré surchauffe et endommage d’autres biens. Distinguez le dommage chez le client, le remplacement du composant et un éventuel rappel d’autres produits. Demandez les limites propres à chaque poste et comment plusieurs réclamations liées au même défaut seraient regroupées. Précisez si vous concevez, importez, fabriquez ou distribuez le produit.

## Comparer le prix sur des hypothèses communes
Préparez le chiffre d’affaires par activité, les prestations réellement vendues, les pays desservis, les antécédents de sinistres et les exigences des clients. Demandez quels éléments influencent la prime. Comparez les franchises, les plafonds annuels et les sous-limites dans les mêmes situations. Faites préciser si les frais de défense entament le plafond. Un montant élevé peut laisser une capacité réduite pour des biens confiés si un sous-plafond s’applique.

Avant de diversifier l’activité, d’exporter ou d’intégrer une nouvelle société, faites confirmer le périmètre par écrit. Pour préparer le premier échange avec COLOS, résumez l’activité et les risques sans joindre de contrats confidentiels ni de dossiers de sinistre. Pour les propres équipements de l’entreprise et un arrêt après dommage matériel, examinez aussi l’[assurance choses et interruption](page:business-property).

[Portail PME de la Confédération — Assurances d’entreprise](https://www.kmu.admin.ch/fr/assurances-sociales-et-assurances-pour-lentreprise)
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

### Une RC privée couvre-t-elle mon activité indépendante ?
Faites examiner la police privée, y compris pour une activité accessoire ou exercée à domicile.

### La RC d’entreprise est-elle obligatoire ?
Vérifiez les règles propres à votre activité et les exigences distinctes du client.

### Une erreur de conseil est-elle couverte ?
Vérifiez la prestation déclarée et la définition du préjudice financier.

### Les sous-traitants sont-ils couverts ?
Faites préciser qui est assuré et quel justificatif demander au sous-traitant.

### Le risque cyber est-il inclus ?
Vérifiez les exclusions et extensions pour le scénario numérique précis.
`),
  },
  closing: section("## Demander un conseil en RC professionnelle\nIndiquez le secteur, les prestations, la taille de l’entreprise et les exigences des clients. N’envoyez pas de dossiers de réclamation."),
  more: {
    h2: "Responsabilité civile privée",
    links: [["Responsabilité civile privée", 'page:liability']],
  },
}

export default body
