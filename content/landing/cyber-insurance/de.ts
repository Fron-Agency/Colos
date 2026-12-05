import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Cyberversicherung für Schweizer Unternehmen",
  intro: md("Prüfen Sie Deckung, Limiten und Meldewege bei digitalen Vorfällen."),
  sections: sections(`
## Digitale Abhängigkeiten erfassen
Ermitteln Sie, welche Dienste für Verkauf, Lieferung oder Rechnungsstellung nötig sind. Unterscheiden Sie eigene Verluste, Wiederherstellungskosten und Ansprüche Dritter. Fragen Sie nach Deckung bei Vorfällen externer IT-Dienstleister.

## Kontakte vor einem Vorfall klären
Prüfen Sie die Kontaktstelle des Versicherers, Meldefristen, vorgängige Zustimmung und zulässige Dienstleister. Lesen Sie Selbstbehalte, Sublimiten und Sicherheitsanforderungen. Halten Sie die Kontakte für Ihr Team zugänglich.

## Kosten nach einem digitalen Vorfall vergleichen
Fallen Rechnungsstellung oder Bestellungen aus, trennen Sie Wiederherstellungskosten von Betriebsverlusten. Listen Sie mögliche Ansprüche von Kunden oder Lieferanten separat auf. Für die einzelnen Posten können unterschiedliche Deckungen und Limiten gelten. Betreibt ein Dienstleister zentrale Systeme, klären Sie, ob ein Ausfall dort ein versichertes Ereignis ist und ob der Dienstleister in der Police genannt wird.

| Kostenbereich | Was schriftlich zu klären ist |
| Wiederherstellung | Welche Kosten, Dienstleister und Zustimmungen sind vorgesehen? |
| Digitale Betriebsunterbrechung | Welche Auslöser, Wartefristen und Limiten gelten? |
| Ansprüche Dritter | Welche Haftpflicht- und Abwehrkosten sind erfasst? |
| Zahlungsmanipulation | Ist eine separate Deckung nötig und welche Ausschlüsse gelten? |

## Voraussetzungen vor Abschluss prüfen
Vergleichen Sie die Angaben des Versicherers mit den tatsächlich umgesetzten Massnahmen, etwa getesteten Sicherungskopien oder zusätzlicher Authentifizierung. Kennzeichnen Sie Massnahmen, die noch nicht vollständig umgesetzt sind. Fragen Sie, wem wesentliche Änderungen gemeldet werden und was bei Auslagerung zentraler Dienste gilt.

Beispiel: Ein Dienstleister fällt aus und Bestellungen können einen Tag lang nicht bearbeitet werden. Auch ohne Sachschaden sind Zusatzkosten und Umsatzausfälle möglich. Klären Sie einzeln, ob der Vorfall beim Dienstleister, die Wiederherstellungskosten und die Dauer die Bedingungen erfüllen. Vergleichen Sie mit der [Unterbrechung nach Sachschaden](page:business-property).
> Beratung zur Cyberversicherung anfragen

[Zurich – Versicherungsbedingungen (Französisch)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/cyberassurance)
`),
  form: {
    id: 'cyber-insurance-advice',
    product: 'cyber',
    heading: "Beratung zur Cyberversicherung anfragen",
    intro: [],
    title: "Beratung zur Cyberversicherung anfragen",
    description: "Nennen Sie Branche, Grösse und unverzichtbare digitale Dienste. Senden Sie keine Zugangsdaten, Protokolle oder Geheimnisse.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Kann ich hier einen Vorfall melden?
Das Formular dient der Versicherungsberatung. Verwenden Sie bei einem Vorfall die Notfallkontakte aus dem Vertrag und Ihrem internen Verfahren.
`),
  },
  closing: section("## Beratung zur Cyberversicherung anfragen\nNennen Sie Branche, Grösse und unverzichtbare digitale Dienste. Senden Sie keine Zugangsdaten, Protokolle oder Geheimnisse."),
  more: {
    h2: "Weitere Informationen",
    links: [["Berufshaftpflicht", 'page:business-liability']],
  },
}

export default body
