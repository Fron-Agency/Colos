import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Einkommensschutz bei Erwerbsunfähigkeit",
  intro: md("Ermitteln Sie Ihre Einkommenslücke, wenn eine gesundheitliche Beeinträchtigung die Erwerbstätigkeit längerfristig einschränkt."),
  sections: sections(`
## Bestehende Leistungen erfassen
Prüfen Sie mögliche Leistungen nach Erwerbsstatus und Ursache. Bei längerfristigem Ausfall sind Invalidenversicherung, berufliche Vorsorge und Unfalldeckung separat zu betrachten. Klären Sie Voraussetzungen, Beträge und Koordination mit den zuständigen Einrichtungen.

## Die Einkommenslücke berechnen
Vergleichen Sie notwendige Ausgaben mit dem verbleibenden Einkommen. Rechnen Sie ein Szenario mit Teilzeitarbeit und eines mit längerem Ausfall. Prüfen Sie bei einer privaten Police Definition, Wartefrist, Betrag, Dauer und Koordination mit bestehenden Leistungen.

[BSV – Invalidenleistungen (Englisch)](https://www.bsv.admin.ch/en/invalidity-benefits-contributions)
`),
  form: {
    id: 'income-protection-advice',
    product: 'incapacity',
    heading: "Meinen Einkommensschutz prüfen",
    intro: [],
    title: "Meinen Einkommensschutz prüfen",
    description: "Nennen Sie Erwerbsstatus und den gewünschten Einkommensschutz. Senden Sie keine Diagnosen oder Gesundheitsunterlagen.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage dient einer Beratung.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Geht es um das Krankentaggeld des Arbeitgebers?
Hier geht es um den persönlichen langfristigen Bedarf. Prüfen Sie die Kollektivpolice und die befristete Lohnfortzahlung separat.
`),
  },
  closing: section("## Meinen Einkommensschutz prüfen\nNennen Sie Erwerbsstatus und den gewünschten Einkommensschutz. Senden Sie keine Diagnosen oder Gesundheitsunterlagen."),
  more: {
    h2: "Weitere Informationen",
    links: [["Lebensversicherung", 'page:life']],
  },
}

export default body
