import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Pensionierung in der Schweiz planen",
  intro: md("Stellen Sie Einkommen und Ausgaben im Ruhestand gegenüber und bereiten Sie Entscheidungen über alle drei Säulen vor."),
  sections: sections(`
## Einnahmen und Ausgaben vergleichbar machen
Holen Sie eine AHV-Schätzung und den Vorsorgeausweis Ihrer Pensionskasse ein. Ergänzen Sie private Mittel, die Sie einsetzen wollen. Rechnen Sie Einnahmen und Ausgaben auf dieselbe Periode um. Berücksichtigen Sie Wohnen, Prämien, Steuern und variable Ausgaben.

## Zwei Pensionierungszeitpunkte vergleichen
Frühzeitige, ordentliche oder schrittweise Pensionierung verändert die Finanzierungsdauer und kann Leistungen verändern. Fordern Sie für zwei passende Termine aktualisierte Berechnungen an. Klären Sie auch die Fristen für den Entscheid zwischen Rente und Kapital.

[BSV – Altersvorsorge (Französisch)](https://www.bsv.admin.ch/fr/prevoyance-vieillesse)
`),
  form: {
    id: 'retirement-planning-advice',
    product: 'retirement',
    heading: "Beratung zur Pensionierungsplanung anfragen",
    intro: [],
    title: "Beratung zur Pensionierungsplanung anfragen",
    description: "Nennen Sie Zeithorizont, Beratungsbedarf und ungefähres Budget. Senden Sie keine Steuer- oder Vorsorgeunterlagen.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Was gehört zur Vorbereitung eines Erstgesprächs?
Halten Sie einen möglichen Termin, Ihr ungefähres Budget und die erwarteten Leistungen fest. Lassen Sie Entscheidungen bei den zuständigen Stellen bestätigen.
`),
  },
  closing: section("## Beratung zur Pensionierungsplanung anfragen\nNennen Sie Zeithorizont, Beratungsbedarf und ungefähres Budget. Senden Sie keine Steuer- oder Vorsorgeunterlagen."),
  more: {
    h2: "Lebensversicherung",
    links: [["Lebensversicherung", 'page:life']],
  },
}

export default body
