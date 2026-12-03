import type { Language } from './localized-routes'

// Enquiry types offered on public forms (stored as the lead's insurance_category).
// Health is handled with the premium calculator; every other insurance line uses the
// request form with a few line-specific questions. Historical values stay valid in stored
// data. File name kept for import stability.
export const healthIntents = [
  'basic_health',
  'supplementary_health',
  'premium_review',
  'franchise_model',
  'switch_health',
  'family_children',
  'new_to_switzerland',
] as const
export const otherIntents = [
  'car',
  'household',
  'liability',
  'life_pension',
  'legal_protection',
  'travel',
  'pets',
] as const
export const leadIntents = [
  ...healthIntents,
  ...otherIntents,
  'general_health_question',
] as const
export type HealthIntent = (typeof healthIntents)[number]
export type LeadIntent = (typeof leadIntents)[number]

type Labels = Record<LeadIntent, string>
const labels: Record<Language, Labels> = {
  fr: {
    basic_health: 'Assurance maladie de base (LAMal)',
    supplementary_health: 'Assurance complémentaire santé',
    premium_review: 'Vérifier ma prime maladie',
    franchise_model: 'Franchise ou modèle de soins',
    switch_health: 'Changer de caisse maladie',
    family_children: 'Assurance maladie famille et enfants',
    new_to_switzerland: 'Nouvel arrivant en Suisse',
    car: 'Assurance voiture / moto',
    household: 'Assurance ménage',
    liability: 'Responsabilité civile privée',
    life_pension: 'Assurance vie et prévoyance (3e pilier)',
    legal_protection: 'Protection juridique',
    travel: 'Assurance voyage',
    pets: 'Assurance animaux',
    general_health_question: 'Autre demande',
  },
  de: {
    basic_health: 'Grundversicherung (KVG)',
    supplementary_health: 'Zusatzversicherung',
    premium_review: 'Krankenkassenprämie prüfen',
    franchise_model: 'Franchise oder Versicherungsmodell',
    switch_health: 'Krankenkasse wechseln',
    family_children: 'Krankenkasse für Familie und Kinder',
    new_to_switzerland: 'Neu in der Schweiz',
    car: 'Auto- / Motorradversicherung',
    household: 'Hausratversicherung',
    liability: 'Privathaftpflicht',
    life_pension: 'Lebensversicherung und Vorsorge (Säule 3)',
    legal_protection: 'Rechtsschutz',
    travel: 'Reiseversicherung',
    pets: 'Tierversicherung',
    general_health_question: 'Anderes Anliegen',
  },
  en: {
    basic_health: 'Basic health insurance (KVG/LAMal)',
    supplementary_health: 'Supplementary health insurance',
    premium_review: 'Review my health premium',
    franchise_model: 'Deductible or care model',
    switch_health: 'Switch health insurer',
    family_children: 'Family and children health insurance',
    new_to_switzerland: 'New to Switzerland',
    car: 'Car / motorbike insurance',
    household: 'Household contents insurance',
    liability: 'Personal liability insurance',
    life_pension: 'Life insurance and pension (pillar 3)',
    legal_protection: 'Legal protection insurance',
    travel: 'Travel insurance',
    pets: 'Pet insurance',
    general_health_question: 'Other request',
  },
  it: {
    basic_health: 'Assicurazione malattia di base (LAMal)',
    supplementary_health: 'Assicurazione complementare malattia',
    premium_review: 'Verificare il mio premio malattia',
    franchise_model: 'Franchigia o modello assicurativo',
    switch_health: 'Cambiare cassa malati',
    family_children: 'Assicurazione malattia per famiglia e figli',
    new_to_switzerland: 'Nuovo arrivo in Svizzera',
    car: 'Assicurazione auto / moto',
    household: 'Assicurazione economia domestica',
    liability: 'Responsabilità civile privata',
    life_pension: 'Assicurazione vita e previdenza (3° pilastro)',
    legal_protection: 'Protezione giuridica',
    travel: 'Assicurazione viaggio',
    pets: 'Assicurazione animali',
    general_health_question: 'Altra richiesta',
  },
}
const groupLabels = {
  fr: ['Assurance maladie', 'Autres assurances'],
  de: ['Krankenversicherung', 'Weitere Versicherungen'],
  en: ['Health insurance', 'Other insurance'],
  it: ['Assicurazione malattia', 'Altre assicurazioni'],
}
const pick = <T,>(record: Record<Language, T>, lang: Language) =>
  record[lang]

