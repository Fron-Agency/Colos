import type { Language } from './localized-routes'

export type Guide = {
  path: string
  title: string
  description: string
  compare: string
  prepare: string
  faq: [string, string][]
}
type Topic = {
  id: string
  category: string
  editions: Partial<Record<Language, Guide>>
}

// Placeholder drafts written before the editorial documents arrived. Each topic moves to
// content/landing once its supplied document is integrated; never published from here.
export const guides: Topic[] = [
  {
    id: 'switch-car',
    category: 'car',
    editions: {
      de: {
        path: '/de/autoversicherung-wechseln',
        title: 'Autoversicherung wechseln',
        description:
          'Stimmen Sie Kündigungsgrund, Deckungsbeginn und Versicherungsnachweis aufeinander ab, bevor Sie Ihren Autoversicherer wechseln.',
        compare:
          'Bei einem Fahrzeugwechsel stellen sich andere Fragen als am regulären Vertragsende. Lesen Sie Ablaufdatum, Kündigungsfrist und besondere Kündigungsrechte in der aktuellen Police. Eine günstigere Offerte allein beendet den bestehenden Vertrag nicht.',
        prepare:
          'Legen Sie den Fahrzeugausweis, die Police und eine allfällige Änderungsmitteilung bereit. Klären Sie mit beiden Versicherern die konkreten Daten und die elektronische Meldung ans Strassenverkehrsamt. Bei Leasing prüfen Sie vorab die verlangte Kaskodeckung.',
        faq: [
          [
            'Kann ich mit der neuen Offerte sofort fahren?',
            'Lassen Sie Beginn und Umfang der Deckung schriftlich bestätigen. Die Offerte allein ersetzt den Versicherungsnachweis für die Zulassung nicht.',
          ],
          [
            'Was sollte ich zur Beratung mitbringen?',
            'Die bisherige Police, das gewünschte Wechseldatum und Angaben dazu, ob Sie dasselbe Fahrzeug behalten oder ersetzen.',
          ],
        ],
      },
    },
  },
  {
    id: 'liability',
    category: 'private-liability',
    editions: {
      de: {
        path: '/de/privathaftpflichtversicherung',
        title: 'Privathaftpflichtversicherungen vergleichen',
        description:
          'Prüfen Sie, welche Personen und Haftpflichtrisiken Ihre Police erfasst und wie sie mit Ansprüchen Dritter umgeht.',
        compare:
          'Die Privathaftpflicht prüft Ansprüche wegen Personen- oder Sachschäden, die Sie anderen zufügen. Sie kann berechtigte Forderungen übernehmen und unberechtigte abwehren. Vergleichen Sie Versicherungssumme, Selbstbehalt und Ausschlüsse für geliehene oder gemietete Sachen.',
        prepare:
          'Notieren Sie die Personen in Ihrem Haushalt und besondere Situationen wie Haustiere oder die gelegentliche Nutzung fremder Fahrzeuge. Besprechen Sie mit COLOS, ob die Police diese Risiken erfasst. Prüfen Sie Laufzeit und Kündigungsfrist einer vorhandenen Haushaltsversicherung.',
        faq: [
          [
            'Warum reicht meine Hausratversicherung nicht aus?',
            'Die Hausratdeckung betrifft eigene bewegliche Sachen. Die Privathaftpflicht betrifft Schadenersatzansprüche anderer Personen.',
          ],
          [
            'Sind alle Personen in meiner Wohnung versichert?',
            'Massgebend ist die Definition des versicherten Personenkreises. Prüfen Sie insbesondere Wohngemeinschaften, erwachsene Kinder und einen geplanten Umzug.',
          ],
        ],
      },
    },
  },
  {
    id: 'lausanne',
    category: 'other',
    editions: {
      fr: {
        path: '/courtier-assurance-lausanne',
        title: 'Conseil en assurances pour la région lausannoise',
        description:
          'Vous habitez Lausanne ou ses environs et souhaitez faire le point sur vos assurances ? Adressez votre demande de rendez-vous à COLOS SA.',
        compare:
          'Pour revoir une police après un déménagement, préparez la nouvelle commune de domicile, la date du changement et la liste des personnes concernées. Ces informations aident à examiner votre assurance ménage et, séparément, les primes de votre assurance maladie.',
        prepare:
          'COLOS SA indique un bureau de vente à la rue de Lausanne 75, 1020 Renens, et son siège à Evionnaz. Appelez le +41 21 552 60 22 ou utilisez le formulaire pour convenir du lieu et des modalités de l’entretien avant de vous déplacer.',
        faq: [
          [
            'Où se situe le bureau de vente indiqué par COLOS ?',
            'Il se situe à Renens. Les coordonnées figurent dans les mentions légales de COLOS SA.',
          ],
          [
            'Que faut-il préciser lors de ma demande ?',
            'Indiquez votre commune, le sujet à examiner et un moyen de vous joindre. Demandez au conseiller de confirmer la modalité et l’adresse du rendez-vous.',
          ],
        ],
      },
    },
  },
]
