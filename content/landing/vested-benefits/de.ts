import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "BVG-Freizügigkeit in der Schweiz",
  intro: md("Bereiten Sie die Übertragung oder den Erhalt Ihres Vorsorgeguthabens bei Stellenwechsel oder Erwerbsunterbruch vor."),
  sections: sections(`
## Bei Eintritt in eine neue Pensionskasse
Fragen Sie den neuen Arbeitgeber nach den Koordinaten seiner Pensionskasse. Leiten Sie diese für die Übertragung an Ihre bisherige Kasse weiter. Bewahren Sie die Austrittsabrechnung auf und prüfen Sie, ob die neue Kasse die Übertragung im Vorsorgeausweis erfasst hat.

## Ohne Anschluss an eine neue Kasse
Klären Sie mit der bisherigen Kasse, wie Sie Ihr Guthaben erhalten können, etwa mit einem Freizügigkeitskonto oder einer Freizügigkeitspolice. Vergleichen Sie Gebühren und Übertragungsregeln. Bewahren Sie die Bestätigung der empfangenden Einrichtung auf.

[BSV – Stellenwechsel (Französisch)](https://faq.bsv.admin.ch/en/node/456)
`),
  form: {
    id: 'vested-benefits-advice',
    product: 'vestedBenefits',
    heading: "Beratung zur BVG-Freizügigkeit anfragen",
    intro: [],
    title: "Beratung zur BVG-Freizügigkeit anfragen",
    description: "Geben Sie an, ob Sie die Stelle wechseln oder die Erwerbstätigkeit unterbrechen. Senden Sie keine AHV-Nummer oder Vorsorgeausweise.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Ist eine Übertragung eine Barauszahlung?
Bei einer Übertragung bleibt das Geld in der Vorsorge. Für eine Barauszahlung gelten eigene Voraussetzungen. Lassen Sie Ihren Fall von der zuständigen Einrichtung prüfen.
`),
  },
  closing: section("## Beratung zur BVG-Freizügigkeit anfragen\nGeben Sie an, ob Sie die Stelle wechseln oder die Erwerbstätigkeit unterbrechen. Senden Sie keine AHV-Nummer oder Vorsorgeausweise."),
  more: {
    h2: "Lebensversicherung",
    links: [["Lebensversicherung", 'page:life']],
  },
}

export default body
