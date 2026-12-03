import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "about",
  internal: "/about",
  pageType: "company",
  indexable: true,
  locales: {
    fr: {
      path: "/a-propos",
      title: "À propos de COLOS SA",
      description: "COLOS SA, courtier en assurances en Suisse : siège à Evionnaz et bureau de vente à Renens, près de Lausanne.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      aliases: [
        "/about"
      ]
    },
    de: {
      path: "/de/ueber-uns",
      title: "Über COLOS SA",
      description: "COLOS SA ist Versicherungsbroker in der Schweiz – mit Sitz in Evionnaz und Verkaufsbüro in Renens.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    en: {
      path: "/en/about",
      title: "About COLOS SA",
      description: "COLOS SA is an insurance broker in Switzerland, with its registered office in Evionnaz and a sales office in Renens.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    it: {
      path: "/it/chi-siamo",
      title: "Chi siamo: COLOS SA",
      description: "COLOS SA, broker assicurativo in Svizzera: sede a Evionnaz e ufficio vendite a Renens, vicino a Losanna.",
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
