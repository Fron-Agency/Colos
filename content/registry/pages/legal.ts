import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "legal",
  internal: "/impressum",
  pageType: "legal",
  indexable: true,
  locales: {
    fr: {
      path: "/mentions-legales",
      title: "Mentions légales",
      description: "Coordonnées, identification de la société et informations légales concernant le site de COLOS SA.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      aliases: [
        "/impressum"
      ]
    },
    de: {
      path: "/de/impressum",
      title: "Impressum",
      description: "Firmenangaben, Kontakt und rechtliche Hinweise zur Website von COLOS SA.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    en: {
      path: "/en/legal-notice",
      title: "Legal notice",
      description: "Company identification, contact details and legal information for the COLOS SA website.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    it: {
      path: "/it/note-legali",
      title: "Note legali",
      description: "Recapiti, identificazione della società e informazioni legali relative al sito di COLOS SA.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-03"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "legal",
  searchIntent: "navigational",
  intentGroup: "legal.notice",
  audience: "Visitors",
  userObjective: "Read the legal notice",
  uniqueValue: "Company identification",
  conversionObjective: "None",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "colos mentions légales",
      secondary: []
    },
    de: {
      primary: "colos impressum",
      secondary: []
    },
    en: {
      primary: "colos legal notice",
      secondary: []
    },
    it: {
      primary: "colos note legali",
      secondary: []
    }
  }
}
