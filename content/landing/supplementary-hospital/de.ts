import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Spitalzusatzversicherung in der Schweiz",
  intro: md("Eine Spitalzusatzversicherung kann bei einem stationären Aufenthalt zusätzlichen Komfort oder die Wahl von Spital und Arzt ermöglichen. Klären Sie vor dem Prämienvergleich, welche Abteilung Sie wünschen und welche Bedingungen in Ihrem bevorzugten Spital gelten."),
  sections: sections(`
## Allgemein, halbprivat oder privat?
Die Bezeichnung der Abteilung allein sagt noch nicht, welche Kosten übernommen werden. Prüfen Sie den vorgesehenen Zimmertyp, die Bedingungen der Arztwahl und ob das Spital für die geplante Leistung auf der Versichererliste steht. Zimmerverfügbarkeit und Aufnahmebedingungen sind separat zu klären.

## Grundtarif und zusätzliche Kosten unterscheiden
Die Grundversicherung deckt stationäre Leistungen nach den Regeln des KVG. Bei einer ausserkantonalen Spitalwahl ohne medizinische Notwendigkeit kann je nach Situation eine Tarifdifferenz anfallen. Fragen Sie schriftlich nach dem Anteil der Grundversicherung, den Leistungen der Zusatzpolice und Ihrem voraussichtlichen Eigenanteil.

## Was kostet die Wahl einer anderen Abteilung?
Bei einer flexiblen Police können Sie die Abteilung unter Umständen vor der Aufnahme wählen. Prüfen Sie die Kostenbeteiligung und ob der Höchstbetrag pro Aufenthalt oder pro Jahr gilt. Fiktives Beispiel: Bei CHF 3’000 anrechenbaren Mehrkosten und 25 % Kostenbeteiligung beträgt Ihr Anteil CHF 750, bevor weitere Vertragsregeln greifen. Dies ist weder ein Tarif noch eine Offerte.

## Die Beratung vorbereiten
Notieren Sie Ihren Kanton, die gewünschten Spitäler und Ihre Prioritäten bei Zimmer, Arztwahl und maximalem Eigenanteil. Prüfen Sie bei einem Wechsel allfällige Ausschlüsse und warten Sie auf die schriftliche Aufnahmebestätigung, bevor Sie kündigen. Übermitteln Sie im Kontaktformular keine Gesundheitsdaten.

[BAG – Grund- und Zusatzversicherung](https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen)
`),
  form: {
    id: 'hospital-advice',
    heading: "Beratung zur Spitalzusatzversicherung anfragen",
    intro: [],
    title: "Beratung zur Spitalzusatzversicherung anfragen",
    description: "Geben Sie die gewünschte Abteilung und die Spitäler an, die Sie prüfen möchten.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Mit diesem Formular schliessen Sie keinen Vertrag ab. Senden Sie keine Diagnosen oder medizinischen Unterlagen.", "[Datenschutz](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Ist ein Privatzimmer immer verfügbar?
Nein. Klären Sie die Verfügbarkeit mit dem Spital und die Kostenübernahme mit dem Versicherer.

### Kann ich die behandelnde Ärztin oder den Arzt wählen?
Prüfen Sie, ob die Wahl für die betreffende Fachperson und Einrichtung gilt. Lassen Sie dies vor einem geplanten Eintritt bestätigen.

### Reicht eine ambulante Zusatzversicherung?
Sie deckt andere Bedürfnisse ab. Prüfen Sie stationäre Leistungen separat.

### Zahlt die Police ein tägliches Spitalgeld?
Setzen Sie das nicht voraus. Ein pauschales Spitaltaggeld unterscheidet sich von der Erstattung stationärer Kosten.
`),
  },
  closing: section("## Beratung zur Spitalzusatzversicherung anfragen\nGeben Sie die gewünschte Abteilung und die Spitäler an, die Sie prüfen möchten."),
  more: {
    h2: "Weitere Informationen",
    links: [
      ["Obligatorische Grundversicherung", 'page:health'],
      ["Ambulante Zusatzversicherung", 'page:supplementary-outpatient'],
    ],
  },
}

export default body
