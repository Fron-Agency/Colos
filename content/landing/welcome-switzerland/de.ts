import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Willkommen in der Schweiz: Versicherungen beim Zuzug",
  intro: md("Planen Sie beim Zuzug die Schritte für Wohnung, Fahrzeug, Gesundheit und Unfallschutz."),
  sections: sections(`
## Die relevanten Termine festhalten
Notieren Sie Ankunft, Arbeitsbeginn und Wohnungsübergabe. Fragen Sie den Arbeitgeber nach Beginn des Unfallschutzes. Klären Sie Ihre Krankenversicherungspflicht und nutzen Sie für die Anmeldung den eigenen Ratgeber.

## Wohnung und Fahrzeug prüfen
Klären Sie mit der Verwaltung die Mietkaution. Unterscheiden Sie Hausrat und Ansprüche von Dritten. Falls Sie ein Fahrzeug einführen, klären Sie vor der Nutzung die Formalitäten und den nötigen Versicherungsschutz.

[ch.ch – Umzug in die Schweiz (Englisch)](https://www.ch.ch/en/foreign-nationals-in-switzerland/living-in-switzerland/moving-to-switzerland/)
`),
  form: {
    id: 'welcome-switzerland-advice',
    heading: "Versicherungen beim Zuzug vorbereiten",
    intro: [],
    title: "Versicherungen beim Zuzug vorbereiten",
    description: "Nennen Sie Kanton, ungefähres Einreisedatum und Anliegen. Senden Sie keine Identitätsdokumente.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage dient einer Beratung.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Kann ich hier eine Aufenthaltsbewilligung beantragen?
Aufenthaltsformalitäten liegen bei den Behörden. Die Beratung betrifft Ihre Versicherungen.
`),
  },
  closing: section("## Versicherungen beim Zuzug vorbereiten\nNennen Sie Kanton, ungefähres Einreisedatum und Anliegen. Senden Sie keine Identitätsdokumente."),
  more: {
    h2: "Weitere Informationen",
    links: [["Grundversicherung für Neuzuziehende", 'page:health-newcomers']],
  },
}

export default body
