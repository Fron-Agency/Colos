import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Gebäudeversicherung in der Schweiz: Substanz und Wiederaufbau",
  intro: md("Beginnen Sie bei einer Gebäudeversicherung mit dem Standortkanton und den festen Gebäudeteilen. Gebäude, beweglicher Hausrat und die Haftung als Eigentümer betreffen unterschiedliche Risiken."),
  sections: sections(`
## Bestehende Deckung feststellen
Klären Sie beim kantonalen Versicherer oder Ihrer Versicherung, was für die Gebäudeadresse gilt. Im Kanton Waadt versichert die ECA unter anderem Feuer- und Elementarschäden nach kantonalem Recht. Prüfen Sie andernorts die lokalen Regeln. Schliessen Sie daraus keine automatische Deckung für Leitungswasser oder Schäden an Aussenanlagen ab.

## Wiederaufbau und Kaufpreis unterscheiden
Der Wiederaufbauwert betrifft die Kosten für die Wiederherstellung. Er ist nicht mit dem Kaufpreis gleichzusetzen, der auch Bodenwert enthalten kann. Prüfen Sie, welche festen Teile die Schätzung umfasst und wie der Wert aktualisiert wird. Melden Sie Anbauten, Umbauten oder eine neue Solaranlage und fragen Sie nach einer Neuschätzung.

## Deckungslücken prüfen
Vergleichen Sie Leitungswasser, eindringendes Wasser und Naturereignisse getrennt. Klären Sie versicherte Nebengebäude und technische Anlagen, Selbstbehalt und Entschädigungsgrundlage. Lassen Sie sich bei Stockwerkeigentum die Gebäudeversicherung zeigen und prüfen Sie eigene Einbauten vor einem Zusatzabschluss.

## Die Beratung vorbereiten
Notieren Sie Kanton, Gebäudetyp, Nutzung, bekannten Versicherungswert, Renovationen und bestehende Deckungen. So können Sie gezielt nach Ausschlüssen und Limiten fragen. Senden Sie im ersten Formular keine vertraulichen Unterlagen.

[ECA Waadt – Gebäudeversicherung (auf Französisch)](https://www.eca-vaud.ch/assurances/assurance-batiment/)
`),
  form: {
    id: 'building-advice',
    product: 'building',
    heading: "Beratung zur Gebäudeversicherung anfragen",
    intro: [],
    title: "Beratung zur Gebäudeversicherung anfragen",
    description: "Nennen Sie den Kanton, den Gebäudetyp und die zu versichernden Gebäudeteile.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Anfrage senden",
    disclaimer: ["Die Anfrage schliesst keinen Vertrag ab.","[Datenschutzerklärung](page:privacy)"],
  },
  faq: {
    h2: "Häufige Fragen",
    items: faq(`
### Ist der Hausrat in der Gebäudeversicherung enthalten?
Prüfen Sie bewegliche Sachen in der Hausratversicherung. Klären Sie, wie der Versicherer feste Einbauten einordnet.

### Genügt der Kaufpreis für die Versicherungssumme?
Lassen Sie den Wiederaufbauwert nach den für Ihr Gebäude geltenden Regeln schätzen.

### Was soll ich nach einem Umbau tun?
Melden Sie den Umbau und fragen Sie, ob der Versicherungswert und die Liste der Anlagen angepasst werden müssen.
`),
  },
  closing: section("## Beratung zur Gebäudeversicherung anfragen\nNennen Sie den Kanton, den Gebäudetyp und die zu versichernden Gebäudeteile."),
  more: {
    h2: "Weitere Informationen",
    links: [["Hausratversicherung", 'page:household']],
  },
}

export default body
