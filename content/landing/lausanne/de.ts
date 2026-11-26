import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Translation (de-CH, Swiss spelling) of the French source lausanne/fr (FR-02, general brokerage
// revision of 2026-11-25). Same facts: sales office Rue de Lausanne 75, 1020 Renens; head office
// Evionnaz; no office in the city of Lausanne.
const body: LandingBody = {
  h1: 'Versicherungsmakler in der Region Lausanne',
  intro: md(`
Sie wohnen in Lausanne oder Umgebung und möchten Ihre Versicherungen überprüfen?
COLOS SA ist ein Versicherungsbroker und begleitet Sie von seinem Verkaufsbüro in Renens aus, ganz in der Nähe von Lausanne.
Krankenkasse, Auto, Hausrat, Privathaftpflicht, Vorsorge, Rechtsschutz, Reise oder Tiere: Schildern Sie uns Ihre Situation – wir helfen Ihnen, Ihren Bedarf und die wichtigen Vergleichspunkte zu klären.
Sie müssen weder Fachbegriffe kennen noch bereits einen Versicherer gewählt haben, bevor Sie uns kontaktieren.
> Beratung anfragen
~ Ihre Anfrage wird an das Team von COLOS weitergeleitet. Mit dem Formular wird keine Versicherung gekündigt oder abgeschlossen.
`),
  sections: [],
  form: {
    id: 'beratung-anfragen',
    heading: 'Sprechen wir über Ihre Versicherungen – in Lausanne und Umgebung',
    intro: [
      'Möchten Sie einen bestehenden Vertrag prüfen lassen, ein neues Fahrzeug oder eine neue Wohnung versichern oder einen Versichererwechsel vorbereiten?',
      'Wählen Sie die betroffene Versicherung und hinterlassen Sie uns die Kontaktangaben für unsere Antwort.',
    ],
    title: 'Versicherungsberatung anfragen',
    description: 'Geben Sie Ihr Anliegen und Ihre Kontaktdaten an. Bitte keine medizinischen Diagnosen in diesem Formular.',
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: 'Anfrage senden',
    disclaimer: [
      'Ihre Angaben werden zur Bearbeitung Ihrer Kontaktanfrage verwendet. Weitere Informationen finden Sie in unserer Datenschutzerklärung.',
    ],
  },
  after: sections(`
## Ein Versicherungsbroker für alle Ihre Versicherungen
Versicherungen werden oft zu unterschiedlichen Zeitpunkten und bei verschiedenen Gesellschaften abgeschlossen – ohne Gesamtüberblick.
Ein Broker hilft Ihnen, diese Verträge gemeinsam zu betrachten: was gedeckt ist, wo sich Leistungen überschneiden und was möglicherweise fehlt.
COLOS SA berät Sie unter anderem zu:
- der [Krankenversicherung](page:health), Grund- und Zusatzversicherung, mit unserem [Prämienrechner](page:calculator);
- der [Autoversicherung](page:car): Haftpflicht, Teilkasko oder Vollkasko;
- der [Hausratversicherung](page:household) für Ihr Hab und Gut und der [Privathaftpflichtversicherung](page:liability) für Schäden an Dritten;
- der [Lebensversicherung und Vorsorge](page:life), einschliesslich Säule 3;
- dem [Rechtsschutz](page:legal-protection), der [Reiseversicherung](page:travel) und der [Tierversicherung](page:pets).
Sie können mit einer bestehenden Police, einer erhaltenen Offerte oder einfach mit einer Frage zu uns kommen.
> Meine Versicherungen prüfen lassen

## Ein Büro in Renens, nahe Lausanne
COLOS SA hat ihren Sitz in Evionnaz im Kanton Wallis und ein Verkaufsbüro an der Rue de Lausanne 75, 1020 Renens, im Kanton Waadt.
In der Stadt Lausanne selbst hat COLOS keine Agentur: Über das Büro in Renens erreichen Sie ein Team, das in der Region tätig ist.
Wenn Sie vorbeikommen möchten, vereinbaren Sie bitte vorgängig einen Termin mit dem Team.
> Büro Renens kontaktieren

## Die häufigsten Anliegen
### Krankenversicherung
Eine neue Prämie verstehen, Franchise oder Versicherungsmodell wählen, einen Kassenwechsel vorbereiten oder ein Kind versichern.
Die Prämien der Grundversicherung hängen unter anderem von Ihrer Wohngemeinde (Prämienregion), Ihrem Alter, der Franchise und dem gewählten Modell ab. Der [Prämienrechner](page:calculator) vergleicht sie für Ihren Wohnort.
Für einen Wechsel auf den 1. Januar muss die Kündigung der Grundversicherung spätestens am 30. November bei Ihrer Krankenkasse eintreffen. Die Schritte finden Sie in unserem Ratgeber [Krankenkasse wechseln](page:switch-health).
### Auto und Mobilität
Neues Fahrzeug, Leasing, Prämienerhöhung oder die Frage Teilkasko oder Vollkasko.
Die Motorfahrzeug-Haftpflichtversicherung ist in der Schweiz obligatorisch; Kaskodeckungen sind freiwillig und hängen vom Wert des Fahrzeugs und Ihrer Situation ab.
### Wohnung, Umzug und Familie
Ein Umzug in die Region, die Geburt eines Kindes oder ein gemeinsamer Haushalt sind gute Anlässe, Hausrat, Privathaftpflicht und Vorsorge zu überprüfen.
Wenn Sie neu in der Schweiz sind, fasst unser Ratgeber für [Neuzuzüger](page:health-newcomers) die Pflichten zur Krankenversicherung zusammen.

## So läuft Ihre Anfrage ab
### 1. Beschreiben Sie Ihr Anliegen
Wählen Sie die Versicherung, geben Sie Ihre Kontaktdaten an und auf Wunsch eine kurze Erklärung. Wenige Worte genügen, zum Beispiel «Hausratversicherung nach dem Umzug prüfen».
### 2. Ihre Anfrage geht an COLOS
Nach dem Absenden wird Ihre Anfrage an das Team weitergeleitet, damit es Sie kontaktieren kann.
Das Formular erstellt weder eine Police noch eine persönliche Prämie.
### 3. Sie klären die nächsten Schritte
Im Gespräch werden die Angaben geklärt, die für die Prüfung der passenden Möglichkeiten nötig sind.
Massgebend sind die Vertragsunterlagen des Versicherers, und die Entscheidung liegt bei Ihnen.
> Jetzt Anfrage senden

## Überprüfbare Unternehmensangaben
Wenn Sie eine Beratung anfragen, vertrauen Sie uns persönliche Daten an. Es ist verständlich, dass Sie wissen möchten, mit wem Sie es zu tun haben.
COLOS SA veröffentlicht ihre Geschäftsadresse, den Sitz in Evionnaz, das Verkaufsbüro in Renens und ihre rechtlichen Angaben.
Lesen Sie unser [Impressum](page:legal) und unsere [Datenschutzerklärung](page:privacy), bevor Sie das Formular ausfüllen.
Wir versprechen weder garantierte Einsparungen noch eine sofortige Offerte.
`),
  faq: {
    h2: 'Häufige Fragen zu unserer Versicherungsberatung bei Lausanne',
    items: faq(`
### Was macht ein Versicherungsbroker?
Ein Broker hilft Ihnen, Ihren Bedarf zu verstehen, Ihre Verträge zu lesen und Versicherungslösungen zu vergleichen. Die endgültige Wahl Ihrer Versicherung treffen Sie selbst.
### Hat COLOS eine Agentur in der Stadt Lausanne?
Nein. COLOS hat ein Verkaufsbüro in Renens, Rue de Lausanne 75, 1020 Renens, nahe Lausanne, sowie den Sitz in Evionnaz.
Sie können Ihre Anfrage über diese Seite senden, unabhängig von Ihrem Quartier oder Ihrer Gemeinde.
### Für welche Versicherungen kann ich Sie kontaktieren?
Krankenversicherung (Grund- und Zusatzversicherung), Auto, Hausrat, Privathaftpflicht, Leben und Vorsorge, Rechtsschutz, Reise und Tiere.
### Gilt der Prämienrechner für alle Versicherungen?
Nein. Der Prämienrechner vergleicht die auf Priminfo veröffentlichten Prämien der Grundversicherung. Für die anderen Versicherungen stellt Ihnen das Formular je nach gewählter Versicherung einige kurze Fragen.
### Was kostet eine Beratung?
Die Vergütung und allfällige Gebühren sind vor jeder Verpflichtung zu klären.
Wenn dieser Punkt für Sie wichtig ist, erwähnen Sie ihn direkt im Formular.
### Erhalte ich über das Formular sofort eine Offerte?
Nein. Das Formular leitet Ihre Anfrage an COLOS weiter, damit wir Sie kontaktieren und Ihren Bedarf klären können.
### Wird mit dem Formular mein bestehender Vertrag gekündigt?
Nein. Mit einer Kontaktanfrage wird keine Versicherung gekündigt und keine neue abgeschlossen.
### Welche Unterlagen sollte ich vorbereiten?
Für den Anfang genügen Ihr Name, eine Kontaktmöglichkeit und Ihr Anliegen.
Im Gespräch können Ihre aktuelle Police oder eine erhaltene Offerte hilfreich sein. Bitte übermitteln Sie keine medizinischen Daten über das Formular.
`),
  },
  closing: section(`
## Sie suchen einen Versicherungsbroker in der Region Lausanne?
Erklären Sie uns, was Sie verstehen oder überprüfen möchten.
Mit COLOS SA ist der erste Schritt einfach: Versicherung wählen, Kontaktdaten angeben und das Formular absenden.
> Beratung bei COLOS anfragen
~ COLOS SA – Verkaufsbüro: Rue de Lausanne 75, 1020 Renens. Sitz: Route du Simplon 51, 1902 Evionnaz.
`),
  more: {
    h2: 'Weitere Informationen',
    links: [
      ['Unsere Versicherungen', 'page:services'],
      ['Krankenversicherung in der Schweiz', 'page:health'],
      ['Prämienrechner', 'page:calculator'],
      ['Kontakt', 'page:contact'],
    ],
  },
}

export default body
