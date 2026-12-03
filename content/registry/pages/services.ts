import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "services",
  internal: "/services",
  pageType: "hub",
  indexable: true,
  locales: {
    fr: {
      path: "/assurances",
      title: "Nos assurances : maladie, voiture, ménage, prévoyance",
      description: "Assurance maladie avec calculateur de primes 2027 ; voiture, ménage, RC privée, 3e pilier, protection juridique, voyage et animaux sur demande.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      aliases: [
        "/services"
      ]
    },
    de: {
      path: "/de/versicherungen",
      title: "Unsere Versicherungen: Krankenkasse, Auto, Hausrat, Vorsorge",
      description: "Krankenkasse mit Prämienrechner 2027; Auto, Hausrat, Privathaftpflicht, Säule 3, Rechtsschutz, Reise und Tiere auf Anfrage.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    en: {
      path: "/en/insurance",
      title: "Our insurance: health, car, household, pension",
      description: "Health insurance with a 2027 premium calculator; car, household, liability, pillar 3, legal protection, travel and pet insurance on request.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    it: {
      path: "/it/assicurazioni",
      title: "Le nostre assicurazioni: malattia, auto, casa, previdenza",
      description: "Assicurazione malattia con calcolatore dei premi 2027; auto, economia domestica, RC privata, 3° pilastro, protezione giuridica, viaggio e animali su richiesta.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-03"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "services",
  searchIntent: "navigational",
  intentGroup: "hub.insurance",
  audience: "Visitors exploring insurance lines",
  userObjective: "Discover all insurance categories",
  uniqueValue: "Category overview and navigation",
  primaryCta: "Request insurance advice",
  customerJourney: "Find the insurance line and submit an enquiry here or on its service page.",
  conversionObjective: "Navigate to a line",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurances suisse",
      secondary: [
        "types d’assurances"
      ]
    },
    de: {
      primary: "versicherungen schweiz",
      secondary: [
        "versicherungsarten"
      ]
    },
    en: {
      primary: "insurance in switzerland",
      secondary: [
        "types of insurance switzerland"
      ]
    },
    it: {
      primary: "assicurazioni svizzera",
      secondary: [
        "tipi di assicurazioni"
      ]
    }
  }
}
