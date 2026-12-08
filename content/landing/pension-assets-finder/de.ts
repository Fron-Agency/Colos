import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "LPP Finder: vergessenes BVG-Guthaben suchen",
  intro: md("Klären Sie, welche Einrichtung ein früheres Vorsorgeguthaben halten könnte, und finden Sie das offizielle Verfahren."),
  sections: sections(`
## Wann sich die Suche nach einem BVG-Guthaben lohnt
Vielleicht haben Sie in der Schweiz mehrmals die Stelle gewechselt, danach eine Erwerbspause gemacht oder sind ins Ausland gezogen. Ein Austritt bei einem früheren Arbeitgeber kann einen Transfer zwischen Vorsorgeeinrichtungen ausgelöst haben. Wenn Sie die Bestätigung dazu nicht mehr finden, fehlt Ihnen möglicherweise nur die Information über den Empfänger. Die Suche soll klären, welche Vorsorge- oder Freizügigkeitseinrichtung Sie kontaktieren können. Ob ein Anspruch besteht und wie hoch er ist, muss diese Einrichtung anhand ihrer Unterlagen prüfen.

| Ausgangslage | Erster Schritt | Was den nächsten Schritt erleichtert |
| Die Einrichtung ist bekannt | Direkt auf dem offiziellen Weg nachfragen | Austrittsdatum, Vorsorgeausweis und frühere Transferbestätigung bereithalten |
| Die Einrichtung ist unbekannt | Anfrage an die Zentralstelle 2. Säule vorbereiten | Frühere Arbeitgeber, Arbeitszeiträume und abweichende Namen prüfen |
| Die Antwort nennt mögliche Einrichtungen | Jede genannte Stelle separat kontaktieren | Identität nach ihren Vorgaben bestätigen und nach Status sowie Belegen fragen |
| Die erste Suche ergibt keinen Hinweis | Angaben und ältere Unterlagen erneut prüfen | Frühere Personalstellen oder die Zentralstelle zu weiteren Abklärungen befragen |

## Unterlagen der früheren Stellen zusammentragen
Beginnen Sie mit den Vorsorgeausweisen, Lohnabrechnungen und Austrittsunterlagen, die Sie bereits haben. Erstellen Sie eine Liste mit dem Arbeitgebernamen, dem Arbeitsort und den ungefähren Beschäftigungszeiten. Ergänzen Sie den Namen einer Pensionskasse oder Freizügigkeitseinrichtung, wenn er auf einem Dokument steht. Bei verschiedenen Arbeitsstellen können mehrere Einrichtungen beteiligt gewesen sein. Trennen Sie deshalb bestätigte Angaben von Vermutungen. Ein Arbeitgebername oder ein Lohnabzug zeigt für sich allein weder, wo das Geld heute liegt, noch ob noch ein Anspruch besteht. Hintergründe zu den Ansprüchen aus einer Anstellung finden Sie unter [berufliche Vorsorge](page:employer-pension).

Prüfen Sie besonders, ob Sie bereits einen Einzahlungsschein, eine Überweisungsbestätigung oder einen späteren Vorsorgeausweis besitzen. Falls Sie daraus eine zuständige Stelle erkennen, fragen Sie dort direkt nach der damaligen Überweisung und dem heutigen Status. Verwenden Sie die offiziellen Kontaktdaten der Einrichtung, auch wenn Sie eine alte Kontaktperson kennen. Ist auf einem Beleg lediglich die frühere Einrichtung genannt, bitten Sie sie um Namen und Angaben des Empfängers, falls sie das Guthaben überwiesen hat.

## Das offizielle Gesuch selbst einreichen
Wenn die Einrichtung unbekannt ist, verwenden Sie das [Online-Formular der Zentralstelle 2. Säule](https://sfbvg.ch/aufgaben/suche-nach-guthaben/online-formular) beim Sicherheitsfonds BVG. Das Gesuch ist kostenlos. Füllen Sie es gemäss den aktuellen Anweisungen aus, drucken Sie es aus und unterschreiben Sie es. Das Ausfüllen im Browser übermittelt das Formular nicht automatisch. Senden Sie das ausgedruckte und unterschriebene Gesuch über den von der Zentralstelle angegebenen E-Mail- oder Postweg. Bei einer Anfrage für eine Drittperson gelten besondere Vorgaben, etwa für den Nachweis einer Vollmacht. Reichen Sie keine Originalbelege ein und kontrollieren Sie, welche Kopien im konkreten Fall verlangt werden. [Sicherheitsfonds BVG – Ablauf und Antwort](https://sfbvg.ch/aufgaben/suche-vorgehen)

Die Zentralstelle führt die Suche durch und antwortet nach ihren Anweisungen auf dem Postweg. Achten Sie deshalb darauf, dass die angegebene Postadresse stimmt. Übermitteln Sie Ihre AHV-Nummer, Ausweiskopien, Vorsorgeunterlagen oder andere vertrauliche Angaben nur an die zuständige Stelle entsprechend deren Vorgaben. Für eine erste Frage an COLOS genügt etwa die Information, dass Sie nach mehreren Stellenwechseln eine frühere Vorsorgeeinrichtung nicht mehr kennen. Eine Beratungsanfrage eröffnet keine amtliche Suche und gibt COLOS keinen Zugriff auf Ihr Vorsorgekonto.

## Nach einem Suchergebnis gezielt weiterfragen
Die Zentralstelle kann mögliche Einrichtungen nennen. Die Rückmeldung enthält keine verbindliche Zusage über ein Guthaben, eine Auszahlung oder einen frei verfügbaren Betrag. Kontaktieren Sie jede genannte Einrichtung über ihren offiziellen Kanal. Fragen Sie, welche Identitätsnachweise sie benötigt, ob sie eine frühere Übertragung bestätigen kann und wie Sie eine schriftliche Auskunft über einen allfälligen Anspruch erhalten. Bewahren Sie die Antwort der Zentralstelle und die Referenzen der späteren Gespräche zusammen auf. Senden Sie auf eine unerwartete Aufforderung hin keine Bankzugangsdaten und bezahlen Sie keine Gebühr im Vertrauen auf einen unbestätigten Betrag.

Ist ein Guthaben bestätigt, klären Sie anhand Ihrer heutigen Situation, ob ein Übertrag, weiterer Verbleib oder eine andere gesetzlich zulässige Massnahme infrage kommt. Dafür gelten die Regeln zur [Freizügigkeit](page:vested-benefits) auch dann, wenn Ihnen die Einrichtung früher nicht bekannt war. Informieren Sie sich zur [Pensionierungsplanung](page:retirement-planning), wenn das bestätigte Guthaben in Ihr Ruhestandsbudget einfliessen soll. COLOS kann Ihnen dabei helfen, die nächsten Fragen zu ordnen. Entscheidungen über Ansprüche und die Abwicklung eines Transfers bleiben bei den zuständigen Einrichtungen.
`),
  form: {
    id: 'pension-assets-finder-advice',
    heading: "Eine Frage zum Vorgehen stellen",
    intro: [],
    title: "Eine Frage zum Vorgehen stellen",
    description: "Beschreiben Sie Ihre allgemeine Frage. Senden Sie keine AHV-Nummer oder Ausweiskopie.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage dient einer Beratung.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Kann ich selbst und kostenlos suchen?
Ja. Die Zentralstelle 2. Säule nimmt das amtliche Gesuch kostenlos entgegen. Sie benötigen dafür keinen Vermittler.

### Wird ein ausgefülltes Online-Formular automatisch gesendet?
Nein. Drucken Sie das fertig ausgefüllte Formular aus, unterschreiben Sie es und senden Sie es nach den aktuellen Anweisungen per E-Mail oder Post ein.

### Was tue ich, wenn ich die Einrichtung bereits kenne?
Wenden Sie sich direkt an deren offizielle Kontaktstelle. Bitten Sie um eine schriftliche Bestätigung, ob die Einrichtung das Guthaben noch führt oder es übertragen hat.

### Wie erfahre ich einen Betrag?
Vereinbaren Sie die Identitätsprüfung direkt mit der möglichen Vorsorge- oder Freizügigkeitseinrichtung. Sie kann einen Anspruch und dessen Höhe klären. Die Zentralstelle nennt mögliche Einrichtungen.

### Ist ein gefundenes Guthaben sofort auszahlbar?
Die Suche ändert die Regeln zum Übertrag und Bezug nicht. Fragen Sie die Einrichtung nach den zulässigen Schritten für Ihre konkrete Situation.

### Welche Angaben gehören in ein COLOS-Kontaktformular?
Beschreiben Sie die allgemeine Frage oder den Schritt, bei dem Sie Hilfe benötigen. Senden Sie keine AHV-Nummer, Ausweiskopie, Bankdaten oder Vorsorgebelege.
`),
  },
  closing: section("## Eine Frage zum Vorgehen stellen\nBeschreiben Sie Ihre allgemeine Frage. Senden Sie keine AHV-Nummer oder Ausweiskopie."),
  more: {
    h2: "Weitere Informationen",
    links: [["Freizügigkeitsguthaben übertragen", 'page:vested-benefits']],
  },
}

export default body
