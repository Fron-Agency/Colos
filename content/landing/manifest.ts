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
    id: 'switch-car',
    category: 'car',
    variants: {
      de: {
        path: '/de/autoversicherung-wechseln',
        title: 'Autoversicherung wechseln Schweiz: Fristen & Tipps | COLOS',
        description:
          'Autoversicherung in der Schweiz wechseln: Kündigungsfristen, Prämienerhöhung, Fahrzeugwechsel und Musterbrief. Jetzt Wechselmöglichkeiten mit COLOS prüfen.',
        label: 'Autoversicherung wechseln',
        status: 'published',
        origin: 'source',
        document: 'DE-10',
        updated: '2026-11-24',
      },
      fr: {
        path: '/changer-assurance-voiture',
        title: 'Changer d’assurance voiture en Suisse : délais et conseils | COLOS',
        description:
          'Changer d’assurance auto en Suisse : délais de résiliation, hausse de prime, changement de véhicule et modèle de lettre. Examinez vos possibilités avec COLOS.',
        label: 'Changer d’assurance voiture',
        status: 'draft',
        origin: 'translation',
        document: 'DE-10',
        updated: '2026-11-24',
      },
      en: {
        path: '/en/switch-car-insurance',
        title: 'Switching car insurance in Switzerland: deadlines & tips | COLOS',
        description:
          'Switch car insurance in Switzerland: notice periods, premium increases, changing vehicles and a template letter. Review your options with COLOS.',
        label: 'Switch car insurance',
        status: 'draft',
        origin: 'translation',
        document: 'DE-10',
        updated: '2026-11-24',
      },
    },
  },
  {
    id: 'liability',
    category: 'private-liability',
    variants: {
      de: {
        path: '/de/privathaftpflichtversicherung',
        title: 'Privathaftpflichtversicherung vergleichen | COLOS',
        description:
          'Privathaftpflicht in der Schweiz vergleichen: Mieterschäden, Kosten, Familien und Deckungssummen. Prüfen Sie Ihren Schutz und fragen Sie COLOS an.',
        label: 'Privathaftpflichtversicherung',
        status: 'published',
        origin: 'source',
        document: 'DE-08',
        updated: '2026-11-24',
      },
      fr: {
        path: '/assurance-responsabilite-civile',
        title: 'Comparer l’assurance responsabilité civile privée | COLOS',
        description:
          'Comparer la RC privée en Suisse : dégâts locatifs, coûts, familles et sommes d’assurance. Vérifiez votre protection et contactez COLOS.',
        label: 'Responsabilité civile privée',
        status: 'draft',
        origin: 'translation',
        document: 'DE-08',
        updated: '2026-11-24',
      },
      en: {
        path: '/en/personal-liability-insurance',
        title: 'Compare personal liability insurance in Switzerland | COLOS',
        description:
          'Compare personal liability insurance in Switzerland: tenant damage, costs, families and cover limits. Check your protection and contact COLOS.',
        label: 'Personal liability insurance',
        status: 'draft',
        origin: 'translation',
        document: 'DE-08',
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
  {
    // FR-04: quote-request intent. The general car page stays /services/assurance-voiture.
    id: 'car-quote',
    category: 'car',
    variants: {
      fr: {
        path: '/devis-assurance-auto',
        title: 'Devis assurance auto en Suisse | COLOS',
        description:
          'Demandez un devis d’assurance auto en Suisse. Responsabilité civile, casco partielle ou complète : présentez votre véhicule et vos besoins à COLOS.',
        label: 'Devis assurance auto',
        status: 'published',
        origin: 'source',
        document: 'FR-04',
        updated: '2026-11-24',
      },
      de: {
        path: '/de/autoversicherung-offerte',
        title: 'Autoversicherung Offerte anfragen in der Schweiz | COLOS',
        description:
          'Offerte für eine Autoversicherung in der Schweiz anfragen: Haftpflicht, Teilkasko oder Vollkasko. Stellen Sie COLOS Ihr Fahrzeug und Ihre Bedürfnisse vor.',
        label: 'Autoversicherung Offerte',
        status: 'draft',
        origin: 'translation',
        document: 'FR-04',
        updated: '2026-11-24',
      },
      en: {
        path: '/en/car-insurance-quote',
        title: 'Car insurance quote in Switzerland | COLOS',
        description:
          'Request a car insurance quote in Switzerland. Liability, partial or fully comprehensive cover: tell COLOS about your vehicle and your needs.',
        label: 'Car insurance quote',
        status: 'draft',
        origin: 'translation',
        document: 'FR-04',
        updated: '2026-11-24',
      },
    },
  },
  {
    id: 'travel-quote',
    category: 'travel',
    variants: {
      fr: {
        path: '/devis-assurance-voyage',
        title: 'Devis assurance voyage en Suisse | COLOS',
        description:
          'Demandez un devis d’assurance voyage en Suisse. Annulation, assistance, rapatriement ou bagages : indiquez vos besoins à COLOS.',
        label: 'Devis assurance voyage',
        status: 'published',
        origin: 'source',
        document: 'FR-05',
        updated: '2026-11-24',
      },
      de: {
        path: '/de/reiseversicherung-offerte',
        title: 'Reiseversicherung: Offerte anfragen in der Schweiz | COLOS',
        description:
          'Offerte für eine Reiseversicherung anfragen: Annullierung, Assistance, Rückführung oder Gepäck. Teilen Sie COLOS Ihre Bedürfnisse mit.',
        label: 'Offerte Reiseversicherung',
        status: 'draft',
        origin: 'translation',
        document: 'FR-05',
        updated: '2026-11-24',
      },
      en: {
        path: '/en/travel-insurance-quote',
        title: 'Travel insurance quote in Switzerland | COLOS',
        description:
          'Request a travel insurance quote in Switzerland. Cancellation, assistance, repatriation or baggage: tell COLOS what you need.',
        label: 'Travel insurance quote',
        status: 'draft',
        origin: 'translation',
        document: 'FR-05',
        updated: '2026-11-24',
      },
    },
  },
]
