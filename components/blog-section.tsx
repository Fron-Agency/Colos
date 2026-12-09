'use client'

import Link from 'next/link'
import { existingTranslation } from '@/lib/translations'
import { available, localizedHref, pageById, pages, type Language } from '@/lib/localized-routes'
import { architectureType } from '@/content/registry/catalogue'
import { useLanguage } from './app-shell'
import { cx, s } from './interior/ui'

// Published informational guides in this language, from the registry classification. Insurance
// products, brokerage services, the calculator and quote pages are never listed here: they live
// in the insurance catalogue.
function guides(lang: Language) {
  return pages
    .filter((page) => page.indexable && architectureType(page) === 'INFORMATIONAL_GUIDE')
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    .flatMap((page) => {
      const v = available(page, lang)
      if (!v) return []
      const parent = page.parentId ? pageById(page.parentId) : undefined
      const topic = parent && available(parent, lang)
      return [{ id: page.id, path: v.path, title: v.label ?? v.title, description: v.description, topic: topic ? topic.label ?? topic.title : undefined }]
    })
}

// Guides list (About page). The blog landing page does not use it: see BlogEmptyState.
export function BlogSection() {
  const { lang } = useLanguage()
  const t = existingTranslation(lang).blog
  const list = guides(lang)

  return (
    <section className={s.block} id="blog" aria-labelledby="blog-heading">
      <div className={s.blockHead}>
        <span className={s.eyebrow}>{t.headerLabel}</span>
        <h2 id="blog-heading" className={s.h2}>
          {t.headingPrefix} <span>{t.headingHighlight}</span>
          {t.headingSuffix}
        </h2>
        <p>{t.subtitle}</p>
      </div>
      <ul className={s.related} role="list">
        {list.map((guide) => (
          <li key={guide.id} className={s.card}>
            {guide.topic && <span className={s.eyebrow}>{guide.topic}</span>}
            <h3 className={s.cardTitle}>
              <Link href={guide.path}>{guide.title}</Link>
            </h3>
            <p>{guide.description}</p>
            <span aria-hidden="true" className={s.cardLink}>
              {t.readArticle} →
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

// Blog landing page until the blog phase starts: no article, guide or commercial page is listed
// as blog content. Guides stay reachable from the insurance pages and contextual links.
export function BlogEmptyState() {
  const { lang } = useLanguage()
  const t = existingTranslation(lang).blog
  return (
    <section className={s.empty} id="blog" aria-labelledby="blog-heading">
      <div>
        <span className={s.iconBox} aria-hidden="true">✎</span>
        <h2 id="blog-heading" className={s.h2}>{t.articlesHeading}</h2>
        <p>{t.articlesEmpty}</p>
        <Link href={localizedHref('/services', lang)} className={cx(s.btn, s.btnOutline)}>
          {t.articlesCta} <span className={s.arrow} aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
