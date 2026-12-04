import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Betriebsrechtsschutz in der Schweiz",
  intro: md("Vergleichen Sie versicherte Streitbereiche und die Voraussetzungen für die Übernahme von Rechtskosten."),
  sections: sections(`
## Streitbereiche erfassen
Prüfen Sie Verträge mit Kunden und Lieferanten, Geschäftsmiete und Arbeitsverhältnisse. Klären Sie versicherte Bereiche, Länder und Ausschlüsse. Schadenersatzansprüche beurteilen Sie separat unter der Haftpflicht.

## Kostenübernahme abklären
Klären Sie vor der Beauftragung einer Kanzlei Meldepflicht, Kostengutsprache, Anwaltswahl und Höchstbeträge. Vergleichen Sie Leistungen für Mediation, Gutachten und Verfahren. Fragen Sie, welches Ereignis als Beginn eines Streitfalls gilt.

[AXA-ARAG – Versicherungsbedingungen (Französisch)](https://www.axa.ch/fr/clients-entreprises/offres/responsabilite/protection-juridique-entreprise.html)
`),
  form: {
    id: 'business-legal-advice',
    product: 'businessLegal',
    heading: "Beratung zum Betriebsrechtsschutz anfragen",
    intro: [],
    title: "Beratung zum Betriebsrechtsschutz anfragen",
    description: "Nennen Sie Branche und gewünschte Rechtsbereiche. Senden Sie keine Akten und keine Daten Dritter.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Ist ein laufender Streit versichert?
Der Zeitpunkt des auslösenden Ereignisses und eine mögliche Wartefrist sind relevant. Lassen Sie Ihren Fall abklären, bevor Sie Kosten auslösen.
`),
  },
  closing: section("## Beratung zum Betriebsrechtsschutz anfragen\nNennen Sie Branche und gewünschte Rechtsbereiche. Senden Sie keine Akten und keine Daten Dritter."),
  more: {
    h2: "Weitere Informationen",
    links: [["Privatrechtsschutz", 'page:legal-protection']],
  },
}

export default body
