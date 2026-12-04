import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Sach- und Betriebsunterbrechungsversicherung",
  intro: md("Prüfen Sie den Schutz für Vorräte, Betriebseinrichtungen und Verluste während eines Stillstands."),
  sections: sections(`
## Sachwerte nach Standort erfassen
Erstellen Sie ein Inventar pro Adresse. Berücksichtigen Sie saisonale Vorräte, fremde Waren und kritische Maschinen. Klären Sie die Bewertungsbasis und den Schutz für gemietete oder ausgelagerte Sachen.

## Die Wiederanlaufzeit abschätzen
Nach einem versicherten Brand kann es länger dauern, Maschinen zu ersetzen und neue Räume zu finden, als Schäden zu reparieren. Fragen Sie nach versicherten Auslösern, Mehrkosten und der maximalen Leistungsdauer.

[Zurich – Versicherungsbedingungen (Französisch)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/assurance-choses/assurance-choses-modulaire)
`),
  form: {
    id: 'business-property-advice',
    product: 'property',
    heading: "Beratung zum Betriebsschutz anfragen",
    intro: [],
    title: "Beratung zum Betriebsschutz anfragen",
    description: "Nennen Sie Standorte, wichtige Waren und Maschinen sowie die realistische Wiederanlaufzeit.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Entspricht die Entschädigung dem Umsatz?
Die Police bestimmt die Berechnung. Klären Sie, wie ersparte Kosten und Ausgaben zur Fortführung des Betriebs berücksichtigt werden.
`),
  },
  closing: section("## Beratung zum Betriebsschutz anfragen\nNennen Sie Standorte, wichtige Waren und Maschinen sowie die realistische Wiederanlaufzeit."),
  more: {
    h2: "Weitere Informationen",
    links: [["Gebäudeversicherung", 'page:building']],
  },
}

export default body
