import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Cyberversicherung für Schweizer Unternehmen",
  intro: md("Prüfen Sie Deckung, Limiten und Meldewege bei digitalen Vorfällen."),
  sections: sections(`
## Digitale Abhängigkeiten erfassen
Ermitteln Sie, welche Dienste für Verkauf, Lieferung oder Rechnungsstellung nötig sind. Unterscheiden Sie eigene Verluste, Wiederherstellungskosten und Ansprüche Dritter. Fragen Sie nach Deckung bei Vorfällen externer IT-Dienstleister.

## Kontakte vor einem Vorfall klären
Prüfen Sie die Kontaktstelle des Versicherers, Meldefristen, vorgängige Zustimmung und zulässige Dienstleister. Lesen Sie Selbstbehalte, Sublimiten und Sicherheitsanforderungen. Halten Sie die Kontakte für Ihr Team zugänglich.

[Zurich – Versicherungsbedingungen (Französisch)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/cyberassurance)
`),
  form: {
    id: 'cyber-insurance-advice',
    product: 'cyber',
    heading: "Beratung zur Cyberversicherung anfragen",
    intro: [],
    title: "Beratung zur Cyberversicherung anfragen",
    description: "Nennen Sie Branche, Grösse und unverzichtbare digitale Dienste. Senden Sie keine Zugangsdaten, Protokolle oder Geheimnisse.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Kann ich hier einen Vorfall melden?
Das Formular dient der Versicherungsberatung. Verwenden Sie bei einem Vorfall die Notfallkontakte aus dem Vertrag und Ihrem internen Verfahren.
`),
  },
  closing: section("## Beratung zur Cyberversicherung anfragen\nNennen Sie Branche, Grösse und unverzichtbare digitale Dienste. Senden Sie keine Zugangsdaten, Protokolle oder Geheimnisse."),
  more: {
    h2: "Weitere Informationen",
    links: [["Berufshaftpflicht", 'page:business-liability']],
  },
}

export default body
