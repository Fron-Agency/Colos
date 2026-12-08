import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "household",
  internal: "/services/assurance-habitation",
  pageType: "service",
  category: "home",
  parentId: "services",
  order: 3,
  relatedIds: [
    "rental-guarantee",
    "building",
    "liability",
    "legal-protection"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/services/assurance-habitation",
      title: "Assurance ménage et habitation",
      description: "Estimez la valeur de remplacement de vos biens et comparez la couverture du mobilier, du vol et des effets personnels.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      document: "DE-04",
      body: "household/fr",
      aliases: [
        "/assurances/assurance-habitation"
      ],
      label: "Assurance ménage"
    },
    de: {
      path: "/de/hausratversicherung",
      title: "Hausratversicherung vergleichen Schweiz | COLOS",
      description: "Hausratversicherung in der Schweiz vergleichen: Kosten, Diebstahl, Wasserschäden und Selbstbehalt. Stellen Sie Ihre Anfrage an COLOS.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "DE-04",
      body: "household/de",
      aliases: [
        "/de/versicherungen/haushaltsversicherung"
      ],
      label: "Hausratversicherung"
    },
    en: {
      path: "/en/household-insurance",
      title: "Compare household contents insurance",
      description: "Estimate the replacement value of your belongings and check cover limits for theft, water damage and items away from home.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      document: "DE-04",
      body: "household/en",
      aliases: [
        "/en/insurance/home-insurance"
      ],
      label: "Household insurance"
    },
    it: {
      path: "/it/assicurazione-economia-domestica",
      title: "Assicurazione economia domestica",
      description: "Stimi il valore di sostituzione dei Suoi beni e confronti la copertura di mobilio, furto ed effetti personali.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-04",
      body: "household/it",
      updated: "2026-12-03",
      label: "Assicurazione economia domestica"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "household",
  searchIntent: "commercial",
  intentGroup: "household.advice",
  audience: "Tenants and owners",
  userObjective: "Protect household contents",
  uniqueValue: "Replacement value, theft, water damage",
  primaryCta: "Request household advice",
  customerJourney: "Review replacement value and household risks and ask about suitable cover.",
  conversionObjective: "Household request form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurance ménage",
      secondary: [
        "assurance habitation",
        "assurance mobilier"
      ]
    },
    de: {
      primary: "hausratversicherung",
      secondary: [
        "hausratversicherung vergleichen"
      ]
    },
    en: {
      primary: "household contents insurance switzerland",
      secondary: [
        "home contents insurance switzerland"
      ]
    },
    it: {
      primary: "assicurazione economia domestica",
      secondary: [
        "assicurazione mobilia domestica"
      ]
    }
  }
}
