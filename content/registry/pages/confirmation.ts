import type { PageDefinition } from '../types'

export const page: PageDefinition = {
  id: "confirmation",
  internal: "/thank-you",
  pageType: "utility",
  indexable: false,
  locales: {
    fr: {
      path: "/merci",
      title: "Demande transmise",
      description: "Confirmation de votre demande à COLOS SA.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      aliases: [
        "/thank-you"
      ]
    },
    de: {
      path: "/de/danke",
      title: "Anfrage übermittelt",
      description: "Bestätigung Ihrer Anfrage an COLOS SA.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    en: {
      path: "/en/thank-you",
      title: "Request received",
      description: "Confirmation of your enquiry to COLOS SA.",
      status: "published",
      origin: "translation",
      translationReview: "legacy"
    },
    it: {
      path: "/it/grazie",
      title: "Richiesta trasmessa",
      description: "Conferma della Sua richiesta a COLOS SA.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-03"
    }
  }
}
