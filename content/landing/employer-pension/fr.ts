import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Prévoyance professionnelle LPP pour entreprises",
  intro: md("Vérifiez les besoins de votre personnel et les critères d’affiliation à une caisse de pension."),
  sections: sections(`
## Préparer l’affiliation
Identifiez les salariés concernés et la date de la première embauche. Les obligations dépendent notamment de l’âge, du salaire, du contrat et des règles applicables. Confirmez la situation avec l’institution. Une entreprise peut par exemple rejoindre une fondation collective existante.

## Comparer deux plans sur les mêmes bases
Comparez le salaire assuré, les cotisations d’épargne, les prestations décès et invalidité et les frais. Demandez une simulation pour des profils anonymisés à temps partiel et à temps plein, avec les mêmes hypothèses. Vérifiez le délai de résiliation du plan actuel avant de fixer une date de transfert.

[OFAS – prévoyance pour les entreprises](https://www.bsv.admin.ch/fr/pme-entreprises)
`),
  form: {
    id: 'employer-pension-advice',
    product: 'lpp',
    heading: "Demander un bilan LPP pour mon entreprise",
    intro: [],
    title: "Demander un bilan LPP pour mon entreprise",
    description: "Indiquez le secteur, la taille de l’équipe et votre plan actuel. N’envoyez pas de données nominatives.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Le conseil ne conclut aucun contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Quelles données préparer ?
Le secteur, les effectifs, les classes de salaires et les objectifs suffisent pour un premier entretien.
`),
  },
  closing: section("## Demander un bilan LPP pour mon entreprise\nIndiquez le secteur, la taille de l’équipe et votre plan actuel. N’envoyez pas de données nominatives."),
  more: {
    h2: "Assurance-accidents des employeurs",
    links: [["Assurance-accidents des employeurs", 'page:occupational-accident']],
  },
}

export default body
