import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Kündigungen und Schadenfälle vorbereiten",
  intro: md("Klären Sie Empfänger, Fristen und Unterlagen für eine Kündigung oder Schadenmeldung."),
  sections: sections(`
## Vor der Kündigung prüfen
Ermitteln Sie Vertrag und anwendbare Regeln. Prüfen Sie Ablauf, Frist und vorgeschriebene Form. Bewahren Sie den Zustellnachweis auf. Wenn Sie eine Police wechseln, lassen Sie die neue Deckung und ihren Beginn schriftlich bestätigen.

## Eine Schadenmeldung vorbereiten
Kontaktieren Sie den Versicherer zeitnah über den vorgesehenen Kanal. Notieren Sie den Zeitpunkt, begrenzen Sie den Schaden soweit zumutbar und bewahren Sie Belege auf. Prüfen Sie die Vorgaben vor nicht dringenden Reparaturen.

[Zurich – Beispiel für eine Schadenmeldung (Französisch)](https://www.zurich.ch/fr/clientele-entreprises/declaration-de-sinistre)
`),
  form: {
    id: 'cancellation-claims-advice',
    product: 'claims',
    heading: "Beratung zum Vorgehen anfragen",
    intro: [],
    title: "Beratung zum Vorgehen anfragen",
    description: "Nennen Sie Ihr Anliegen und einen allfälligen nahen Termin. Senden Sie keine Akten oder sensiblen Unterlagen.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage dient einer Beratung.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Wahrt diese Anfrage eine Frist?
Die Beratung ist weder Schadenmeldung noch Kündigung. Senden Sie fristgebundene Erklärungen an den vorgesehenen Empfänger.
`),
  },
  closing: section("## Beratung zum Vorgehen anfragen\nNennen Sie Ihr Anliegen und einen allfälligen nahen Termin. Senden Sie keine Akten oder sensiblen Unterlagen."),
  more: {
    h2: "Weitere Informationen",
    links: [["Krankenkasse wechseln", 'page:switch-health']],
  },
}

export default body
