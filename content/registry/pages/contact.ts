import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "contact",
  internal: "/contact",
  pageType: "contact",
  indexable: true,
  locales: {
    fr: {
      path: "/contact",
      title: "Contacter COLOS SA",
      description: "Posez votre question sur vos assurances (maladie, voiture, ménage, prévoyance…) ou appelez notre équipe au +41 21 552 60 22.",
      status: "published",
      origin: "source",
      translationReview: "legacy"
    },
    de: {
      path: "/de/kontakt",
      title: "Kontakt zur Versicherungsberatung",
      description: "Beschreiben Sie Ihr Anliegen zu Krankenkasse, Auto, Hausrat oder Vorsorge im Kontaktformular oder erreichen Sie COLOS SA unter +41 21 552 60 22.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    en: {
      path: "/en/contact",
      title: "Contact our insurance advisers",
      description: "Send COLOS SA your enquiry about health, car, household or pension insurance, or call the team on +41 21 552 60 22.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    it: {
      path: "/it/contatti",
      title: "Contattare COLOS SA",
      description: "Ponga la Sua domanda sulle assicurazioni (malattia, auto, economia domestica, previdenza…) o chiami il nostro team al +41 21 552 60 22.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-03"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "contact",
  searchIntent: "navigational",
  intentGroup: "company.contact",
  audience: "Existing contacts and prospects",
  userObjective: "Contact COLOS",
  uniqueValue: "Contact details and form",
  primaryCta: "Send an enquiry",
  customerJourney: "Select a product and give COLOS contact details for a reply.",
  conversionObjective: "Contact form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "contact colos",
      secondary: []
    },
    de: {
      primary: "colos kontakt",
      secondary: []
    },
    en: {
      primary: "colos contact",
      secondary: []
    },
    it: {
      primary: "contatti colos",
      secondary: []
    }
  }
}
