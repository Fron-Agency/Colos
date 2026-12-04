import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Berufliche Vorsorge für Schweizer Unternehmen",
  intro: md("Klären Sie den Anschluss an eine Pensionskasse und vergleichen Sie Vorsorgepläne für Ihre Belegschaft."),
  sections: sections(`
## Den Anschluss vorbereiten
Ermitteln Sie die betroffenen Mitarbeitenden und das Datum der ersten Anstellung. Alter, Lohn, Vertrag und geltende Regeln beeinflussen die Versicherungspflicht. Klären Sie die Situation mit der Einrichtung. Ein Unternehmen kann sich etwa einer bestehenden Sammelstiftung anschliessen.

## Zwei Pläne auf gleicher Grundlage vergleichen
Vergleichen Sie versicherten Lohn, Sparbeiträge, Leistungen bei Tod und Invalidität sowie Gebühren. Bitten Sie um Berechnungen für anonymisierte Teilzeit- und Vollzeitprofile mit identischen Annahmen. Klären Sie die Kündigungsfrist, bevor Sie einen Wechseltermin festlegen.

[BSV – Unternehmen (Französisch)](https://www.bsv.admin.ch/fr/pme-entreprises)
`),
  form: {
    id: 'employer-pension-advice',
    product: 'lpp',
    heading: "Beratung zur Berufliche Vorsorge BVG anfragen",
    intro: [],
    title: "Beratung zur Berufliche Vorsorge BVG anfragen",
    description: "Nennen Sie Branche, Teamgrösse und bestehenden Plan. Senden Sie keine personenbezogenen Daten.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Welche Angaben sind nötig?
Für das Erstgespräch genügen Branche, ungefähre Belegschaftsgrösse, Lohnklassen und Ziele.
`),
  },
  closing: section("## Beratung zur Berufliche Vorsorge BVG anfragen\nNennen Sie Branche, Teamgrösse und bestehenden Plan. Senden Sie keine personenbezogenen Daten."),
  more: {
    h2: "Unfallversicherung für Arbeitgeber",
    links: [["Unfallversicherung für Arbeitgeber", 'page:occupational-accident']],
  },
}

export default body
