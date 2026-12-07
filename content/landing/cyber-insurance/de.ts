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

## Den Deckungen konkrete Ausgaben zuordnen
Fragen Sie für die eigenen Kosten nach der Trennung zwischen Soforthilfe, Untersuchung des Vorfalls, Wiederherstellung der Systeme und Wiederherstellung von Daten. Klären Sie, ob eigene Überstunden, Neuinstallation, Ersatzgeräte und vorübergehend gemietete Arbeitsmittel berücksichtigt werden. Die Rückkehr zum vorherigen Zustand und eine anschliessende technische Verbesserung können unterschiedlich behandelt werden. Eine Rechnung des Dienstleisters kann deshalb mehrere Posten mit unterschiedlichen Voraussetzungen enthalten.
Ein Detailhändler muss zum Beispiel seine Bestellplattform wiederherstellen und vorübergehend eine Arbeitsumgebung mieten. Er klärt, ob die Prüfung der wiederhergestellten Daten und die Miete unter dieselbe Limite fallen. Er fragt auch, ob der eigene Dienstleister zulässig ist oder ob ihn der Versicherer beauftragen muss. Eine Wiederherstellungsgarantie kann definierte Kosten übernehmen. Sie garantiert weder eine vollständige Rückgewinnung der Daten noch eine sofortige Wiederaufnahme der Bestellungen.

## Den Ausfall eines Dienstleisters durchrechnen
Eine Praxis nutzt einen Anbieter für die Rechnungsstellung. Steht der Dienst 48 Stunden lang nicht zur Verfügung, können manche Rechnungen später gestellt werden, während einzelne Termine abgesagt werden müssen. Unterscheiden Sie verschobene Arbeit von tatsächlich verlorenen Einnahmen und erfassen Sie die Kosten einer Übergangslösung. Tiefere Rechnungsbeträge während des Ausfalls sind für sich allein kein Nachweis für die Höhe einer versicherten Einbusse.
Lassen Sie für dieses Beispiel klären, ob die Police externe Anbieter, den Standort des Dienstes und die Ursache des Ausfalls einschliesst. Fragen Sie, ob ein Sicherheitsvorfall vorausgesetzt wird oder auch eine nicht absichtlich verursachte Störung erfasst sein kann. Klären Sie, ab welchem Zeitpunkt die Dauer berechnet wird und wie die Wartefrist wirkt. Je nach Wortlaut kann sie als Mindestdauer für einen Anspruch oder als Zeitspanne gelten, deren Verlust der Betrieb selber trägt. Fragen Sie nach Höchstbetrag, Leistungsdauer und der Behandlung eines Teilbetriebs.
Prüfen Sie, was der Anbieter bezüglich Verfügbarkeit, Unterstützung und Kommunikation zugesagt hat. Lassen Sie sich erklären, ob vertragliche Gutschriften oder andere Rückvergütungen angerechnet werden und wie diese zu melden sind. Besteht eine indirekte Abhängigkeit, beispielsweise wenn ein Softwareanbieter einen anderen Hoster beauftragt, verlangen Sie eine schriftliche Klärung. Zwei Offerten können externe Anbieter unterschiedlich definieren, obwohl die Zusammenfassungen ähnlich klingen.

## Haftpflicht, Zahlungsbetrug und Unterstützung getrennt prüfen
Wirft ein Kunde dem Unternehmen eine Verletzung der Sicherheit von Personendaten vor, klären Sie, wer versichert ist, welche Ansprüche erfasst sind und wie Abwehrkosten angerechnet werden. Diese können die Versicherungssumme beanspruchen oder nach der Police anders behandelt werden. Fragen Sie, ob die in Kundenverträgen übernommenen Verpflichtungen über die sonst gedeckte Haftung hinausgehen. Klären Sie, wann der Versicherer zustimmen muss, bevor Sie eine Haftung anerkennen oder einen Vergleich abschliessen. Gleichen Sie den Schutz mit Ihrer [Berufshaftpflichtversicherung](page:business-liability) ab.
Ein Vermögensverlust durch eine betrügerische Zahlung ist separat zu prüfen. Fragen Sie, ob der Geldverlust in der Cyberpolice oder in einer zusätzlichen Deckung versichert ist. Verwenden Sie als Beispiel eine Zahlung, die der Betrieb nach einer irreführenden Aufforderung selbst freigegeben hat. Prüfen Sie, wie diese Freigabe behandelt wird, welche Kontrollschritte der Vertrag verlangt und welche Sublimite pro Ereignis gilt. Nutzen Sie die offiziellen Kontakte der Bank und die vorgesehenen Stellen der Versicherungsverträge. Eine Rückzahlung durch Bank oder Versicherer hängt von den Umständen und den anwendbaren Bestimmungen ab.
Bei Erpressung ist zu prüfen, ob spezialisierte Unterstützung vorgesehen ist und welche Bedingungen gelten. Bestimmen Sie, wer Entscheidungen gemeinsam mit der Geschäftsleitung, dem Versicherer und qualifizierten Fachpersonen trifft. Die Police bestimmt nicht, ob eine Ausgabe rechtmässig ist oder tatsächlich erstattet wird.

