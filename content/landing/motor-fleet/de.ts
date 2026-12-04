import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Flottenversicherung für Schweizer Unternehmen",
  intro: md("Bereiten Sie den Schutz Ihrer Fahrzeugflotte nach Fahrzeugtypen, Einsatz und Ersatzbedarf vor."),
  sections: sections(`
## Den Fuhrpark erfassen
Listen Sie Personenwagen, Lieferwagen, Lastwagen und Anhänger mit ihrer tatsächlichen Nutzung auf. Nennen Sie Leasingfahrzeuge, Auslandfahrten und erlaubte Privatfahrten. Vergleichen Sie Haftpflicht, Kasko und Assistance nach Fahrzeuggruppen.

## Änderungen und Schäden vorbereiten
Klären Sie, wie Fahrzeuge aufgenommen oder entfernt werden, ab wann Deckungsänderungen gelten und wer sie melden kann. Prüfen Sie für unverzichtbare Lieferwagen die Frist und Kategorie eines Ersatzfahrzeugs. Lassen Sie Selbstbehalte und Kollisionen innerhalb der Flotte schriftlich klären.

[AXA-Flottenbedingungen (Englisch)](https://www.axa.ch/servlets/external/docstoredocument?accesscode=ajnxj)
`),
  form: {
    id: 'motor-fleet-advice',
    product: 'fleet',
    heading: "Beratung zur Flottenversicherung anfragen",
    intro: [],
    title: "Beratung zur Flottenversicherung anfragen",
    description: "Nennen Sie Anzahl, Fahrzeugtypen, Einsatz und allfälliges Leasing. Senden Sie keine Führerausweise oder Fahrerdaten.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Genügt die Anzahl Fahrzeuge für eine Offerte?
Neben Anzahl und Zusammensetzung spielen Tätigkeit, Nutzung und Schadenverlauf eine Rolle. Die Kriterien unterscheiden sich je nach Versicherer.
`),
  },
  closing: section("## Beratung zur Flottenversicherung anfragen\nNennen Sie Anzahl, Fahrzeugtypen, Einsatz und allfälliges Leasing. Senden Sie keine Führerausweise oder Fahrerdaten."),
  more: {
    h2: "Autoversicherung",
    links: [["Autoversicherung", 'page:car']],
  },
}

export default body
