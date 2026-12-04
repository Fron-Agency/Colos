import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "LPP Finder: vergessenes BVG-Guthaben suchen",
  intro: md("Klären Sie, welche Einrichtung ein früheres Vorsorgeguthaben halten könnte, und finden Sie das offizielle Verfahren."),
  sections: sections(`
## Frühere Arbeitsstellen erfassen
Notieren Sie Arbeitgeber und Beschäftigungszeiten. Falls Sie einen Vorsorgeausweis oder eine Austrittsabrechnung haben, ermitteln Sie die Einrichtung und kontaktieren Sie diese über den offiziellen Kanal. Bei bekanntem Guthaben hilft der Ratgeber zur Freizügigkeit weiter.

## Die Suche bei der Zentralstelle 2. Säule einreichen
Wenn Sie die Einrichtung nicht kennen, verwenden Sie das Suchformular der Zentralstelle. Sie informiert über mögliche Übereinstimmungen. Klären Sie einen Treffer anschliessend mit der betroffenen Einrichtung. Eine Übereinstimmung begründet noch keine Auszahlung.

[Offizielles Suchverfahren der Zentralstelle 2. Säule öffnen (Französisch)](https://sfbvg.ch/fr/missions/procedure-de-recherche)
`),
  form: {
    id: 'pension-assets-finder-advice',
    heading: "Eine Frage zum Vorgehen stellen",
    intro: [],
    title: "Eine Frage zum Vorgehen stellen",
    description: "Beschreiben Sie Ihre allgemeine Frage. Senden Sie keine AHV-Nummer oder Ausweiskopie.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage dient einer Beratung.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Startet diese Seite eine offizielle Suche?
Das Verfahren führt die Zentralstelle durch. Geben Sie erforderliche Identitätsdaten ausschliesslich über deren Formular an.
`),
  },
  closing: section("## Eine Frage zum Vorgehen stellen\nBeschreiben Sie Ihre allgemeine Frage. Senden Sie keine AHV-Nummer oder Ausweiskopie."),
  more: {
    h2: "Weitere Informationen",
    links: [["Freizügigkeitsguthaben übertragen", 'page:vested-benefits']],
  },
}

export default body
