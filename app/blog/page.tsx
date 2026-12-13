import Image from 'next/image'
import Link from 'next/link'
import { BlogHero } from '@/components/blog-hero'
import { Breadcrumbs, s, trailFor } from '@/components/interior/ui'
import { articleDate, blogArticles, blogBreadcrumbs, editorialUi } from '@/content/blog/articles'
import { pageFor } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'
import blog from './blog.module.css'

export function generateMetadata() { return localizedMetadata('/blog') }

export default async function Blog() {
  const lang = await requestLanguage()
  const trail = trailFor(pageFor('/blog')!, lang)
  return (
    <div className={s.wrap}>
      <Breadcrumbs trail={trail} lang={lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...blogBreadcrumbs(trail) }).replace(/</g, '\\u003c') }} />
      <BlogHero />
      <ul id="blog" className={blog.grid}>
        {blogArticles(lang).map(({ id, variant, h1, words, date, cover }) => (
          <li key={id} className={blog.card}>
            <Image className={blog.cardImage} src={cover.image} width={1200} height={800} sizes="(max-width: 700px) 100vw, 50vw" alt={cover.alt[lang]} />
            <div className={blog.cardBody}>
              <p className={s.eyebrow}>{cover.category[lang]}</p>
              <h2 className={s.h2}>{h1}</h2>
              <p>{variant.description}</p>
              <p className={blog.byline}><time dateTime={date}>{articleDate(date, lang)}</time><span>{Math.ceil(words / 220)} {editorialUi.reading[lang]}</span></p>
              <Link className={blog.read} href={variant.path} aria-label={editorialUi.read[lang] + ' — ' + h1}>{editorialUi.read[lang]} <span aria-hidden="true">→</span></Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
