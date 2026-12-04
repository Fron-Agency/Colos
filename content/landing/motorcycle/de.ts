import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Motorradversicherung in der Schweiz: Haftpflicht und Kasko",
  intro: md("Vergleichen Sie bei einem Roller für den Arbeitsweg oder einem Motorrad für den Sommer den Schutz für das Fahrzeug, die Ausrüstung und Ihre Fahrten. Die Prämie allein sagt wenig über die Leistungen bei Sturz, Diebstahl oder Stilllegung aus."),
  sections: sections(`
## Haftpflicht und Schutz für das eigene Motorrad trennen
Ein zulassungspflichtiges Zweirad benötigt den vorgeschriebenen Haftpflichtschutz. Dieser betrifft Schäden an Dritten. Prüfen Sie für Ihr Motorrad die Teilkasko für versicherte Ereignisse wie Diebstahl oder Hagel und die Kollisionskasko für gedeckte Sturz- oder Kollisionsschäden. Vergleichen Sie Selbstbehalt und Fahrzeugentschädigung.

## Nutzung und Ausrüstung angeben
Geben Sie an, ob Sie das Motorrad für den Arbeitsweg, in der Freizeit oder beruflich nutzen. Melden Sie Umbauten und prüfen Sie Ausschlüsse für Rennstrecken. Fragen Sie, ob fest montiertes Zubehör, Gepäck, Kleidung und Helm versichert sind und welche Limiten gelten. Die Deckung für Lenker und Mitfahrende ist separat zu prüfen.

## Winterpause und Fahrten ins Ausland einplanen
Wenn Sie die Kontrollschilder hinterlegen, lassen Sie schriftlich bestätigen, ob der Diebstahlschutz in der Garage bestehen bleibt. Klären Sie auch die Wiederzulassung. Prüfen Sie bei Auslandsfahrten Länder, Abschleppdienst und Rücktransport. Halten Sie Modell, Erstzulassung, Zubehörwert und Abstellort für die Anfrage bereit.

[ch.ch – Fahrzeug einlösen](https://www.ch.ch/de/fahrzeuge-und-verkehr/autos-und-andere-fahrzeuge/fahrzeug-einlosen/)
`),
  form: {
    id: 'motorcycle-advice',
    heading: "Beratung zur Motorradversicherung anfragen",
    intro: [],
    title: "Beratung zur Motorradversicherung anfragen",
    description: "Geben Sie Modell und geplante Nutzung an.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Mit der Anfrage schliessen Sie keinen Vertrag ab.", "[Datenschutz](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Reicht die Haftpflicht für mein Motorrad?
Die Haftpflicht betrifft Dritte. Prüfen Sie Diebstahl-, Kollisions- und weitere Schäden am eigenen Fahrzeug separat.

### Ist der Helm in der Kasko mitversichert?
Das hängt von den Vertragsbedingungen ab. Fragen Sie nach Helm, Schutzkleidung und abnehmbarer Ausrüstung.

### Kann ich die Kontrollschilder im Winter hinterlegen?
Klären Sie das kantonale Verfahren und lassen Sie den verbleibenden Schutz vom Versicherer bestätigen.
`),
  },
  closing: section("## Beratung zur Motorradversicherung anfragen\nGeben Sie Modell und geplante Nutzung an."),
  more: {
    h2: "Weitere Informationen",
    links: [["Autoversicherung", 'page:car']],
  },
}

export default body
