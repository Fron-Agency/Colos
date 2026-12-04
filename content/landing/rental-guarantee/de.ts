import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Mietkaution und Mietkautionsversicherung",
  intro: md("Vergleichen Sie Bankdepot und Bürgschaft nach verfügbaren Mitteln, Mietdauer und Bedingungen des Vermieters."),
  sections: sections(`
## Das Bankdepot prüfen
Eine Barkaution für Wohnraum gehört auf ein Konto auf den Namen der Mietpartei. Artikel 257e des Obligationenrechts begrenzt die verlangte Sicherheit bei Wohnraummiete auf drei Monatszinse. Klären Sie Betrag und Einrichtung mit der Verwaltung.

## Eine kostenpflichtige Bürgschaft vergleichen
Lassen Sie die Zustimmung des Vermieters bestätigen. Addieren Sie Prämien und Gebühren für die erwartete Mietdauer. Fragen Sie, wann der Anbieter eine Zahlung vom Mieter zurückfordern kann und wie die Bürgschaft endet.

[Fedlex – Obligationenrecht, Art. 257e (Französisch)](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/fr)
`),
  form: {
    id: 'rental-guarantee-advice',
    product: 'rentDeposit',
    heading: "Beratung zur Mietkaution anfragen",
    intro: [],
    title: "Beratung zur Mietkaution anfragen",
    description: "Nennen Sie Höhe, Einzugsdatum und akzeptierte Sicherheit. Senden Sie keine Ausweiskopie.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage dient einer Beratung.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Erhalte ich die Prämie wie ein Depot zurück?
Die Prämie ist das Entgelt für die Bürgschaft. Prüfen Sie Gebühren, Verlängerung und Rückgriff in den Vertragsbedingungen.
`),
  },
  closing: section("## Beratung zur Mietkaution anfragen\nNennen Sie Höhe, Einzugsdatum und akzeptierte Sicherheit. Senden Sie keine Ausweiskopie."),
  more: {
    h2: "Weitere Informationen",
    links: [["Hausratversicherung", 'page:household']],
  },
}

export default body
