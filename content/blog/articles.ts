import { absoluteUrl, available, pageById, type Language } from '@/lib/localized-routes'
import data from './articles.json'

export type Block =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; header: string[]; rows: string[][] }

const covers = {
  b001: {
    image: '/images/blog-first-car.webp',
    category: { fr: 'Mobilité', de: 'Mobilität', it: 'Mobilità', en: 'Motoring' },
    alt: { fr: 'Remise des clés devant une voiture compacte', de: 'Schlüsselübergabe vor einem Kleinwagen', it: 'Consegna delle chiavi davanti a un’auto compatta', en: 'Keys changing hands beside a compact car' },
  },
  b002: {
    image: '/images/blog-first-hire.webp',
    category: { fr: 'Vie des entreprises', de: 'Unternehmen', it: 'Imprese', en: 'Business' },
    alt: { fr: 'Deux personnes examinent un dossier sur une table', de: 'Zwei Personen prüfen Unterlagen an einem Tisch', it: 'Due persone esaminano documenti a un tavolo', en: 'Two people reviewing paperwork at a table' },
  },
} satisfies Record<keyof typeof data, { image: string; category: Record<Language, string>; alt: Record<Language, string> }>

export function blogArticles(lang: Language) {
  return (pageById('blog')?.relatedIds ?? []).flatMap(pageId => {
    const id = pageId.slice('blog-'.length) as keyof typeof data
    if (!Object.hasOwn(data, id)) return []
    const page = pageById(pageId)
    const variant = page && available(page, lang)
    const article = data[id].locales[lang]
    if (!page || !variant || !variant.published || !article) return []
    return [{ id, page, variant, ...article, blocks: article.blocks as Block[], date: data[id].date, cover: covers[id] }]
  })
}

export const editorialUi = {
  read: { fr: 'Lire l’article', de: 'Artikel lesen', it: 'Leggi l’articolo', en: 'Read the article' },
  reading: { fr: 'min de lecture', de: 'Min. Lesezeit', it: 'min di lettura', en: 'min read' },
  back: { fr: 'Retour au blog', de: 'Zurück zum Blog', it: 'Torna al blog', en: 'Back to the blog' },
} satisfies Record<string, Record<Language, string>>

export function articleDate(date: string, lang: Language) {
  return new Intl.DateTimeFormat(lang + '-CH', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date + 'T00:00:00Z'))
}

export function blogBreadcrumbs(trail: { path: string; name: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.name, item: absoluteUrl(item.path),
    })),
  }
}
