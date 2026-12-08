'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { existingTranslation } from '@/lib/translations'
import { available, localizedHref, pageById, pages, type Language } from '@/lib/localized-routes'
import { architectureType } from '@/content/registry/catalogue'
import { useLanguage } from './app-shell'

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
    <section className="py-24 lg:py-32 bg-background" id="blog">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12 lg:mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">{t.headerLabel}</p>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground text-balance max-w-2xl">
            {t.headingPrefix} <span className="italic text-primary">{t.headingHighlight}</span>
            {t.headingSuffix}
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">{t.subtitle}</p>
        </div>

        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {list.map((guide) => (
            <li
              key={guide.id}
              className="group relative flex flex-col gap-3 rounded-3xl border border-border bg-card p-6 transition-colors hover:border-foreground/40"
            >
              {guide.topic && (
                <span className="self-start rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                  {guide.topic}
                </span>
              )}
              <h3 className="font-semibold text-foreground text-base leading-snug group-hover:text-primary transition-colors">
                <Link
                  href={guide.path}
                  className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {guide.title}
                </Link>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{guide.description}</p>
              <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                {t.readArticle}
                <ArrowRight className="w-4 h-4" />
              </span>
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}

// Blog landing page until the blog phase starts: no article, guide or commercial page is listed
// as blog content. Guides stay reachable from the insurance pages and contextual links.
export function BlogEmptyState() {
  const { lang } = useLanguage()
  const t = existingTranslation(lang).blog
  return (
    <section className="bg-background py-24 lg:py-32" id="blog">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <h2 className="font-serif text-3xl text-foreground lg:text-4xl">{t.articlesHeading}</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">{t.articlesEmpty}</p>
        <Link
          href={localizedHref('/services', lang)}
          className="mt-8 inline-flex items-center gap-1.5 rounded-full brand-gradient px-6 py-3 text-sm font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {t.articlesCta}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
