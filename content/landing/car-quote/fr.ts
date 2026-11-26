import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: FR-04 « devis assurance auto » (COLOS_CH_SEO_15_PAGES_COMPLETE, fr-CH).
// Quote-request intent; the general page stays /services/assurance-voiture.
const body: LandingBody = {
  h1: "Demander un devis d’assurance auto",
  intro: md("Indiquez à COLOS le véhicule à assurer et la couverture souhaitée. Vous pouvez aussi demander une offre pour une voiture que vous envisagez d’acheter.\n> Demander mon devis auto"),
  sections: [],
  form: {
    id: 'devis-auto',
    heading: 'Demandez votre devis d’assurance auto',
    intro: [],
    title: 'Votre demande d’assurance automobile',
    description:
      'Indiquez-nous quelques informations sur votre véhicule et sur la couverture recherchée. L’équipe COLOS pourra vous contacter afin de préciser votre demande.',
    topicLabel: 'Type de demande',
    topics: [
      'Assurer une nouvelle voiture',
      'Comparer mon assurance actuelle',
      'Changer d’assurance automobile',
      'Vérifier une offre existante',
      'Autre question',
    ],
    postcode: true,
    submit: 'Envoyer ma demande d’assurance auto',
    disclaimer: [
      'Dans votre message, vous pouvez indiquer la marque et le modèle du véhicule ainsi que la couverture recherchée (responsabilité civile, casco partielle, casco complète ou je ne sais pas encore).',
      'L’envoi du formulaire constitue une demande de contact. Il ne produit pas automatiquement un devis personnalisé, ne garantit pas une prime et ne conclut aucun contrat.',
      'Évitez de transmettre des documents personnels sensibles lors de cette première prise de contact.',
    ],
  },
  after: sections("## Préparer votre demande\nLa marque, le modèle, l’année de première mise en circulation et un éventuel leasing aident le conseiller à comprendre votre demande. Si vous hésitez entre plusieurs couvertures, précisez ce que vous souhaitez protéger."),
  faq: {
    h2: 'Questions fréquentes sur les devis d’assurance auto en Suisse',
    items: faq("### Faut-il connaître la franchise souhaitée ?\nVous pouvez laisser ce point ouvert. Indiquez que vous souhaitez discuter de la franchise avec le conseiller.\n### Que faire si j’ai déjà une offre ?\nPrécisez les points à comparer, par exemple la franchise ou les dommages au véhicule. Gardez les documents pour l’échange avec le conseiller."),
  },
  closing: section(`
## Votre voiture mérite une couverture adaptée à vos besoins
Vous venez d’acheter un véhicule, souhaitez examiner votre prime actuelle ou cherchez une autre assurance automobile ?
Commencez par une demande simple. Expliquez-nous votre situation et les garanties qui vous intéressent. COLOS SA pourra vous contacter afin de préciser les prochaines étapes.
> Demander mon devis d’assurance auto
~ Demande de contact sans engagement de souscription. Aucun tarif automatique ni économie garantie.
`),
  more: {
    h2: 'Informations complémentaires',
    links: [
      ['Assurance automobile', 'page:car'],
      ['Toutes nos assurances', 'page:services'],
      ['Nous contacter', 'page:contact'],
      ['Politique de confidentialité', 'page:privacy'],
    ],
  },
}

export default body
