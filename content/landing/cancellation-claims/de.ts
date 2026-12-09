import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Kündigungen und Schadenfälle vorbereiten",
  intro: md("Klären Sie Empfänger, Fristen und Unterlagen für eine Kündigung oder Schadenmeldung."),
  sections: sections(`
## Anliegen und Empfänger bestimmen
Eine Kündigung regelt das Vertragsende. Mit einer Schadenmeldung melden Sie ein Ereignis, das einen Anspruch auslösen könnte. Beide Fragen können denselben Vertrag betreffen. Empfänger, Unterlagen und Fristen müssen Sie jedoch einzeln prüfen. Halten Sie Policennummer, relevante Daten und bisherige Antworten fest. Ist eine Frist nahe, wenden Sie sich direkt an die zuständige Stelle, ohne eine Antwort auf Ihre Beratungsanfrage abzuwarten.

| Situation | Zuerst zu prüfen | Aufbewahren |
| Kündigung der Grundversicherung | Zugang der Kündigung und Aufnahme beim neuen Versicherer | Kündigungskopie, Zustellnachweis und Aufnahmebestätigung |
| Wechsel einer Zusatz- oder Privatversicherung | Vertragsende, geltendes Recht und schriftliche Annahme | Bedingungen, Annahmebestätigung und Daten zum Deckungsbeginn |
| Schadenmeldung | Sicherheit, Meldefrist und Meldeweg des Versicherers | Ablauf, Fotos, Rechnungen und Fallnummer |
| Uneinigkeit über die Bearbeitung | Schriftliche Begründung, Rechtsweg und mögliche Frist | Entscheid, Schriftwechsel und genannte Vertragsklauseln |

## Kündigungsfrist und anschliessenden Schutz prüfen
Für die Grundversicherung gelten die Regeln des Krankenversicherungsgesetzes. Beim Wechsel auf den 1. Januar nach Mitteilung der neuen Prämien muss die Kündigung laut BAG spätestens am 30. November bei der bisherigen Kasse eintreffen. Klären Sie die Regeln für Ihren Fall, insbesondere wenn Sie einen unterjährigen Wechsel erwägen. Melden Sie sich gleichzeitig bei der neuen Kasse an und prüfen Sie, ob die Aufnahme Ihnen und der bisherigen Kasse bestätigt wurde. Einzelheiten finden Sie unter [Krankenkasse wechseln](page:switch-health). [BAG – Prämien, Kassenwechsel und Fristen](https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen)

Ermitteln Sie bei einer Zusatz- oder anderen Privatversicherung die anwendbaren Vorschriften, das Vertragsende und die angebotenen Kündigungsmöglichkeiten. Übernehmen Sie keine Frist aus einer anderen Police. Fragen Sie nach der richtigen Zustelladresse, der zulässigen Form und dem massgebenden Datum. Lassen Sie sich bei einem Wechsel die Annahme, allfällige Vorbehalte und den tatsächlichen Deckungsbeginn schriftlich bestätigen, bevor Sie den bisherigen Schutz aufgeben. Wenn unklar ist, welche Verträge ersetzt werden sollen, kann eine [Versicherungsanalyse](page:insurance-review) beim Vergleich der bestehenden Deckungen helfen. Möchten Sie die [Autoversicherung wechseln](page:switch-car), stimmen Sie den Beginn der neuen Haftpflichtdeckung und die erforderlichen Nachweise mit dem Versicherer ab. Prüfen Sie bei mehreren Policen derselben Gesellschaft, welche Vertragsnummern und versicherten Personen von Ihrer Kündigung erfasst sind.

Geben Sie in der Kündigung klar an, welche Police und welche versicherte Person betroffen sind und zu welchem Zeitpunkt der Vertrag enden soll. Bewahren Sie eine vollständige Kopie und den Nachweis über Versand oder Zustellung auf. Prüfen Sie den Zugang, wenn er für die Frist entscheidend ist, und verlangen Sie eine schriftliche Bestätigung des tatsächlichen Vertragsendes. Falls die Bestätigung ausbleibt, klären Sie den Stand der Anfrage beim Empfänger.

## Schaden sichern, melden und dokumentieren
Rufen Sie bei Gefahr die zuständigen Einsatzkräfte und treffen Sie zumutbare Sicherheitsmassnahmen. Melden Sie das Ereignis danach zeitnah über den vorgesehenen Kanal und bitten Sie um eine Fallnummer. Halten Sie Ort, Zeitpunkt und Ablauf fest. Sammeln Sie Fotos, Rechnungen und den relevanten Schriftwechsel. Fragen Sie vor nicht dringenden Reparaturen, ob der Versicherer einen Kostenvoranschlag, eine Besichtigung oder die Aufbewahrung beschädigter Gegenstände verlangt.

Beispiel Wasserschaden in einer Mietwohnung: Halten Sie Abstand, wenn Wasser elektrische Anlagen gefährdet. Lassen Sie die Wasserzufuhr unterbrechen, wenn dies gefahrlos möglich ist, und informieren Sie die Vermietung oder Verwaltung. Fotografieren Sie die betroffenen Bereiche und Gegenstände und notieren Sie Ihre Anrufe. Klären Sie, wer für Schäden am Gebäude, am Hausrat und für eine mögliche Haftpflichtfrage zuständig ist. Bewahren Sie die Rechnung für den Notdienst auf und führen Sie Sofortkosten getrennt von den noch zu beziffernden Reparaturen. Welche Kosten gedeckt sind, hängt von den Umständen und der jeweiligen Police ab.

## Eine Entscheidung nachvollziehen und überprüfen lassen
Bitten Sie bei einer unklaren Kürzung oder Ablehnung um eine schriftliche Begründung. Lesen Sie die genannten Bedingungen nach und prüfen Sie, welche Unterlagen fehlen. Klären Sie die zuständige Stelle und die Fristen für eine Beanstandung. Bei privatrechtlichen Versicherungsstreitigkeiten verweist die FINMA auf zuständige Ombudsstellen. In der obligatorischen Krankenversicherung gilt ein anderes Verfahren. Gehen Sie davon aus, dass Sie eine laufende Frist weiterhin beachten müssen, solange Ihnen die zuständige Stelle nichts anderes bestätigt. COLOS kann helfen, die Unterlagen im vereinbarten Rahmen zu ordnen und Fragen vorzubereiten. Der Versicherer prüft Deckung, Leistungsgrenzen und Selbstbehalt. [FINMA – Versicherungsprobleme und Ombudsstellen](https://www.finma.ch/de/finma-public/fragen-und-probleme/zu-einer-versicherung/)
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
### Geht über das Formular eine Kündigung oder Schadenmeldung ein?
Das Formular eröffnet eine Beratungsanfrage. Senden Sie Kündigungen und Schadenmeldungen direkt an die zuständige Stelle und bewahren Sie den Zustellnachweis auf.

### Kann ich jederzeit kündigen?
Zuerst sind das anwendbare Recht, die Vertragsdauer und der Kündigungsgrund zu klären. Prüfen Sie den für Ihren Fall geltenden Termin und die Frist.

### Kann ich die alte Zusatzversicherung sofort aufgeben?
Warten Sie auf die schriftliche Annahme der neuen Versicherung. Prüfen Sie Vorbehalte und vergleichen Sie den Deckungsbeginn mit dem Ende der bisherigen Versicherung.

### Darf ich einen Schaden vor der Freigabe reparieren lassen?
Treffen Sie nötige Sicherheitsmassnahmen und begrenzen Sie weitere Schäden. Holen Sie bei nicht dringenden Arbeiten die Anweisungen des Versicherers ein und bewahren Sie Offerten auf.

### Wer entscheidet über die Vergütung?
Der Versicherer prüft das Ereignis und die Bedingungen. COLOS kann Sie bei der Vorbereitung unterstützen. Weder Meldung noch Beratung garantieren eine Auszahlung.

### Gehören sensible Unterlagen in das Kontaktformular?
Nennen Sie nur das Anliegen und die Frist. Fragen Sie beim Empfänger nach einem geeigneten Weg für medizinische, finanzielle oder andere vertrauliche Dokumente.
`),
  },
  closing: section("## Beratung zum Vorgehen anfragen\nNennen Sie Ihr Anliegen und einen allfälligen nahen Termin. Senden Sie keine Akten oder sensiblen Unterlagen."),
  more: {
    h2: "Weitere Informationen",
    links: [["Krankenkasse wechseln", 'page:switch-health']],
  },
}

export default body
