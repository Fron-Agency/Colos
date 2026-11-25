import type { Language } from './localized-routes'

// Health-only enquiry intents for public forms (spec §7.2). Values are stored as the
// lead's insurance_category; historical values (car, life, …) stay valid in stored data
// but are no longer offered. `supplementary_health` is added only once the business
// confirms that supplementary health insurance is actually offered.
export const healthIntents = [
  'basic_health',
  'premium_review',
  'franchise_model',
  'switch_health',
  'family_children',
  'new_to_switzerland',
  'general_health_question',
] as const
export type HealthIntent = (typeof healthIntents)[number]

const labels: Record<Language, Record<HealthIntent, string>> = {
  fr: {
    basic_health: 'Assurance de base (LAMal)',
    premium_review: 'Vérifier ma prime 2027',
    franchise_model: 'Franchise ou modèle de soins',
    switch_health: 'Changer de caisse maladie',
    family_children: 'Famille et enfants',
    new_to_switzerland: 'Nouvel arrivant en Suisse',
    general_health_question: 'Autre question sur l’assurance maladie',
  },
  de: {
    basic_health: 'Grundversicherung (KVG)',
    premium_review: 'Prämie 2027 prüfen',
    franchise_model: 'Franchise oder Versicherungsmodell',
    switch_health: 'Krankenkasse wechseln',
    family_children: 'Familie und Kinder',
    new_to_switzerland: 'Neu in der Schweiz',
    general_health_question: 'Andere Frage zur Krankenversicherung',
  },
  en: {
    basic_health: 'Basic health insurance (KVG/LAMal)',
    premium_review: 'Review my 2027 premium',
    franchise_model: 'Deductible or care model',
    switch_health: 'Switch health insurer',
    family_children: 'Family and children',
    new_to_switzerland: 'New to Switzerland',
    general_health_question: 'Other health insurance question',
  },
  it: {
    basic_health: 'Assicurazione di base (LAMal)',
    premium_review: 'Verificare il mio premio 2027',
    franchise_model: 'Franchigia o modello di cura',
    switch_health: 'Cambiare cassa malati',
    family_children: 'Famiglia e figli',
    new_to_switzerland: 'Nuovo arrivato in Svizzera',
    general_health_question: 'Altra domanda sull’assicurazione malattia',
  },
}

export function healthIntentOptions(lang: Language) {
  return healthIntents.map((id) => ({ id, label: labels[lang][id] }))
}

// Lead categories accepted by the APIs: the form intents plus the calculator's
// `basic-health`. Anything else (car, travel, life, …) is rejected server-side.
export function isHealthCategory(category: string) {
  return (
    category === 'basic-health' ||
    (healthIntents as readonly string[]).includes(category)
  )
}

// Page categories from the route registry → default form intent.
export function defaultIntent(category: string): HealthIntent | '' {
  if ((healthIntents as readonly string[]).includes(category))
    return category as HealthIntent
  return category === 'basic-health' ? 'basic_health' : ''
}
