import type { Language } from './localized-routes'

type Coverage = {
  compare: string
  prepare: string
  faq: [string, string][]
}

export const coverage: Record<string, Record<Language, Coverage>> = {
  health: {
    fr: {
      compare:
        'Les prestations de l’assurance obligatoire des soins (LAMal) sont définies par la loi. Le modèle précise notamment qui contacter en premier. Comparez la prime et les frais à votre charge selon la franchise, ainsi que l’accès aux cabinets qui vous intéressent.',
      prepare:
        'Préparez votre commune de résidence, votre franchise et le nom du modèle actuel. Pour une complémentaire (LCA), examinez à part les prestations, les réserves et la confirmation d’admission avant de résilier.',
      faq: [
        [
          'Dois-je déplacer ma complémentaire avec ma base ?',
          'Vous pouvez avoir deux assureurs différents. Une résiliation de la base ne résilie pas la complémentaire.',
        ],
        [
          'Le médecin de famille est-il toujours accepté ?',
          'Demandez si votre cabinet figure dans le réseau du modèle retenu avant de confirmer le changement.',
        ],
      ],
    },
    de: {
      compare:
        'Die obligatorische Grundversicherung nach KVG hat einen gesetzlich festgelegten Leistungskatalog. Für die Wahl zählen unter anderem Franchise, Prämie und erste Anlaufstelle im Krankheitsfall. Prüfen Sie beim Hausarztmodell, ob Ihre Praxis im Netz ist.',
      prepare:
        'Bringen Sie Ihre aktuelle Police mit Modell und Franchise zum Gespräch mit. Zusatzversicherungen nach VVG werden gesondert geprüft. Warten Sie bei einem Ersatz auf die schriftliche Aufnahmebestätigung mit den vereinbarten Bedingungen.',
      faq: [
        [
          'Muss die Zusatzversicherung bei derselben Kasse sein?',
          'Grund- und Zusatzversicherung können bei verschiedenen Versicherern geführt werden. Prüfen Sie die Verträge einzeln.',
        ],
        [
          'Was vergleicht der Prämienrechner?',
          'Er zeigt Prämien der Grundversicherung für Ihren Wohnort und Ihre Angaben. Die Leistungen einer Zusatzversicherung sind separat zu vergleichen.',
        ],
      ],
    },
    it: {
      compare:
        'Le prestazioni dell’assicurazione obbligatoria delle cure secondo la LAMal sono definite dalla legge. Il modello stabilisce anche a chi rivolgersi per primo. Confronti premio e franchigia, verificando che il suo medico sia ammesso nel modello.',
      prepare:
        'Porti la polizza con comune di domicilio, franchigia e modello. Per una complementare secondo la LCA esamini prestazioni, riserve e accettazione scritta prima di disdire la copertura attuale.',
      faq: [
        [
          'Posso mantenere la complementare presso un’altra cassa?',
          'Sì. Base e complementare sono contratti distinti e possono essere gestiti da assicuratori diversi.',
        ],
        [
          'Come verifico la scelta del medico?',
          'Controlli l’elenco degli studi convenzionati e chieda all’assicuratore una conferma per il modello scelto.',
        ],
      ],
    },
    en: {
      compare:
        'Compulsory basic insurance under the KVG/LAMal covers statutory benefits. Compare premiums, annual deductible and the care model’s first point of contact. Check whether your chosen practice participates in the network.',
      prepare:
        'Bring your current policy and municipality of residence. Supplementary insurance under the VVG/LCA has its own benefits and admission terms. Obtain written acceptance and check any exclusions before cancelling existing supplementary cover.',
      faq: [
        [
          'Can I keep supplementary cover with another insurer?',
          'Yes. Your basic and supplementary policies can be with different insurers and have separate cancellation conditions.',
        ],
        [
          'Does the premium calculator include supplementary benefits?',
          'It compares basic insurance premiums. Ask the adviser to review any supplementary benefits separately.',
        ],
      ],
    },
  },
}
