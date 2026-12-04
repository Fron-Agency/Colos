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
