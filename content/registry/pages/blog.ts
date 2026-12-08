import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "blog",
  internal: "/blog",
  pageType: "listing",
  indexable: true,
  locales: {
    fr: {
      path: "/blog",
      title: "Blog COLOS sur les assurances en Suisse",
      description: "Le blog COLOS sur les assurances en Suisse est en préparation. Découvrez en attendant toutes nos assurances et demandez conseil.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      updated: "2026-12-08"
    },
    de: {
      path: "/de/blog",
      title: "COLOS-Blog zu Versicherungen in der Schweiz",
      description: "Der COLOS-Blog zu Versicherungen in der Schweiz ist in Vorbereitung. Entdecken Sie bis dahin alle unsere Versicherungen und fragen Sie uns.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-08"
    },
    en: {
      path: "/en/blog",
      title: "COLOS blog on insurance in Switzerland",
      description: "The COLOS blog on insurance in Switzerland is in preparation. In the meantime, explore all our insurance and ask us for advice.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-08"
    },
    it: {
      path: "/it/blog",
      title: "Blog COLOS sulle assicurazioni in Svizzera",
      description: "Il blog COLOS sulle assicurazioni in Svizzera è in preparazione. Nel frattempo scopra tutte le nostre assicurazioni e chieda una consulenza.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-08"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "blog",
  searchIntent: "informational",
  intentGroup: "listing.blog",
  audience: "Readers looking for the COLOS blog",
  userObjective: "Find COLOS blog articles (none published yet)",
  uniqueValue: "Future index of COLOS blog articles",
  primaryCta: "View all insurance",
  customerJourney: "Until articles are published, continue to the insurance catalogue and its enquiry forms.",
  conversionObjective: "Continue to the insurance catalogue",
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