export function healthIntentOptions(lang: Language) {
  return leadIntents.map((id) => ({ id, label: pick(labels, lang)[id] }))
}

// Grouped options for the request form (<optgroup>).
export function intentGroups(lang: Language) {
  const l = pick(labels, lang)
  const [health, other] = pick(groupLabels, lang)
  return [
    { label: health, options: healthIntents.map((id) => ({ id, label: l[id] })) },
    {
      label: other,
      options: [...otherIntents, 'general_health_question' as const].map((id) => ({ id, label: l[id] })),
    },
  ]
}

export function intentLabel(id: string, lang: Language) {
  return pick(labels, lang)[id as LeadIntent] ?? id
}

// Lead categories accepted by the APIs: the form intents plus the calculator's `basic-health`.
export function isSupportedCategory(category: string) {
  return category === 'basic-health' || (leadIntents as readonly string[]).includes(category)
}

// Page categories from the route registry → default form intent.
const pageCategoryIntent: Record<string, LeadIntent> = {
  'basic-health': 'basic_health',
  car: 'car',
  home: 'household',
  'private-liability': 'liability',
  life: 'life_pension',
  juridique: 'legal_protection',
  travel: 'travel',
  animaux: 'pets',
}
export function defaultIntent(category: string): LeadIntent | '' {
  if ((leadIntents as readonly string[]).includes(category)) return category as LeadIntent
  return pageCategoryIntent[category] ?? ''
}

// Only these broad product lines leave the form in measurement events.
export function insuranceLine(category = '') {
  const intent = defaultIntent(category)
  if ((healthIntents as readonly string[]).includes(intent)) return 'health'
  return (otherIntents as readonly string[]).includes(intent) ? intent : 'unspecified'
}

