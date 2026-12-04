import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "LPP Finder : rechercher un avoir oublié",
  intro: md("Identifiez les institutions où un ancien avoir du deuxième pilier pourrait être conservé et accédez à la procédure officielle."),
  sections: sections(`
## Reconstituer votre parcours
Notez vos anciens employeurs et vos dates d’emploi. Si vous avez un certificat ou un décompte de sortie, identifiez l’institution indiquée et contactez-la par un canal officiel. Pour transférer un avoir dont vous connaissez déjà le détenteur, consultez le guide du libre passage.

## Soumettre la recherche à la Centrale du 2e pilier
Lorsque vous ignorez l’institution, utilisez le formulaire de recherche de la Centrale. La Centrale vous informe des correspondances possibles. Prenez ensuite contact avec l’institution concernée pour faire vérifier le dossier. Une correspondance ne signifie pas qu’un paiement est acquis.

[Ouvrir la procédure officielle de la Centrale du 2e pilier](https://sfbvg.ch/fr/missions/procedure-de-recherche)
`),
  form: {
    id: 'pension-assets-finder-advice',
    heading: "Poser une question sur la démarche",
    intro: [],
    title: "Poser une question sur la démarche",
    description: "Décrivez la question générale. N’envoyez ni numéro AVS ni pièce d’identité.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Ce site lance-t-il une recherche officielle ?
La procédure est gérée par la Centrale. Utilisez son formulaire pour communiquer les éléments d’identification qu’elle demande.
`),
  },
  closing: section("## Poser une question sur la démarche\nDécrivez la question générale. N’envoyez ni numéro AVS ni pièce d’identité."),
  more: {
    h2: "À consulter aussi",
    links: [["Transférer un avoir de libre passage", 'page:vested-benefits']],
  },
}

export default body
