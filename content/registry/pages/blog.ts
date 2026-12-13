import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "blog",
  internal: "/blog",
  pageType: "listing",
  relatedIds: ["blog-b001", "blog-b002"],
  indexable: true,
  locales: {
    fr: {
      path: "/blog",
      title: "Blog COLOS sur les assurances en Suisse",
      description: "Guides pratiques du blog COLOS sur les démarches et les assurances en Suisse, de la première voiture à la première embauche.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      updated: "2026-12-13"
    },
    de: {
      path: "/de/blog",
      title: "COLOS-Blog zu Versicherungen in der Schweiz",
      description: "Praxisnahe Ratgeber von COLOS zu Abläufen und Versicherungen in der Schweiz, vom ersten Auto bis zur ersten Anstellung.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-13"
    },
    en: {
      path: "/en/blog",
      title: "COLOS blog on insurance in Switzerland",
      description: "Practical COLOS guides to paperwork and insurance in Switzerland, from buying your first car to hiring your first employee.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-13"
    },
    it: {
      path: "/it/blog",
      title: "Blog COLOS sulle assicurazioni in Svizzera",
      description: "Guide pratiche COLOS sulle procedure e sulle assicurazioni in Svizzera, dall’acquisto della prima auto alla prima assunzione.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-13"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "blog",
  searchIntent: "informational",
  intentGroup: "listing.blog",
  audience: "Readers looking for the COLOS blog",
  userObjective: "Find COLOS editorial guides in the reader’s language",
  uniqueValue: "Localized editorial index of Swiss practical guides",
  primaryCta: "Read an article",
  customerJourney: "Discover and read a COLOS guide in the selected language.",
  conversionObjective: "Editorial reading",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "blog assurance suisse",
      secondary: []
    },
    de: {
      primary: "versicherung blog schweiz",
      secondary: []
    },
    en: {
      primary: "insurance blog switzerland",
      secondary: []
    },
    it: {
      primary: "blog assicurazioni svizzera",
      secondary: []
    }
  }
}
