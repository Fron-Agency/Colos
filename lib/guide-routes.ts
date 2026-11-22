export const guidePaths = [
  "/courtier-assurance-lausanne",
  "/de/autoversicherung",
  "/de/lebensversicherung",
  "/de/hausratversicherung",
  "/de/rechtsschutzversicherung",
  "/de/krankenversicherung",
  "/changer-caisse-maladie",
  "/de/krankenkasse-wechseln",
  "/de/privathaftpflichtversicherung",
  "/devis-assurance-voyage",
  "/de",
  "/de/krankenkassenofferte",
  "/de/autoversicherung-wechseln",
  "/"
] as const

export const homePaths = { fr: '/', de: '/de', en: '/en' } as const

export function guideLanguage(path: string) {
  if (path === '/en') return 'en'
  if (!guidePaths.some((guide) => guide === path)) return undefined
  return path === '/de' || path.startsWith('/de/') ? 'de' : 'fr'
}
