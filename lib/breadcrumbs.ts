import { breadcrumbTrail, type Language, type Page } from './localized-routes'

// Breadcrumb labels shared by the visible breadcrumbs (components/interior/ui.tsx) and the
// BreadcrumbList structured data (lib/structured-data.ts). No styles, no React: safe anywhere.
export const crumbs: Record<Language, [home: string, services: string, nav: string]> = {
  fr: ['Accueil', 'Assurances', 'Fil d’Ariane'],
  de: ['Startseite', 'Versicherungen', 'Brotkrumennavigation'],
  en: ['Home', 'Insurance', 'Breadcrumbs'],
  it: ['Home', 'Assicurazioni', 'Percorso di navigazione'],
}

// Breadcrumbs from the registry parent chain; home and hub keep their short localized names.
export function trailFor(page: Page, lang: Language) {
  const t = crumbs[lang]
  return breadcrumbTrail(page, lang).map((item) => ({
    ...item,
    name: item.id === 'home' ? t[0] : item.id === 'services' ? t[1] : item.name,
  }))
}
