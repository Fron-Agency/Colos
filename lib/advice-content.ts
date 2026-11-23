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

export const guides: Topic[] = [
  {
    id: 'switch-health',
    category: 'basic-health',
    editions: {
      fr: {
        path: '/changer-caisse-maladie',
        title: 'Changer de caisse maladie en Suisse',
        description:
          'Préparez le passage à une autre caisse pour l’assurance de base, de la comparaison des primes à la confirmation de continuité.',
        compare:
          'Commencez par votre avis de prime et la police actuelle. Comparez une même franchise et vérifiez la liste de médecins du nouveau modèle. Pour un changement au 1er janvier, vérifiez le délai de réception de la résiliation indiqué par l’OFSP et les conditions de votre situation.',
        prepare:
          'Demandez l’affiliation à la nouvelle caisse et conservez les confirmations ainsi qu’une preuve de réception de votre résiliation. Lors du conseil, nous pouvons relire la chronologie avec vous. Gardez les démarches de la complémentaire LCA dans un dossier distinct.',
        faq: [
          [
            'Puis-je garder ma complémentaire ?',
            'Oui. Le changement de caisse pour la LAMal ne nécessite pas de déplacer la complémentaire.',
          ],
          [
            'Quelles pièces préparer ?',
            'L’avis de prime, la police actuelle et la désignation exacte du nouveau modèle permettent de vérifier la franchise et les dates. Ne transmettez pas de dossier médical dans le formulaire.',
          ],
        ],
      },
      de: {
        path: '/de/krankenkasse-wechseln',
        title: 'Krankenkasse wechseln in der Schweiz',
        description:
          'Planen Sie den Wechsel der Grundversicherung mit einem Vergleich der Modelle, der Kündigung und den Bestätigungen beider Kassen.',
        compare:
          'Nehmen Sie die neue Prämienmitteilung zur Hand. Vergleichen Sie für Ihren Wohnort dieselbe Franchise und prüfen Sie, ob Ihre Arztpraxis im neuen Modell zugelassen ist. Für einen Wechsel auf den 1. Januar ist der rechtzeitige Eingang der Kündigung bei der bisherigen Kasse entscheidend. Prüfen Sie die aktuellen Hinweise des BAG.',
        prepare:
          'Melden Sie sich bei der neuen Kasse an und bewahren Sie die Bestätigung sowie den Zustellnachweis Ihrer Kündigung auf. COLOS kann mit Ihnen die einzelnen Schritte durchgehen. Behandeln Sie Zusatzversicherungen nach VVG getrennt und klären Sie eine neue Aufnahme vor der Kündigung.',
        faq: [
          [
            'Wird meine Zusatzversicherung automatisch gekündigt?',
            'Nein. Grund- und Zusatzversicherung sind separate Verträge. Sie können die Zusatzversicherung bei der bisherigen Gesellschaft behalten.',
          ],
          [
            'Welche Unterlagen helfen beim Wechsel?',
            'Prämienmitteilung, aktuelle Police und die genaue Bezeichnung des gewünschten Modells. Medizinische Unterlagen gehören nicht in das Kontaktformular.',
          ],
        ],
      },
    },
  },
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
