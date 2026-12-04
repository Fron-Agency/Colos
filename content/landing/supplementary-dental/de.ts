import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Zahnversicherung in der Schweiz: Zahnbehandlung und Zahnspangen",
  intro: md("Eine Zahnspange, eine Krone und eine Routinebehandlung belasten das Budget unterschiedlich. Gehen Sie beim Vergleich einer Zahnzusatzversicherung von der gewünschten Behandlung aus und prüfen Sie, was für die versicherte Person vorgesehen ist."),
  sections: sections(`
## Was übernimmt die Grundversicherung?
Gewöhnliche Zahnbehandlungen werden von der Grundversicherung grundsätzlich nicht bezahlt. Das BAG erläutert Ausnahmen, etwa bei bestimmten schweren Erkrankungen. Prüfen Sie bei einem Zahnschaden durch einen Unfall, welcher Versicherer zuständig ist. Eine Zahnzusatzversicherung ist freiwillig und folgt eigenen Vertragsbedingungen.

## Leistungen nach Behandlung vergleichen
Unterscheiden Sie Vorsorge, zahnerhaltende Behandlungen, Zahnersatz und Kieferorthopädie. Für Kontrollen, Kronen oder Zahnspangen können unterschiedliche Höchstbeträge gelten. Fragen Sie bei Kindern und Jugendlichen, ob eine Altersgrenze für den Behandlungsbeginn oder das Behandlungsende gilt. Bei Erwachsenen sind unter anderem die Regeln für Zahnersatz und Behandlungen im Ausland wichtig.

## Aufnahme und Kostenvoranschlag vorbereiten
Der Versicherer kann ein Zahnattest verlangen und Wartefristen oder Ausschlüsse vorsehen. Eine bereits empfohlene Behandlung ist nicht automatisch gedeckt. Holen Sie für grössere Behandlungen einen Kostenvoranschlag ein und klären Sie, ob vor Beginn eine schriftliche Kostengutsprache nötig ist. Senden Sie bei der ersten Beratungsanfrage keine medizinischen Unterlagen.

## Prozentsatz und Limite gemeinsam prüfen
Fiktives Beispiel: Für eine anrechenbare Zahnspange von CHF 3’000 entsprächen 50 % zunächst CHF 1’500. Beträgt die noch vollständig verfügbare Limite CHF 1’000, ist die Vergütung vorbehaltlich weiterer Bedingungen auf CHF 1’000 begrenzt. Berücksichtigen Sie auch die Prämien über mehrere Jahre. Die Rechnung ist keine Offerte.

[BAG – Grund- und Zusatzversicherung](https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen)
`),
  form: {
    id: 'dental-advice',
    heading: "Beratung zur Zahnversicherung anfragen",
    intro: [],
    title: "Beratung zur Zahnversicherung anfragen",
    description: "Geben Sie die gewünschte Zahndeckung an.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Mit diesem Formular schliessen Sie keinen Vertrag ab. Senden Sie keine Diagnosen oder medizinischen Unterlagen.", "[Datenschutz](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Bezahlt die Grundversicherung gewöhnliche Zahnspangen?
Grundsätzlich nein. Beachten Sie die vom BAG aufgeführten gesetzlichen Ausnahmen.

### Muss ich auf den Kostenvoranschlag warten?
Sie können sich vorab informieren. Ist eine Behandlung bereits geplant, klären Sie, ob die Police sie decken kann.

### Reicht meine ambulante Zusatzversicherung aus?
Prüfen Sie, welche Zahnleistungen bereits enthalten sind und welche Limiten gelten.
`),
  },
  closing: section("## Beratung zur Zahnversicherung anfragen\nGeben Sie die gewünschte Zahndeckung an."),
  more: {
    h2: "Weitere Informationen",
    links: [
      ["Ambulante Zusatzversicherung", 'page:supplementary-outpatient'],
      ["Obligatorische Grundversicherung", 'page:health'],
    ],
  },
}

export default body
