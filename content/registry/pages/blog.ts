import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "blog",
  internal: "/blog",
  pageType: "listing",
  indexable: true,
  locales: {
    fr: {
      path: "/blog",
      title: "Guides sur les assurances en Suisse",
      description: "Guides COLOS sur les assurances en Suisse : assurance maladie, primes et franchises, mais aussi voiture, ménage et prévoyance.",
      status: "published",
      origin: "source",
      translationReview: "legacy"
    },
    de: {
      path: "/de/blog",
      title: "Ratgeber zu Versicherungen in der Schweiz",
      description: "Ratgeber von COLOS zu Versicherungen in der Schweiz: Krankenkasse, Prämien und Franchise, aber auch Auto, Hausrat und Vorsorge.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    en: {
      path: "/en/blog",
      title: "Insurance guides for Switzerland",
      description: "COLOS guides to insurance in Switzerland: health premiums and deductibles, plus car, household and pension insurance.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    it: {
      path: "/it/blog",
      title: "Guide sulle assicurazioni in Svizzera",
      description: "Guide COLOS sulle assicurazioni in Svizzera: assicurazione malattia, premi e franchigie, ma anche auto, economia domestica e previdenza.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-03"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "blog",
  searchIntent: "informational",
  intentGroup: "listing.guides",
  audience: "Readers looking for insurance guides",
  userObjective: "Browse guides",
  uniqueValue: "Index of guides",
  primaryCta: "Open a relevant guide",
  customerJourney: "Choose a guide for a specific problem and use its category-specific enquiry form.",
  conversionObjective: "Read a guide",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "guides assurance suisse",
      secondary: []
    },
    de: {
      primary: "versicherung ratgeber schweiz",
      secondary: []
    },
    en: {
      primary: "insurance guides switzerland",
      secondary: []
    },
    it: {
      primary: "guide assicurazioni svizzera",
      secondary: []
    }
  }
}
