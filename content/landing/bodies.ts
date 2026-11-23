import type { LandingBody } from './types'
import switchHealthFr from './switch-health/fr'
import switchHealthDe from './switch-health/de'

// Server-side only: imported by the page component, never by client components.
export const bodies: Record<string, Partial<Record<string, LandingBody>>> = {
  'switch-health': { fr: switchHealthFr, de: switchHealthDe },
}
