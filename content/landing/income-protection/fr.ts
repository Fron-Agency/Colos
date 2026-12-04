import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Protection du revenu en cas d’incapacité de gain",
  intro: md("Évaluez votre manque de revenu si une atteinte à la santé limite durablement votre activité."),
  sections: sections(`
## Faire le point sur les prestations existantes
Recensez les prestations auxquelles vous pourriez avoir droit selon votre statut et l’origine de l’incapacité. Pour une perte durable, examinez séparément l’assurance-invalidité, la prévoyance professionnelle et la couverture accident. Vérifiez les conditions, les montants et la coordination auprès des institutions.

## Calculer l’écart à couvrir
Comparez vos dépenses essentielles au revenu qui resterait disponible. Évaluez une situation d’activité partielle puis une interruption durable. Pour une police privée, demandez la définition contractuelle de l’incapacité, le délai avant paiement, le montant, la durée et la coordination avec vos autres prestations.

[OFAS – prestations d’invalidité (anglais)](https://www.bsv.admin.ch/en/invalidity-benefits-contributions)
`),
  form: {
    id: 'income-protection-advice',
    product: 'incapacity',
    heading: "Évaluer ma protection de revenu",
    intro: [],
    title: "Évaluer ma protection de revenu",
    description: "Indiquez votre statut professionnel et le niveau de revenu à protéger. N’envoyez ni diagnostic ni dossier médical.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### S’agit-il de l’indemnité maladie de mon employeur ?
Le conseil porte sur un besoin personnel de protection à long terme. Vérifiez séparément la police collective et le maintien temporaire du salaire.
`),
  },
  closing: section("## Évaluer ma protection de revenu\nIndiquez votre statut professionnel et le niveau de revenu à protéger. N’envoyez ni diagnostic ni dossier médical."),
  more: {
    h2: "À consulter aussi",
    links: [["Assurance vie", 'page:life']],
  },
}

export default body
