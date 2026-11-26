import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (fr-CH) of DE-09 « krankenkassenofferte ». Not published until reviewed.
const body: LandingBody = {
  h1: "Demander ou faire examiner une offre d’assurance maladie",
  intro: md("Vous cherchez une offre ou vous en avez déjà reçu une ? Indiquez à COLOS s’il s’agit de l’assurance de base, d’une complémentaire ou d’une question sur une proposition précise.\n> Discuter de mon offre"),
  sections: [],
  form: {
    id: 'demande-offre-assurance-maladie',
    heading: 'Demander votre offre d’assurance maladie à COLOS',
    intro: [],
    title: 'Quelle assurance souhaitez-vous vérifier ?',
    description:
      'Choisissez votre demande et laissez vos coordonnées. COLOS peut ensuite vous contacter personnellement.',
    topicLabel: 'Ma demande',
    topics: [
      'Assurance de base',
      'Assurance complémentaire',
      'Vérifier une offre existante',
      'Assurance de base et complémentaire',
      'Je ne suis pas encore sûr',
    ],
    postcode: false,
    submit: 'Envoyer ma demande',
    disclaimer: [
      'En envoyant ce formulaire, vous autorisez COLOS à vous contacter au sujet de votre demande. Aucune assurance existante n’est résiliée, aucune nouvelle assurance n’est conclue et aucune offre automatique n’est établie.',
      'Merci de ne pas indiquer ici de diagnostics, de documents médicaux ou d’autres informations de santé sensibles.',
    ],
  },
  faq: {
    h2: 'Questions fréquentes sur l’offre d’assurance maladie',
    items: faq("### Puis-je discuter de deux offres reçues ?\nOui. Indiquez les différences que vous souhaitez comprendre. Évitez d’inscrire un diagnostic ou un numéro d’assuré dans le formulaire.\n### Que se passe-t-il après l’envoi ?\nCOLOS reçoit votre demande et peut vous contacter au sujet de l’offre. Cette démarche ne modifie pas votre contrat actuel."),
  },
  after: sections("## Préparer une question sur une offre\nPrécisez ce que vous voulez éclaircir, par exemple le choix du médecin, la franchise ou une garantie complémentaire. Pour ce premier contact, vos coordonnées et votre question suffisent. Gardez les documents pour l’entretien."),
  closing: section(`
## Vous avez des questions sur une offre d’assurance maladie ?
Vous souhaitez peut-être surtout vérifier votre prime mensuelle. Vous cherchez peut-être une assurance complémentaire ou avez déjà une offre que vous voulez mieux comprendre.
Vous n’avez pas encore à prendre de décision.
Décrivez brièvement votre demande à COLOS. Il sera ainsi possible de clarifier le soutien qui vous convient.
> Demander une offre d’assurance maladie maintenant
~ Demande de contact personnelle. Pas de calcul automatique de prime, pas d’économie garantie et pas de conclusion d’assurance.
`),
  more: {
    h2: 'Plus d’informations',
    links: [
      ['Conseil en assurance maladie en Suisse', 'page:health'],
      ['Changer de caisse maladie', 'page:switch-health'],
      ['Toutes les prestations d’assurance', 'page:services'],
      ['Contacter COLOS', 'page:contact'],
      ['À propos de COLOS', 'page:about'],
      ['Informations légales', 'page:legal'],
    ],
  },
}

export default body
