import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Libre passage LPP en Suisse",
  intro: md("Préparez le transfert ou la conservation de votre avoir de prévoyance lorsque vous changez d’emploi ou interrompez votre activité."),
  sections: sections(`
## Vous rejoignez une nouvelle caisse
Demandez au nouvel employeur les coordonnées officielles de sa caisse de pension. Communiquez-les à l’ancienne caisse pour organiser le transfert. Conservez le décompte de sortie et vérifiez auprès de la nouvelle caisse que le transfert figure sur votre certificat.

## Vous n’êtes pas encore affilié à une nouvelle caisse
Contactez l’ancienne caisse et clarifiez les formes admises pour conserver l’avoir, comme un compte ou une police de libre passage. Comparez les frais et les règles de transfert. Gardez l’attestation de l’institution qui reçoit l’avoir.

[OFAS – transfert en cas de changement d’emploi](https://faq.bsv.admin.ch/en/node/456)
`),
  form: {
    id: 'vested-benefits-advice',
    product: 'vestedBenefits',
    heading: "Demander un conseil sur mon libre passage",
    intro: [],
    title: "Demander un conseil sur mon libre passage",
    description: "Indiquez uniquement si vous changez d’emploi ou interrompez votre activité. N’envoyez ni numéro AVS ni relevé de prévoyance.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Le conseil ne conclut aucun contrat.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Est-ce un retrait en espèces ?
Un transfert conserve les fonds dans la prévoyance. Un versement en espèces suppose des conditions distinctes. Faites confirmer votre situation par l’institution compétente.
`),
  },
  closing: section("## Demander un conseil sur mon libre passage\nIndiquez uniquement si vous changez d’emploi ou interrompez votre activité. N’envoyez ni numéro AVS ni relevé de prévoyance."),
  more: {
    h2: "Assurance vie",
    links: [["Assurance vie", 'page:life']],
  },
}

export default body
