import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Krankentaggeldversicherung für Arbeitgeber",
  intro: md("Prüfen Sie Wartefrist, versicherten Lohn und Leistungsdauer bei Krankheit von Mitarbeitenden."),
  sections: sections(`
## Lohnfortzahlung klären
Prüfen Sie bei Krankheit zuerst die Pflichten aus Gesetz, Arbeitsverträgen und einem allfälligen Gesamtarbeitsvertrag. Klären Sie, welchen Lohnanteil das Unternehmen während der Wartefrist übernimmt. Vergleichen Sie Angebote auf derselben Lohnbasis.

## Leistungszeiträume vergleichen
Fragen Sie nach versichertem Lohnanteil, Höchstbetrag, Leistungsbeginn und Gesamtdauer. Klären Sie Teilzeitstellen und wiederkehrende Absenzen. Legen Sie fest, wer dem Versicherer Fälle meldet.

[SECO – Arbeitsverhinderung (Französisch)](https://www.seco.admin.ch/fr/faq-empechement-de-travailler)
`),
  form: {
    id: 'sickness-allowance-advice',
    product: 'dailyAllowance',
    heading: "Beratung zur Krankentaggeldversicherung anfragen",
    intro: [],
    title: "Beratung zur Krankentaggeldversicherung anfragen",
    description: "Nennen Sie Branche, Teamgrösse und gewünschte Wartefrist. Senden Sie keine Gesundheitsunterlagen.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Welche Zahlen braucht es für das Erstgespräch?
Teamgrösse nach Gruppe, Lohnklassen und gewünschte Wartefrist genügen. Individuelle Gesundheitsdaten sind nicht erforderlich.
`),
  },
  closing: section("## Beratung zur Krankentaggeldversicherung anfragen\nNennen Sie Branche, Teamgrösse und gewünschte Wartefrist. Senden Sie keine Gesundheitsunterlagen."),
  more: {
    h2: "Unfallversicherung für Arbeitgeber",
    links: [["Unfallversicherung für Arbeitgeber", 'page:occupational-accident']],
  },
}

export default body
