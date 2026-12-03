import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "privacy",
  internal: "/privacy",
  pageType: "legal",
  indexable: true,
  locales: {
    fr: {
      path: "/confidentialite",
      title: "Politique de confidentialité",
      description: "Comment COLOS SA traite les données personnelles transmises sur son site et dans ses formulaires.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      aliases: [
        "/privacy"
      ]
    },
    de: {
      path: "/de/datenschutz",
      title: "Datenschutzerklärung",
      description: "Erfahren Sie, wie COLOS SA personenbezogene Daten aus Websitebesuchen und Anfragen bearbeitet.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    en: {
      path: "/en/privacy",
      title: "Privacy policy",
      description: "Read how COLOS SA processes personal information from website visits and insurance enquiries.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    it: {
      path: "/it/protezione-dei-dati",
      title: "Informativa sulla protezione dei dati",
      description: "Come COLOS SA tratta i dati personali trasmessi sul suo sito e nei suoi moduli.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-03"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "privacy",
  searchIntent: "navigational",
  intentGroup: "legal.privacy",
  audience: "Visitors",
  userObjective: "Read the privacy policy",
  uniqueValue: "Legal information",
  conversionObjective: "None",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "colos confidentialité",
      secondary: []
    },
    de: {
      primary: "colos datenschutz",
      secondary: []
    },
    en: {
      primary: "colos privacy policy",
      secondary: []
    },
    it: {
      primary: "colos protezione dei dati",
      secondary: []
    }
  }
}
