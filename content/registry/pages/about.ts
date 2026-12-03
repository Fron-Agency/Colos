import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "about",
  internal: "/about",
  pageType: "company",
  indexable: true,
  locales: {
    fr: {
      path: "/a-propos",
      title: "À propos de COLOS SA | Courtier en assurances suisse",
      description: "Découvrez COLOS SA, votre courtier en assurances et en prévoyance en Suisse. Comparaison, négociation et accompagnement personnalisé.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      aliases: [
        "/about"
      ]
    },
    de: {
      path: "/de/ueber-uns",
      title: "Über COLOS SA | Schweizer Versicherungsbroker",
      description: "Lernen Sie COLOS SA kennen, Ihren Broker für Versicherungen und Vorsorge in der Schweiz. Wir vergleichen, verhandeln und begleiten Sie persönlich.",
      status: "published",
      origin: "translation",
      translationReview: "ai"
    },
    en: {
      path: "/en/about",
      title: "About COLOS SA | Swiss insurance broker",
      description: "Meet COLOS SA, your insurance and pension broker in Switzerland. We compare offers, negotiate terms and provide personalised support.",
      status: "published",
      origin: "translation",
      translationReview: "ai"
    },
    it: {
      path: "/it/chi-siamo",
      title: "Chi siamo | COLOS SA, broker assicurativo svizzero",
      description: "Scoprite COLOS SA, il vostro broker in assicurazioni e previdenza in Svizzera. Confronto delle offerte, negoziazione e assistenza personalizzata.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-03"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "about",
  searchIntent: "navigational",
  intentGroup: "company.about",
  audience: "Prospects checking the broker",
  userObjective: "Learn who COLOS SA is",
  uniqueValue: "Verified company data",
  conversionObjective: "Contact",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "colos sa",
      secondary: []
    },
    de: {
      primary: "colos sa über uns",
      secondary: []
    },
    en: {
      primary: "colos sa about",
      secondary: []
    },
    it: {
      primary: "colos sa chi siamo",
      secondary: []
    }
  }
}
