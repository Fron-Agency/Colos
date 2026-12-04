import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Spitalkapitalversicherung in der Schweiz",
  intro: md("Prüfen Sie Auslöser, Auszahlung und den möglichen Nutzen einer pauschalen Leistung bei einem Spitalaufenthalt."),
  sections: sections(`
## Auslöser der Auszahlung prüfen
Ein Spitalkapital ist eine vereinbarte Summe, wenn ein Aufenthalt die Vertragsbedingungen erfüllt. Prüfen Sie Art und Dauer des Aufenthalts, versicherte Ursachen und Ausschlüsse. Ein ambulanter Eingriff und ein stationärer Aufenthalt können unterschiedlich behandelt werden.

## Den Bedarf im Budget abschätzen
Listen Sie Kosten während des Aufenthalts und danach auf, etwa für Hilfe im Haushalt oder Fahrten von Angehörigen. Prüfen Sie Betrag, Grenzen bei wiederholten Aufenthalten und nötige Nachweise. Vergleichen Sie Behandlungskosten und Abteilungswahl separat.

[Visana – Beispiel für Spitalkapital](https://www.visana.ch/privatpersonen/versicherungen/krankheit-und-unfall/zusatzversicherungen/spital/spitalkapital)
`),
  form: {
    id: 'hospital-cash-advice',
    product: 'hospitalCapital',
    heading: "Beratung zum Spitalkapital anfragen",
    intro: [],
    title: "Beratung zum Spitalkapital anfragen",
    description: "Nennen Sie die gewünschte Leistung. Senden Sie keine Diagnosen oder medizinischen Unterlagen.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage dient einer Beratung.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Gilt das Kapital für jeden Aufenthalt?
Versicherte Aufenthalte, Wartezeiten und weitere Bedingungen hängen von der Police ab. Verlangen Sie die Bedingungen schriftlich.
`),
  },
  closing: section("## Beratung zum Spitalkapital anfragen\nNennen Sie die gewünschte Leistung. Senden Sie keine Diagnosen oder medizinischen Unterlagen."),
  more: {
    h2: "Weitere Informationen",
    links: [["Spitalzusatzversicherung", 'page:supplementary-hospital']],
  },
}

export default body
