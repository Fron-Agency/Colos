import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Versicherungscheck in der Schweiz",
  intro: md("Prüfen Sie Ihre bestehenden Verträge, Termine und die Risiken, die Vorrang haben."),
  sections: sections(`
## Wann lohnt sich ein Versicherungscheck?
Ein gemeinsamer Mietvertrag, die Geburt eines Kindes, ein neues Fahrzeug oder der Schritt in die Selbstständigkeit können verändern, welche Personen, Sachen und Einkommen geschützt werden sollen. Beim Versicherungscheck stellen Sie Ihren bestehenden Verträgen die heutige Situation gegenüber. So erkennen Sie, wo eine Leistung ausreicht, wo der Wortlaut der Police abgeklärt werden muss und wo Sie eine Entscheidung treffen sollten. Je nach Ergebnis können Sie eine Police behalten, anpassen oder mit einer Alternative vergleichen.

## Den Bestand erfassen, bevor Sie Prämien vergleichen
Notieren Sie für jede Police den Versicherungsbereich, die versicherten Personen und Sachen, die Versicherungssumme, wichtige Limiten, den Selbstbehalt und die Jahresprämie. Ergänzen Sie das Vertragsende, die Kündigungsfrist und alle geltenden Nachträge. Prüfen Sie bei älteren Verträgen, ob die Adresse und die Angaben zum Haushalt noch stimmen. Erfassen Sie auch Leistungen aus einer Arbeitgeberversicherung, einer Zahlungskarte oder einem anderen Vertrag. Bitten Sie um die Bedingungen, wenn Ihnen bei diesen zusätzlichen Leistungen nur eine Kurzbeschreibung vorliegt.

| Prüfpunkt | Angaben für die Übersicht | Frage für die Beratung |
| Versicherte Personen und Sachen | Personen, Wohnort, Gegenstände und gemeldete Tätigkeit | Was hat sich seit dem Abschluss verändert? |
| Deckungsumfang | Ereignisse, Geltungsgebiet, Limiten und Ausschlüsse | Welche grösseren Schäden müssten Sie selbst tragen? |
| Eigener Kostenanteil | Selbstbehalt und Grenzen je Ereignis oder Gegenstand | Welchen Betrag können Sie im Schadenfall selbst aufbringen? |
| Kosten und Fristen | Jahresprämie, Vertragsende und Kündigungsfrist | Wann könnte eine Anpassung frühestens gelten? |

## Scheinbare Doppelversicherung und tatsächliche Deckungslücke unterscheiden
Ein Paar zieht zusammen. Beide haben je eine Police mit Hausrat und Privathaftpflicht. Um eine Überschneidung festzustellen, prüfen sie zunächst den neuen Wohnort, die versicherten Personen und die Definition des Haushalts. Vergleichen Sie dann die Limiten, Selbstbehalte und Ausschlüsse für denselben Schadenfall. Eigene beschädigte Sachen zu ersetzen und für einen Schaden gegenüber einer Drittperson einzustehen sind unterschiedliche Anliegen, auch wenn beide Deckungen in einem Vertrag stehen. Eine ähnliche Bezeichnung sagt wenig darüber aus, ob eine Police überflüssig ist oder ob Leistungen zusammenwirken. Die Seiten zur [Hausratversicherung](page:household) und zur [Privathaftpflicht](page:liability) erklären, was jeweils geprüft werden sollte.

Beginnt eine der Personen gleichzeitig eine bezahlte Tätigkeit zu Hause, können beruflich genutzte Geräte oder Ansprüche aus der Tätigkeit anderen Regeln unterliegen. Bitten Sie um eine schriftliche Auskunft, welche Tätigkeit und welche Gegenstände eingeschlossen sind. Ein erheblicher ungedeckter Schaden kann schwerer wiegen als zwei scheinbar doppelte Prämien. Setzen Sie deshalb zuerst diejenigen Risiken auf die Liste, deren Folgen den Haushalt finanziell stark belasten könnten. Klären Sie danach beispielsweise, ob Ihre [Reiseversicherung](page:travel) für bestimmte Gegenstände oder Kosten eine eigene Leistung vorsieht.

## Angebote schriftlich vergleichen und entscheiden
Stellen Sie Angebote mit vergleichbarem Schutz nebeneinander. Hinter einer tieferen Prämie können ein höherer Selbstbehalt, eine tiefere Limite oder ein für Sie relevanter Ausschluss stehen. Lassen Sie sich erklären, auf welcher Grundlage das Angebot erstellt wurde, wie lange es gilt und welche Aufnahmebedingungen erfüllt sein müssen. Fragen Sie auch, welche Leistungen mit einem Wechsel verloren gingen und ob Ihr bisheriger Versicherer dieselbe Anpassung anbieten kann. Ältere Policen können Bedingungen enthalten, die Sie bei einem Neuabschluss nicht wieder erhalten. Der Check garantiert weder eine Ersparnis noch die Annahme eines neuen Antrags.

Die FINMA erläutert, welche Informationen Versicherungsvermittler vor Vertragsabschluss geben müssen und welche Offenlegungspflichten für die Entschädigung ungebundener Vermittler gelten. Fragen Sie, welche Rolle der Vermittler übernimmt, welche Angebote einbezogen werden und welche Kosten oder Entschädigungen für die Beratung relevant sind. [FINMA – Pflichten in der Versicherungsvermittlung](https://www.finma.ch/de/ueberwachung/versicherungsvermittler/pflichten-fuer-versicherungsvermittlerinnen-und--vermittler/)

Halten Sie für jeden Vertrag fest, was Sie beibehalten oder ändern und welche Angaben noch fehlen. Vor einer Kündigung klären Sie die Frist, die Annahme des neuen Vertrags und den tatsächlichen Beginn der Ersatzdeckung. Wenn bereits ein Schaden eingetreten ist oder eine Frist unmittelbar bevorsteht, sprechen Sie das beim ersten Kontakt an. Die Informationen zu [Kündigung und Schadenfällen](page:cancellation-claims) helfen bei der Vorbereitung dieser einzelnen Schritte.

## Das erste Gespräch vorbereiten
Nennen Sie die zu prüfenden Bereiche, Ihr Ziel und wichtige Veränderungen. Eine Liste Ihrer Policen genügt für den Einstieg. Übermitteln Sie im Kontaktformular keine vollständigen Verträge, Ausweiskopien, Bankangaben oder medizinischen Unterlagen. Wenn Unterlagen nötig sind, fragen Sie nach den konkreten Angaben und dem geeigneten Übermittlungsweg. Die Anfrage löst weder einen Abschluss noch eine Kündigung oder einen Verwaltungsauftrag für Ihre Policen aus.
`),
  form: {
    id: 'insurance-review-advice',
    product: 'review',
    heading: "Versicherungscheck anfragen",
    intro: [],
    title: "Versicherungscheck anfragen",
    description: "Beschreiben Sie Ihre Situation und die gewünschten Versicherungsbereiche. Senden Sie keine Policen oder Identitätsdaten.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage dient einer Beratung.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Muss ich nach dem Check alle Versicherungen wechseln?
Eine Police, die weiterhin passt, können Sie behalten. Sie können auch ein einzelnes Angebot prüfen und anschliessend entscheiden, nichts zu ändern.

### Sinkt meine Prämie nach einem Versicherungscheck?
Das lässt sich vor der Prüfung nicht sagen. Entscheidend sind deckungsgleiche Angebote, deren Kosten und der Betrag, den Sie im Schadenfall selbst übernehmen müssten.

### Kann ich beginnen, wenn einige Policen fehlen?
Geben Sie die bekannten Verträge und Termine an. Notieren Sie fehlende Angaben und fragen Sie gegebenenfalls beim bisherigen Versicherer nach einer Kopie.

### Sind zwei gleich benannte Leistungen eine Doppelversicherung?
Vergleichen Sie versicherte Ereignisse und Personen, Limiten und Ausschlüsse für den konkreten Fall. Der Name einer Leistung reicht für die Beurteilung nicht aus.

### Muss ich für den Check ein Mandat unterschreiben?
Die Anfrage dient einem Gespräch. Ein Verwaltungsauftrag oder eine Vollmacht zur Änderung bestimmter Verträge wird separat vereinbart.

### Kann auch eine Betriebsversicherung geprüft werden?
Beschreiben Sie beim Erstkontakt die Tätigkeit und den gewünschten Prüfbereich, damit der Umfang geklärt werden kann. Erfassen Sie geschäftliche und private Risiken getrennt.
`),
  },
  closing: section("## Versicherungscheck anfragen\nBeschreiben Sie Ihre Situation und die gewünschten Versicherungsbereiche. Senden Sie keine Policen oder Identitätsdaten."),
  more: {
    h2: "Weitere Informationen",
    links: [["COLOS kontaktieren", 'page:contact']],
  },
}

export default body
