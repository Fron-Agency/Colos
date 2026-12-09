import Link from 'next/link'
import { breadcrumbTrail, type Language, type Page } from '@/lib/localized-routes'
import s from './interior.module.css'

// Shared building blocks of the interior design system. No hooks: usable from server and client
// components alike. Homepage components never import this module.
export { s }

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

const crumbs: Record<Language, [home: string, services: string, nav: string]> = {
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

export function Breadcrumbs({ trail, lang }: { trail: { path: string; name: string }[]; lang: Language }) {
  return (
    <nav className={s.crumb} aria-label={crumbs[lang][2]}>
      <ol>
        {trail.map((item, i) => (
          <li key={item.path}>
            {i > 0 && <span aria-hidden="true">›</span>}
            {i < trail.length - 1 ? (
              <Link href={item.path}>{item.name}</Link>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

// Short interface labels of the interior templates (navigation aids, no editorial claims).
export const ui = {
  onThisPage: { fr: 'Sur cette page', de: 'Auf dieser Seite', en: 'On this page', it: 'In questa pagina' },
  categories: { fr: 'Catégories d’assurances', de: 'Versicherungskategorien', en: 'Insurance categories', it: 'Categorie assicurative' },
  phone: { fr: 'Par téléphone', de: 'Telefonisch', en: 'By phone', it: 'Per telefono' },
  advice: { fr: 'Demander conseil', de: 'Beratung anfragen', en: 'Request advice', it: 'Richiedere una consulenza' },
  scrollTable: { fr: 'Tableau', de: 'Tabelle', en: 'Table', it: 'Tabella' },
} satisfies Record<string, Record<Language, string>>

// Stable in-page ids from localized headings (unique within the page).
export function anchorIds(headings: string[]) {
  const seen = new Map<string, number>()
  return headings.map((heading) => {
    const base =
      heading
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/ß/g, 'ss')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60)
        .replace(/-+$/, '') || 'section'
    const n = seen.get(base) ?? 0
    seen.set(base, n + 1)
    return n ? `${base}-${n + 1}` : base
  })
}