## Prämien und Limiten auf derselben Grundlage vergleichen
Verlangen Sie für jede Deckung Selbstbehalt und Limite sowie Angaben dazu, ob sich unterschiedliche Kostenposten aus demselben Ereignis einen Höchstbetrag teilen. Erleiden zwei Standorte denselben Unterbruch oder machen mehrere Kunden Ansprüche geltend, fragen Sie nach der Zusammenfassung der Fälle. Notieren Sie Ereignislimiten, Jahreslimite und Sublimiten. Prüfen Sie bei früheren Umständen die relevante Versicherungsperiode, den Umgang mit bekannten Tatsachen und den Beginn des Schutzes. Klären Sie, welche Police zuständig wäre, wenn ein Vorfall bei einer Vertragserneuerung bekannt wird.
Beschreiben Sie allen Versicherern dieselbe Tätigkeit, dieselben Länder und dieselben betriebswichtigen Dienste. Halten Sie fest, welche Schutzmassnahmen an den einzelnen Standorten bereits umgesetzt sind und wer ihre Aufrechterhaltung prüft. Ein vollständig umgestellter Hauptsitz und eine Tochtergesellschaft in der Einführungsphase haben unterschiedliche Voraussetzungen. Klären Sie bei einem Wechsel des Hostinganbieters, einer zusätzlichen Gesellschaft oder einer neuen Geschäftstätigkeit, was an wen und innerhalb welcher Frist gemeldet werden muss.
Schätzen Sie, welchen Betrag der Betrieb selbst tragen kann. Berücksichtigen Sie Selbstbehalt, Wartezeit und Kosten oberhalb der festgelegten Sublimiten. Für ein Team, das fast vollständig auf einen externen Dienst angewiesen ist, kann eine gezielte Anbieterdeckung wichtiger sein als eine höhere Gesamtsumme. Bitten Sie um eine schriftliche Beurteilung des Szenarios, das voraussichtlich die grössten finanziellen Auswirkungen hätte.

