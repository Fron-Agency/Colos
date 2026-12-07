import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Sach- und Betriebsunterbrechungsversicherung",
  intro: md("Prüfen Sie den Schutz für Vorräte, Betriebseinrichtungen und Verluste während eines Stillstands."),
  sections: sections(`
## Sachwerte nach Standort erfassen
Erstellen Sie ein Inventar pro Adresse. Berücksichtigen Sie saisonale Vorräte, fremde Waren und kritische Maschinen. Klären Sie die Bewertungsbasis und den Schutz für gemietete oder ausgelagerte Sachen.

## Die Wiederanlaufzeit abschätzen
Nach einem versicherten Brand kann es länger dauern, Maschinen zu ersetzen und neue Räume zu finden, als Schäden zu reparieren. Fragen Sie nach versicherten Auslösern, Mehrkosten und der maximalen Leistungsdauer.

## Sachwerte und Standorte erfassen
Listen Sie Betriebs- und Lageradressen auf. Unterscheiden Sie pro Standort Vorräte, Maschinen, Einrichtungen, Mieterausbauten und anvertraute Sachen. Halten Sie fest, wem die einzelnen Sachen gehören. Bei einer gemieteten Werkstatt kann der Vermieter das Gebäude versichern, während Ihre Ausbauten in einen anderen Vertrag fallen. Lassen Sie sich die Grenze und die Zuständigkeit für die Wiederherstellung erklären.

Schätzen Sie die tatsächlichen Ersatzkosten einschliesslich Lieferung und Montage, soweit diese Ausgaben anfallen. Ein früherer Kaufpreis entspricht dem heutigen Ersatzpreis oft nur ungefähr. Erfassen Sie saisonale Spitzen und vorübergehend ausgelagerte Sachen. Klären Sie, ob Neuwert, Zeitwert oder eine andere Bewertungsgrundlage gilt. Fragen Sie auch, wie grössere Anschaffungen gemeldet und die Versicherungssummen angepasst werden.

## Angebote anhand gleicher Szenarien vergleichen
| Situation | Was Sie prüfen sollten |
| Feuer- oder Wasserschaden in der Werkstatt | Welche Sachen und Kosten für Räumung oder Wiederherstellung sind erfasst? |
| Ausfall einer wichtigen Maschine | Ist für einen internen Defekt oder einen elektrischen Schaden eine separate technische Deckung nötig? |
| Fremde oder ausgelagerte Waren | Welche Sachen Dritter und welche Standorte gelten als versichert? |
| Stillstand nach einem Sachschaden | Welches Ereignis löst Leistungen aus und welche Verluste zählen? |

Prüfen Sie zuerst kantonale Vorschriften und bestehende Versicherungen für Adresse und Objekt. Klären Sie anschliessend, wie eine private Police diese ergänzt. Verschleiss, ein interner Defekt, einfacher Diebstahl oder eine behördliche Schliessung können anderen Bedingungen unterliegen. Prüfen Sie Ausschlüsse, Selbstbehalte und Sublimiten für dieselben Fälle. Für feste Bauteile hilft die [Gebäudeversicherung](page:building), für digitale Abhängigkeiten die [Cyberversicherung](page:cyber-insurance).

## Wiederanlauf und Liquidität beurteilen
Schätzen Sie die Zeit für Sicherung, Bewilligungen, Lieferfristen, Montage, Testbetrieb und Wiederaufnahme von Aufträgen. Klären Sie, was der Versicherer als Wiederaufnahme betrachtet, wenn die Produktion schon möglich ist, der Umsatz aber langsamer zurückkehrt. Vergleichen Sie Haftzeit, Wartefrist und Berechnungsmethode auf derselben Grundlage.

Beispiel zur Orientierung: Nach einem Brand rechnet eine Werkstatt mit acht Wochen bis zum Wiederanlauf. Weiterlaufende Kosten von CHF 15’000 im Monat ergeben für zwei Monate rund CHF 30’000. Reparaturen, entgangene Marge und eine vorübergehend gemietete Anlage sollten separat geprüft werden. Die CHF 30’000 helfen bei der Liquiditätsplanung. Die Leistung hängt vom versicherten Ereignis, der Police und den Belegen ab.


## Das Versicherungsregime für jede Adresse klären
Welche Regelung gilt, hängt vom Kanton und von der betroffenen Sache ab. Im Kanton Waadt müssen Unternehmen laut ECA ihr Betriebsinventar bei der kantonalen Anstalt gegen Feuer und Elementarschäden versichern. Das gilt sowohl für Eigentümer als auch für Mieter. Ein Mieter muss selbst dafür sorgen, dass sein Inventar erfasst ist. Die Gebäudeversicherung des Vermieters ist kein Nachweis dafür, dass die Maschinen und Waren des Mieters geschützt sind. In Nidwalden gilt nach kantonalem Gesetz ebenfalls eine Versicherungspflicht für die erfassten beweglichen Sachen, mit bestimmten Ausnahmen. Verteilt ein Unternehmen seine Standorte auf mehrere Kantone, sollte es für jede Adresse eine Bestätigung einholen.
Für private Feuerversicherungen in der Schweiz weist die FINMA auf Artikel 33 des Versicherungsaufsichtsgesetzes hin. Danach ist der gesetzlich geregelte Schutz gegen Elementarschäden in die Feuerversicherung einzuschliessen. Welche Gegenstände und Gefahren unter diese Regelung fallen, bestimmt die Aufsichtsverordnung. Bei Hochwasser und bei austretendem Wasser aus einer Leitung sind unterschiedliche Bedingungen zu prüfen. Erdbeben fallen nicht unter die gesetzlich geregelte Elementarschadendeckung. Prüfen Sie, welcher Basisschutz bereits besteht und für welche Gefahren ein separater Schutz zu prüfen ist, etwa für Leitungswasser, Diebstahl oder einen anschliessenden Betriebsunterbruch.
[ECA Waadt – Schutz für Unternehmen, auf Französisch](https://www.eca-vaud.ch/entreprises/blog-assurance-entreprises/blog/assurance-creation-entreprise/)
[Kanton Nidwalden – Sachversicherungsgesetz, Art. 27](https://gesetze.nw.ch/app/de/texts_of_law/867.1)
[FINMA – Elementarschadenversicherung](https://www.finma.ch/de/ueberwachung/versicherungen/spartenspezifische-instrumente/elementarschaden/)

## Versicherungswerte aus dem Betriebsalltag ableiten
Eine Bäckerei führt beispielsweise Backofen, Geräte zur Vorbereitung, verkaufsfertige Produkte und Zutaten getrennt auf. Beim Backofen prüft sie die Kosten für ein Modell mit gleicher Leistung, die Lieferung und die Inbetriebnahme. Bei den Vorräten unterscheidet sie den üblichen Bestand vom Wareneinkauf vor einer umsatzstarken Zeit. Am gemieteten Standort hält die Geschäftsleitung fest, wer die Lüftung eingebaut hat und wer für die Wiederherstellung zuständig ist. Eine direkt aus der Buchhaltung übernommene Inventarliste kann diese Unterschiede übersehen.
Lassen Sie sich pro Kategorie erklären, welche Bewertung und welche Versicherungssumme gelten und was bei einer zu tief angesetzten Summe im Teilschaden passiert. Fragen Sie nach Spielraum für saisonale Schwankungen und ab wann neue Anlagen, höhere Vorräte oder die Verlagerung in ein Drittdepot gemeldet werden müssen. Bei Leasinggeräten ist zu klären, wer versichert, welchen Betrag der Leasinggeber verlangt und wem die Leistung zusteht. Prüfen Sie ausgelagerte Waren getrennt von Gütern auf dem Transportweg. Entscheidend können die Adresse, die Dauer ausserhalb des Standorts und die vertragliche Verantwortung für die Waren sein.

## Sachschaden und finanziellen Ausfall getrennt berechnen
Nach einem Sachschaden sind die Kosten für die Wiederherstellung und die finanziellen Auswirkungen des Stillstands getrennte Posten. Für den Betriebsunterbruch sind Auslöser, massgebender Beginn, Wartefrist und Haftzeit zu prüfen. Fragen Sie nach der Berechnung der entgangenen Marge, dem Abzug ersparter Kosten und der Berücksichtigung weiterlaufender Aufwendungen. Verschobene Bestellungen, saisonale Spitzen und ein schrittweiser Wiederanlauf können sich auf die Abrechnung auswirken. Der Umsatzrückgang allein bestimmt die Leistung nicht.
Nehmen wir eine Werkstatt, die in einem vergleichbaren Zeitraum CHF 60’000 fakturiert hätte und durch Verlagerung eines Teils der Produktion noch CHF 20’000 fakturieren kann. Die Differenz von CHF 40’000 entspricht dem Umsatzrückgang vor Korrekturen. Ermitteln Sie, welche variablen Kosten entfallen sind, welche Marge verbleibt und welche Mehrkosten entstehen, beispielsweise für vorübergehende Fremdvergabe. Fragen Sie, unter welchen Voraussetzungen die Mehrkosten übernommen werden, wie sie bewilligt werden und ob der vermiedene Ausfall eine Obergrenze bildet. Verwenden Sie dieselben Annahmen für alle Angebote. Das Beispiel vergleicht die Methoden und sagt keine Entschädigung voraus.

## Abhängigkeiten prüfen und eine passende Haftzeit wählen
Prüfen Sie, welche Lieferanten, Gebäude und Einrichtungen für den Betrieb wichtig sind und welche Alternativen bei einem Ausfall bestehen. Ein Hersteller kann zwei Produktionslinien haben, die am selben Stromverteiler hängen. Ein Laden kann seinen Verkaufsraum schnell wieder öffnen, aber keine Ware erhalten, weil sein Vorrat bei einem Logistikunternehmen liegt. Klären Sie bei fremden Standorten, ob ein Sachschaden bei einem namentlich genannten Lieferanten vorausgesetzt wird, welche Ereignisse gedeckt sind, wo der Schutz gilt und ob eine besondere Limite vorgesehen ist.
Unterscheiden Sie im anspruchsvollsten Szenario zwischen dem Zeitpunkt, ab dem ein Minimalbetrieb möglich ist, und der Rückkehr zum normalen Geschäft. Erfragen Sie realistische Fristen beim Maschinenlieferanten, beim Vermieter und bei anderen beteiligten Dienstleistern. Berücksichtigen Sie Bewilligung, Trocknung, Montage, Tests und die Wiederbeschaffung von Vorräten. Fragen Sie, wie der Versicherer einen Teilbetrieb behandelt. Vergleichen Sie verschiedene Haftzeiten anhand desselben erwarteten Verlusts und klären Sie, wann die Deckung endet, wenn sich die Kundennachfrage langsamer erholt als die Produktionskapazität.

## Einen Ausweichbetrieb vorbereiten
Suchen Sie vor einem Ereignis einen möglichen Ausweichstandort und halten Sie fest, wer Zugang hat, welche Geräte zur Verfügung stehen und wie schnell sie einsatzbereit wären. Prüfen Sie mit Lieferanten, ob Ersatzteile lieferbar sind und welche Bewilligungen Sie am neuen Standort benötigen. Lagern Sie wasserempfindliche Vorräte nach Möglichkeit erhöht und halten Sie die Wartung der Betriebseinrichtungen fest. Bewahren Sie eine von ausserhalb abrufbare Kopie des Inventars auf. Schätzen Sie vorab, was die Zwischenlösung kostet und welche Ausgaben laut Vertrag als Mehrkosten berücksichtigt werden könnten. Wenn der Betrieb auf eine Spezialmaschine angewiesen ist, lassen Sie sich auch die Voraussetzungen für die vorübergehende Fremdvergabe bestätigen und legen Sie den Versicherern dafür dieselbe Beschreibung Ihrer Notlösung vor.

## Angebote vergleichen und den ersten Tag nach einem Schaden vorbereiten
Lassen Sie ausrechnen, welchen Betrag Ihr Betrieb bei einem typischen Ereignis selbst trägt, wie Selbstbehalte auf verschiedene Positionen angewendet werden und für welche Kosten Sublimiten gelten. Vergleichen Sie bei der Wahl des Selbstbehalts den Prämienunterschied mit den Mitteln, die nach einem Stillstand verfügbar wären. Legen Sie allen Offerten dieselben Standorte, Versicherungssummen und Leistungszeiträume zugrunde. Das [KMU-Portal des Bundes](https://www.kmu.admin.ch/de/versicherungsvertrag-fragen-vor-dem-versicherungsabschluss) empfiehlt, den möglichen Höchstschaden und einen tragbaren Selbstbehalt abzuschätzen.
Bestimmen Sie eine Person für den Kontakt mit Vermieter und Versicherern. Sobald Personen in Sicherheit sind, folgen Sie den Anweisungen von Einsatzkräften und Versicherern, um Folgeschäden zu begrenzen. Dokumentieren Sie die betroffenen Sachen, Rechnungen, Fotos und Entscheidungen zu dringenden Ausgaben. Klären Sie, welche Belege vor der Entsorgung oder Reparatur beschädigter Sachen zu sichern sind. Stellen Sie für den Betriebsunterbruch Verkaufszahlen aus vergleichbaren Perioden, einen Zeitplan des Wiederanlaufs und Nachweise für Mehrkosten zusammen. Jeder Posten sollte einem Standort, einem Datum und einer Folge des Ereignisses zugeordnet werden können.

## Angaben für die Beratung
Bringen Sie eine Standortliste, ungefähre Werte wichtiger Sachen und eine Schätzung der Wiederanlaufzeit mit. Halten Sie fest, welche Tätigkeit bei einem Stillstand besonders betroffen wäre, welche Lieferanten schwer zu ersetzen sind und welche Ausweichmöglichkeiten bestehen. Fragen Sie nach der Schadenmeldung und den benötigten Belegen. Senden Sie vertrauliche Inventare erst über einen vereinbarten Kanal.
> Beratung zum Betriebsschutz anfragen

[Zurich – Versicherungsbedingungen (Französisch)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/assurance-choses/assurance-choses-modulaire)
`),
  form: {
    id: 'business-property-advice',
    product: 'property',
    heading: "Beratung zum Betriebsschutz anfragen",
    intro: [],
    title: "Beratung zum Betriebsschutz anfragen",
    description: "Nennen Sie Standorte, wichtige Waren und Maschinen sowie die realistische Wiederanlaufzeit.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Entspricht die Entschädigung dem Umsatz?
Die Police bestimmt die Berechnung. Klären Sie, wie ersparte Kosten und Ausgaben zur Fortführung des Betriebs berücksichtigt werden.

### Was ist nach dem Kauf neuer Maschinen zu tun?
Aktualisieren Sie Standort, Wert und Inbetriebnahmedatum im Inventar. Lassen Sie die Bewertungsgrundlage und den Beginn der Deckung schriftlich bestätigen.

### Sind behördliche Schliessungen oder Lieferantenausfälle gedeckt?
Fragen Sie nach einer Erweiterung für den konkreten Fall. Prüfen Sie den Auslöser, betroffene Standorte und allfällige Sublimiten.

### Sind Waren über die Gebäudeversicherung versichert?
Prüfen Sie den Schutz für das Inventar getrennt vom Gebäude. Klären Sie gemietete, anvertraute und bei Dritten gelagerte Sachen ausdrücklich.
`),
  },
  closing: section("## Beratung zum Betriebsschutz anfragen\nNennen Sie Standorte, wichtige Waren und Maschinen sowie die realistische Wiederanlaufzeit."),
  more: {
    h2: "Weitere Informationen",
    links: [["Gebäudeversicherung", 'page:building']],
  },
}

export default body
