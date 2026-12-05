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

## Tätigkeiten und Haftungsrisiken erfassen
Listen Sie tatsächlich erbrachte Dienstleistungen, gelieferte Produkte und Einsätze bei Kunden auf. Erfassen Sie Nebentätigkeiten, Auslandsgeschäfte und Arbeiten von Subunternehmen. Vergleichen Sie die Liste mit der Tätigkeitsbeschreibung im Angebot. Eine allgemeine Formulierung lässt womöglich offen, ob die Tätigkeit, die zu einer Forderung geführt hat, versichert ist.

Ein Handwerker beschädigt bei einer Montage den Boden des Kunden, eine Beratung führt zu einem finanziellen Verlust, oder nach einer Lieferung tritt ein Produktfehler auf. Solche Fälle verlangen unterschiedliche Prüfungen. Wählen Sie für jede relevante Kategorie ein realistisches Beispiel aus Ihrem Betrieb.

## Limiten und Meldezeitpunkt vergleichen
| Vergleichspunkt | Was Sie schriftlich klären sollten |
| Summen und Selbstbehalte | Gilt die Limite pro Ereignis, Versicherungsjahr oder beides? |
| Anvertraute Sachen und gelieferte Arbeiten | Gibt es dafür Ausschlüsse oder tiefere Limiten? |
| Beratungsfehler | Sind reine Vermögensschäden ohne Personen- oder Sachschaden erfasst? |
| Versichererwechsel oder Betriebsaufgabe | Welcher Zeitpunkt zählt und wie weit reicht eine Rückwärtsdeckung? |

Bei Deckung nach dem Anspruchserhebungsprinzip fragen Sie nach früheren Tätigkeiten, bekannten Umständen und Forderungen nach Vertragsende. Klären Sie auch den Umgang mit mehreren Ansprüchen aus demselben Ereignis. Prüfen Sie bei vertraglichen Anforderungen von Kunden Geltungsbereich, Versicherungssumme und Wortlaut der Bestätigung. Vertragsstrafen und Kosten für die Wiederholung Ihrer eigenen Leistung sind separat zu prüfen.

## Auf eine Schadenmeldung vorbereitet sein
Bewahren Sie Vertrag, Korrespondenz, Fotos und den zeitlichen Ablauf auf. Halten Sie Meldeweg und Fristen des Versicherers ein. Klären Sie, welche dringenden Massnahmen nötig sind und wo Sie eine Zustimmung brauchen. Versprechen Sie keine Zahlung, bevor Zuständigkeiten und Deckung geklärt sind. Bei geschäftlichen Streitigkeiten hilft der [Betriebsrechtsschutz](page:business-legal) weiter. Prüfen Sie bei digitalen Ereignissen auch die [Cyberversicherung](page:cyber-insurance).
> Beratung zur Betriebshaftpflicht anfragen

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
