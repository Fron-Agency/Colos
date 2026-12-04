import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Betriebs- und Berufshaftpflichtversicherung",
  intro: md("Prüfen Sie versicherte Tätigkeiten, Drittschäden und finanzielle Folgen beruflicher Fehler."),
  sections: sections(`
## Betriebsrisiken und berufliche Fehler unterscheiden
Betrachten Sie Personen- und Sachschäden bei Dritten, etwa bei einer Montage beim Kunden. Prüfen Sie getrennt, ob ein Beratungsfehler einen finanziellen Schaden ohne Personen- oder Sachschaden verursachen kann. Verträge behandeln diese Risiken unterschiedlich. Lassen Sie Haupt- und Nebentätigkeiten schriftlich festhalten.

## Meldebedingungen vergleichen
Klären Sie die Meldefristen für Ansprüche, die Behandlung früherer Aufträge und den räumlichen Geltungsbereich. Prüfen Sie bei Subunternehmen deren Rolle und die Anforderungen Ihrer Kunden. Vergleichen Sie Selbstbehalte, Sublimiten und Ausschlüsse anhand derselben Beispiele.

[AXA – Betriebs- und Berufshaftpflicht (Französisch)](https://www.axa.ch/fr/blog/entreprises/sicherheit-und-recht/difference-responsabilite-civile-entreprise-responsabilite-civile-professionnelle.html)
`),
  form: {
    id: 'business-liability-advice',
    product: 'businessLiability',
    heading: "Beratung zur Betriebs- und Berufshaftpflicht anfragen",
    intro: [],
    title: "Beratung zur Betriebs- und Berufshaftpflicht anfragen",
    description: "Nennen Sie Branche, Dienstleistungen, Betriebsgrösse und Kundenanforderungen. Senden Sie keine Schadenakten.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Sind Rechtskosten immer eingeschlossen?
Prüfen Sie Abwehrkosten für versicherte Ansprüche. Für Vertragsstreitigkeiten ausserhalb einer versicherten Schadenersatzforderung ist der Rechtsschutz separat zu beurteilen.
`),
  },
  closing: section("## Beratung zur Betriebs- und Berufshaftpflicht anfragen\nNennen Sie Branche, Dienstleistungen, Betriebsgrösse und Kundenanforderungen. Senden Sie keine Schadenakten."),
  more: {
    h2: "Privathaftpflicht",
    links: [["Privathaftpflicht", 'page:liability']],
  },
}

export default body
