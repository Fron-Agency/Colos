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

## Sachwerte und Standorte erfassen
Listen Sie Betriebs- und Lageradressen auf. Unterscheiden Sie pro Standort Vorräte, Maschinen, Einrichtungen, Mieterausbauten und anvertraute Sachen. Halten Sie fest, wem die einzelnen Sachen gehören. Bei einer gemieteten Werkstatt kann der Vermieter das Gebäude versichern, während Ihre Ausbauten in einen anderen Vertrag fallen. Lassen Sie sich die Grenze und die Zuständigkeit für die Wiederherstellung erklären.

Schätzen Sie die tatsächlichen Ersatzkosten einschliesslich Lieferung und Montage, soweit diese Ausgaben anfallen. Ein früherer Kaufpreis entspricht dem heutigen Ersatzpreis oft nur ungefähr. Erfassen Sie saisonale Spitzen und vorübergehend ausgelagerte Sachen. Klären Sie, ob Neuwert, Zeitwert oder eine andere Bewertungsgrundlage gilt. Fragen Sie auch, wie grössere Anschaffungen gemeldet und die Versicherungssummen angepasst werden.

## Angebote anhand gleicher Szenarien vergleichen
| Situation | Was Sie prüfen sollten |
| Feuer- oder Wasserschaden in der Werkstatt | Welche Sachen und Kosten für Räumung oder Wiederherstellung sind erfasst? |
| Ausfall einer wichtigen Maschine | Ist für einen internen Defekt oder einen elektrischen Schaden eine separate technische Deckung nötig? |
| Fremde oder ausgelagerte Waren | Welche Sachen Dritter und welche Standorte gelten als versichert? |
| Stillstand nach einem Sachschaden | Welches Ereignis löst Leistungen aus und welche Verluste zählen? |

Prüfen Sie zuerst kantonale Vorschriften und bestehende Versicherungen für Adresse und Objekt. Klären Sie anschliessend, wie eine private Police diese ergänzt. Verschleiss, ein interner Defekt, einfacher Diebstahl oder eine behördliche Schliessung können anderen Bedingungen unterliegen. Prüfen Sie Ausschlüsse, Selbstbehalte und Sublimiten für dieselben Fälle. Für feste Bauteile hilft die [Gebäudeversicherung](page:building), für digitale Abhängigkeiten die [Cyberversicherung](page:cyber-insurance).

## Wiederanlauf und Liquidität beurteilen
Schätzen Sie die Zeit für Sicherung, Bewilligungen, Lieferfristen, Montage, Testbetrieb und Wiederaufnahme von Aufträgen. Klären Sie, was der Versicherer als Wiederaufnahme betrachtet, wenn die Produktion schon möglich ist, der Umsatz aber langsamer zurückkehrt. Vergleichen Sie Haftzeit, Wartefrist und Berechnungsmethode auf derselben Grundlage.

Beispiel zur Orientierung: Nach einem Brand rechnet eine Werkstatt mit acht Wochen bis zum Wiederanlauf. Weiterlaufende Kosten von CHF 15’000 im Monat ergeben für zwei Monate rund CHF 30’000. Reparaturen, entgangene Marge und eine vorübergehend gemietete Anlage sollten separat geprüft werden. Die CHF 30’000 helfen bei der Liquiditätsplanung. Die Leistung hängt vom versicherten Ereignis, der Police und den Belegen ab.

## Angaben für die Beratung
Bringen Sie eine Standortliste, ungefähre Werte wichtiger Sachen und eine Schätzung der Wiederanlaufzeit mit. Halten Sie fest, welche Tätigkeit bei einem Stillstand besonders betroffen wäre, welche Lieferanten schwer zu ersetzen sind und welche Ausweichmöglichkeiten bestehen. Fragen Sie nach der Schadenmeldung und den benötigten Belegen. Senden Sie vertrauliche Inventare erst über einen vereinbarten Kanal.
> Beratung zum Betriebsschutz anfragen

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

### Was ist nach dem Kauf neuer Maschinen zu tun?
Aktualisieren Sie Standort, Wert und Inbetriebnahmedatum im Inventar. Lassen Sie die Bewertungsgrundlage und den Beginn der Deckung schriftlich bestätigen.

### Sind behördliche Schliessungen oder Lieferantenausfälle gedeckt?
Fragen Sie nach einer Erweiterung für den konkreten Fall. Prüfen Sie den Auslöser, betroffene Standorte und allfällige Sublimiten.
`),
  },
  closing: section("## Beratung zum Betriebsschutz anfragen\nNennen Sie Standorte, wichtige Waren und Maschinen sowie die realistische Wiederanlaufzeit."),
  more: {
    h2: "Weitere Informationen",
    links: [["Gebäudeversicherung", 'page:building']],
  },
}

export default body