// Optional line-specific questions (no health data). Answers are appended to the message.
type Question = { id: string; label: string; options?: string[]; year?: boolean }
type QuestionSet = Partial<Record<LeadIntent, Question[]>>
const questions: Record<Language, QuestionSet> = {
  fr: {
    car: [
      { id: 'vehicle', label: 'Véhicule', options: ['Voiture', 'Moto / scooter', 'Camping-car', 'Autre'] },
      { id: 'year', label: 'Année de première mise en circulation', year: true },
      { id: 'cover', label: 'Couverture souhaitée', options: ['RC uniquement', 'RC + casco partielle', 'RC + casco complète', 'Je ne sais pas encore'] },
      { id: 'leasing', label: 'Véhicule en leasing ?', options: ['Oui', 'Non'] },
    ],
    household: [
      { id: 'housing', label: 'Logement', options: ['Appartement', 'Maison'] },
      { id: 'rooms', label: 'Nombre de pièces', options: ['1 à 2', '3 à 4', '5 et plus'] },
      { id: 'liability', label: 'Ajouter la responsabilité civile privée ?', options: ['Oui', 'Non', 'Déjà assurée'] },
    ],
    liability: [
      { id: 'who', label: 'Personnes à assurer', options: ['Moi seul·e', 'Couple', 'Famille'] },
      { id: 'insured', label: 'Déjà assuré·e en RC privée ?', options: ['Oui', 'Non'] },
    ],
    life_pension: [
      { id: 'goal', label: 'Objectif', options: ['Protéger mes proches (capital décès)', 'Épargne pilier 3a', 'Épargne pilier 3b', 'Je ne sais pas encore'] },
      { id: 'birth', label: 'Année de naissance', year: true },
      { id: 'status', label: 'Situation professionnelle', options: ['Salarié·e', 'Indépendant·e', 'Autre'] },
    ],
    legal_protection: [
      { id: 'areas', label: 'Domaines', options: ['Privé', 'Circulation', 'Privé et circulation'] },
      { id: 'who', label: 'Personnes à assurer', options: ['Moi seul·e', 'Famille'] },
    ],
    travel: [
      { id: 'need', label: 'Besoin', options: ['Frais d’annulation', 'Assistance et rapatriement', 'Les deux'] },
      { id: 'trips', label: 'Voyages par an', options: ['1', '2 à 3', '4 et plus'] },
      { id: 'who', label: 'Personnes à assurer', options: ['Moi seul·e', 'Famille'] },
    ],
    pets: [
      { id: 'animal', label: 'Animal', options: ['Chien', 'Chat', 'Autre'] },
      { id: 'age', label: 'Âge de l’animal', options: ['Moins d’un an', '1 à 7 ans', '8 ans et plus'] },
    ],
    supplementary_health: [
      { id: 'interest', label: 'Intérêt principal', options: ['Hospitalisation (demi-privée / privée)', 'Soins dentaires', 'Médecines complémentaires', 'Lunettes et lentilles', 'Autre'] },
      { id: 'basic', label: 'Assurance de base en Suisse', options: ['Oui, déjà assuré·e', 'Non / nouvel arrivant'] },
    ],
  },
  de: {
    car: [
      { id: 'vehicle', label: 'Fahrzeug', options: ['Auto', 'Motorrad / Roller', 'Wohnmobil', 'Anderes'] },
      { id: 'year', label: 'Jahr der ersten Inverkehrsetzung', year: true },
      { id: 'cover', label: 'Gewünschte Deckung', options: ['Nur Haftpflicht', 'Haftpflicht + Teilkasko', 'Haftpflicht + Vollkasko', 'Noch unklar'] },
      { id: 'leasing', label: 'Leasingfahrzeug?', options: ['Ja', 'Nein'] },
    ],
    household: [
      { id: 'housing', label: 'Wohnung', options: ['Wohnung', 'Haus'] },
      { id: 'rooms', label: 'Anzahl Zimmer', options: ['1 bis 2', '3 bis 4', '5 und mehr'] },
      { id: 'liability', label: 'Privathaftpflicht dazu?', options: ['Ja', 'Nein', 'Bereits versichert'] },
    ],
    liability: [
      { id: 'who', label: 'Zu versichernde Personen', options: ['Nur ich', 'Paar', 'Familie'] },
      { id: 'insured', label: 'Bereits privathaftpflichtversichert?', options: ['Ja', 'Nein'] },
    ],
    life_pension: [
      { id: 'goal', label: 'Ziel', options: ['Angehörige absichern (Todesfallkapital)', 'Sparen Säule 3a', 'Sparen Säule 3b', 'Noch unklar'] },
      { id: 'birth', label: 'Geburtsjahr', year: true },
      { id: 'status', label: 'Erwerbssituation', options: ['Angestellt', 'Selbständig', 'Andere'] },
    ],
    legal_protection: [
      { id: 'areas', label: 'Bereiche', options: ['Privat', 'Verkehr', 'Privat und Verkehr'] },
      { id: 'who', label: 'Zu versichernde Personen', options: ['Nur ich', 'Familie'] },
    ],
    travel: [
      { id: 'need', label: 'Bedarf', options: ['Annullierungskosten', 'Assistance und Rücktransport', 'Beides'] },
      { id: 'trips', label: 'Reisen pro Jahr', options: ['1', '2 bis 3', '4 und mehr'] },
      { id: 'who', label: 'Zu versichernde Personen', options: ['Nur ich', 'Familie'] },
    ],
    pets: [
      { id: 'animal', label: 'Tier', options: ['Hund', 'Katze', 'Anderes'] },
      { id: 'age', label: 'Alter des Tiers', options: ['Unter 1 Jahr', '1 bis 7 Jahre', '8 Jahre und älter'] },
    ],
    supplementary_health: [
      { id: 'interest', label: 'Hauptinteresse', options: ['Spital (halbprivat / privat)', 'Zahnbehandlungen', 'Komplementärmedizin', 'Brillen und Kontaktlinsen', 'Anderes'] },
      { id: 'basic', label: 'Grundversicherung in der Schweiz', options: ['Ja, bereits versichert', 'Nein / neu in der Schweiz'] },
    ],
  },
  en: {
    car: [
      { id: 'vehicle', label: 'Vehicle', options: ['Car', 'Motorbike / scooter', 'Motorhome', 'Other'] },
      { id: 'year', label: 'Year of first registration', year: true },
      { id: 'cover', label: 'Cover wanted', options: ['Liability only', 'Liability + partial comprehensive', 'Liability + fully comprehensive', 'Not sure yet'] },
      { id: 'leasing', label: 'Leased vehicle?', options: ['Yes', 'No'] },
    ],
    household: [
      { id: 'housing', label: 'Home', options: ['Flat', 'House'] },
      { id: 'rooms', label: 'Number of rooms', options: ['1 to 2', '3 to 4', '5 or more'] },
      { id: 'liability', label: 'Add personal liability?', options: ['Yes', 'No', 'Already insured'] },
    ],
    liability: [
      { id: 'who', label: 'People to insure', options: ['Just me', 'Couple', 'Family'] },
      { id: 'insured', label: 'Already have personal liability cover?', options: ['Yes', 'No'] },
    ],
    life_pension: [
      { id: 'goal', label: 'Goal', options: ['Protect my family (death benefit)', 'Pillar 3a savings', 'Pillar 3b savings', 'Not sure yet'] },
      { id: 'birth', label: 'Year of birth', year: true },
      { id: 'status', label: 'Employment status', options: ['Employed', 'Self-employed', 'Other'] },
    ],
    legal_protection: [
      { id: 'areas', label: 'Areas', options: ['Private', 'Traffic', 'Private and traffic'] },
      { id: 'who', label: 'People to insure', options: ['Just me', 'Family'] },
    ],
    travel: [
      { id: 'need', label: 'Need', options: ['Cancellation costs', 'Assistance and repatriation', 'Both'] },
      { id: 'trips', label: 'Trips per year', options: ['1', '2 to 3', '4 or more'] },
      { id: 'who', label: 'People to insure', options: ['Just me', 'Family'] },
    ],
    pets: [
      { id: 'animal', label: 'Animal', options: ['Dog', 'Cat', 'Other'] },
      { id: 'age', label: 'Age of the animal', options: ['Under 1 year', '1 to 7 years', '8 years or older'] },
    ],
    supplementary_health: [
      { id: 'interest', label: 'Main interest', options: ['Hospital (semi-private / private)', 'Dental care', 'Complementary medicine', 'Glasses and lenses', 'Other'] },
      { id: 'basic', label: 'Basic health insurance in Switzerland', options: ['Yes, already insured', 'No / new to Switzerland'] },
    ],
  },
  it: {
    car: [
      { id: 'vehicle', label: 'Veicolo', options: ['Auto', 'Moto / scooter', 'Camper', 'Altro'] },
      { id: 'year', label: 'Anno della prima messa in circolazione', year: true },
      { id: 'cover', label: 'Copertura desiderata', options: ['Solo RC', 'RC + casco parziale', 'RC + casco totale', 'Non lo so ancora'] },
      { id: 'leasing', label: 'Veicolo in leasing?', options: ['Sì', 'No'] },
    ],
    household: [
      { id: 'housing', label: 'Abitazione', options: ['Appartamento', 'Casa'] },
      { id: 'rooms', label: 'Numero di locali', options: ['Da 1 a 2', 'Da 3 a 4', '5 e più'] },
      { id: 'liability', label: 'Aggiungere la responsabilità civile privata?', options: ['Sì', 'No', 'Già assicurato/a'] },
    ],
    liability: [
      { id: 'who', label: 'Persone da assicurare', options: ['Solo io', 'Coppia', 'Famiglia'] },
      { id: 'insured', label: 'Già assicurato/a in RC privata?', options: ['Sì', 'No'] },
    ],
    life_pension: [
      { id: 'goal', label: 'Obiettivo', options: ['Proteggere i miei cari (capitale in caso di decesso)', 'Risparmio pilastro 3a', 'Risparmio pilastro 3b', 'Non lo so ancora'] },
      { id: 'birth', label: 'Anno di nascita', year: true },
      { id: 'status', label: 'Situazione professionale', options: ['Dipendente', 'Indipendente', 'Altro'] },
    ],
    legal_protection: [
      { id: 'areas', label: 'Ambiti', options: ['Privato', 'Circolazione', 'Privato e circolazione'] },
      { id: 'who', label: 'Persone da assicurare', options: ['Solo io', 'Famiglia'] },
    ],
    travel: [
      { id: 'need', label: 'Esigenza', options: ['Spese di annullamento', 'Assistenza e rimpatrio', 'Entrambi'] },
      { id: 'trips', label: 'Viaggi all’anno', options: ['1', 'Da 2 a 3', '4 e più'] },
      { id: 'who', label: 'Persone da assicurare', options: ['Solo io', 'Famiglia'] },
    ],
    pets: [
      { id: 'animal', label: 'Animale', options: ['Cane', 'Gatto', 'Altro'] },
      { id: 'age', label: 'Età dell’animale', options: ['Meno di un anno', 'Da 1 a 7 anni', '8 anni e più'] },
    ],
    supplementary_health: [
      { id: 'interest', label: 'Interesse principale', options: ['Ospedale (semiprivato / privato)', 'Cure dentarie', 'Medicina complementare', 'Occhiali e lenti', 'Altro'] },
      { id: 'basic', label: 'Assicurazione di base in Svizzera', options: ['Sì, già assicurato/a', 'No / nuovo arrivo'] },
    ],
  },
}

export function intentQuestions(intent: string, lang: Language): Question[] {
  return pick(questions, lang)[intent as LeadIntent] ?? []
}
