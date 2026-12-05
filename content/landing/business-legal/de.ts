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

## Mögliche Streitfälle im Betrieb erfassen
Ein Geschäft kann eine Lieferung beanstanden, ein Arbeitgeber mit einer Forderung aus dem Arbeitsvertrag konfrontiert sein und ein Gewerbemieter Umbauten bestreiten. Notieren Sie Vertrag, beteiligte Unternehmen und Länder. Prüfen Sie, ob die Gesellschaft, die den Vertrag abschliesst, als versichert gilt. Tochtergesellschaften können anders behandelt werden.

| Vergleichspunkt | Frage an den Versicherer |
| Rechtsgebiet | Sind Geschäftsmiete, Arbeitsverhältnisse und Lieferverträge eingeschlossen? |
| Beginn des Streitfalls | Welches Ereignis zählt und gilt eine Wartefrist? |
| Kosten | Welche Limiten gelten für Mediation, Gutachten und Rechtsmittel? |
| Anwaltswahl | Welche Schritte sind vor der Beauftragung nötig? |

## Beispiel: strittige Lieferantenrechnung
Ein Lieferant verlangt Zahlung, das Unternehmen beanstandet die Lieferung. Bewahren Sie Bestellung, Lieferbeleg, Korrespondenz und Verfahrensfristen auf. Befolgen Sie die Meldevorgaben des Versicherers, bevor Sie Kosten auslösen, die warten können. Klären Sie, wer bei dringenden Fristen helfen kann. Eine Kostenübernahme entscheidet weder über den Prozesserfolg noch über die zugrunde liegende Forderung.

Bei Schadenersatzansprüchen wegen Ihrer Tätigkeit prüfen Sie auch die [Berufshaftpflicht](page:business-liability). Halten Sie Vertragsarten und Länder bereit. Übermitteln Sie Akten und Daten Dritter nur über den vereinbarten Kanal.
> Beratung zum Betriebsrechtsschutz anfragen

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
