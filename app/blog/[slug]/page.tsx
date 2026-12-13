import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { anchorIds, Breadcrumbs, cx, s, trailFor, ui } from '@/components/interior/ui'
import { articleDate, blogArticles, blogBreadcrumbs, editorialUi } from '@/content/blog/articles'
import { absoluteUrl, localizedHref } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'
import blog from '../blog.module.css'

type Props = { params: Promise<{ slug: string }> }

async function resolveArticle({ params }: Props) {
  const [{ slug }, lang] = await Promise.all([params, requestLanguage()])
  const article = blogArticles(lang).find(entry => entry.page.internal === '/blog/' + slug)
  if (!article) notFound()
  return { article, lang }
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { article, lang } = await resolveArticle(props)
  const meta = await localizedMetadata(article.page.internal)
  const { title, description } = article.variant
  const image = absoluteUrl(article.cover.image)
  return {
    ...meta,
    title: { absolute: title },
    openGraph: {
      type: 'article', title, description, url: absoluteUrl(article.variant.path),
      siteName: 'COLOS SA', locale: lang + '_CH', publishedTime: article.date,
      modifiedTime: article.date, images: [{ url: image, alt: article.cover.alt[lang] }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

const inlineTokens = /(\[[^\]\n]+\]\((?:https:\/\/|\/)[^\s)]+\)|\*\*[^*\n]+\*\*|\x60[^\x60\n]+\x60)/g

function inline(text: string): ReactNode {
  return text.split(inlineTokens).map((token, index) => {
    const link = token.match(/^\[([^\]]+)\]\(((?:https:\/\/|\/)[^\s)]+)\)$/)
    if (link) return <a key={index} href={link[2]}>{link[1]}</a>
    if (token.startsWith('**') && token.endsWith('**')) return <strong key={index}>{token.slice(2, -2)}</strong>
    if (token.charCodeAt(0) === 96 && token.charCodeAt(token.length - 1) === 96) return <code key={index}>{token.slice(1, -1)}</code>
    return token
  })
}

export default async function Article(props: Props) {
  const { article, lang } = await resolveArticle(props)
  const trail = trailFor(article.page, lang)
  const headings = article.blocks.filter(block => block.type === 'heading')
  const ids = anchorIds(headings.map(heading => heading.text))
  const firstHeading = article.blocks.findIndex(block => block.type === 'heading')
  let headingIndex = 0
  const canonical = absoluteUrl(article.variant.path)
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting', '@id': canonical + '#article',
        mainEntityOfPage: canonical, headline: article.h1, description: article.variant.description,
        datePublished: article.date, dateModified: article.date, inLanguage: lang + '-CH',
        image: absoluteUrl(article.cover.image), publisher: { '@id': absoluteUrl('/') + '#organization' },
        wordCount: article.words,
      },
      blogBreadcrumbs(trail),
    ],
  }

  return (
    <div className={s.wrap}>
      <Breadcrumbs trail={trail} lang={lang} />
      <article>
        <header className={cx(s.hero, s.heroSimple)}>
          <p className={s.eyebrow}>{article.cover.category[lang]}</p>
          <h1 className={cx(s.h1, s.h1Long)}>{article.h1}</h1>
          <p className={blog.byline}><time dateTime={article.date}>{articleDate(article.date, lang)}</time><span>{Math.ceil(article.words / 220)} {editorialUi.reading[lang]}</span></p>
        </header>
        <Image className={blog.cover} src={article.cover.image} width={1200} height={800} sizes="(max-width: 800px) 100vw, 800px" alt={article.cover.alt[lang]} priority />
        <div className={blog.articleBody}>
          {article.blocks.map((block, index) => {
            if (block.type === 'paragraph') return (
              <p key={index} className={index === 0 ? blog.intro : undefined}>{inline(block.text)}</p>
            )
            if (block.type === 'heading') {
              const id = ids[headingIndex++]
              const heading = block.level === 2 ? <h2 id={id}>{inline(block.text)}</h2> : <h3 id={id}>{inline(block.text)}</h3>
              return index === firstHeading ? (
                <div key={index}>
                  <nav className={blog.contents} aria-label={ui.onThisPage[lang]}>
                    <p>{ui.onThisPage[lang]}</p>
                    <ul>{headings.map((item, i) => item.level === 2 ? <li key={ids[i]}><a href={'#' + ids[i]}>{item.text}</a></li> : null)}</ul>
                  </nav>
                  {heading}
                </div>
              ) : <div key={index}>{heading}</div>
            }
            if (block.type === 'list') return <ul key={index}>{block.items.map((item, i) => <li key={i}>{inline(item)}</li>)}</ul>
            return (
              <div key={index} className={blog.tableScroll} tabIndex={0} role="region" aria-label={ui.scrollTable[lang]}>
                <table>
                  <thead><tr>{block.header.map((cell, i) => <th key={i} scope="col">{inline(cell)}</th>)}</tr></thead>
                  <tbody>{block.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{inline(cell)}</td>)}</tr>)}</tbody>
                </table>
              </div>
            )
          })}
        </div>
      </article>
      <div className={blog.returnLink}><Link href={localizedHref('/blog', lang)}>{editorialUi.back[lang]}</Link></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </div>
  )
}
