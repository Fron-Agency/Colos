import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance perte de gain maladie pour employeurs",
  intro: md("Évaluez le délai d’attente, le salaire assuré et la durée d’indemnisation en cas de maladie du personnel."),
  sections: sections(`
## Clarifier le maintien du salaire
En cas de maladie, partez des obligations de l’employeur selon le droit applicable, les contrats et une éventuelle convention collective. Vérifiez quelle part du salaire l’entreprise doit financer pendant le délai d’attente. Comparez les offres sur une même base de rémunération.

## Comparer les périodes d’indemnisation
Demandez la part du salaire assurée, le plafond, à partir de quel jour l’indemnité court et la durée totale. Clarifiez les conditions pour le personnel à temps partiel et les absences qui se répètent. Désignez une personne pour les notifications à l’assureur.

[SECO – empêchement de travailler](https://www.seco.admin.ch/fr/faq-empechement-de-travailler)
`),
  form: {
    id: 'sickness-allowance-advice',
    product: 'dailyAllowance',
    heading: "Demander un conseil sur la perte de gain maladie",
    intro: [],
    title: "Demander un conseil sur la perte de gain maladie",
    description: "Indiquez le secteur, l’effectif et le délai d’attente envisagé. N’envoyez pas de dossiers médicaux.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Le conseil ne conclut aucun contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Quels chiffres sont utiles au premier échange ?
Préparez l’effectif par groupe, les classes de salaire et le délai d’attente envisagé. Les données médicales individuelles ne sont pas nécessaires.
`),
  },
  closing: section("## Demander un conseil sur la perte de gain maladie\nIndiquez le secteur, l’effectif et le délai d’attente envisagé. N’envoyez pas de dossiers médicaux."),
  more: {
    h2: "Assurance-accidents des employeurs",
    links: [["Assurance-accidents des employeurs", 'page:occupational-accident']],
  },
}

export default body
