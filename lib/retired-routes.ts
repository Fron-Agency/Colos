// HTTP 410 Gone: insurance lines COLOS does not offer (owner approval 25 Nov 2026).
// Served by proxy.ts before route matching. Not redirected, not blocked in robots.txt,
// not in the sitemap. Previous route/content: git commit 524aaf4 and
// docs/url-mapping-backup-2026-11-25.json.
export const retiredUrls: readonly string[] = [
  '/services/assurance-voiture',
  '/de/autoversicherung',
  '/en/car-insurance',
  '/de/autoversicherung-wechseln',
  '/devis-assurance-auto',
  '/services/assurance-voyage',
  '/de/reiseversicherung',
  '/en/travel-insurance',
  '/devis-assurance-voyage',
  '/services/assurance-vie',
  '/de/lebensversicherung',
  '/en/life-insurance',
  '/services/assurance-habitation',
  '/de/hausratversicherung',
  '/en/household-insurance',
  '/services/assurance-protection-juridique',
  '/de/rechtsschutzversicherung',
  '/en/legal-protection-insurance',
  '/services/assurance-animaux',
  '/de/tierversicherung',
  '/en/pet-insurance',
  '/de/privathaftpflichtversicherung',
]

// Former aliases and /fr-prefixed forms that redirected to a retired URL. They answer
// 410 directly instead of redirecting first (no 308 -> 410 chain).
export const retiredAliases: readonly string[] = [
  '/assurances/assurance-voiture',
  '/fr/services/assurance-voiture',
  '/fr/assurances/assurance-voiture',
  '/de/versicherungen/autoversicherung',
  '/en/insurance/car-insurance',
  '/fr/devis-assurance-auto',
  '/assurances/assurance-voyage',
  '/fr/services/assurance-voyage',
  '/fr/assurances/assurance-voyage',
  '/de/versicherungen/reiseversicherung',
  '/en/insurance/travel-insurance',
  '/fr/devis-assurance-voyage',
  '/assurances/assurance-vie',
  '/fr/services/assurance-vie',
  '/fr/assurances/assurance-vie',
  '/de/versicherungen/lebensversicherung',
  '/en/insurance/life-insurance',
  '/assurances/assurance-habitation',
  '/fr/services/assurance-habitation',
  '/fr/assurances/assurance-habitation',
  '/de/versicherungen/haushaltsversicherung',
  '/en/insurance/home-insurance',
  '/assurances/assurance-protection-juridique',
  '/fr/services/assurance-protection-juridique',
  '/fr/assurances/assurance-protection-juridique',
  '/de/versicherungen/rechtsschutzversicherung',
  '/en/insurance/legal-protection-insurance',
  '/assurances/assurance-animaux',
  '/fr/services/assurance-animaux',
  '/fr/assurances/assurance-animaux',
  '/de/versicherungen/tierversicherung',
  '/en/insurance/pet-insurance',
]

const gone = new Set([...retiredUrls, ...retiredAliases])
export const isRetired = (path: string) => gone.has(path.replace(/\/+$/, '') || '/')
