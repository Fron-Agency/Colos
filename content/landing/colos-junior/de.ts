import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "COLOS Junior: Versicherungen für Kinder prüfen",
  intro: md("Prüfen Sie den bestehenden Schutz nach der Geburt und bereiten Sie künftige Ausgaben vor."),
  sections: sections(`
## Versicherungsschutz mit dem Kind überprüfen
Ordnen Sie die vorhandenen Verträge je Kind. Notieren Sie Anliegen wie Zahnbehandlungen, Sport oder Reisen. Prüfen Sie, welche Leistungen vorhanden sind, welche Bedingungen gelten und wie hoch die Limiten sind.

## Schutz und Sparen getrennt beurteilen
Ein Risiko abzusichern und für eine Ausbildung zu sparen sind zwei Entscheidungen. Legen Sie für das Sparen einen realistischen Zeithorizont und Betrag fest. Fragen Sie für Versicherungen nach Aufnahmebedingungen, Ausschlüssen und Unterlagen. Die Beratung hilft, Prioritäten zu setzen.

[BAG – Zusatzversicherung (Französisch)](https://www.bag.admin.ch/fr/assurance-maladie-assurances-complementaires)
`),
  form: {
    id: 'colos-junior-advice',
    product: 'junior',
    heading: "Versicherungsberatung für mein Kind anfragen",
    intro: [],
    title: "Versicherungsberatung für mein Kind anfragen",
    description: "Nennen Sie Altersgruppe und gewünschte Prüfung. Senden Sie keine Namen von Minderjährigen oder medizinische Unterlagen.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage dient einer Beratung.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Muss ich den Namen des Kindes angeben?
Für das Erstgespräch genügen Altersgruppe und Fragen. Teilen Sie notwendige Daten nur über den geeigneten Kanal mit.
`),
  },
  closing: section("## Versicherungsberatung für mein Kind anfragen\nNennen Sie Altersgruppe und gewünschte Prüfung. Senden Sie keine Namen von Minderjährigen oder medizinische Unterlagen."),
  more: {
    h2: "Weitere Informationen",
    links: [["Krankenkasse für Familien", 'page:health-family']],
  },
}

export default body
