import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// de-CH localization of COLOS 5-page package Article FR 3/5 « Franchise » (25 Nov 2026).
// The worked example uses fictitious premiums (labelled as such). Translation draft: requires review.
const body: LandingBody = {
  h1: 'Krankenkasse Franchise vergleichen: CHF 300 oder CHF 2’500?',
  intro: md(`
Sie sehen Ihre neue Krankenkassenprämie und stellen einen grossen Unterschied zwischen der Franchise von CHF 300 und jener von CHF 2’500 fest. Die zweite Variante hat meist die tiefere Monatsprämie.
Diese scheinbare Ersparnis reicht für einen Entscheid aber nicht aus. Diese Seite zeigt, wie Sie die gesamten Jahreskosten vergleichen – mit einem Rechenbeispiel und den offiziellen Regeln.
`),
  sections: sections(`
## Die höchste Franchise ist nicht automatisch die beste Wahl
Für einen guten Entscheid zählen auch die Kostenbeteiligung, das Versicherungsmodell und Ihre Fähigkeit, unerwartete Ausgaben zu tragen. Eine hohe Franchise kann in manchen Situationen passen, in anderen aber teuer werden.
In der Schweiz ist die Franchise der jährliche Betrag an gedeckten Gesundheitskosten, den Sie in der obligatorischen Krankenpflegeversicherung (KVG) zuerst selbst bezahlen. Für Erwachsene beträgt die ordentliche Franchise **CHF 300**. Wahlfranchisen gibt es zu CHF 500, CHF 1’000, CHF 1’500, CHF 2’000 und **CHF 2’500**. Nicht jede Krankenkasse muss alle Stufen anbieten.
Für Kinder gelten andere Beträge: Die ordentliche Franchise ist CHF 0, Wahlfranchisen reichen bis CHF 600. Beträge und Bedingungen erklärt das [BAG – Wahlfranchisen](https://www.bag.admin.ch/de/krankenversicherung-wahlfranchisen).
Diese Seite hilft Ihnen, den Unterschied zwischen Prämie und möglichen eigenen Kosten zu verstehen. Sie ersetzt nicht den [Prämienrechner](page:calculator), der Angebote nach Wohnort und Profil sucht. Hier geht es um etwas anderes: einen fundierten Entscheid über die Höhe der Franchise – auch wenn Sie bei Ihrer bisherigen Krankenkasse bleiben möchten.

## Wie hängen Franchise, Selbstbehalt und Prämie zusammen?
Drei Elemente sind zu unterscheiden. Die **Prämie** zahlen Sie regelmässig für den Versicherungsschutz, auch wenn Sie das ganze Jahr nie zum Arzt gehen. Die **Franchise** ist Ihre erste jährliche Beteiligung an den gedeckten Behandlungskosten. Danach zahlen Sie in der Regel einen **Selbstbehalt** auf die gedeckten Kosten. Für Erwachsene beträgt er grundsätzlich 10 %, höchstens CHF 700 pro Kalenderjahr, vorbehältlich der geltenden Ausnahmen.
Diese Elemente hängen zusammen, sind aber nicht dasselbe. Die Prämie fällt unabhängig von Arztbesuchen an. Franchise und Selbstbehalt betreffen die Beteiligung an den Kosten gedeckter Behandlungen. Für gewisse Leistungen gelten besondere Regeln. Auch ein allfälliger Beitrag an die Kosten eines Spitalaufenthalts ist ein eigenes Thema, das je nach Profil die Gesamtkosten beeinflusst. Quelle: [BAG – Kostenbeteiligung](https://www.bag.admin.ch/de/krankenversicherung-kostenbeteiligung-fuer-in-der-schweiz-wohnhafte-versicherte).
Ein sinnvoller Vergleich besteht also nicht darin, zwei Monatsprämien voneinander abzuziehen und eine «garantierte Ersparnis» auszurufen. Betrachten Sie die gesamten Jahreskosten in mehreren Gesundheitsszenarien – mit demselben Jahr, derselben Kasse oder wirklich vergleichbaren Angeboten und derselben Region. Ändert sich neben der Franchise auch das Modell, prüfen Sie die Regeln zur ersten Anlaufstelle und zu den Netzwerken separat.

## Rechenbeispiel: zwei Franchisen, dieselben Behandlungskosten
Nehmen wir zwei fiktive Policen für eine erwachsene Person. Im ersten Szenario beträgt die Jahresprämie CHF 6’000 bei einer Franchise von CHF 300. Im zweiten beträgt sie CHF 4’800 bei einer Franchise von CHF 2’500.
! Beide Prämien sind erfunden, um die Rechnung zu zeigen: Es sind weder Angebote von COLOS noch eines Versicherers noch genehmigte Prämien für Ihren Wohnort.
Nehmen wir weiter an, im selben Jahr fallen CHF 4’000 vollständig gedeckte Behandlungskosten an, für die die ordentlichen Regeln zu Franchise und Selbstbehalt gelten.
| Fiktives Beispiel (erwachsene Person, CHF 4’000 gedeckte Kosten) | Franchise CHF 300 | Franchise CHF 2’500 |
| Fiktive Jahresprämie | CHF 6’000 | CHF 4’800 |
| Bezahlte Franchise | CHF 300 | CHF 2’500 |
| Selbstbehalt (10 % des Rests) | CHF 370 | CHF 150 |
| Kostenbeteiligung | CHF 670 | CHF 2’650 |
| Gesamtkosten im Jahr | CHF 6’670 | CHF 7’450 |
Mit der Franchise von CHF 300 zahlen Sie zuerst CHF 300, danach 10 % der restlichen CHF 3’700, also CHF 370; Ihre Kostenbeteiligung beträgt somit CHF 670, ohne allfällige Sonderkosten. Mit der Franchise von CHF 2’500 zahlen Sie CHF 2’500, danach 10 % der restlichen CHF 1’500, also CHF 150; Ihre Kostenbeteiligung beträgt CHF 2’650.
In diesem Beispiel führt die Franchise von CHF 300 trotz höherer Prämie zu den tieferen Gesamtkosten. Fielen keine gedeckten Behandlungskosten an, wäre umgekehrt die Variante mit der tieferen Prämie günstiger. Das Ergebnis hängt vom tatsächlichen Prämienunterschied, von den beanspruchten Leistungen, den Vertragsbedingungen und von nicht gedeckten Kosten ab.
Das Beispiel ist kein zertifizierter Rechner: Es zeigt, warum ein isolierter Monatspreis einen falschen Eindruck vermitteln kann. Für Ihre persönliche Situation verwenden Sie die offiziellen Prämien des betreffenden Jahres und Ihrer Region sowie die genauen Regeln der Kostenbeteiligung. Priminfo bietet dafür auch einen [offiziellen Franchisenrechner](https://www.priminfo.admin.ch/de/sparen/franchisenrechner).

## Wann lohnt es sich, CHF 300 zu prüfen?
Eine tiefe Franchise kann sinnvoll sein, wenn Sie regelmässige gedeckte Gesundheitskosten, häufige Arztbesuche oder eine wiederkehrende Behandlung erwarten. Sie kann auch das Budget von Personen vereinfachen, die planbare Kosten bevorzugen und wenig Reserven für eine grosse, unerwartete Ausgabe haben. Das heisst aber nicht, dass CHF 300 in diesen Fällen automatisch die beste Variante ist: Nur der Vergleich von Prämien und möglichen Ausgaben zeigt es.
Die Kostenplanung sollte nicht zur Sammlung medizinischer Daten werden. Sie können Ihre jährlichen Gesundheitskosten grob einschätzen, ohne Diagnosen in ein Kontaktformular zu schreiben. Für ein erstes Gespräch mit COLOS genügen Postleitzahl, Versicherungsjahr, aktuelle Franchise und eine allgemeine Beschreibung Ihres Anliegens.
Ausserdem gilt: Wechseln Sie nur die Franchise und nicht die Krankenkasse, ist das Vorgehen ein anderes als bei einer Kündigung. Für einen Kassenwechsel nutzen Sie unseren Ratgeber [Krankenkasse wechseln](page:switch-health), der Kündigungsfristen und Vertragsschritte separat erklärt.

## Wann kann CHF 2’500 interessant sein?
Eine hohe Franchise kann zu Personen passen, die die laufende Prämie senken möchten und eine deutlich höhere jährliche Kostenbeteiligung problemlos bezahlen könnten, falls Behandlungen nötig werden. Eine tiefere Prämie bedeutet nicht sicher tiefere Gesamtkosten. Entscheidend ist deshalb die verfügbare Reserve. Planen Sie mögliche Ausgaben bewusst ein, statt davon auszugehen, nie medizinische Leistungen zu brauchen.
Ein Entscheid, der nur auf den Ausgaben des Vorjahres beruht, bleibt unsicher: Gesundheitszustand und Bedürfnisse können sich ändern. Ein Unfall oder eine unerwartete Krankheit verändern die Kosten. Die Franchise ändert nichts an den gesetzlichen Leistungen der Grundversicherung, wohl aber an dem Anteil, den Sie zuerst selbst tragen. Wählen Sie anhand vernünftiger Szenarien, nicht anhand eines Renditeversprechens.
Der Prämienrabatt für eine Wahlfranchise ist gesetzlich begrenzt; Ihre tatsächliche Ersparnis lässt sich daraus nicht im Voraus ableiten. Die Rechnung muss die genaue Prämie der gewählten Kasse und des gewählten Modells berücksichtigen. Misstrauen Sie Tabellen mit einer Ersparnis «bis zu CHF X» ohne nachvollziehbares Profil, Jahr und Methode.

## Franchise und Versicherungsmodell: zwei getrennte Entscheide
Eine Krankenkasse kann dieselbe Franchise in mehreren Modellen anbieten, etwa mit freier Arztwahl oder mit einer festgelegten ersten Anlaufstelle. Eine tiefere Prämie kann vom Modell, von der Franchise oder von beidem stammen. Um einen Kostenunterschied zu verstehen, vergleichen Sie jeweils nur eine Variable.
Hängen Sie an einer bestimmten Praxis, prüfen Sie die Modellbedingungen, bevor Sie sich für eine tiefere Prämie entscheiden. Hausarzt-, Telmed-, HMO- und andere Modelle können besondere Regeln vorsehen. Es geht nicht darum, ein Modell zum allgemein besten zu erklären, sondern zu wissen, ob seine Regeln zu Ihrem Alltag passen.
Diese Seite konzentriert sich auf die Franchise. Die Unterschiede der Modelle erklärt unser Ratgeber [Krankenkassenmodelle](page:health-models), die allgemeinen Grundsätze die Seite [Krankenkassenberatung](page:health) und die Prämien in Ihrer Region der [Prämienrechner](page:calculator).

## Kann ich die Franchise jedes Jahr ändern?
Die Regeln hängen von der Richtung der Änderung ab. Für eine **tiefere** Franchise (oder die ordentliche Franchise) auf den 1. Januar müssen Sie Ihre Krankenkasse **bis spätestens am letzten Arbeitstag im November schriftlich** informieren; dieser Wechsel ist unabhängig vom Gesundheitszustand möglich. Eine **höhere** Franchise können Sie auf Beginn eines Kalenderjahres wählen; es wird empfohlen, die Kasse **spätestens Mitte Dezember** schriftlich zu benachrichtigen. Quelle: [Priminfo-FAQ](https://www.priminfo.admin.ch/de/faq).
Eine höhere Franchise ist nur auf Beginn eines Kalenderjahres möglich, auch wenn Sie während des Jahres die Krankenkasse wechseln. Die Fristen für eine Franchiseänderung sind nicht dieselben wie für einen Kassenwechsel: Prüfen Sie sie jedes Jahr in den Unterlagen Ihrer Krankenkasse.
Planen Sie eine Änderung der Franchise, verlangen Sie eine schriftliche Bestätigung von Betrag und Gültigkeitsdatum. Ändert sich Ihre Situation, prüfen Sie, ob Versicherungsmodell und Unfalldeckung ebenfalls angepasst werden sollten. Eine Änderung per E-Mail oder Formular ist erst erledigt, wenn die Bedingungen erfüllt und die Bestätigungen vorhanden sind.

## Prämien senken, ohne sich zu verrechnen
Die Franchise ist nur ein möglicher Hebel bei der Prämie. Es kann ebenso sinnvoll sein, das Versicherungsmodell, die Unfalldeckung – sofern die gesetzlichen Voraussetzungen erfüllt sind – und die offiziellen Prämien in Ihrer Region zu prüfen. Jede Änderung ist separat zu beurteilen. Ein Vergleich von zwei Zahlen in einer Werbegrafik genügt nicht.
Beginnen Sie mit den Daten des richtigen Jahres auf [Priminfo](https://www.priminfo.admin.ch/de/praemien). Die Beispiele auf dieser Seite sind fiktiv und als solche gekennzeichnet; kein hier gezeigter Betrag ist ein Angebot. Ohne nachvollziehbaren Vergleich für die betroffene Person lässt sich keine bestimmte Ersparnis versprechen.
Denken Sie an einen Kassenwechsel, um eine andere Prämie zu erhalten, lesen Sie den Ratgeber [Krankenkasse wechseln](page:switch-health). Möchten Sie nur verstehen, wie die Franchise Ihr Budget beeinflusst, bleiben Sie auf dieser Seite und bereiten Sie die Angaben für ein Gespräch vor.

## Vier Fragen, die Sie vor einer Beratung klären sollten
Erstens: In welchem Kanton und mit welcher Postleitzahl wohnen Sie? Zweitens: Welche Franchise und welches Modell haben Sie heute? Drittens: Wie hoch ist die Jahresprämie Ihrer Police für das betreffende Jahr? Viertens: Bevorzugen Sie eine tiefere Monatsprämie mit mehr Risiko bei den variablen Kosten oder ein stabileres Budget?
Sie können Ihre gedeckten Gesundheitskosten grob schätzen, ohne Gesundheitsdetails zu übermitteln. Ziel ist es, realistische Szenarien zu vergleichen und danach die besonderen Vertragsbedingungen zu prüfen. Ein Gespräch mit COLOS kann die Unterschiede klären, garantiert aber weder eine Ersparnis noch die Aufnahme bei einer neuen Krankenkasse.
> Beratung zur Franchise anfragen
`),
  form: {
    id: 'beratung-anfragen',
    heading: 'Sie schwanken zwischen CHF 300 und CHF 2’500?',
    intro: [
      'Fragen Sie eine Beratung zu Ihrer Franchise an oder nutzen Sie zuerst den Prämienrechner.',
      'Der Prämienrechner übernimmt die auf Priminfo veröffentlichten Prämien; die Beträge sind unverbindlich.',
    ],
    title: 'Beratung zur Franchise anfragen',
    description: 'Wählen Sie Ihr Anliegen und hinterlassen Sie eine Kontaktmöglichkeit. Gesundheitsangaben sind nicht nötig.',
    topicLabel: 'Ihre Frage',
    topics: [
      'Franchise für das nächste Jahr wählen',
      'CHF 300 und CHF 2’500 vergleichen',
      'Franchise und Versicherungsmodell',
    ],
    postcode: true,
    submit: 'Anfrage senden',
    disclaimer: [
      'Das Formular ändert Ihre Franchise nicht: Massgebend ist allein die Bestätigung des Versicherers.',
    ],
  },
  faq: {
    h2: 'Häufige Fragen – Franchise der Krankenkasse',
    items: faq(`
### Wie hoch ist die ordentliche Franchise für Erwachsene in der Schweiz?
CHF 300 pro Kalenderjahr in der Grundversicherung. Je nach Angebot der Krankenkasse gibt es Wahlfranchisen von CHF 500, 1’000, 1’500, 2’000 und 2’500.
### Senkt eine Franchise von CHF 2’500 immer die Gesamtkosten?
Nein. Sie kann die Prämie senken, erhöht aber die Kosten, die Sie tragen, bevor sich die Krankenkasse beteiligt. Das Ergebnis hängt von den Behandlungen und vom Prämienunterschied ab.
### Was bedeutet «Selbstbehalt»?
In der Regel 10 % bestimmter gedeckter Behandlungskosten über der Franchise, innerhalb der gesetzlichen Grenzen. Für Erwachsene beträgt der ordentliche Höchstbetrag CHF 700 pro Jahr.
### Muss ich die Franchise auch bezahlen, wenn ich nie zum Arzt gehe?
Nein. Die Prämie ist immer geschuldet, die Franchise ist aber Ihre Beteiligung an gedeckten Behandlungskosten; ohne solche Kosten fällt dafür keine Franchise an.
### Kann ich die Franchise ändern, ohne die Krankenkasse zu wechseln?
Ja. Für eine tiefere Franchise auf den 1. Januar informieren Sie Ihre Krankenkasse bis spätestens am letzten Arbeitstag im November schriftlich. Eine höhere Franchise können Sie auf Beginn des Jahres wählen; benachrichtigen Sie die Kasse spätestens Mitte Dezember schriftlich. Bewahren Sie die Bestätigung auf.
### Wählen auch Kinder zwischen CHF 300 und CHF 2’500?
Nein. Für Kinder gelten andere Beträge: CHF 0 als ordentliche Franchise und Wahlfranchisen bis CHF 600. Unsere Seite zur Krankenkasse fürs Baby erklärt die Besonderheiten bei Neugeborenen.
### Ändert eine höhere Franchise die gesetzlichen Leistungen?
Nein, die Leistungen der Grundversicherung bleiben im KVG festgelegt. Die Franchise ändert Ihre anfängliche Kostenbeteiligung; das Modell kann den Behandlungsweg verändern.
### Wie erkenne ich, ob die gezeigten Zahlen aktuell sind?
Prüfen Sie Jahr, Wohnort, Altersgruppe, Unfalldeckung, Franchise, Modell und offizielle Quelle. Konsultieren Sie Priminfo.
### Darf ich CHF 2’500 wählen, wenn ich in medizinischer Behandlung bin?
Die Franchise ist im KVG nicht wegen einer laufenden Behandlung eingeschränkt, ob sie sich finanziell lohnt, hängt aber von den erwarteten Kosten und Ihrer Fähigkeit ab, diese zu tragen.
### Schlägt COLOS automatisch die günstigste Franchise vor?
Nein. Eine Beratungsanfrage dient dazu, mehrere Kriterien und Szenarien zu prüfen – ohne garantierte Ersparnis und ohne automatischen Abschluss.
`),
  },
  closing: section(`
## Die Gesamtkosten vergleichen, nicht nur die Prämie
Eine Franchise wählen Sie mit Blick auf Jahresprämie, Kostenbeteiligung und finanzielle Reserven. Nutzen Sie die offiziellen Prämien Ihrer Region und besprechen Sie Ihre Szenarien auf Wunsch mit COLOS.
> Beratung bei COLOS anfragen
~ Quellen: BAG – Wahlfranchisen und Kostenbeteiligung; Priminfo – Franchisenrechner. Stand der Angaben: 25. November 2026.
`),
  more: {
    h2: 'Weiterführende Seiten',
    links: [
      ['Prämienrechner 2027', 'page:calculator'],
      ['Krankenkassenmodelle', 'page:health-models'],
      ['Krankenkassenberatung in der Schweiz', 'page:health'],
      ['Kontakt', 'page:contact'],
    ],
  },
}

export default body
