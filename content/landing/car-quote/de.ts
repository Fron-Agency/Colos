import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (de-CH) of FR-04 « devis assurance auto ». Not published until reviewed.
// Quote-request intent; the general page stays /de/autoversicherung (DE-02 overlay).
const body: LandingBody = {
  h1: 'Autoversicherung Offerte in der Schweiz: Welche Deckung wählen?',
  intro: md(`
Sie haben gerade ein Auto gekauft? Ihre Versicherungsprämie ist gestiegen? Oder Sie möchten prüfen, ob Ihre aktuelle Autoversicherung noch zu Ihren Bedürfnissen passt?
Bevor Sie eine Offerte für eine Autoversicherung anfragen, sollten Sie wissen, was Sie schützen möchten. In der Schweiz können Leistungen, Selbstbehalte und Versicherungsbedingungen von Vertrag zu Vertrag variieren. Eine tiefere Prämie bedeutet deshalb nicht unbedingt, dass Sie besser versichert sind.
Bei COLOS SA können Sie Ihre Anfrage übermitteln, damit Ihre Situation geprüft und mögliche passende Versicherungslösungen besprochen werden können.
Ob Sie eine Motorfahrzeug-Haftpflicht, eine Teilkasko oder eine Vollkasko suchen: Erklären Sie uns zuerst Ihr Anliegen.
> Meine Autoversicherungsofferte anfragen
~ Ihre Anfrage wird an COLOS übermittelt. Sie erzeugt nicht automatisch einen Tarif und ist kein Versicherungsabschluss.
`),
  sections: sections(`
## In welcher Situation suchen Sie eine Autoversicherung?
### Ich habe gerade ein neues Auto gekauft
Sie möchten ein neues oder gebrauchtes Fahrzeug versichern, bevor Sie es in Verkehr setzen.
Die passende Deckung hängt insbesondere vom Wert des Autos, seiner Finanzierung und der geplanten Nutzung ab.
Die Motorfahrzeug-Haftpflichtversicherung ist für die Zulassung des Fahrzeugs in der Schweiz erforderlich. Kaskodeckungen können danach je nach Situation geprüft werden.
> Offerte für mein neues Auto anfragen
### Ich finde meine aktuelle Prämie zu hoch
Sie haben Ihre neue Rechnung erhalten und möchten wissen, ob Ihre Versicherung noch passt.
Es kann sinnvoll sein, Leistungen, Selbstbehalte, Zusatzleistungen und Kündigungsbedingungen zu vergleichen.
Eine tiefere Prämie sollte immer zusammen mit dem entsprechenden Schutzumfang betrachtet werden.
### Ich möchte die Autoversicherung wechseln
Sie haben bereits eine Police, ziehen aber einen anderen Versicherer oder eine andere Deckung in Betracht.
Prüfen Sie vor jedem Entscheid die Vertragsdauer, die Kündigungsfristen und allfällige besondere Kündigungsrechte.
Kündigen Sie Ihre aktuelle Deckung nicht, bevor geklärt ist, dass Ihre obligatorische Versicherung lückenlos weiterbesteht. Mehr dazu auf unserer Seite [Autoversicherung wechseln](page:switch-car).
### Ich weiss nicht, welche Kasko ich wählen soll
Sie zögern zwischen Teilkasko und Vollkasko.
Der aktuelle Fahrzeugwert, das Kollisionsrisiko, Ihr Budget und Ihre Möglichkeit, eine grössere Reparatur selbst zu bezahlen, sind wichtige Faktoren.
### Ich möchte eine bereits erhaltene Offerte prüfen lassen
Sie haben eine Offerte für eine Autoversicherung erhalten und möchten die Leistungen besser verstehen.
Sie können COLOS kontaktieren und fragen, welche Angaben für die Prüfung Ihres Angebots nötig wären.
> Meine Situation prüfen lassen
`),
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
  after: sections(`
## Haftpflicht, Teilkasko oder Vollkasko: Was ist der Unterschied?
Nicht jede Autoversicherung deckt dieselben Schäden. Bevor Sie eine Offerte anfragen, lohnt es sich, die wichtigsten Deckungen in der Schweiz zu unterscheiden.
| Deckung | Hauptaufgabe |
| Motorfahrzeug-Haftpflicht | Deckt bestimmte Schäden, die Sie mit Ihrem Fahrzeug Dritten zufügen; obligatorisch für die Zulassung |
| Teilkasko | Schützt das Fahrzeug vor bestimmten versicherten äusseren Ereignissen; Leistungen und Ausschlüsse variieren |
| Vollkasko | Ergänzt insbesondere den Schutz bei bestimmten Kollisionen des versicherten Fahrzeugs; je nach Fahrzeugwert und Vertrag zu prüfen |
### Motorfahrzeug-Haftpflicht
Die Motorfahrzeug-Haftpflichtversicherung deckt im Rahmen der geltenden gesetzlichen und vertraglichen Grenzen Personen- und Sachschäden, die durch die Verwendung Ihres Fahrzeugs Dritten entstehen.
Sie ist die obligatorische Deckung für die Zulassung eines Motorfahrzeugs in der Schweiz.
Schäden an Ihrem eigenen Auto bei einem selbst verschuldeten Unfall übernimmt sie hingegen in der Regel nicht.
### Teilkasko
Die Teilkasko schützt Ihr Fahrzeug vor bestimmten Schäden, die nicht auf eine durch Ihre Fahrweise verursachte Kollision zurückgehen.
Je nach Versicherungsbedingungen kann sie Ereignisse wie diese einschliessen:
- Diebstahl des Fahrzeugs
- Bestimmte Schäden durch Hagel oder andere Naturereignisse
- Glasbruch
- Feuer
- Bestimmte Schäden durch Tiere
- Weitere in der Police ausdrücklich genannte Ereignisse
Nicht jede Teilkasko enthält dieselben Leistungen. Entschädigungslimiten, Selbstbehalte und Ausschlüsse sollten geprüft werden.
### Vollkasko
Die Vollkasko umfasst in der Regel die Teilkaskoleistungen und zusätzlichen Schutz für bestimmte Kollisionsschäden an Ihrem eigenen Fahrzeug.
Sie kann besonders für ein neues, neueres, wertvolles oder geleastes Auto interessant sein.
Sie ist jedoch nicht in jeder Situation notwendig. Der Entscheid hängt insbesondere vom Fahrzeug, den Versicherungskosten und dem finanziellen Risiko ab, das Sie selbst tragen möchten.
> Die passende Deckung für mein Auto besprechen

## Was kostet eine Autoversicherung in der Schweiz?
Es gibt keine einheitliche Jahresprämie für alle Lenkerinnen und Lenker. Der Preis hängt von mehreren Faktoren ab.
### Das Fahrzeug
Marke, Modell, Motorisierung, Leistung, Alter und Wert des Fahrzeugs können die Prämie beeinflussen.
Zwei Autos mit ähnlichem Preis haben nicht unbedingt dasselbe Risikoprofil.
### Die lenkende Person
Berücksichtigt werden können insbesondere Fahrerfahrung und Schadenhistorie, je nach Versicherer und Produkt.
### Der Wohnort
Der Wohnort kann die Risikobeurteilung und damit den offerierten Betrag beeinflussen.
Eine Offerte für eine andere Postleitzahl entspricht nicht unbedingt Ihrer Situation.
### Die Nutzung des Fahrzeugs
Die geplante jährliche Fahrleistung, private oder geschäftliche Nutzung und bestimmte Parkbedingungen können relevant sein.
### Die gewählten Deckungen
Eine reine Haftpflichtdeckung ist nicht mit einer Versicherung mit mehreren Kaskodeckungen vergleichbar.
Zusätzliche Leistungen können die Prämie ebenfalls erhöhen.
### Der Selbstbehalt
Ein höherer Selbstbehalt kann die Prämie manchmal senken. Im Gegenzug tragen Sie bei einem versicherten Schaden einen grösseren Teil der Kosten selbst.
Die richtige Offerte ist diejenige, mit der Sie Preis, Schutz und mögliche eigene Kosten gleichzeitig verstehen.
> Offerte für meine Situation anfragen

## Was sollten Sie bei zwei Autoversicherungsofferten vergleichen?
Sie haben zwei Angebote mit unterschiedlichen Prämien erhalten? Prüfen Sie vor dem Entscheid die folgenden Punkte.
### 1. Die tatsächlich enthaltenen Leistungen
Prüfen Sie, ob jedes Angebot dieselben Deckungen umfasst: Haftpflicht, Teilkasko, Vollkasko und allfällige Zusatzdeckungen.
Zwei Verträge mit ähnlichem Namen können unterschiedliche Leistungen vorsehen.
### 2. Der Selbstbehalt
Ein günstigeres Angebot kann einen höheren Selbstbehalt vorsehen.
Vergleichen Sie die jährliche Prämie und Ihre mögliche Beteiligung im Schadenfall.
### 3. Die Ausschlüsse
Bestimmte Situationen können von der Deckung ausgeschlossen sein oder besonderen Bedingungen unterliegen.
Die Ausschlüsse sind ebenso wichtig wie die Liste der Leistungen.
### 4. Die Entschädigung bei Totalschaden
Fragen Sie, wie der Wert Ihres Autos bei einem versicherten Totalschaden bestimmt wird.
Der aktuelle Fahrzeugwert und die Entschädigungsregeln beeinflussen den Betrag, der ausbezahlt werden könnte.
### 5. Die Zusatzleistungen
Pannenhilfe, Parkschäden, Bonusschutz oder Schutz bei Grobfahrlässigkeit: Prüfen Sie ihren Nutzen und die Bedingungen.
Bestimmte Leistungen können bereits in einem anderen Vertrag oder einer bestehenden Mitgliedschaft enthalten sein.
### 6. Die Vertragsbedingungen
Kontrollieren Sie Vertragsdauer, Verlängerungen, Kündigungsfristen und Anpassungsmöglichkeiten.
Diese Bedingungen sollten Sie vor der Unterschrift verstehen.
> Unterschiede zwischen zwei Offerten prüfen lassen

## Autoversicherung für ein Leasingauto
Wenn Ihr Fahrzeug geleast ist, müssen die Anforderungen Ihres Finanzierungsvertrags berücksichtigt werden.
Viele Leasingverträge verlangen eine Vollkaskodeckung. Diese Pflicht ergibt sich aus den Vertragsbedingungen des Leasings und nicht aus einer allgemeinen gesetzlichen Pflicht, für jedes Auto eine Vollkasko abzuschliessen.
Prüfen Sie vor der Offertanfrage:
- Die vom Leasingvertrag verlangten Deckungen
- Den zulässigen oder empfohlenen Selbstbehalt
- Die Bedingungen bei Totalschaden
- Allfällige nötige Zusatzdeckungen
- Die erwartete Dauer der Deckung
Sie können in Ihrer Anfrage angeben, dass das Fahrzeug geleast ist, damit dieser Punkt bei der Kontaktaufnahme berücksichtigt wird.
> Offerte für ein Leasingauto anfragen

## Kann man die Prämie der Autoversicherung senken?
Eine hohe Prämie verdient manchmal eine neue Prüfung. Eine Preissenkung sollte aber nicht dazu führen, dass Sie einen wichtigen Schutz streichen, ohne die Folgen zu verstehen.
### Die Kasko neu prüfen
Der Wert eines Fahrzeugs verändert sich mit der Zeit. Eine Deckung, die für ein Neuwagen passte, entspricht einige Jahre später vielleicht nicht mehr denselben Bedürfnissen.
### Zusatzoptionen kontrollieren
Bestimmte Leistungen sind für eine Person nützlich, für eine andere weniger relevant. Prüfen Sie, was nötig ist und was allenfalls doppelt mit anderen Verträgen versichert ist.
### Den Selbstbehalt anpassen
Ein höherer Selbstbehalt kann sich auf die Prämie auswirken. Stellen Sie aber sicher, dass Sie diesen Betrag im Schadenfall tragen können.
### Gleichwertige Offerten vergleichen
Ein seriöser Vergleich betrifft vergleichbare Deckungen. Eine günstigere Versicherung mit weniger Leistungen ist nicht automatisch die bessere Lösung.
### Ihren aktuellen Vertrag prüfen
Ein Versichererwechsel ist nicht immer nötig. Bestimmte Anpassungen der Deckung können allenfalls mit Ihrer aktuellen Gesellschaft besprochen werden.
> Meine aktuelle Prämie prüfen lassen

## Wie läuft Ihre Anfrage bei COLOS ab?
### Schritt 1 — Beschreiben Sie Ihr Fahrzeug und Ihr Anliegen
Geben Sie im Formular an, ob Sie eine neue Versicherung suchen, den Vertrag wechseln oder eine Offerte prüfen lassen möchten.
Einige Angaben genügen für eine erste Kontaktaufnahme.
### Schritt 2 — COLOS nimmt Ihre Anfrage zur Kenntnis
Das Team kann Sie kontaktieren, um Fahrzeugmerkmale, gewünschte Leistungen und die für das weitere Vorgehen nötigen Informationen zu klären.
Wenn Sie bereits eine Police haben, können Sie fragen, wie Sie diese auf geeignetem Weg zur Prüfung übermitteln können.
### Schritt 3 — Prüfen Sie die vorgeschlagenen Möglichkeiten
Je nach Situation und verfügbaren Produkten kann ein Gespräch helfen, die möglichen Optionen besser zu verstehen.
Prüfen Sie immer Leistungen, Ausschlüsse, Selbstbehalte und Bedingungen der definitiven Offerte.
### Schritt 4 — Sie treffen Ihren Entscheid
Das Absenden des Formulars verpflichtet Sie nicht zu einem Vertragsabschluss. Ein allfälliger Abschluss erfordert separate Schritte und Dokumente.
> Meine Autoversicherungsanfrage starten

## Warum eine Autoversicherungsofferte über COLOS anfragen?
Eine Offerte anzufragen bedeutet nicht nur, den tiefsten Betrag zu suchen.
Vor einem Entscheid kann es sinnvoll sein, die Risiken zu klären, die Sie beschäftigen, und die Deckung, die Sie wirklich brauchen.
COLOS SA nimmt Ihre Anfrage entgegen und kann mit Ihnen die zu prüfenden Versicherungsmöglichkeiten besprechen.
Sie müssen vor der ersten Kontaktaufnahme nicht alle Fachbegriffe kennen. Sie können auch Ihre aktuelle Versicherung prüfen lassen, statt sofort zu wechseln.
Der Umfang der geprüften Angebote, allfällige Beratungskosten und die anwendbare Vergütung sollten vor jeder Verpflichtung geklärt werden.
> COLOS zu meiner Autoversicherung kontaktieren
`),
  faq: {
    h2: 'Häufige Fragen zur Autoversicherungsofferte in der Schweiz',
    items: faq(`
### Wie erhalte ich eine Autoversicherungsofferte in der Schweiz?
Für eine persönliche Offerte sind in der Regel Angaben zum Fahrzeug, zu seiner Nutzung, zur lenkenden Person und zur gewünschten Deckung nötig.
Sie können mit einer Anfrage an COLOS beginnen. Das Team kann Ihnen die nächsten Schritte und die nötigen Angaben nennen.
### Ist die Offertanfrage kostenlos?
Mit dem Formular senden Sie eine Kontaktanfrage ohne automatischen Abschluss.
Allfällige Kosten einer Beratung oder die Vergütungsmodalitäten sollten vor jeder Verpflichtung geklärt werden.
### Erhalte ich sofort einen Preis?
Nein. Das COLOS-Formular berechnet nicht automatisch eine Prämie.
Eine allfällige persönliche Offerte erfordert zusätzliche Angaben und hängt von den verfügbaren Produkten und Annahmebedingungen ab.
### Welche Autoversicherung ist in der Schweiz obligatorisch?
Die Motorfahrzeug-Haftpflichtversicherung ist für die Zulassung eines Motorfahrzeugs erforderlich.
Kaskoversicherungen sind zusätzliche Deckungen, die jedoch von bestimmten Verträgen verlangt werden können, insbesondere beim Leasing.
### Was ist der Unterschied zwischen Teilkasko und Vollkasko?
Die Teilkasko deckt je nach Vertrag bestimmte versicherte Ereignisse wie Diebstahl oder Hagel.
Die Vollkasko ergänzt dies in der Regel um eine Deckung für bestimmte Kollisionen des versicherten Fahrzeugs. Die genauen Leistungen sind in den Policenbedingungen zu prüfen.
### Kann man ein Auto nur mit der Haftpflicht versichern?
Ja, grundsätzlich, wenn keine vertragliche Pflicht zu einer Zusatzdeckung besteht.
Diese Lösung deckt Schäden an Ihrem eigenen Fahrzeug jedoch nicht automatisch.
### Ist eine Vollkasko für einen Occasionswagen nötig?
Nicht unbedingt.
Das hängt vom Fahrzeugwert, vom Preis der Deckung, Ihrer finanziellen Möglichkeit, einen Schaden selbst zu tragen, und allfälligen vertraglichen Pflichten ab.
### Ist eine günstigere Autoversicherung zwingend besser?
Nein. Vergleichen Sie auch Selbstbehalte, Leistungslimiten, Ausschlüsse und Vertragsbedingungen.
### Kann ich die Autoversicherung jederzeit wechseln?
Nicht grundsätzlich.
Ob Sie kündigen können, hängt insbesondere von Ihrem Vertrag, seinem Ablauf und allfälligen besonderen Kündigungsrechten ab. Prüfen Sie die Bedingungen vor jedem Schritt.
### Muss ich bereits ein Auto besitzen, um eine Offerte anzufragen?
Nein. Sie können eine Anfrage für ein Fahrzeug vorbereiten, das Sie kaufen möchten.
Eine definitive Offerte kann genaue Angaben zum betreffenden Fahrzeug erfordern.
### Kann ich eine Offerte für ein Leasingauto anfragen?
Ja. Geben Sie einfach an, dass Ihr Fahrzeug geleast ist.
Die vom Leasingvertrag verlangten Deckungen müssen berücksichtigt werden.
### Welche Unterlagen sollte ich bereithalten?
Je nach Anfrage können Angaben aus dem Fahrzeugausweis, Ihre aktuelle Police oder eine bestehende Offerte nützlich sein.
Sie müssen nicht alle diese Unterlagen mit dem ersten Formular übermitteln.
### Kann ich eine Offerte anfragen, wenn ich bereits versichert bin?
Ja. Sie können Ihre aktuelle Deckung und Möglichkeiten zur Anpassung oder zum Wechsel besprechen.
### Verpflichtet mich das Formular zu einem Versicherungswechsel?
Nein. Ihre Anfrage kündigt Ihren aktuellen Vertrag nicht und schliesst keine neue Versicherung ab.
### Vergleicht COLOS alle Versicherungsgesellschaften in der Schweiz?
Sie sollten nicht davon ausgehen, dass ein Vermittler automatisch über Angebote aller Gesellschaften verfügt.
Der Umfang der geprüften Produkte und Versicherer kann bei Ihrer Anfrage mit COLOS geklärt werden.
`),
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
