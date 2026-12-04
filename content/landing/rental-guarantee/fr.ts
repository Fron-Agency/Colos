import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Garantie de loyer en Suisse",
  intro: md("Comparez le dépôt bancaire et la garantie payante selon vos liquidités, la durée du bail et les conditions du bailleur."),
  sections: sections(`
## Vérifier le dépôt bancaire
Lorsqu’un dépôt en espèces est fourni pour un logement, il doit être placé sur un compte au nom du locataire. L’article 257e du Code des obligations limite à trois mois de loyer les sûretés exigées pour un bail d’habitation. Demandez à la régie le montant et les modalités de constitution.

## Comparer la garantie payante
Confirmez l’accord du bailleur avant de choisir une garantie. Additionnez les primes et frais sur la durée prévue du bail. Demandez comment une indemnisation du bailleur peut entraîner une demande de remboursement du garant et comment mettre fin à la garantie.

[Fedlex – Code des obligations, art. 257e](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/fr)
`),
  form: {
    id: 'rental-guarantee-advice',
    product: 'rentDeposit',
    heading: "Demander un conseil sur ma garantie de loyer",
    intro: [],
    title: "Demander un conseil sur ma garantie de loyer",
    description: "Indiquez le montant, la date d’entrée et le type de garantie accepté. N’envoyez pas de pièce d’identité.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Une prime est-elle un dépôt récupérable ?
Une prime rémunère le service du garant. Vérifiez les frais, le renouvellement et le recours selon les conditions écrites.
`),
  },
  closing: section("## Demander un conseil sur ma garantie de loyer\nIndiquez le montant, la date d’entrée et le type de garantie accepté. N’envoyez pas de pièce d’identité."),
  more: {
    h2: "À consulter aussi",
    links: [["Assurance ménage", 'page:household']],
  },
}

export default body
