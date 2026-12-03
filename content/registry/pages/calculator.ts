import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "calculator",
  internal: "/calculator",
  pageType: "tool",
  category: "basic-health",
  parentId: "health",
  relatedIds: [
    "health",
    "switch-health",
    "health-franchise",
    "health-models"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/calculateur",
      title: "Calculateur de primes d’assurance maladie 2027",
      description: "Comparez les primes de l’assurance de base selon votre lieu de résidence, votre année de naissance et votre franchise.",
      label: "Calculateur de primes",
      status: "published",
      reviewBy: "2027-09-01",
      origin: "source",
      translationReview: "legacy",
      aliases: [
        "/calculator"
      ]
    },
    de: {
      path: "/de/praemienrechner",
      title: "Prämienrechner Krankenkasse 2027",
      description: "Prüfen Sie die Grundversicherungsprämien für Ihren Wohnort und Ihre Franchise und vergleichen Sie die verfügbaren Modelle.",
      label: "Prämienrechner",
      status: "published",
      reviewBy: "2027-09-01",
      origin: "translation",
      translationReview: "legacy"
    },
    en: {
      path: "/en/calculator",
      title: "Swiss health insurance premium calculator 2027",
      description: "Compare basic health insurance premiums by municipality, year of birth and deductible, and explore the available care models.",
      label: "Premium calculator",
      status: "published",
      reviewBy: "2027-09-01",
      origin: "translation",
      translationReview: "legacy"
    },
    it: {
      path: "/it/calcolatore-premi",
      title: "Calcolatore dei premi di cassa malati 2027",
      description: "Confronti i premi dell’assicurazione di base in base al luogo di domicilio, all’anno di nascita e alla franchigia.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-03",
      reviewBy: "2027-09-01",
      label: "Calcolatore dei premi"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "calculator",
  searchIntent: "transactional",
  intentGroup: "health.premium-calculator",
  audience: "Residents comparing basic health insurance premiums",
  userObjective: "Calculate and compare 2027 basic premiums",
  uniqueValue: "Interactive premium tool (Priminfo data)",
  primaryCta: "Compare premiums",
  customerJourney: "Enter comparison details, inspect returned tariffs and request contact about a selected option.",
  conversionObjective: "Quote request from the calculator",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "calculateur prime assurance maladie",
      secondary: [
        "comparateur primes lamal",
        "primes assurance maladie 2027"
      ]
    },
    de: {
      primary: "prämienrechner krankenkasse",
      secondary: [
        "krankenkassenprämien vergleichen",
        "krankenkassenvergleich"
      ]
    },
    en: {
      primary: "swiss health insurance premium calculator",
      secondary: [
        "compare health insurance premiums switzerland"
      ]
    },
    it: {
      primary: "calcolatore premi cassa malati",
      secondary: [
        "confronto premi lamal",
        "premi cassa malati 2027"
      ]
    }
  }
}
