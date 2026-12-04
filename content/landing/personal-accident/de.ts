import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Unfallversicherung für Privatpersonen in der Schweiz",
  intro: md("Prüfen Sie Ihren Schutz bei Berufs- und Freizeitunfällen, bevor Sie die Unfalldeckung Ihrer Krankenkasse ändern."),
  sections: sections(`
## Schutz bei Freizeitunfällen prüfen
Wenn Sie mindestens acht Stunden pro Woche beim selben Arbeitgeber arbeiten, sind auch Nichtberufsunfälle über dessen Unfallversicherung gedeckt. Unterhalb dieser Schwelle gilt der direkte Arbeitsweg grundsätzlich als Berufsunfall. Klären Sie den Freizeitschutz mit Ihrer Grundversicherung.

## Einen Stellenwechsel vorbereiten
Fragen Sie vor einem Stellenwechsel oder einer Pensumsreduktion nach dem Ende des bisherigen Schutzes und dem Beginn der nächsten Deckung. Wenn Sie die Unfalldeckung der Krankenkasse sistiert haben, lassen Sie diese bei Bedarf wieder einschliessen.

[BAG – obligatorische Unfallversicherung (Französisch)](https://www.bag.admin.ch/fr/assurance-accidents-qui-est-assure-a-titre-obligatoire)
`),
  form: {
    id: 'personal-accident-advice',
    product: 'accident',
    heading: "Meinen Unfallschutz prüfen",
    intro: [],
    title: "Meinen Unfallschutz prüfen",
    description: "Nennen Sie Ihren Erwerbsstatus und Ihre Wochenstunden je Arbeitgeber. Übermitteln Sie keine medizinischen Angaben.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Kann ich die Unfalldeckung der Krankenkasse sistieren?
Wenn Sie vollständig nach UVG versichert sind, beantragen Sie die Sistierung bei Ihrer Krankenkasse. Lassen Sie den Zeitpunkt schriftlich bestätigen.
`),
  },
  closing: section("## Meinen Unfallschutz prüfen\nNennen Sie Ihren Erwerbsstatus und Ihre Wochenstunden je Arbeitgeber. Übermitteln Sie keine medizinischen Angaben."),
  more: {
    h2: "Unfallversicherung",
    links: [["Grundversicherung", 'page:health']],
  },
}

export default body
