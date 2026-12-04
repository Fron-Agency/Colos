import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Versicherungscheck in der Schweiz",
  intro: md("Prüfen Sie Ihre bestehenden Verträge, Termine und die Risiken, die Vorrang haben."),
  sections: sections(`
## Bestehende Verträge erfassen
Notieren Sie für jede Police versicherte Personen oder Sachen, Ereignisse, Limiten, Selbstbehalte und Verlängerungsdatum. Ergänzen Sie Änderungen wie einen Umzug oder eine neue Stelle. Markieren Sie Überschneidungen und offene Lücken.

## Prioritäten setzen
Vergleichen Sie Deckung und Ausschlüsse vor der Prämie. Beginnen Sie mit den Risiken, die Ihren Haushalt finanziell stark belasten würden. Klären Sie für Änderungen die Termine und verlangen Sie eine schriftliche Bestätigung vor einer Kündigung.

[FINMA – Pflichten der Versicherungsvermittler (Englisch)](https://www.finma.ch/en/supervision/versicherungsvermittler/pflichten-fuer-versicherungsvermittlerinnen-und--vermittler/)
`),
  form: {
    id: 'insurance-review-advice',
    product: 'review',
    heading: "Versicherungscheck anfragen",
    intro: [],
    title: "Versicherungscheck anfragen",
    description: "Beschreiben Sie Ihre Situation und die gewünschten Versicherungsbereiche. Senden Sie keine Policen oder Identitätsdaten.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage dient einer Beratung.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Ändert der Check meine Policen?
Die Anfrage eröffnet ein Gespräch. Eine Vertragsänderung erfolgt separat und muss bestätigt werden.
`),
  },
  closing: section("## Versicherungscheck anfragen\nBeschreiben Sie Ihre Situation und die gewünschten Versicherungsbereiche. Senden Sie keine Policen oder Identitätsdaten."),
  more: {
    h2: "Weitere Informationen",
    links: [["COLOS kontaktieren", 'page:contact']],
  },
}

export default body
