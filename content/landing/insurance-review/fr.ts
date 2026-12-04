import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Bilan d’assurances en Suisse",
  intro: md("Passez en revue vos contrats, leurs échéances et les risques à traiter en priorité."),
  sections: sections(`
## Inventorier vos contrats existants
Pour chaque contrat, notez les personnes ou biens assurés, les événements couverts, les limites, les franchises et la date de renouvellement. Ajoutez les changements récents, comme un déménagement ou un nouveau travail. Repérez les garanties qui se chevauchent et les situations importantes qui restent à vérifier.

## Décider quoi revoir d’abord
Comparez les garanties et les exclusions avant de vous concentrer sur la prime. Commencez par les risques qui pèseraient le plus sur votre budget. Pour toute modification, vérifiez les dates et demandez une confirmation écrite avant de résilier une couverture.

[FINMA – devoirs des intermédiaires (anglais)](https://www.finma.ch/en/supervision/versicherungsvermittler/pflichten-fuer-versicherungsvermittlerinnen-und--vermittler/)
`),
  form: {
    id: 'insurance-review-advice',
    product: 'review',
    heading: "Demander un bilan d’assurances",
    intro: [],
    title: "Demander un bilan d’assurances",
    description: "Décrivez votre situation et les catégories à examiner. Gardez vos contrats et identifiants pour un échange approprié.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["La demande propose un entretien.","[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Le bilan modifie-t-il mes polices ?
Votre demande ouvre un échange. Toute modification de contrat suit une démarche distincte et doit être confirmée.
`),
  },
  closing: section("## Demander un bilan d’assurances\nDécrivez votre situation et les catégories à examiner. Gardez vos contrats et identifiants pour un échange approprié."),
  more: {
    h2: "À consulter aussi",
    links: [["Contacter COLOS", 'page:contact']],
  },
}

export default body