## Zuständigkeiten und Meldewege vorab festlegen
Bestimmen Sie, wer die Reaktion koordiniert, den Versicherer kontaktiert, Datenschutzpflichten prüft und dringende Ausgaben bewilligen kann. Hinterlegen Sie alternative Kontakte so, dass sie ohne das gewohnte E-Mail-System verfügbar sind. Legen Sie mit dem IT-Dienstleister fest, welche Angaben für den zeitlichen Ablauf und die Wiederaufnahme des Betriebs nötig sind. Protokollieren Sie die Entscheidungen und bewahren Sie Bestätigungen, Offerten und Rechnungen nach Kostenart auf. Der Zugriff ist auf die zuständigen Personen zu begrenzen.
Bei einer Verletzung der Sicherheit von Personendaten prüft der Verantwortliche Artikel 24 Datenschutzgesetz. Der Verantwortliche muss den EDÖB so rasch wie möglich informieren, wenn die Verletzung voraussichtlich ein hohes Risiko für die Persönlichkeit oder die Grundrechte der betroffenen Personen mit sich bringt. Der Auftragsbearbeiter meldet dem Verantwortlichen die Verletzung so rasch wie möglich. Betroffene sind zu informieren, wenn dies zu ihrem Schutz erforderlich ist oder der EDÖB es verlangt. Legen Sie fest, wer die Beurteilung bei unvollständigen Informationen durchführt, freigibt und nach Vorliegen weiterer Informationen aktualisiert.
Für Betreiber kritischer Infrastrukturen gilt eine separate Meldepflicht. Unternehmen und Behörden, die darunterfallen, müssen erfasste Cyberangriffe innert 24 Stunden nach Entdeckung beim BACS melden. Prüfen Sie den Geltungsbereich und weitere Pflichten aus Branchenregeln und Verträgen. Eine Meldung an den Versicherer ersetzt diese Schritte nicht. Führen Sie im Ablaufplan für gesetzliche Meldungen eigene Zuständigkeiten und Kontakte, damit die Abklärung des Versicherungsschutzes keinen vorgeschriebenen Schritt verzögert.
[EDÖB – Meldung von Datensicherheitsverletzungen](https://www.edoeb.admin.ch/de/databreach)
[BACS – Gesetzliche Grundlagen zur Meldepflicht](https://www.ncsc.admin.ch/dam/ncsc/de/dokumente/aktuell/im-fokus/2026/2026-02-16_Jahresbericht%202025_DE.pdf.download.pdf/2026-02-16_Jahresbericht%202025_DE.pdf#page=14)

## Das Beratungsgespräch ohne sensible Informationen vorbereiten
Für den ersten Termin erfassen Sie die Funktionen, die bei einem Ausfall Ihrer Anwendungen stillstehen würden, die wichtigsten Dienstleister und die Zeit bis zu einem tragbaren Teilbetrieb. Beschreiben Sie die verarbeiteten Daten allgemein nach Kategorien. Bringen Sie eine Übersicht der Schutzmassnahmen und des internen Ablaufs sowie die Termine zur Erneuerung der wichtigsten Policen mit. Ermitteln Sie, welche Funktionen ohne die gewohnten Systeme vorübergehend möglich sind, wo ein Ersatz nötig ist und was dieser kostet. Halten Sie Kundendaten, Passwörter und Schadenbelege aus der Erstanfrage heraus. Ist später ein vertrauliches Dokument erforderlich, vereinbaren Sie dafür einen zugelassenen Übermittlungskanal.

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

### Ersetzt die Cyberversicherung überprüfte Sicherungskopien?
Behalten Sie Sicherungskopien bei, deren Wiederherstellung getestet wird. Die Police kann bestimmte Kosten tragen. Das Unternehmen muss dennoch betriebswichtige Funktionen wieder aufnehmen können und die angegebenen Sicherheitsvoraussetzungen erfüllen.

### Ist eine betrügerische Überweisung automatisch gedeckt?
Prüfen Sie die Deckung für den Geldverlust, die Definition einer versicherten Zahlung und die erforderlichen Kontrollen. Der Schutz bei einer IT-Störung sagt nicht aus, ob auch eine Überweisung gedeckt ist.

### Löst eine Störung beim Hoster den Versicherungsschutz aus?
Klären Sie, ob der Anbieter und die Art der Störung erfasst sind. Vergleichen Sie auch den Beginn der Wartefrist, die zulässigen Kosten und den für diesen Fall vorgesehenen Höchstbetrag.

### Muss jede Datensicherheitsverletzung dem EDÖB gemeldet werden?
Der Verantwortliche beurteilt, ob die Verletzung voraussichtlich ein hohes Risiko für die betroffenen Personen mit sich bringt. Der Auftragsbearbeiter seinerseits meldet die Verletzung dem Verantwortlichen so rasch wie möglich.

### Reicht die Betriebshaftpflicht aus?
Vergleichen Sie digitale Ausschlüsse und den Schutz bei Ansprüchen. Eigene Wiederherstellungskosten und Betriebsunterbrechungsverluste sind separat zu prüfen, da dafür andere Vertragsklauseln gelten können.

### Was gilt bei Umständen, die vor Vertragsbeginn bekannt waren?
Prüfen Sie Angaben bei der Anmeldung, bekannte Umstände und die massgebenden Daten. Lassen Sie vor einem Wechsel klären, was gilt, wenn ein Vorfall kurz vor oder nach einer Erneuerung bekannt wird.
`),
  },
  closing: section("## Beratung zur Cyberversicherung anfragen\nNennen Sie Branche, Grösse und unverzichtbare digitale Dienste. Senden Sie keine Zugangsdaten, Protokolle oder Geheimnisse."),
  more: {
    h2: "Weitere Informationen",
    links: [["Berufshaftpflicht", 'page:business-liability']],
  },
}

export default body
