// Household (multi-person) helpers shared by the calculator and /api/quote.
// Priminfo prices every person separately, so a household offer is the sum of
// each person's premium for the same insurer and product.

export const PERSON_RELATIONS = [
  'SELF',
  'PARTNER',
  'CHILD',
  'PARENT',
  'SIBLING',
  'OTHER',
] as const
export type PersonRelation = (typeof PERSON_RELATIONS)[number]

export const MAX_PERSONS = 8
export const ADULT_FRANCHISES = [300, 500, 1000, 1500, 2000, 2500]
export const CHILD_FRANCHISES = [0, 100, 200, 300, 400, 500, 600]

// Priminfo publishes next year's premiums from late September onwards.
export function premiumYear(now = new Date()) {
  return now.getMonth() >= 8 ? now.getFullYear() + 1 : now.getFullYear()
}

// Children's tariff applies up to the year a person turns 18.
export function isChild(yearOfBirth: number, now = new Date()) {
  return premiumYear(now) - yearOfBirth <= 18
}

export function franchiseOptions(yearOfBirth: number) {
  return Number.isFinite(yearOfBirth) && yearOfBirth > 0 && isChild(yearOfBirth)
    ? CHILD_FRANCHISES
    : ADULT_FRANCHISES
}

export function validBirthYear(yearOfBirth: number, now = new Date()) {
  return (
    Number.isInteger(yearOfBirth) &&
    yearOfBirth >= 1900 &&
    yearOfBirth <= now.getFullYear()
  )
}

export type HouseholdPerson = {
  id: string
  relation: PersonRelation
  firstName: string
  birthYear: string
  franchise: number
  accident: boolean
  continues: boolean
}

export type PremiumRowLike = {
  insurer: string
  model: string
  source_model: string
  monthly_premium_value: number
  monthly_total_value: number
  yearly_premium_value: number
  yearly_total_value: number
  monthly_premium: string
  monthly_rebate: string
  monthly_total: string
  yearly_premium: string
  yearly_rebate: string
  yearly_total: string
}

export type HouseholdRow<T extends PremiumRowLike> = T & {
  // Each person's row for this offer, in the same order as the persons.
  perPerson: T[]
}

