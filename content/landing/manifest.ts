import type { LandingMeta } from './types'

type Lang = 'fr' | 'de' | 'it' | 'en'

// Metadata only. This file is shared with client code (routing, language switcher),
// so page bodies live in separate files loaded by the server page.
// `draft` variants are not served in production, not in the sitemap and not in hreflang.
export const landings: {
  id: string
  category: string
  variants: Partial<Record<Lang, LandingMeta>>
}[] = [
  {
    id: 'switch-health',
    category: 'basic-health',
    variants: {
      fr: {
        path: '/changer-caisse-maladie',
        title: 'Changer de caisse maladie en 2027 : Guide | COLOS',
        description:
          'Changer de caisse maladie en Suisse : délai du 30 novembre 2026, démarches, lettre de résiliation et erreurs à éviter. Demandez conseil à COLOS.',
        label: 'Changer de caisse maladie',
        status: 'published',
        origin: 'source',
        document: 'FR-03',
        updated: '2026-11-23',
        reviewBy: '2026-12-01',
      },
      de: {
        path: '/de/krankenkasse-wechseln',
        title: 'Krankenkasse wechseln 2027: Fristen & Anleitung | COLOS',
        description:
          'Krankenkasse wechseln 2027: Kündigungsfrist, Musterbrief und die wichtigsten Schritte. Prüfen Sie Ihre Möglichkeiten und fragen Sie COLOS um Rat.',
        label: 'Krankenkasse wechseln',
        status: 'published',
        origin: 'source',
        document: 'DE-07',
        updated: '2026-11-23',
        reviewBy: '2026-12-01',
      },
      en: {
        path: '/en/switch-health-insurance',
        title: 'Switching health insurance in 2027: deadlines & guide | COLOS',
        description:
          'Switch your Swiss health insurer for 2027: cancellation deadline, template letter and the key steps. Review your options and ask COLOS for advice.',
        label: 'Switch health insurance',
        status: 'draft',
        origin: 'translation',
        document: 'DE-07 / FR-03',
        updated: '2026-11-24',
        reviewBy: '2026-12-01',
      },
    },
  },
  {
    id: 'lausanne',
    category: 'basic-health',
    variants: {
      fr: {
        // URL kept until a slug change is approved (spec §5: GSC/backlinks review first).
        path: '/courtier-assurance-lausanne',
        title: 'Conseil en assurance maladie près de Lausanne | COLOS',
        description:
          'Assurance maladie près de Lausanne : primes 2027, franchise, modèle de soins et changement de caisse. COLOS SA vous conseille depuis son bureau de Renens.',
        label: 'Conseil en assurance maladie près de Lausanne',
        status: 'published',
        origin: 'source',
        document: 'FR-02 (health-only revision)',
        updated: '2026-11-24',
      },
    },
  },
  {
    id: 'health-quote',
    category: 'basic-health',
    variants: {
      de: {
        path: '/de/krankenkassenofferte',
        title: 'Krankenkassenofferte anfragen in der Schweiz | COLOS',
        description:
          'Krankenkassenofferte anfragen: Grundversicherung oder Zusatzversicherung prüfen, Prämien verstehen und persönliche Beratung bei COLOS anfordern.',
        label: 'Krankenkassenofferte',
        status: 'published',
        origin: 'source',
        document: 'DE-09',
        updated: '2026-11-24',
        reviewBy: '2026-12-01',
      },
      fr: {
        path: '/offre-assurance-maladie',
        title: 'Demander une offre d’assurance maladie en Suisse | COLOS',
        description:
          'Demander une offre d’assurance maladie : examiner l’assurance de base ou complémentaire, comprendre les primes et obtenir un conseil personnalisé de COLOS.',
        label: 'Offre d’assurance maladie',
        status: 'draft',
        origin: 'translation',
        document: 'DE-09',
        updated: '2026-11-24',
        reviewBy: '2026-12-01',
      },
      en: {
        path: '/en/health-insurance-quote',
        title: 'Request a health insurance quote in Switzerland | COLOS',
        description:
          'Request a Swiss health insurance quote: review basic or supplementary cover, understand premiums and ask COLOS for personal advice.',
        label: 'Health insurance quote',
        status: 'draft',
        origin: 'translation',
        document: 'DE-09',
        updated: '2026-11-24',
        reviewBy: '2026-12-01',
      },
    },
  },
]
