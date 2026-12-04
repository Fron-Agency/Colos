import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Capital hospitalisation en Suisse",
  intro: md("Évaluez une indemnité forfaitaire, ses conditions de versement et les dépenses que vous souhaitez anticiper."),
  sections: sections(`
## Identifier ce qui déclenche le versement
Un capital hospitalisation correspond à une somme prévue au contrat lorsqu’un séjour remplit ses conditions. Vérifiez le type et la durée de séjour, les causes couvertes et les exclusions. Une hospitalisation en ambulatoire et une nuit en établissement peuvent être traitées différemment.

## Évaluer le besoin dans votre budget
Listez les dépenses que vous devriez financer pendant le séjour et au retour, comme l’aide à domicile ou les trajets de proches. Vérifiez le montant, les limites en cas de séjours répétés et les justificatifs. Comparez séparément les garanties qui paient des frais médicaux ou permettent de choisir une division.

[Visana – exemple de produit (allemand)](https://www.visana.ch/privatpersonen/versicherungen/krankheit-und-unfall/zusatzversicherungen/spital/spitalkapital)
`),
  form: {
    id: 'hospital-cash-advice',
    product: 'hospitalCapital',
    heading: "Demander un conseil sur le capital hospitalisation",
    intro: [],
    title: "Demander un conseil sur le capital hospitalisation",
    description: "Indiquez le type d’indemnité recherché. N’envoyez ni diagnostic ni document médical.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Le forfait est-il versé pour tout séjour ?
Les séjours admissibles, le délai de carence et les autres conditions dépendent de la police. Demandez les conditions écrites avant de choisir.
`),
  },
  closing: section("## Demander un conseil sur le capital hospitalisation\nIndiquez le type d’indemnité recherché. N’envoyez ni diagnostic ni document médical."),
  more: {
    h2: "À consulter aussi",
    links: [["Assurance complémentaire hospitalière", 'page:supplementary-hospital']],
  },
}

export default body
