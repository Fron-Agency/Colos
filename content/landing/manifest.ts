import type { LandingMeta } from './types'

type Lang = 'fr' | 'de' | 'it' | 'en'

// Metadata only. This file is shared with client code (routing, language switcher),
// so page bodies live in separate files loaded by the server page.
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
    },
  },
]
