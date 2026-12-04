import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Ambulante Zusatzversicherung in der Schweiz",
  intro: md("Eine ambulante Zusatzversicherung kann sich an gewissen Kosten über die Grundversicherung hinaus beteiligen. Vergleichen Sie Leistungen, die Sie tatsächlich nutzen, deren Limiten und die Aufnahmebedingungen. Gehen Sie von Ihren Ausgaben aus und lassen Sie sich durch eine lange Leistungsliste nicht von Ihrem Bedarf ablenken."),
  sections: sections(`
## Grund- und Zusatzversicherung getrennt betrachten
Für die obligatorische Grundversicherung nach KVG und für Zusatzversicherungen gelten unterschiedliche Regeln. Die Zusatzversicherung ist freiwillig. Leistungen, Ausschlüsse, Prämien und Aufnahmebedingungen richten sich nach dem Vertrag. Aus einer ambulanten Police ergibt sich allein noch kein Anspruch auf Beiträge an Brillen, Prävention, Medikamente, medizinische Transporte oder Behandlungen im Ausland.

## Komplementärmedizin vor dem ersten Termin prüfen
Die Grundversicherung übernimmt bestimmte Leistungen wie Akupunktur, wenn sie von einer entsprechend qualifizierten Ärztin oder einem entsprechend qualifizierten Arzt abgerechnet werden. Prüfen Sie bei Behandlungen durch nichtärztliche Therapeuten die Zusatzversicherung. Lassen Sie Methode, behandelnde Person und Praxisstandort schriftlich bestätigen. Klären Sie vor einer Terminserie den Höchstbetrag pro Sitzung, die Jahreslimite und das Verfahren zur Rückerstattung.

[BAG – ärztliche Komplementärmedizin](https://www.bag.admin.ch/de/arztliche-komplementaermedizin)

## Limiten je Leistung vergleichen
Prüfen Sie bei Brillen und Kontaktlinsen Betrag, berechtigte Person und Bezugsintervall. Bei der Prävention zählen die anerkannten Aktivitäten und Anbieter. Fragen Sie bei Medikamenten nach der Liste und ob ein Rezept nötig ist. Prüfen Sie bei medizinischen Transporten und Behandlungen im Ausland den Geltungsbereich, die Limiten und eine allfällige vorgängige Bewilligung. Die Anerkennung einer Fachperson bedeutet nicht, dass jede ihrer Leistungen vergütet wird.

## Prozentsatz und Höchstbetrag zusammen lesen
Ein fiktiver Vertrag vergütet 50 % einer anrechenbaren Ausgabe, höchstens CHF 150 pro Jahr. Bei einer Rechnung von CHF 400 wären 50 % zwar CHF 200. Wegen der Limite beträgt der maximale Beitrag aber CHF 150. Prüfen Sie auch gemeinsame Limiten für mehrere Leistungen und vergleichen Sie mögliche Beiträge mit der Jahresprämie. Dieses Beispiel beschreibt keine Police oder Offerte von COLOS.

## Aufnahme vor einem Vertragswechsel klären
Der Versicherer kann Gesundheitsangaben verlangen und über die Aufnahme entscheiden. Warten Sie vor der Kündigung einer bestehenden Deckung auf die schriftliche Bestätigung der Aufnahme, des Beginns und allfälliger Ausschlüsse. Die Grundversicherung können Sie bei einem anderen Versicherer führen. Prüfen Sie dennoch Rabatte, die an eine Kombination von Produkten gebunden sind.

## Den Vergleich vorbereiten
Notieren Sie die Ausgaben der letzten zwölf Monate. Trennen Sie regelmässige Kosten von seltenen, kostspieligen Ereignissen. Halten Sie Prämie, Limiten und Beiträge Ihrer heutigen Police fest. Prüfen Sie Spitalzimmer und eine vorwiegende Zahndeckung separat. Geben Sie bei der Anfrage an, welche Leistungen Sie interessieren. Gesundheitsangaben gehören in den sicheren Prozess des Versicherers.

[BAG – Fragen zu Prämien und Zusatzversicherung](https://www.bag.admin.ch/de/krankenversicherung-zusatzversicherungen)
`),
  form: {
    id: 'supplementary-advice',
    heading: "Beratung zur ambulanten Zusatzversicherung anfragen",
    intro: [],
    title: "Beratung zur ambulanten Zusatzversicherung anfragen",
    description: "Geben Sie an, welche Leistungen Sie vergleichen möchten.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Mit diesem Formular schliessen Sie keinen Vertrag ab. Senden Sie keine Diagnosen oder medizinischen Unterlagen.", "[Datenschutz](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Ist die Zusatzversicherung obligatorisch?
Nein. Sie ergänzt die Grundversicherung je nach Bedarf und Vertrag.

### Werden Brillen immer vergütet?
Nein. Prüfen Sie Betrag, Bezugsintervall und Anspruchsberechtigung.

### Deckt die ambulante Zusatzversicherung ein Privatspitalzimmer?
Prüfen Sie die Spitaldeckung separat. Sie erfüllt einen anderen Zweck als die ambulante Zusatzversicherung.

### Werden ungenutzte Beträge übertragen?
Prüfen Sie die Abrechnungsperiode und die entsprechende Vertragsklausel.

### Wechsle ich mit einer Beratungsanfrage die Krankenkasse?
Nein. Die Anfrage dient der Klärung und kündigt keine Deckung.
`),
  },
  closing: section("## Bedingungen vor dem Entscheid nochmals prüfen\nFragen Sie eine Beratung an, wenn Sie Ihren Bedarf und die für Beiträge entscheidenden Vertragsklauseln besprechen möchten."),
  more: {
    h2: "Weitere Informationen",
    links: [
      ["Obligatorische Grundversicherung", 'page:health'],
      ["Alle Versicherungen", 'page:services'],
    ],
  },
}

export default body
