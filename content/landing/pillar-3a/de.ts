import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Säule 3a in der Schweiz",
  intro: md("Vergleichen Sie 3a-Konto, Wertschriften und Versicherungspolice nach Anlagehorizont, Beiträgen und Schutzbedarf."),
  sections: sections(`
## Wer kann einzahlen?
Die Säule 3a ist gebundene Vorsorge. In der Regel ist AHV-pflichtiges Erwerbseinkommen erforderlich. Der Höchstbetrag hängt unter anderem davon ab, ob Sie einer Pensionskasse angeschlossen sind. Prüfen Sie die Limite für das Beitragsjahr und die Besteuerung bei Auszahlung.

## Drei Möglichkeiten für den Vorsorgeaufbau
Ein 3a-Konto verzinst Einlagen gemäss seinen Konditionen. Bei einer Wertschriftenlösung kann der Wert schwanken und es fallen Gebühren an. Je nach Vertrag verbindet eine Police das Sparen mit einer Absicherung bei Tod oder Erwerbsunfähigkeit. Fragen Sie, welcher Prämienanteil wofür verwendet wird und welche Folgen tiefere oder ausgesetzte Beiträge haben.

[BSV – dritte Säule (Französisch)](https://www.bsv.admin.ch/fr/le-troisieme-pilier)
`),
  form: {
    id: 'pillar-3a-advice',
    product: 'p3a',
    heading: "Beratung zur Säule 3a anfragen",
    intro: [],
    title: "Beratung zur Säule 3a anfragen",
    description: "Nennen Sie Erwerbsstatus, Zeithorizont und gewünschten Sparbetrag. Senden Sie keine Steuerunterlagen.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage eröffnet kein Konto und schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Wann kann ich über das Guthaben verfügen?
Das Guthaben bleibt bis zur Pensionierung gebunden, vorbehaltlich gesetzlicher Fristen und Ausnahmen. Selbstgenutztes Wohneigentum kann ein Grund für einen Vorbezug sein. Lassen Sie die Voraussetzungen vorab bestätigen.
`),
  },
  closing: section("## Beratung zur Säule 3a anfragen\nNennen Sie Erwerbsstatus, Zeithorizont und gewünschten Sparbetrag. Senden Sie keine Steuerunterlagen."),
  more: {
    h2: "Lebensversicherung und Schutz für Angehörige",
    links: [["Lebensversicherung und Schutz für Angehörige", 'page:life']],
  },
}

export default body
