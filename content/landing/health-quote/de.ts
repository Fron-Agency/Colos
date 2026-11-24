import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Source: DE-09 « krankenkassenofferte » (supplied editorial document, de-CH).
// Time-sensitive: section on the 30 November 2026 deadline.
const body: LandingBody = {
  h1: 'Krankenkassenofferte anfragen – was möchten Sie versichern?',
  intro: md(`
Sie möchten eine neue Krankenkasse finden, Ihre monatliche Prämie prüfen oder eine Zusatzversicherung abschliessen?
Vielleicht haben Sie bereits eine Offerte erhalten und möchten wissen, ob die Leistungen zu Ihren Bedürfnissen passen.
Bei einer **Krankenkassenofferte in der Schweiz** kommt es darauf an, was Sie tatsächlich versichern möchten. Die Grundversicherung und die freiwilligen Zusatzversicherungen funktionieren nämlich unterschiedlich.
COLOS SA ist Ihr Ansprechpartner, wenn Sie Versicherungsangebote besprechen oder eine persönliche Anfrage stellen möchten.
> Krankenkassenofferte anfragen
~ Sie senden eine Kontaktanfrage an COLOS. Es erfolgt keine automatische Prämienberechnung und kein Versicherungsabschluss.
`),
  sections: sections(`
## Welche Offerte benötigen Sie?
### Ich suche eine neue Grundversicherung
Sie möchten Ihre obligatorische Krankenversicherung überprüfen oder zu einer anderen Krankenkasse wechseln.
Die Leistungen der Grundversicherung sind gesetzlich geregelt. Die Prämien unterscheiden sich jedoch je nach Krankenkasse, Wohnort, Franchise und Versicherungsmodell.
Sie können die offiziellen Prämien direkt auf [Priminfo](https://www.priminfo.admin.ch/de/praemien) vergleichen.
Wenn Sie anschliessend Fragen zu Ihrer Auswahl haben, können Sie COLOS kontaktieren.
> Grundversicherung besprechen
### Ich interessiere mich für eine Zusatzversicherung
Vielleicht wünschen Sie zusätzliche Leistungen für Zahnbehandlungen, bestimmte Spitalaufenthalte oder weitere Gesundheitsbereiche.
Hier ist ein genauer Vergleich besonders wichtig.
Zusatzversicherungen können sich bei Leistungen, Wartefristen, Kosten und Ausschlüssen deutlich unterscheiden.
Ausserdem ist eine Aufnahme nicht garantiert. Ein Versicherer kann eine Gesundheitsprüfung verlangen.
> Zusatzversicherung anfragen
### Ich habe bereits eine Krankenkassenofferte
Sie haben ein Angebot erhalten, verstehen aber nicht alle Bedingungen?
Vielleicht möchten Sie wissen, ob eine höhere Franchise sinnvoll ist, welche Einschränkungen ein Versicherungsmodell hat oder wie sich zwei Zusatzversicherungen unterscheiden.
Beschreiben Sie Ihre Frage im Formular. COLOS kann sich mit Ihnen in Verbindung setzen, um das weitere Vorgehen zu klären.
> Bestehende Offerte besprechen
`),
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
    items: faq(`
### Wie kann ich eine Krankenkassenofferte anfordern?
Für die obligatorische Grundversicherung können Sie die genehmigten Prämien direkt vergleichen und sich anschliessend bei einer Krankenkasse anmelden.
Für eine Zusatzversicherung können Sie ein Angebot bei einem Versicherer anfordern.
Wenn Sie Unterstützung bei der Auswahl oder bei der Prüfung einer Offerte benötigen, können Sie COLOS kontaktieren.
### Ist eine Krankenkassenofferte kostenlos?
Die offiziellen Grundversicherungsprämien können Sie kostenlos über Priminfo vergleichen.
Für eine Beratung durch einen Vermittler sollten die Vergütung und allfällige direkte Kosten vor einer Beauftragung erklärt werden.
### Welche Krankenkasse bietet die günstigste Offerte für 2027?
Das hängt unter anderem von Ihrem Wohnort, Alter, Ihrer Franchise und Ihrem Versicherungsmodell ab.
Eine Krankenkasse kann in einer Region günstig sein und in einer anderen nicht.
Vergleichen Sie deshalb Angebote für Ihre persönliche Situation.
### Kann ich eine Offerte ohne Gesundheitsprüfung erhalten?
Für die obligatorische Grundversicherung müssen Sie keine medizinische Gesundheitsprüfung durchlaufen.
Bei Zusatzversicherungen können dagegen Gesundheitsfragen oder weitere Annahmebedingungen gelten.
### Brauche ich für einen Krankenkassenwechsel eine Offerte?
Nein, für den Wechsel der obligatorischen Grundversicherung ist eine vorgängige Offerte nicht notwendig.
Sie können sich direkt beim neuen Versicherer anmelden und Ihre bisherige Grundversicherung fristgerecht kündigen.
### Kann ich eine Offerte für die ganze Familie anfragen?
Ja. Sie können eine Anfrage stellen, die mehrere Familienmitglieder betrifft.
Da Alter, Versicherungsmodell und Franchise die Prämien beeinflussen, sollten die individuellen Angaben später getrennt geprüft werden.
### Kann ich nur die Grundversicherung wechseln?
Ja.
Sie können Ihre bisherige Zusatzversicherung behalten und Ihre obligatorische Grundversicherung bei einem anderen Versicherer abschliessen.
### Warum unterscheiden sich zwei Zusatzversicherungsofferten so stark?
Zusatzversicherungen können unterschiedliche Leistungen, Deckungslimiten, Selbstbehalte, Ausschlüsse und Bedingungen enthalten.
Vergleichen Sie deshalb nicht ausschliesslich die Prämie.
### Kann ich bei COLOS eine bereits erhaltene Offerte überprüfen lassen?
Sie können COLOS eine Kontaktanfrage senden und beschreiben, welche Fragen Sie zu Ihrer Offerte haben.
Das Team kann mit Ihnen klären, welche Art der Unterstützung möglich ist.
### Bekomme ich nach dem Formular sofort einen Preis?
Nein.
Das Formular übermittelt zunächst Ihre Anfrage an COLOS.
Für eine individuelle Offerte können weitere Informationen erforderlich sein. Die offiziellen Prämien der Grundversicherung können Sie unabhängig davon direkt über Priminfo einsehen.
### Muss ich bei einer neuen Krankenkasse auch neue Zusatzversicherungen abschliessen?
Nein.
Die obligatorische Grundversicherung und die freiwillige Zusatzversicherung sind getrennte Verträge.
Sie können bei unterschiedlichen Versicherungsgesellschaften bestehen.
### Kann eine Zusatzversicherung meine Anfrage ablehnen?
Ja.
Im Gegensatz zur Grundversicherung besteht bei freiwilligen Zusatzversicherungen keine allgemeine Aufnahmepflicht.
Ein Versicherer kann eine Aufnahme ablehnen oder unter bestimmten Bedingungen anbieten.
`),
  },
  after: sections(`
## Welche Angaben beeinflussen die Krankenkassenprämie?
Bei der obligatorischen Grundversicherung sind vor allem folgende Angaben relevant:
| Angabe | Warum sie wichtig ist |
| Wohnort | Die Prämien unterscheiden sich nach Kanton und Prämienregion |
| Alter | Für Kinder, junge Erwachsene und Erwachsene gelten unterschiedliche Prämienkategorien |
| Franchise | Eine höhere Franchise führt normalerweise zu einer tieferen Prämie |
| Versicherungsmodell | Hausarzt-, HMO- und Telmed-Modelle können günstiger sein |
| Unfalldeckung | Unter bestimmten Voraussetzungen kann sie ausgeschlossen werden |
### Ein Beispiel aus dem Alltag
Sie wohnen in Bern und haben eine Franchise von 300 Franken.
Eine Person im gleichen Alter in Lausanne kann für ein vergleichbares Modell einen anderen Betrag bezahlen.
Auch zwei Personen am gleichen Wohnort erhalten möglicherweise unterschiedliche Prämien, wenn sie verschiedene Franchisen oder Versicherungsmodelle wählen.
Darum ist eine allgemeine Aussage wie «Diese Krankenkasse kostet 250 Franken» ohne weitere Angaben nicht zuverlässig.
! Wichtig: Die Prämien der Grundversicherung werden vom Bundesamt für Gesundheit genehmigt. Sie müssen für die Berechnung nicht zuerst einem Versicherungsbroker Ihre persönlichen Kontaktdaten geben.
Wenn Sie Unterstützung bei der Auswahl wünschen, ist dafür unsere Kontaktanfrage vorgesehen.

## Grundversicherung oder Zusatzversicherung: Der Unterschied bei der Offerte
Bei der Grundversicherung können Sie sich bei einer Krankenkasse anmelden, die an Ihrem Wohnort die obligatorische Krankenpflegeversicherung anbietet.
Die Kasse muss Sie unabhängig von Ihrem Gesundheitszustand aufnehmen.
Für die Anmeldung müssen Sie nicht zuerst eine Offerte einholen.
Bei freiwilligen Zusatzversicherungen sieht die Situation anders aus.
Hier können Versicherer eigene Leistungen, Aufnahmebedingungen und Prämien festlegen.
Deshalb sollten Sie vor einer Entscheidung insbesondere prüfen:
### Welche Leistungen werden bezahlt?
Beispielsweise bestimmte ambulante Behandlungen, zusätzliche Spitalleistungen oder andere vereinbarte Leistungen.
### Welche Ausschlüsse bestehen?
Nicht jede Zusatzversicherung deckt jede Behandlung oder jeden bestehenden gesundheitlichen Bedarf.
### Wie hoch sind die Kosten?
Berücksichtigen Sie nicht nur die monatliche Prämie, sondern auch mögliche Selbstbehalte, Leistungsgrenzen und Bedingungen.
### Wie lange läuft der Vertrag?
Prüfen Sie die Vertragsdauer und die Möglichkeiten einer späteren Kündigung.
Eine Zusatzversicherung sollten Sie nicht allein aufgrund ihres Namens oder einer Werbeaussage auswählen.

## Schon versichert? Prüfen Sie diese drei Dinge
Wenn Sie bereits krankenversichert sind, müssen Sie nicht automatisch alles neu abschliessen.
### 1. Haben Sie die richtige Franchise?
Eine hohe Franchise kann Ihre monatlichen Kosten senken.
Wenn Sie jedoch unerwartet medizinische Leistungen benötigen, bezahlen Sie zunächst mehr selbst.
Eine tiefe Franchise kann bei höheren Gesundheitskosten sinnvoll sein.
### 2. Passt Ihr Versicherungsmodell?
Bei einem Hausarztmodell müssen Sie sich normalerweise zuerst an die vereinbarte Hausarztpraxis wenden.
Bei einem Telmed-Modell ist häufig eine telefonische oder digitale Erstberatung vorgesehen.
Wenn Sie diese Regeln nicht beachten, können je nach Vertrag Nachteile entstehen.
Prüfen Sie, ob das Modell zu Ihrer bevorzugten medizinischen Betreuung passt.
### 3. Haben Sie bereits passende Zusatzdeckungen?
Bevor Sie eine neue Zusatzversicherung beantragen, sollten Sie Ihre bestehenden Leistungen kontrollieren.
Möglicherweise sind bestimmte Leistungen bereits versichert.
Auch ein bestehender Versicherungsschutz, der bei einem Neuabschluss nicht mehr erhältlich wäre, kann wertvoll sein.
Möchten Sie Ihre Situation allgemein besprechen? Unsere Seite zur [Krankenkassenberatung](page:health) erklärt Franchisen, Modelle und Zusatzversicherungen im Detail.
> Meine aktuelle Krankenversicherung prüfen lassen

## Wie läuft Ihre Anfrage bei COLOS ab?
### Sie stellen eine Anfrage.
Sie wählen aus, ob Sie die Grundversicherung, eine Zusatzversicherung oder eine bereits erhaltene Offerte besprechen möchten.
### COLOS klärt Ihr Anliegen.
Ein Mitglied des Teams kann sich bei Ihnen melden und fragen, welche Informationen für Ihr Anliegen notwendig sind.
### Sie besprechen mögliche nächste Schritte.
Dazu kann gehören, eine vorhandene Offerte besser zu verstehen oder zu klären, welche Versicherungslösungen überhaupt infrage kommen.
Welche Versicherer und Produkte COLOS im Einzelfall berücksichtigen kann, sollte dabei transparent erklärt werden.
Eine konkrete Offerte ist abhängig von der Versicherungsart und den erforderlichen Angaben.
Sie entscheiden selbst, ob Sie weitere Schritte unternehmen möchten.

## Krankenkassenofferte für 2027: Denken Sie an die Fristen
Wenn Sie Ihre Grundversicherung auf den 1. Januar 2027 wechseln möchten, muss Ihre Kündigung **spätestens am 30. November 2026** bei der bisherigen Krankenkasse eintreffen.
Massgebend ist das Eingangsdatum beim Versicherer.
Melden Sie sich gleichzeitig bei der gewünschten neuen Krankenkasse an. Eine Schritt-für-Schritt-Anleitung finden Sie in unserem Ratgeber [Krankenkasse wechseln](page:switch-health).
Sie müssen nicht auf eine Beratung oder eine Offerte warten, um die notwendigen Schritte für einen Wechsel der Grundversicherung vorzubereiten.
Für Zusatzversicherungen gelten dagegen die jeweiligen vertraglichen Kündigungsfristen.
**Kündigen Sie eine bestehende Zusatzversicherung erst, wenn Sie die Folgen geprüft und die Aufnahmebestätigung für eine gewünschte neue Deckung schriftlich erhalten haben.**
Diese Information gilt für den bevorstehenden Wechsel zum 1. Januar 2027. Für spätere Versicherungsjahre sind die jeweils aktuellen Termine zu prüfen.
`),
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
      ['Krankenkasse wechseln 2027', 'page:switch-health'],
      ['Alle Versicherungsleistungen', 'page:services'],
      ['Kontakt zu COLOS', 'page:contact'],
      ['Über COLOS', 'page:about'],
      ['Rechtliche Informationen', 'page:legal'],
    ],
  },
}

export default body
