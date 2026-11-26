import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: DE-09 « krankenkassenofferte » (supplied editorial document, de-CH).
const body: LandingBody = {
  h1: "Krankenkassenofferte anfragen oder prüfen lassen",
  intro: md("Möchten Sie eine Offerte anfordern oder liegt Ihnen bereits ein Angebot vor? Teilen Sie COLOS mit, ob es um die Grundversicherung, eine Zusatzversicherung oder eine bestimmte Frage zur Offerte geht.\n> Offerte anfragen oder besprechen"),
  sections: [],
  form: {
    id: 'krankenkassenofferte-anfrage',
    heading: 'Ihre Krankenkassenofferte bei COLOS anfragen',
    intro: [],
    title: 'Welche Versicherung möchten Sie prüfen?',
    description:
      'Wählen Sie Ihr Anliegen und hinterlassen Sie Ihre Kontaktdaten. COLOS kann Sie anschliessend persönlich kontaktieren.',
    topicLabel: 'Mein Anliegen',
    topics: [
      'Grundversicherung',
      'Zusatzversicherung',
      'Bestehende Offerte überprüfen',
      'Grund- und Zusatzversicherung',
      'Ich bin noch unsicher',
    ],
    postcode: false,
    submit: 'Meine Anfrage senden',
    disclaimer: [
      'Mit dem Absenden erlauben Sie COLOS, Sie zu Ihrer Anfrage zu kontaktieren. Es wird keine bestehende Versicherung gekündigt, keine neue Versicherung abgeschlossen und keine automatische Offerte erstellt.',
      'Bitte geben Sie hier keine Diagnosen, medizinischen Unterlagen oder anderen sensiblen Gesundheitsinformationen ein.',
    ],
  },
  faq: {
    h2: 'Häufige Fragen zur Krankenkassenofferte',
    items: faq("### Kann ich zwei erhaltene Angebote besprechen?\nJa. Beschreiben Sie, welche Unterschiede Sie klären möchten. Geben Sie im Formular keine Diagnosen oder Versichertennummern an.\n### Was passiert nach dem Absenden?\nCOLOS erhält Ihre Anfrage und kann Sie zur gewünschten Offerte kontaktieren. Die Anfrage ändert Ihren bestehenden Vertrag nicht."),
  },
  after: sections("## Ihre Frage zur Offerte\nNennen Sie den Punkt, den Sie klären möchten, etwa die Arztwahl, eine Franchise oder eine Zusatzdeckung. Für den ersten Kontakt genügen Ihre Kontaktdaten und Ihr Anliegen. Bewahren Sie die Unterlagen für das Gespräch auf."),
  closing: section(`
## Sie haben Fragen zu einer Krankenkassenofferte?
Vielleicht möchten Sie vor allem Ihre monatliche Prämie überprüfen. Vielleicht suchen Sie eine Zusatzversicherung oder haben bereits ein Angebot, das Sie besser verstehen möchten.
Sie müssen noch keine Entscheidung treffen.
Schildern Sie COLOS kurz Ihr Anliegen. So kann geklärt werden, welche Unterstützung für Sie infrage kommt.
> Jetzt Krankenkassenofferte anfragen
~ Persönliche Kontaktanfrage. Keine automatische Prämienberechnung, keine garantierte Ersparnis und kein Versicherungsabschluss.
`),
  more: {
    h2: 'Weitere Informationen',
    links: [
      ['Krankenkassenberatung in der Schweiz', 'page:health'],
      ['Krankenkasse wechseln', 'page:switch-health'],
      ['Alle Versicherungsleistungen', 'page:services'],
      ['Kontakt zu COLOS', 'page:contact'],
      ['Über COLOS', 'page:about'],
      ['Rechtliche Informationen', 'page:legal'],
    ],
  },
}

export default body
