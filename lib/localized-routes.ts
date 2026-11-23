import type { Language } from './translations'

// Keys are App Router paths. French slugs are served at the site root.
const routes: Record<string, Record<Language, string>> = {
  '/': { fr: '', en: '', de: '' },
  '/calculator': { fr: '/calculateur', en: '/calculator', de: '/praemienrechner' },
  '/about': { fr: '/a-propos', en: '/about', de: '/ueber-uns' },
  '/services': { fr: '/assurances', en: '/insurance', de: '/versicherungen' },
  '/contact': { fr: '/contact', en: '/contact', de: '/kontakt' },
  '/blog': { fr: '/blog', en: '/blog', de: '/blog' },
  '/privacy': { fr: '/confidentialite', en: '/privacy', de: '/datenschutz' },
  '/impressum': { fr: '/mentions-legales', en: '/legal-notice', de: '/impressum' },
  '/thank-you': { fr: '/merci', en: '/thank-you', de: '/danke' },
}

const serviceSlugs = [
  ['assurance-sante', 'health-insurance', 'krankenversicherung'],
  ['assurance-vie', 'life-insurance', 'lebensversicherung'],
  ['assurance-protection-juridique', 'legal-protection-insurance', 'rechtsschutzversicherung'],
  ['assurance-habitation', 'home-insurance', 'haushaltsversicherung'],
  ['assurance-voyage', 'travel-insurance', 'reiseversicherung'],
  ['assurance-animaux', 'pet-insurance', 'tierversicherung'],
  ['assurance-voiture', 'car-insurance', 'autoversicherung'],
]

for (const [fr, en, de] of serviceSlugs) {
  routes[`/services/${fr}`] = {
    fr: `/assurances/${fr}`,
    en: `/insurance/${en}`,
    de: `/versicherungen/${de}`,
  }
}

export function isLanguage(value: string | undefined | null): value is Language {
  return value === 'fr' || value === 'en' || value === 'de'
}

export function localizedRewrites() {
  const languages: Language[] = ['fr', 'en', 'de']
  return Object.keys(routes).flatMap(path =>
    languages.map(lang => ({
      source: localizedHref(path, lang),
      destination: `${path}?__colosLocale=${lang}`,
    })).filter(rule => rule.source !== path)
  )
}

export function localizedHref(href: string, lang: Language): string {
  const [path] = href.split(/[?#]/, 1)
  const route = routes[path]
  if (!route) return href
  const pathname = lang === 'fr' ? route.fr || '/' : `/${lang}${route[lang]}`
  return pathname + href.slice(path.length)
}

export function matchLocalizedPath(pathname: string) {
  const prefix = pathname.split('/')[1]
  const lang = isLanguage(prefix) ? prefix : 'fr'
  const slug = isLanguage(prefix) ? pathname.slice(prefix.length + 1) : pathname
  for (const [path, translations] of Object.entries(routes)) {
    if (translations[lang] === (slug === '/' ? '' : slug)) return { lang, path }
  }
}
