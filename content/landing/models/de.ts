import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// de-CH localization of COLOS 5-page package Article FR 5/5 « Models » (25 Nov 2026).
// Category descriptions (PRAXIS, PHARM, TEL_DIG, FLEX) need editorial review. Translation draft.
const body: LandingBody = {
  h1: 'Krankenkassenmodelle in der Schweiz: Unterschiede und Regeln',
  intro: md(`
Beim Krankenkassenvergleich schauen die meisten zuerst auf die Monatsprämie. Zwei Angebote mit ähnlicher Franchise und denselben gesetzlichen Grundleistungen können im Alltag aber ganz unterschiedlich funktionieren.
Der Grund liegt oft im Versicherungsmodell. Diese Seite erklärt Standard-, Hausarzt-, HMO-, Telmed- und Apothekenmodelle sowie die Modellkategorien für 2027.
`),
  sections: sections(`
## Das Versicherungsmodell bestimmt Ihren Behandlungsweg
Manche Modelle lassen Ihnen bei der ersten Anlaufstelle viel Freiheit; andere verlangen, dass Sie zuerst eine Hausarztpraxis, ein Gesundheitszentrum, eine telefonische Beratung oder einen digitalen Dienst kontaktieren. Im Gegenzug für diese Koordination können Krankenkassen eine tiefere Prämie anbieten.
Diese Wahl lässt sich nicht auf «Standard = teuer» und «alternativ = günstig» reduzieren. Ein Modell mit attraktiver Prämie kann unpraktisch sein, wenn Ihre Ärztin oder Ihr Arzt nicht dazugehört oder Sie sich mit einer digitalen Erstberatung unwohl fühlen. Umgekehrt kann ein klar strukturierter erster Kontakt gut passen, wenn Sie Einfachheit suchen und die Regeln einhalten möchten. Der Wert eines Modells hängt davon ab, wie Sie medizinische Leistungen beanspruchen, welches Netzwerk verfügbar ist und was der Vertrag vorsieht.
Diese Seite erklärt die Grundsätze der Modelle in der obligatorischen Krankenpflegeversicherung (KVG). Sie ist kein zweiter Prämienvergleich: Für Beträge nach Wohnort und Jahr nutzen Sie unseren [Prämienrechner](page:calculator) und prüfen die offiziellen Daten auf [Priminfo](https://www.priminfo.admin.ch/de/praemien).

## Was in der Grundversicherung gleich bleibt
Die obligatorische Krankenpflegeversicherung beruht auf einem gesetzlichen Leistungskatalog. Der Wechsel vom Standardmodell zu einem Modell mit eingeschränkter Wahl der Leistungserbringer macht aus der Grundversicherung kein völlig anderes Produkt. Unterschiedlich sein können aber die Zugangsbedingungen, die erste Anlaufstelle, gewisse Ausnahmen von den Kontaktregeln und die nötigen Schritte. Bevor Sie annehmen, dass eine Praxis oder Behandlung gleich zugänglich ist, prüfen Sie die Unterlagen des konkreten Modells.
Die Prämie hängt zudem von weiteren Faktoren ab: Krankenkasse, Wohnort und Prämienregion, Alter, Franchise, Unfalldeckung und Versicherungsjahr. Wer zwei Prämien vergleicht, ohne diese Angaben anzugleichen, zieht leicht falsche Schlüsse. Ein Angebot mit CHF 2’500 Franchise lässt sich nicht direkt mit einem Angebot mit CHF 300 Franchise vergleichen, und ein Preis für eine Gemeinde gilt nicht unbedingt für eine andere.
Der sicherste Rat ist einfach: Trennen Sie zuerst die Wahl des Modells vom Vergleich der Franchise und betrachten Sie danach beide zusammen, um Jahreskosten und Regeln zu beurteilen. Die Franchise erklärt unser Ratgeber [Franchise vergleichen](page:health-franchise). Hier geht es darum, wie Sie zu einer Behandlung kommen.

## Standardmodell: der Massstab für alle anderen
In der ordentlichen Grundversicherung, dem Standardmodell, haben Sie grundsätzlich die freie Wahl unter den zugelassenen Leistungserbringern, gemäss den gesetzlichen Regeln und der anwendbaren Deckung. Diese Flexibilität ist nützlich, wenn Sie direkt verschiedene Fachärztinnen und Fachärzte aufsuchen möchten, oft zwischen Regionen der Schweiz unterwegs sind oder kein vorgängiges Verfahren einhalten möchten. Bei vergleichbaren Angaben kann sie mit einer höheren Prämie verbunden sein als ein Modell mit eingeschränkter Wahl.
Auch das Standardmodell bedeutet nicht, dass jede denkbare Behandlung ohne Bedingungen bezahlt wird. Die Leistungen müssen nach KVG und den geltenden Regeln gedeckt sein. Einschränkungen für bestimmte Behandlungen, nötige Verordnungen oder Tariffragen gelten weiterhin. Das Standardmodell dient vor allem als Vergleichspunkt, um die zusätzlichen Pflichten der alternativen Modelle einzuordnen.

## Hausarztmodell: organisierte erste Anlaufstelle
In vielen Hausarztmodellen verpflichten Sie sich, bei gesundheitlichen Problemen, die eine Konsultation erfordern, grundsätzlich zuerst eine bestimmte Praxis aufzusuchen, vorbehältlich der vertraglichen Ausnahmen. Die Praxis koordiniert die Behandlung und überweist bei Bedarf an Spezialistinnen und Spezialisten. Das kann die Betreuung erleichtern und eine Prämienreduktion ermöglichen. Modellname und Praxisliste sind jedoch von Krankenkasse zu Krankenkasse verschieden.
Fragen Sie vor dem Entscheid, ob Ihre Ärztin oder Ihr Arzt auf der Liste steht, was bei einer Pensionierung passiert, wie Sie die Praxis wechseln können und welche Regeln im Notfall gelten. Prüfen Sie auch, ob gewisse Fachrichtungen direkt aufgesucht werden dürfen und was gilt, wenn die Praxis geschlossen ist. Gehen Sie nicht davon aus, dass alle Hausarztmodelle gleich funktionieren.

## HMO-Modell oder Gesundheitszentrum: das Netzwerk prüfen
In einem HMO-Modell koordiniert ein Zentrum oder Netzwerk den Behandlungsweg. Das ist praktisch, wenn ein gut erreichbares Gesundheitszentrum mehrere Leistungen unter einem Dach anbietet und die Betreuung organisiert. Entscheidend sind aber die lokale Verfügbarkeit, die Wartezeiten für Termine und die Regeln für Überweisungen. Leben und studieren die Mitglieder einer Familie in verschiedenen Regionen, verdient die geografische Lage besondere Aufmerksamkeit.
Wählen Sie ein HMO-Modell nie nur anhand einer nationalen Richtprämie. Prüfen Sie die Adresse des Zentrums, das lokale Angebot, die Öffnungszeiten und die vertraglichen Ausnahmen. Ein Netzwerk, das in einer Stadt sehr gut funktioniert, kann anderswo weniger praktisch sein. Verlangt ein Modell einen bestimmten Behandlungsweg, sollten Sie die möglichen Folgen bei Nichteinhaltung kennen.

## Telmed und digitaler Zugang: Der erste Kontakt ändert sich
Telmed-Modelle verlangen je nach Produkt, dass Sie vor bestimmten Behandlungen eine medizinische Beratung per Telefon, App oder anderem digitalem Kanal kontaktieren. Das passt zu Personen, die mit Fernberatung vertraut sind, eine erste Einschätzung schätzen oder nicht für jede Frage in eine Praxis gehen möchten. Andere möchten lieber zuerst eine Praxis vor Ort aufsuchen, etwa wenn Verbindung, Sprache oder digitale Hilfsmittel Schwierigkeiten bereiten.
Stellen Sie konkrete Fragen: Ist der Dienst in Ihrer Sprache verfügbar? Müssen Sie bei jedem neuen Krankheitsfall anrufen? Braucht die App ein bestimmtes Smartphone? Welche Abläufe gelten für Kinder, Notfälle oder Spezialistinnen und Spezialisten? Die Antworten müssen aus den Bedingungen des gewählten Produkts stammen; das Wort «Telmed» allein legt die Pflichten nicht fest.

## Apothekenmodell: praktisch, aber nicht für alle
Manche Modelle machen die Apotheke für bestimmte Situationen zur ersten Anlaufstelle. Das kann interessant sein, wenn die beteiligten Apotheken leicht erreichbar sind und alle im Haushalt mit diesem Ablauf zurechtkommen. Gehen Sie aber nicht davon aus, dass jede Apotheke mitmacht, dass jedes Gesundheitsproblem dort behandelt werden kann oder dass sich die erste Anlaufstelle immer umgehen lässt.
Prüfen Sie die Liste der Apotheken, die Öffnungszeiten, die Regeln für die Überweisung an eine Ärztin oder einen Arzt, Notfälle und weitere Besonderheiten. Brauchen Sie eine regelmässige Betreuung bei einer bestimmten Fachperson, fragen Sie, wie das Modell diese Kontinuität regelt. Gute Beratung zeigt die Grenzen der Modelle auf, statt immer die tiefste Prämie zu suchen.

## Die Modellkategorien 2027 auf Priminfo: PRAXIS, PHARM, TEL_DIG und FLEX
Für das Prämienjahr 2027 ordnet der offizielle Vergleich Priminfo die Modelle mit eingeschränkter Wahl der Leistungserbringer neuen Kategorien zu: PRAXIS, PHARM, TEL_DIG und FLEX, neben dem Standardmodell. Diese Kategorien erleichtern das Lesen und Vergleichen verschiedener Formen der ersten Anlaufstelle. Sie bedeuten aber nicht, dass alle Krankenkassen dieselben Produktnamen verwenden oder dass zwei Produkte derselben Kategorie identische Bedingungen haben. Quellen: [Priminfo – Grundversicherung](https://www.priminfo.admin.ch/de/versicherungen/grundversicherung) und [BAG – besondere Versicherungsformen](https://www.bag.admin.ch/de/krankenversicherung-besondere-versicherungsformen).
Kurz zusammengefasst: PRAXIS steht für Modelle, die um eine Arztpraxis oder ein Gesundheitszentrum als erste Anlaufstelle organisiert sind; PHARM für den Einstieg über die Apotheke; TEL_DIG für telefonische oder digitale erste Kontakte; FLEX für Ansätze, die mehrere Möglichkeiten für den ersten Kontakt bieten. Diese Beschreibungen dienen der Orientierung. Sie ersetzen nicht das Reglement und die Bedingungen eines konkreten Produkts, die Ihre tatsächlichen Pflichten festlegen.
Vergleichen Sie Angebote für 2027 mit dem richtigen Jahr auf Priminfo und prüfen Sie die Kategorien, die für Ihr Profil angezeigt werden. Übertragen Sie Kategorien eines früheren Jahres nicht automatisch. Unterscheiden Sie zudem die offizielle Kategorie vom Produktnamen der Krankenkasse: Erst beides zusammen macht das Angebot verständlich.

## Wie vergleichen Sie zwei Modelle richtig?
Erstellen Sie zuerst eine kurze Tabelle. Notieren Sie für jede Variante Jahresprämie, Franchise, Unfalldeckung, erste Anlaufstelle, Ausnahmen, lokales Netzwerk, Sprache des Dienstes, nötige digitale Hilfsmittel und das Vorgehen für Überweisungen. Ergänzen Sie die Bedingungen für einen Wechsel der Praxis oder des Leistungserbringers sowie die Kontaktangaben für Hilfe. Ist etwas unklar, verlangen Sie die Vertragsunterlagen vor der Unterschrift.
Betrachten Sie danach Ihre Situation. Wer eine vertraute Hausärztin oder einen vertrauten Hausarzt hat, wählt vielleicht ein Modell, mit dem diese Beziehung bestehen bleibt. Wer oft umzieht, prüft eher Netzwerke oder Telmed. Eine Familie mit Kindern möchte sicherstellen, dass die Regeln für alle einfach einzuhalten sind; unsere Seite [Krankenkasse für Familien](page:health-family) geht darauf ein.
Ein Angebot kann günstiger wirken, weil es ein strenges Modell mit einer hohen Franchise kombiniert. Um eine mögliche Ersparnis zu beurteilen, vergleichen Sie Szenarien mit identischen Angaben. Kostenbeteiligung und Alltagstauglichkeit sind zwei verschiedene Dimensionen.

## Kann ich das Modell wechseln, ohne die Krankenkasse zu wechseln?
In manchen Fällen können Sie bei Ihrer bisherigen Krankenkasse ein anderes Modell beantragen; Bedingungen und Fristen hängen aber von der Änderung und den geltenden Regeln ab. Gehen Sie nicht davon aus, dass eine Änderung sofort wirkt oder dass jedes Modell in jeder Region angeboten wird. Klären Sie das Vorgehen mit dem Versicherer, idealerweise vor Jahresende und vor den massgebenden Fristen.
Möchten Sie zugleich die Krankenkasse wechseln, sind Kündigungsfristen und neue Anmeldung separat zu prüfen. Unser Ratgeber [Krankenkasse wechseln](page:switch-health) erklärt das Vorgehen.

## Wie kann COLOS Sie unterstützen?
COLOS bietet ein Gespräch über die Einstellungen Ihrer Grundversicherung an: Wohnort, Franchise, Wunsch, eine bestimmte Praxis zu behalten, Vorliebe für Praxis, Apotheke oder digitale Erstberatung sowie Unterstützung beim Vergleich. Fragen Sie das Team, welche Versicherer und Produkte berücksichtigt werden und wie COLOS vergütet wird.
Das Formular unten fragt weder nach Diagnosen noch nach detaillierten medizinischen Angaben. Allgemeine Vorlieben genügen: aktuelles Modell, Postleitzahl, bevorzugte Art der ersten Konsultation und Kontaktangaben. Eine Anfrage ist weder ein automatischer Beitritt noch eine Garantie für eine tiefere Prämie.
> Beratung zu den Modellen anfragen
`),
  form: {
    id: 'beratung-anfragen',
    heading: 'Standard, Hausarzt, Apotheke oder Telmed?',
    intro: [
      'Fragen Sie eine Beratung zum Modell an, das zu Ihrer Art passt, medizinische Leistungen zu beanspruchen.',
      'Bitte keine medizinischen Angaben im Formular.',
    ],
    title: 'Beratung zu den Modellen anfragen',
    description: 'Wählen Sie Ihre Frage und hinterlassen Sie eine Kontaktmöglichkeit. Das Team von COLOS kann Sie anschliessend kontaktieren.',
    topicLabel: 'Ihre Frage',
    topics: [
      'Versicherungsmodell wählen',
      'Meine Hausarztpraxis behalten',
      'Modellkategorien 2027 verstehen',
    ],
    postcode: true,
    submit: 'Anfrage senden',
    disclaimer: [
      'Das Formular ändert Ihr Modell nicht: Massgebend ist allein die Bestätigung des Versicherers.',
    ],
  },
  faq: {
    h2: 'Häufige Fragen – Krankenkassenmodelle',
    items: faq(`
### Ändern sich die Grundleistungen je nach Modell?
Die Leistungen der obligatorischen Krankenpflegeversicherung sind gesetzlich festgelegt. Zugangsregeln und Pflichten bei der ersten Anlaufstelle können sich je nach Modell und Vertrag aber unterscheiden.
### Ist das HMO-Modell immer günstiger?
Es kann die Prämie gegenüber einer vergleichbaren Standardvariante senken; das Ergebnis hängt aber von Krankenkasse, Region, Jahr, Franchise und Optionen ab. Massgebend sind die konkreten Angebote.
### Kann ich meine Hausärztin oder meinen Hausarzt behalten?
Das hängt vom Modell und vom Netzwerk ab. Prüfen Sie, ob Ihre Praxis anerkannt ist und welche Regeln für Wechsel und Überweisungen gelten.
### Kann ich im Telmed-Modell immer direkt zur Fachärztin oder zum Facharzt?
Nicht unbedingt. Regeln für den ersten Kontakt und Ausnahmen sind produktspezifisch. Lesen Sie die schriftlichen Bedingungen vor dem Entscheid.
### Was bedeuten PRAXIS, PHARM, TEL_DIG und FLEX ab 2027?
Es sind Kategorien des offiziellen Vergleichs Priminfo, die Formen der ersten Anlaufstelle beschreiben. Die genauen Pflichten bestimmt weiterhin das Produkt der Krankenkasse mit seinen Bedingungen.
### Eignen sich Apothekenmodelle für Familien?
Das kann sein, wenn Bedingungen, beteiligte Apotheken und Abläufe für Kinder zum Haushalt passen. Prüfen Sie diese Punkte vor dem Entscheid.
### Kann ich mit einem anderen Modell dieselbe Franchise behalten?
Oft ja, je nach Angebot der Krankenkasse. Vergleichen Sie mit identischer Franchise, bevor Sie einen Prämienunterschied allein dem Modell zuschreiben.
### Kann ich das Modell während des Jahres wechseln?
Das hängt von der Art der Änderung, den geltenden Regeln und den Bedingungen des Versicherers ab. Gehen Sie ohne Bestätigung nicht von einem bestimmten Datum aus.
### Passt ein alternatives Modell bei regelmässiger Behandlung?
Das hängt von Netzwerken, beteiligten Fachpersonen, Abläufen und Regeln ab. Prüfen Sie den Behandlungsweg vor dem Abschluss, ohne sensible medizinische Angaben über ein Formular zu senden.
### Wo finde ich die offiziellen Prämien der Modelle?
Auf Priminfo können Sie die genehmigten Prämien für Profile, Regionen und Jahre vergleichen. Verlassen Sie sich nicht auf einen Aktionspreis ohne Zusammenhang.
`),
  },
  closing: section(`
## Wählen Sie einen Behandlungsweg, den Sie wirklich einhalten können
Ein gutes Versicherungsmodell ist nicht einfach das mit der tiefsten Monatsprämie. Es ist das Modell, dessen Regeln Sie verstehen, dessen Leistungserbringer Sie erreichen und das zu Ihrem Alltag passt. Vergleichen Sie Modell, Franchise und Prämie als drei verbundene, aber unterschiedliche Grössen und fragen Sie nach, wenn Bedingungen unklar sind.
> Beratung bei COLOS anfragen
~ Quellen: BAG – besondere Versicherungsformen; Priminfo – Grundversicherung und Prämienvergleich. Stand der Angaben: 25. November 2026.
`),
  more: {
    h2: 'Weiterführende Seiten',
    links: [
      ['Franchise vergleichen', 'page:health-franchise'],
      ['Prämienrechner 2027', 'page:calculator'],
      ['Krankenkassenberatung in der Schweiz', 'page:health'],
      ['Kontakt', 'page:contact'],
    ],
  },
}

export default body
