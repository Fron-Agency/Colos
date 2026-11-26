import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (de-CH) of FR-04 « devis assurance auto ». Not published until reviewed.
// Quote-request intent; the general page stays /de/autoversicherung (DE-02 overlay).
const body: LandingBody = {
  h1: "Eine Offerte für Ihr Auto anfragen",
  intro: md("Teilen Sie COLOS mit, welches Fahrzeug Sie versichern möchten und welche Deckung Sie suchen. Eine Anfrage ist auch vor dem Kauf möglich.\n> Autoofferte anfragen"),
  sections: [],
  form: {
    id: 'autoversicherung-offerte',
    heading: 'Fragen Sie Ihre Autoversicherungsofferte an',
    intro: [],
    title: 'Ihre Anfrage zur Autoversicherung',
    description:
      'Geben Sie uns einige Informationen zu Ihrem Fahrzeug und zur gewünschten Deckung. Das COLOS-Team kann Sie kontaktieren, um Ihre Anfrage zu präzisieren.',
    topicLabel: 'Art der Anfrage',
    topics: [
      'Neues Auto versichern',
      'Meine aktuelle Versicherung vergleichen',
      'Autoversicherung wechseln',
      'Bestehende Offerte prüfen',
      'Andere Frage',
    ],
    postcode: true,
    submit: 'Meine Autoversicherungsanfrage senden',
    disclaimer: [
      'In Ihrer Nachricht können Sie Marke und Modell des Fahrzeugs sowie die gewünschte Deckung angeben (Haftpflicht, Teilkasko, Vollkasko oder noch unklar).',
      'Das Absenden des Formulars ist eine Kontaktanfrage. Es erstellt nicht automatisch eine persönliche Offerte, garantiert keine Prämie und schliesst keinen Vertrag ab.',
      'Bitte senden Sie bei dieser ersten Kontaktaufnahme keine sensiblen persönlichen Dokumente.',
    ],
  },
  after: sections("## Was für die Anfrage hilfreich ist\nMarke, Modell, Jahr der ersten Inverkehrsetzung und ein allfälliges Leasing helfen bei der Besprechung. Wenn die Deckung noch offen ist, beschreiben Sie kurz, welche Schäden Sie absichern möchten."),
  faq: {
    h2: 'Häufige Fragen zur Autoversicherungsofferte in der Schweiz',
    items: faq("### Muss ich den Selbstbehalt schon festlegen?\nSie können den Selbstbehalt offenlassen und ihn mit der Beratungsperson besprechen.\n### Ich habe bereits eine Offerte. Was soll ich angeben?\nNennen Sie die Punkte, die Sie vergleichen möchten, etwa Selbstbehalt oder Fahrzeugschäden. Halten Sie die Unterlagen für das Gespräch bereit."),
  },
  closing: section(`
## Ihr Auto verdient eine Deckung, die zu Ihren Bedürfnissen passt
Sie haben gerade ein Fahrzeug gekauft, möchten Ihre aktuelle Prämie prüfen oder suchen eine andere Autoversicherung?
Beginnen Sie mit einer einfachen Anfrage. Erklären Sie uns Ihre Situation und die Leistungen, die Sie interessieren. COLOS SA kann Sie kontaktieren, um die nächsten Schritte zu klären.
> Meine Autoversicherungsofferte anfragen
~ Kontaktanfrage ohne Abschlussverpflichtung. Kein automatischer Tarif und keine garantierte Ersparnis.
`),
  more: {
    h2: 'Weitere Informationen',
    links: [
      ['Autoversicherung vergleichen', 'page:car'],
      ['Autoversicherung wechseln', 'page:switch-car'],
      ['Alle Versicherungen', 'page:services'],
      ['Kontakt', 'page:contact'],
      ['Datenschutzerklärung', 'page:privacy'],
    ],
  },
}

export default body
