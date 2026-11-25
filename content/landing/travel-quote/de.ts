import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (de-CH) of FR-05 « devis assurance voyage ». Not published until reviewed.
const body: LandingBody = {
  h1: 'Reiseversicherung Offerte: Finden Sie den passenden Schutz für Ihre Reise',
  intro: md(`
Ihre Reise ist gebucht. Die Tickets sind gekauft. Sie haben Ihr Hotel ausgewählt.
Aber was, wenn Sie in letzter Minute absagen müssen? Wenn Sie im Ausland krank werden? Oder wenn ein unvorhergesehenes Ereignis Sie zwingt, früher nach Hause zurückzukehren?
Eine Reiseversicherung kann bestimmte Kosten übernehmen, wenn das Ereignis durch Ihren Vertrag gedeckt ist.
Sie planen eine Reise ab der Schweiz? **Fragen Sie eine Reiseversicherungsofferte an, die zu Ihrem Reiseziel, Ihrem Aufenthalt und den gewünschten Leistungen passt.**
COLOS SA kann Sie bei der Prüfung der verfügbaren Lösungen begleiten.
> Meine Reiseofferte anfragen
~ Eine Kontaktanfrage ohne Abschlussverpflichtung. Es wird kein automatischer Tarif erstellt.
`),
  sections: sections(`
## Welche Reise planen Sie?
### Ein Wochenende oder Ferien im Ausland
Sie möchten vor allem Ihre Buchungen schützen und bei unvorhergesehenen Ereignissen auf Assistance zählen können.
### Eine teure Reise, mehrere Monate im Voraus gebucht
Sie haben ein grosses Budget für Flüge, Unterkünfte oder Aktivitäten eingesetzt. Die Deckung der Annullierungskosten verdient besondere Aufmerksamkeit.
### Mehrere Reisen pro Jahr
Sie verreisen regelmässig in die Ferien oder auf Geschäftsreisen. Eine Jahresversicherung kann interessant sein, sofern Sie ihre Grenzen prüfen.
### Eine Familienreise
Sie möchten wissen, ob alle Reisenden gedeckt sind, auch die Kinder, und welche Bedingungen gelten.
### Ein Aufenthalt ausserhalb Europas
Sie möchten Arztkosten, Assistance und Rücktransport prüfen, insbesondere in Ländern, in denen medizinische Behandlungen sehr teuer sein können.
Was auch immer Ihre Situation ist: Senden Sie uns zuerst Ihre Anfrage.
`),
  form: {
    id: 'reiseversicherung-offerte-anfrage',
    heading: 'Fragen Sie Ihre Reiseversicherungsofferte an',
    intro: [],
    title: 'Ihre nächste Reise verdient einen passenden Schutz',
    description: 'Teilen Sie uns mit, was Sie versichern möchten. COLOS kann Sie kontaktieren, um Ihren Bedarf zu klären.',
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: 'Offertanfrage senden',
    disclaimer: [
      'Dieses Formular übermittelt Ihre Anfrage an COLOS. Es bestätigt keine Deckung und stellt kein sofortiges Versicherungsangebot dar.',
      'In Ihrer Nachricht können Sie Reiseziel, geplante Daten oder gewünschte Leistungen angeben.',
    ],
  },
  after: sections(`
## Annullierung, Assistance, Rücktransport: Welchen Schutz wählen?
Diese Leistungen erfüllen nicht dieselbe Aufgabe.
| Leistung | Wofür ist sie da? |
| Annullierung | Schützt bestimmte nicht rückerstattbare Kosten, wenn Sie aus einem versicherten Grund nicht abreisen können |
| Reiseabbruch | Kann bestimmte finanzielle Folgen einer vorzeitigen Rückkehr decken |
| Assistance | Sieht Hilfe und bestimmte Leistungen in Notfällen während der Reise vor |
| Arztkosten im Ausland | Kann den bestehenden Versicherungsschutz je nach Police ergänzen |
| Rücktransport | Kann eine medizinisch notwendige Rückkehr organisieren und finanzieren |
| Reisegepäck | Kann je nach Leistungen bestimmte Diebstähle, Verluste oder Schäden decken |
### Die Annullierungskostenversicherung
Stellen Sie sich vor, Sie müssen wegen einer plötzlichen Krankheit auf bereits bezahlte Ferien verzichten.
Ist der Grund gedeckt, kann die Annullierungskostenversicherung für die Kosten aufkommen, die Sie selbst tragen müssten.
Ein blosser Meinungswechsel ist hingegen in der Regel kein versicherter Grund.
### Assistance während des Aufenthalts
Sie sind im Ausland und ein unvorhergesehenes Ereignis stört Ihre Reise.
Je nach Vertrag kann die Assistance insbesondere helfen, eine vorzeitige Rückkehr oder bestimmte Notfallschritte zu organisieren.
### Reisegepäck
Eine Reiseversicherung deckt nicht automatisch jedes verlorene oder beschädigte Gepäck.
Diese Leistung kann freiwillig sein und für bestimmte Gegenstände Limiten unterliegen.
**Unser Tipp:** Prüfen Sie zuerst, was bereits versichert ist, und wählen Sie dann die Leistungen, die zu Ihrer Reise passen.
> Benötigte Leistungen prüfen

## Einzelreise oder Jahresversicherung: Wie wählen?
Sie verreisen dieses Jahr nur einmal?
Eine Versicherung für eine bestimmte Reise kann genügen, wenn ihre Bedingungen zu Ihren Bedürfnissen passen.
Sie reisen häufig?
Eine Jahresversicherung kann die Absicherung mehrerer Reisen vereinfachen.
Prüfen Sie vor der Wahl aber drei Details:
### Die maximale Dauer jeder Reise
Eine Jahrespolice kann die Anzahl gedeckter Tage pro Reise begrenzen.
### Der Geltungsbereich
Ein in Europa gültiger Schutz ist nicht unbedingt für einen Aufenthalt in den USA oder in Asien geeignet.
### Die versicherten Personen
Ein Familienvertrag deckt nicht unbedingt alle Personen, die mit Ihnen reisen.
Die Wahl hängt also von Ihren tatsächlichen Reisen ab, nicht nur von der Anzahl Reisen.

## Reicht Ihre Krankenkasse im Ausland?
Nicht immer.
In der Europäischen Union, der EFTA und im Vereinigten Königreich erhalten im Schweizer System versicherte Personen bestimmte medizinisch notwendige Leistungen gemäss den anwendbaren Regeln.
Ausserhalb dieser Länder vergütet die obligatorische Krankenversicherung bestimmte Notfallbehandlungen innerhalb gesetzlicher Grenzen.
In Ländern mit besonders hohen Behandlungskosten kann diese Deckung ungenügend sein.
### Und der medizinische Rücktransport?
Die obligatorische Krankenversicherung deckt den medizinischen Rücktransport in die Schweiz in der Regel nicht. Eine passende Zusatz- oder Reiseversicherung kann nötig sein.
Prüfen Sie vor der Wahl einer neuen Police auch die Leistungen Ihrer bestehenden Zusatzversicherung.
Mehr zum Gesundheitsschutz erfahren Sie auf unserer Seite zur [Krankenkasse in der Schweiz](page:health).

## Fünf Fragen, die Sie vor dem Abschluss einer Reiseversicherung prüfen sollten
### 1. Sind die Annullierungsgründe klar angegeben?
Krankheit, Unfall oder ein schweres familiäres Ereignis können unter bestimmten Bedingungen gedeckt sein.
Aber nicht jedes unvorhergesehene Ereignis gibt Anspruch auf eine Rückerstattung.
### 2. Wann beginnt der Versicherungsschutz?
Annullierungs- und Assistance-Leistungen können zu unterschiedlichen Zeitpunkten beginnen.
Eine Versicherung, die nach dem Eintritt eines Problems abgeschlossen wird, kann dieses Problem in der Regel nicht rückwirkend decken.
### 3. Welcher Betrag kann zurückerstattet werden?
Limiten, Selbstbehalte und nicht versicherte Kosten können variieren.
Prüfen Sie bei teuren Ferien, ob die Versicherungssumme den betroffenen Buchungen entspricht.
### 4. Funktioniert die Assistance im Reiseland?
Kontrollieren Sie den Geltungsbereich, mögliche Ausschlüsse und wie die Assistance-Zentrale erreicht wird.
### 5. Haben Sie bereits bestimmte Leistungen?
Eine Kreditkarte, eine Zusatzversicherung zur Krankenkasse oder ein anderer Vertrag kann bereits bestimmte Reiseleistungen vorsehen.
Unnötige Doppelversicherungen zu vermeiden, kann ebenso wichtig sein wie der Abschluss einer neuen Deckung.

## Drei Beispiele, die zeigen, worauf es wirklich ankommt
### Ihr Kind wird vor der Abreise krank
Sie müssen bereits bezahlte Familienferien absagen.
Die Annullierungskostenversicherung kann hilfreich sein, wenn die Krankheit ein versicherter Grund ist und die Vertragsbedingungen erfüllt sind.
Prüfen Sie insbesondere, welche Personen und Buchungen gedeckt sind.
### Sie werden während einer Reise in die USA hospitalisiert
Die Arztkosten können sehr hoch sein.
Eine passende Zusatzdeckung kann das Risiko hoher Kosten begrenzen, die Ihre obligatorische Versicherung nicht übernimmt.
Prüfen Sie auch die Modalitäten von Assistance und Rücktransport.
### Ihr Koffer kommt nicht am Zielort an
Sie müssen das Nötigste kaufen und möchten wissen, welche Kosten zurückerstattet werden können.
Die Rechte gegenüber der Fluggesellschaft und die Leistungen einer Reisegepäckversicherung sind zwei verschiedene Dinge.
Bewahren Sie Ihre Belege auf und melden Sie das Problem rasch dem Transportunternehmen.

## Was kostet eine Reiseversicherung in der Schweiz?
Der Preis hängt hauptsächlich von der Art des gewünschten Schutzes ab.
Eine Annullierungskostenversicherung für eine einzelne Reise kostet nicht unbedingt gleich viel wie eine Jahresversicherung mit Assistance und zusätzlichen Leistungen.
Für die Vorbereitung einer Offerte können mehrere Angaben hilfreich sein:
- Reiseziel und Reisedauer
- Anzahl zu versichernder Personen
- Kosten der Buchungen
- Einzelreise oder regelmässige Reisen
- Gewünschte Leistungen
- Besondere Aktivitäten, insbesondere Sport
Auch Selbstbehalte und Limiten sind zu berücksichtigen.
**Eine günstigere Versicherung lohnt sich nur, wenn sie die Risiken abdeckt, die für Sie wichtig sind.**
Sie können COLOS kontaktieren, um verfügbare Lösungen zu besprechen. Ob eine Offerte erstellt werden kann, hängt von den nötigen Angaben und den zugänglichen Produkten ab.
> Offerte für meine Reise anfragen

## Sie haben bereits eine Reiseversicherung?
Eine neue Police ist nicht immer nötig.
Vielleicht haben Sie bereits einen Jahresvertrag, einen Schutz über Ihre Kreditkarte oder Assistance-Leistungen in Ihrer Zusatzversicherung.
Bevor Sie zweimal für einen ähnlichen Schutz bezahlen, prüfen Sie die Unterschiede in der Deckung.
Abweichungen kann es insbesondere bei Annullierung, Rücktransport, Familienmitgliedern oder Versicherungssummen geben.
Sie können auch unsere allgemeine Seite zur [Reiseversicherung](page:travel) besuchen.
`),
  faq: {
    h2: 'Häufige Fragen zur Reiseversicherungsofferte',
    items: faq(`
### Kann man eine Reiseversicherung nach der Buchung der Tickets abschliessen?
Ja, bestimmte Produkte können nach der Buchung abgeschlossen werden.
Die Bedingungen für den Beginn des Schutzes und bereits bekannte Ereignisse sind jedoch wichtig. Prüfen Sie die verfügbaren Leistungen deshalb möglichst rasch.
### Welche Reiseversicherung für die USA?
Arzt- und Spitalkosten können dort besonders hoch sein.
Prüfen Sie die medizinische Deckung im Ausland, die Assistance, den Rücktransport und die Entschädigungslimiten.
### Erstattet die Reiseversicherung eine Annullierung ohne Grund?
Ein blosser Entscheid, nicht mehr zu verreisen, ist von einer klassischen Annullierungskostenversicherung in der Regel nicht gedeckt.
Nur die in der Police definierten Ereignisse können Anspruch auf die vorgesehenen Leistungen geben.
### Ist eine Jahresreiseversicherung immer günstiger?
Nein.
Sie kann für Personen mit mehreren Reisen interessant sein, das hängt aber von Tarifen, Leistungen und Reisedauer ab.
### Enthält meine Kreditkarte bereits eine Reiseversicherung?
Einige Karten enthalten eine Annullierungskostenversicherung oder andere Leistungen.
Diese können an Bedingungen geknüpft sein, etwa dass ein Teil der Reise mit der Karte bezahlt wurde.
Prüfen Sie die Unterlagen Ihrer Bank, bevor Sie einen zusätzlichen Schutz abschliessen.
### Sind Rücktransportkosten über das KVG gedeckt?
Der medizinische Rücktransport in die Schweiz ist in der Regel keine Leistung der obligatorischen Krankenversicherung.
Eine Zusatz- oder Reiseversicherung kann diesen Schutz je nach Vertragsbedingungen vorsehen.
### Deckt die Reiseversicherung Skifahren?
Bestimmte Sportarten können gedeckt sein, andere unterliegen Ausschlüssen oder besonderen Bedingungen.
Gehen Sie nicht davon aus, dass jede Form des Skifahrens gedeckt oder ausgeschlossen ist: Prüfen Sie den Vertrag und die geplanten Aktivitäten.
### Was passiert, wenn die Fluggesellschaft meinen Flug annulliert?
Zuerst sind die Passagierrechte und die Pflichten der Fluggesellschaft zu prüfen.
Die Reiseversicherung kann allenfalls für bestimmte versicherte Zusatzkosten aufkommen, ersetzt aber nicht automatisch die Pflichten des Transportunternehmens.
### Deckt eine Reiseversicherung bereits bekannte Krankheiten?
Vorerkrankungen können Ausschlüssen oder besonderen Bedingungen unterliegen.
Prüfen Sie die Regeln des Produkts. Übermitteln Sie keine sensiblen medizinischen Informationen über ein einfaches öffentliches Kontaktformular.
### Kann man die ganze Familie mit einem Vertrag versichern?
Ja, einige Versicherungen bieten Familienlösungen an.
Wer als versicherte Person gilt, kann je nach Vertrag variieren, insbesondere bei volljährigen Kindern oder Personen mit anderer Adresse.
### Kann man eine Reiseversicherung im Ausland abschliessen?
Das hängt vom Anbieter ab.
Einige Produkte verlangen einen Abschluss vor der Abreise oder sehen Einschränkungen vor, wenn die Reise bereits begonnen hat.
Prüfen Sie die Bedingungen, bevor Sie sich auf eine neue Versicherung verlassen.
### Wie lange vor der Abreise sollte man eine Offerte anfragen?
Am besten, sobald Sie Ihre Pläne und die zu schützenden Buchungen kennen.
Je länger Sie warten, desto eher sind Sie mit einem bereits bekannten Ereignis oder besonderen Abschlussbedingungen konfrontiert.
### Ist eine Reiseversicherung obligatorisch?
Sie ist nicht generell für alle Reisen obligatorisch.
Bestimmte Reiseziele oder Visumverfahren können jedoch eine medizinische Deckung mit genauen Kriterien verlangen.
Prüfen Sie die Anforderungen für Ihr Reiseziel und Ihre Situation.
### Erhalte ich nach dem Ausfüllen des Formulars sofort einen Preis?
Nein.
Mit dem Formular nehmen Sie Kontakt mit COLOS auf. Eine allfällige persönliche Offerte kann zusätzliche Angaben erfordern.
### Kann ich eine Offerte anfragen, wenn ich bereits versichert bin?
Ja, Sie können COLOS kontaktieren, um Ihren Bedarf und die Versicherungsmöglichkeiten zu besprechen.
Prüfen Sie vor dem Ersatz eines bestehenden Vertrags dessen Leistungen und Kündigungsbedingungen.
`),
  },
  closing: section(`
## Ihre Abreise rückt näher?
Sie müssen nicht alle Versicherungsbegriffe kennen, um eine Frage zu stellen.
Sagen Sie uns, wohin Sie reisen, was Sie schützen möchten und ob Sie Schutz für eine einzelne Reise oder für das ganze Jahr suchen.
> Meine Reiseversicherungsofferte anfragen
~ Ihre Anfrage wird an COLOS SA übermittelt. Mit dem Absenden wird kein Vertrag abgeschlossen.
`),
  more: {
    h2: 'Weitere Informationen',
    links: [
      ['Reiseversicherung — COLOS', 'page:travel'],
      ['Krankenkassenberatung', 'page:health'],
      ['Rechtsschutzversicherung', 'page:legal-protection'],
      ['Kontakt', 'page:contact'],
      ['Impressum', 'page:legal'],
    ],
  },
}

export default body
