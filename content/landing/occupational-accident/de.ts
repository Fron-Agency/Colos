import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "UVG-Unfallversicherung für Arbeitgeber in der Schweiz",
  intro: md("Bei der Einstellung von Mitarbeitenden muss die UVG-Deckung geklärt sein. Halten Sie fest, wer versichert werden muss, welche Arbeitszeiten in Ihrem Betrieb gelten und welcher Versicherer zuständig ist."),
  sections: sections(`
## Berufs- und Nichtberufsunfälle unterscheiden
In der Schweiz beschäftigte Arbeitnehmende sind gegen Berufsunfälle und Berufskrankheiten versichert. Ab acht Wochenstunden beim selben Arbeitgeber umfasst die Deckung auch Nichtberufsunfälle. Unterhalb dieser Schwelle zählt der direkte Arbeitsweg grundsätzlich zu den Berufsunfällen. Die Stunden bei verschiedenen Arbeitgebern werden für diese Schwelle nicht zusammengerechnet.

## Zwei Arbeitszeiten im Vergleich
Eine Person arbeitet sechs Stunden pro Woche in Ihrem Betrieb, eine andere zehn. Beide müssen gegen Berufsunfälle versichert sein. Bei der zweiten Person umfasst die Deckung über Ihren Betrieb auch Nichtberufsunfälle. Lassen Sie bei unregelmässiger Arbeitszeit die massgebende Berechnung vom Versicherer bestätigen.

## Zuständigen Versicherer und Unterlagen klären
Prüfen Sie, ob Ihre Tätigkeit in den Zuständigkeitsbereich der Suva oder eines anderen zugelassenen Versicherers fällt. Halten Sie Tätigkeit, Arbeitsorte, Eintrittsdatum, Personalbestand und geplante Wochenstunden bereit. Klären Sie Entsendungen und besondere Beschäftigungsverhältnisse mit dem Versicherer. Senden Sie mit diesem Formular keine Gesundheits- oder personenbezogenen Lohndaten.

## Änderungen im Betrieb nachführen
Klären Sie, wer Änderungen bei Arbeitsstunden und Lohnsumme erfasst, Unfälle meldet und Mitarbeitende zu Deckungsänderungen informiert. Lassen Sie obligatorische Leistungen und einen allfälligen Zusatzschutz getrennt und schriftlich bestätigen.

[BAG – obligatorische Unfallversicherung (auf Französisch)](https://www.bag.admin.ch/fr/assurance-accidents-qui-est-assure-a-titre-obligatoire)
`),
  form: {
    id: 'employer-accident-advice',
    product: 'laa',
    heading: "UVG-Beratung für mein Unternehmen anfragen",
    intro: [],
    title: "UVG-Beratung für mein Unternehmen anfragen",
    description: "Geben Sie die Tätigkeit und das geplante Eintrittsdatum an.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Mit der Anfrage schliessen Sie keinen Vertrag ab.", "[Datenschutz](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Gelten die acht Stunden beim gleichen Arbeitgeber?
Ja. Die Schwelle für Nichtberufsunfälle bezieht sich auf denselben Arbeitgeber.

### Kann jeder Betrieb den Versicherer frei wählen?
Das hängt unter anderem von der Tätigkeit ab. Klären Sie die Zuständigkeit der Suva.

### Entsteht durch eine Anfrage ein Vertrag?
Nein. Lassen Sie Beginn und versicherten Personenkreis vom Versicherer bestätigen.
`),
  },
  closing: section("## UVG-Beratung für mein Unternehmen anfragen\nGeben Sie die Tätigkeit und das geplante Eintrittsdatum an."),
  more: {
    h2: "Weitere Informationen",
    links: [["Alle Versicherungen", 'page:services']],
  },
}

export default body