const chf = new Intl.NumberFormat('de-CH', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function parseAmount(value: string) {
  let normalized = value.replace(/[^\d.,-]/g, '')
  normalized = normalized.includes('.')
    ? normalized.replace(/,/g, '')
    : normalized.replace(',', '.')
  const parsed = Number(normalized)
  return Number.isFinite(parsed) ? parsed : 0
}

const rowKey = (row: PremiumRowLike) =>
  `${row.insurer}\u0000${row.model}\u0000${row.source_model}`

// Keeps only the offers available to every person and adds their premiums up.
export function combineHousehold<T extends PremiumRowLike>(
  perPersonRows: T[][],
): HouseholdRow<T>[] {
  if (perPersonRows.length === 0) return []
  const maps = perPersonRows.map(
    (rows) => new Map(rows.map((row) => [rowKey(row), row])),
  )
  const combined: HouseholdRow<T>[] = []

  for (const [key, first] of maps[0]) {
    const rows = maps.map((map) => map.get(key))
    if (rows.some((row) => !row)) continue
    const parts = rows as T[]
    const sum = (pick: (row: T) => number) =>
      parts.reduce((total, row) => total + pick(row), 0)
    const monthlyRebate = sum((row) => parseAmount(row.monthly_rebate))
    const yearlyRebate = sum((row) => parseAmount(row.yearly_rebate))

    combined.push({
      ...first,
      monthly_premium_value: sum((row) => row.monthly_premium_value),
      monthly_total_value: sum((row) => row.monthly_total_value),
      yearly_premium_value: sum((row) => row.yearly_premium_value),
      yearly_total_value: sum((row) => row.yearly_total_value),
      monthly_premium: chf.format(sum((row) => row.monthly_premium_value)),
      monthly_rebate: chf.format(monthlyRebate),
      monthly_total: chf.format(sum((row) => row.monthly_total_value)),
      yearly_premium: chf.format(sum((row) => row.yearly_premium_value)),
      yearly_rebate: chf.format(yearlyRebate),
      yearly_total: chf.format(sum((row) => row.yearly_total_value)),
      perPerson: parts,
    })
  }

  return combined.sort(
    (a, b) =>
      a.monthly_premium_value - b.monthly_premium_value ||
      a.insurer.localeCompare(b.insurer, 'de'),
  )
}

type Lang = 'fr' | 'de' | 'en' | 'it'

export const householdText: Record<
  Lang,
  {
    personsHeading: string
    personsSubtext: string
    person: string
    relationLabel: string
    relations: Record<PersonRelation, string>
    firstNameLabel: string
    firstNamePlaceholder: string
    accidentLabel: string
    yes: string
    no: string
    franchiseLabel: string
    childTariff: string
    addPerson: string
    removePerson: string
    maxPersons: string
    householdTotal: string
    breakdown: string
    noCommonOffers: string
    continueHeading: string
    continueHint: string
    continueRequired: string
    continuingTotal: string
    sourceNote: string
    sourceLink: string
    sourceUrl: string
  }
> = {
  fr: {
    personsHeading: 'Personnes à assurer',
    personsSubtext:
      'Ajoutez votre conjoint, vos enfants ou vos parents pour comparer toute la famille.',
    person: 'Personne {n}',
    relationLabel: 'Lien',
    relations: {
      SELF: 'Moi',
      PARTNER: 'Conjoint·e / partenaire',
      CHILD: 'Enfant',
      PARENT: 'Mère / père',
      SIBLING: 'Frère / sœur',
      OTHER: 'Autre',
    },
    firstNameLabel: 'Prénom (facultatif)',
    firstNamePlaceholder: 'p. ex. Marie',
    accidentLabel: 'Couverture accident',
    yes: 'Oui',
    no: 'Non',
    franchiseLabel: 'Franchise',
    childTariff: 'Tarif enfant',
    addPerson: 'Ajouter une personne',
    removePerson: 'Retirer',
    maxPersons: 'Maximum {n} personnes.',
    householdTotal: 'Total pour {n} personnes',
    breakdown: 'Détail par personne',
    noCommonOffers:
      'Aucune offre ne couvre toutes les personnes avec ces réglages.',
    continueHeading: 'Qui souhaite recevoir une offre ?',
    continueHint:
      'Cochez les personnes qui poursuivent la demande d’assurance (au moins une).',
    continueRequired: 'Sélectionnez au moins une personne.',
    continuingTotal: 'Total des personnes sélectionnées',
    sourceNote:
      'Primes de l’assurance de base publiées sur Priminfo (OFSP) pour votre profil. Montants indicatifs : seule l’offre de l’assureur fait foi.',
    sourceLink: 'Priminfo (OFSP)',
    sourceUrl: 'https://www.priminfo.admin.ch/fr/praemien',
  },
  de: {
    personsHeading: 'Zu versichernde Personen',
    personsSubtext:
      'Fügen Sie Partner/in, Kinder oder Eltern hinzu und vergleichen Sie die ganze Familie.',
    person: 'Person {n}',
    relationLabel: 'Beziehung',
    relations: {
      SELF: 'Ich',
      PARTNER: 'Ehepartner/in / Partner/in',
      CHILD: 'Kind',
      PARENT: 'Mutter / Vater',
      SIBLING: 'Bruder / Schwester',
      OTHER: 'Andere',
    },
    firstNameLabel: 'Vorname (optional)',
    firstNamePlaceholder: 'z. B. Anna',
    accidentLabel: 'Unfalldeckung',
    yes: 'Ja',
    no: 'Nein',
    franchiseLabel: 'Franchise',
    childTariff: 'Kindertarif',
    addPerson: 'Weitere Person hinzufügen',
    removePerson: 'Entfernen',
    maxPersons: 'Maximal {n} Personen.',
    householdTotal: 'Total für {n} Personen',
    breakdown: 'Aufteilung pro Person',
    noCommonOffers:
      'Kein Angebot deckt alle Personen mit diesen Einstellungen ab.',
    continueHeading: 'Wer möchte eine Offerte erhalten?',
    continueHint:
      'Wählen Sie die Personen, die mit der Versicherungsanfrage weitermachen (mindestens eine).',
    continueRequired: 'Bitte wählen Sie mindestens eine Person.',
    continuingTotal: 'Total der ausgewählten Personen',
    sourceNote:
      'Prämien der Grundversicherung gemäss Priminfo (BAG) für Ihr Profil. Unverbindliche Beträge: massgebend ist die Offerte des Versicherers.',
    sourceLink: 'Priminfo (BAG)',
    sourceUrl: 'https://www.priminfo.admin.ch/de/praemien',
  },
  en: {
    personsHeading: 'People to insure',
    personsSubtext:
      'Add your partner, children or parents to compare the whole family.',
    person: 'Person {n}',
    relationLabel: 'Relationship',
    relations: {
      SELF: 'Me',
      PARTNER: 'Spouse / partner',
      CHILD: 'Child',
      PARENT: 'Mother / father',
      SIBLING: 'Brother / sister',
      OTHER: 'Other',
    },
    firstNameLabel: 'First name (optional)',
    firstNamePlaceholder: 'e.g. Anna',
    accidentLabel: 'Accident cover',
    yes: 'Yes',
    no: 'No',
    franchiseLabel: 'Deductible',
    childTariff: 'Child tariff',
    addPerson: 'Add another person',
    removePerson: 'Remove',
    maxPersons: 'Up to {n} people.',
    householdTotal: 'Total for {n} people',
    breakdown: 'Breakdown per person',
    noCommonOffers: 'No offer covers every person with these settings.',
    continueHeading: 'Who wants to receive an offer?',
    continueHint:
      'Tick the people who continue with the insurance request (at least one).',
    continueRequired: 'Please select at least one person.',
    continuingTotal: 'Total for the selected people',
    sourceNote:
      'Basic health insurance premiums published on Priminfo (FOPH) for your profile. Indicative amounts: only the insurer’s offer is binding.',
    sourceLink: 'Priminfo (FOPH)',
    sourceUrl: 'https://www.priminfo.admin.ch/en/praemien',
  },
  it: {
    personsHeading: 'Persone da assicurare',
    personsSubtext:
      'Aggiunga il Suo partner, i Suoi figli o i Suoi genitori per confrontare tutta la famiglia.',
    person: 'Persona {n}',
    relationLabel: 'Relazione',
    relations: {
      SELF: 'Io',
      PARTNER: 'Coniuge / partner',
      CHILD: 'Figlio/a',
      PARENT: 'Madre / padre',
      SIBLING: 'Fratello / sorella',
      OTHER: 'Altro',
    },
    firstNameLabel: 'Nome (facoltativo)',
    firstNamePlaceholder: 'p. es. Maria',
    accidentLabel: 'Copertura infortuni',
    yes: 'Sì',
    no: 'No',
    franchiseLabel: 'Franchigia',
    childTariff: 'Tariffa per bambini',
    addPerson: 'Aggiungere un’altra persona',
    removePerson: 'Rimuovere',
    maxPersons: 'Al massimo {n} persone.',
    householdTotal: 'Totale per {n} persone',
    breakdown: 'Dettaglio per persona',
    noCommonOffers: 'Nessuna offerta copre tutte le persone con queste impostazioni.',
    continueHeading: 'Chi desidera ricevere un’offerta?',
    continueHint:
      'Selezioni le persone che proseguono con la richiesta d’assicurazione (almeno una).',
    continueRequired: 'Selezioni almeno una persona.',
    continuingTotal: 'Totale delle persone selezionate',
    sourceNote:
      'Premi dell’assicurazione di base pubblicati su Priminfo (UFSP) per il Suo profilo. Importi indicativi: fa fede solo l’offerta dell’assicuratore.',
    sourceLink: 'Priminfo (UFSP)',
    sourceUrl: 'https://www.priminfo.admin.ch/it/praemien',
  },
}
