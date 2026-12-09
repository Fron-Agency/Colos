import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "pets",
  internal: "/services/assurance-animaux",
  pageType: "service",
  category: "animaux",
  parentId: "services",
  order: 8,
  relatedIds: [
    "household",
    "liability"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/services/assurance-animaux",
      title: "Assurance pour chiens et chats",
      description: "Comparez la participation aux frais vétérinaires, les conditions d’admission et les exclusions pour votre animal.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      body: "pets/fr",
      aliases: [
        "/assurances/assurance-animaux"
      ],
      label: "Assurance animaux"
    },
    de: {
      path: "/de/tierversicherung",
      title: "Tierversicherung für Hunde und Katzen",
      description: "Vergleichen Sie Beiträge an Tierarztkosten, Aufnahmebedingungen und Ausschlüsse für Ihren Hund oder Ihre Katze.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      body: "pets/de",
      aliases: [
        "/de/versicherungen/tierversicherung"
      ],
      label: "Tierversicherung"
    },
    en: {
      path: "/en/pet-insurance",
      title: "Pet insurance for dogs and cats",
      description: "Compare contributions to veterinary bills and check age limits, deductibles and exclusions for your animal.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      body: "pets/en",
      aliases: [
        "/en/insurance/pet-insurance"
      ],
      label: "Pet insurance"
    },
    it: {
      path: "/it/assicurazione-animali",
      title: "Assicurazione per cani e gatti",
      description: "Confronti la partecipazione alle spese veterinarie, le condizioni di ammissione e le esclusioni per il Suo animale.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      body: "pets/it",
      updated: "2026-12-03",
      label: "Assicurazione animali"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "pets",
  searchIntent: "commercial",
  intentGroup: "pets.advice",
  audience: "Dog and cat owners",
  userObjective: "Cover veterinary costs",
  uniqueValue: "Admission conditions, exclusions",
  primaryCta: "Request pet insurance advice",
  customerJourney: "Consider the animal and cover needed, then enquire about available options.",
  conversionObjective: "Pet request form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurance animaux",
      secondary: [
        "assurance chien",
        "assurance chat"
      ]
    },
    de: {
      primary: "tierversicherung",
      secondary: [
        "hundeversicherung",
        "katzenversicherung"
      ]
    },
    en: {
      primary: "pet insurance switzerland",
      secondary: [
        "dog insurance switzerland",
        "cat insurance switzerland"
      ]
    },
    it: {
      primary: "assicurazione animali",
      secondary: [
        "assicurazione cane",
        "assicurazione gatto"
      ]
    }
  }
}
