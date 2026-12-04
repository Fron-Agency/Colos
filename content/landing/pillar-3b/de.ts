import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Säule 3b in der Schweiz",
  intro: md("Vergleichen Sie freie Vorsorge nach Kapitalzugang, Gebühren und benötigtem Schutz."),
  sections: sections(`
## Vom konkreten Ziel ausgehen
Eine Rücklage für ein Familienprojekt in drei Jahren verlangt eine andere Verfügbarkeit als langfristiger Kapitalaufbau. Sparkonto, Anlage und Police unterscheiden sich bei Risiko und Ausstieg. Halten Sie eine verfügbare Reserve, bevor Sie sich zu langfristigen Prämien verpflichten.

## Was bei einer Police zu prüfen ist
Lassen Sie sich garantierte Leistungen und beispielhafte Werte schriftlich unterscheiden. Prüfen Sie Gebühren, Todesfallleistungen, Folgen einer Prämienpause und den Rückkaufswert zu den für Ihr Projekt relevanten Zeitpunkten.

[BSV – dritte Säule (Französisch)](https://www.bsv.admin.ch/fr/le-troisieme-pilier)
`),
  form: {
    id: 'pillar-3b-advice',
    product: 'p3b',
    heading: "Beratung zur Säule 3b anfragen",
    intro: [],
    title: "Beratung zur Säule 3b anfragen",
    description: "Nennen Sie Ihr Ziel, den Zeithorizont und den benötigten Kapitalzugang. Senden Sie keine Bankverbindung.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage eröffnet kein Konto und schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Gelten die Steuervorteile der Säule 3a?
Die freie Vorsorge unterliegt nicht den besonderen 3a-Abzugsregeln. Die Behandlung hängt unter anderem von der Vertragsform und Ihrer Situation ab. Lassen Sie den konkreten Fall vor Vertragsabschluss prüfen.
`),
  },
  closing: section("## Beratung zur Säule 3b anfragen\nNennen Sie Ihr Ziel, den Zeithorizont und den benötigten Kapitalzugang. Senden Sie keine Bankverbindung."),
  more: {
    h2: "Mit der Säule 3a vergleichen",
    links: [["Mit der Säule 3a vergleichen", 'page:pillar-3a'], ["Lebensversicherung und Schutz für Angehörige", 'page:life']],
  },
}

export default body
