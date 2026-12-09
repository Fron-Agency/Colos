import Link from 'next/link'
import type { ReactNode } from 'react'
import { Footer } from './footer'
import { CopyButton } from './copy-button'
import { Breadcrumbs, anchorIds, cx, s, trailFor, ui } from './interior/ui'
import { Illustration, hasIllustration } from './interior/illustration'
import {
  absoluteUrl,
  origin,
  available,
  pageById,
  relatedLinks,
  type Language,
  type Page,
} from '@/lib/localized-routes'
import { catalogue, catalogueFamily } from '@/content/registry/catalogue'
import type { Block, LandingBody, Section } from '@/content/landing/types'

export { trailFor }

// Resolves `page:<id>` targets through the registry so links always use the
// published path in the current language (or render as text if unavailable).
function resolve(target: string, lang: Language) {
  if (!target.startsWith('page:')) return target
  const page = pageById(target.slice(5))
  return page && available(page, lang)?.path
}

function Inline({ text, lang }: { text: string; lang: Language }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {parts.map((part, i) => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/)
        if (bold) return <strong key={i}>{bold[1]}</strong>
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (!link) return part
        const href = resolve(link[2], lang)
        if (!href) return link[1]
        return href.startsWith('http') ? (
          <a key={i} href={href} rel="noopener">
            {link[1]}
          </a>
        ) : (
          <Link key={i} href={href}>
            {link[1]}
          </Link>
        )
      })}
    </>
  )
}

// Editorial blocks keep their semantics: paragraphs, lists, tables and callouts. Only lists whose
// every item opens with a bold term (distinct concepts) are laid out as cards.
function Blocks({ blocks, lang, formId, label }: { blocks: Block[]; lang: Language; formId: string; label: string }) {
  return blocks.map((block, i): ReactNode => {
    if ('p' in block)
      return (
        <p key={i}>
          <Inline text={block.p} lang={lang} />
        </p>
      )
    if ('h3' in block)
      return (
        <h3 key={i} className={s.h3}>
          {block.h3}
        </h3>
      )
    if ('ul' in block)
      return (
        <ul key={i} className={block.ul.length > 1 && block.ul.every((item) => /^\*\*[^*]+\*\*/.test(item)) ? s.cards : undefined}>
          {block.ul.map((item) => (
            <li key={item}>
              <Inline text={item} lang={lang} />
            </li>
          ))}
        </ul>
      )
    if ('cta' in block)
      return (
        <p key={i}>
          <a href={'#' + formId} data-lead-cta="consultation" className={s.btn}>
            {block.cta} <span className={s.arrow} aria-hidden="true">↗</span>
          </a>
        </p>
      )
    if ('note' in block)
      return (
        <p key={i} className={s.note}>
          <Inline text={block.note} lang={lang} />
        </p>
      )
    if ('callout' in block)
      return (
        <p key={i} className={s.callout}>
          <Inline text={block.callout} lang={lang} />
        </p>
      )
    if ('table' in block) {
      const [head, ...rows] = block.table
      return (
        // Focusable scroll region so keyboard users can scroll wide tables on small screens.
        <div key={i} className={s.tableBox} role="region" tabIndex={0} aria-label={`${ui.scrollTable[lang]} : ${label}`}>
          <table>
            <thead>
              <tr>
                {head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, c) => (
                    <td key={c}>
                      <Inline text={cell} lang={lang} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
    const text = block.letter.join('\n')
    return (
      <div key={i} className={s.letter}>
        <pre>{text}</pre>
        <CopyButton text={text} lang={lang} className={cx(s.btn, s.btnOutline)} />
      </div>
    )
  })
}

function ContentSection({ section, id, lang, formId }: { section: Section; id?: string; lang: Language; formId: string }) {
  return (
    <section id={id} className={s.section} aria-labelledby={id && id + '-h'}>
      <h2 id={id && id + '-h'} className={s.h2}>
        {section.h2}
      </h2>
      <div className={s.prose}>
        <Blocks blocks={section.blocks} lang={lang} formId={formId} label={section.h2} />
      </div>
    </section>
  )
}

// Eyebrow above the H1: the catalogue category of a product or service, otherwise the insurance
// line the page belongs to (guides, quotes, local pages).
function eyebrowFor(page: Page, trail: { id: string; name: string }[], lang: Language) {
  const family = catalogueFamily(page.id)
  if (family) return catalogue.find((category) => category.id === family.category)?.heading[lang]
  const parent = trail[trail.length - 2]
  return parent && parent.id !== 'home' && parent.id !== 'services' ? parent.name : undefined
}

export function LandingArticle({ page, lang, body }: { page: Page; lang: Language; body: LandingBody }) {
  const v = available(page, lang)!
  const formId = body.form.id
  const quote = page.pageType === 'quote'
  const introText = body.intro.filter((block) => !('cta' in block))
  const primaryAction = (body.intro.find((block) => 'cta' in block) ?? { cta: body.form.submit }) as { cta: string }
  const [lead, ...standfirst] = introText
  const trail = trailFor(page, lang)
  const eyebrow = eyebrowFor(page, trail, lang)
  const visual = page.pageType !== 'guide' && hasIllustration(page.id)
  // Editorial "more" links from the body, completed with registry related pages.
  const moreLinks = body.more.links.flatMap(([label, target]) => {
    const href = resolve(target, lang)
    return href ? [{ label, href }] : []
  })
  for (const link of relatedLinks(page, lang))
    if (!moreLinks.some((m) => m.href === link.path)) moreLinks.push({ label: link.label, href: link.path })

  // Sections before the enquiry form, and after it (quote pages put the form right after the intro).
  const before = quote ? [] : body.sections
  const after = quote ? [...body.sections, ...(body.after ?? [])] : (body.after ?? [])
  const headings = [...before, ...after, body.faq, body.closing].map((section) => section.h2)
  const ids = anchorIds(headings)
  const beforeIds = ids.slice(0, before.length)
  const afterIds = ids.slice(before.length, before.length + after.length)
  const [faqId, closingId] = ids.slice(-2)
  const toc = headings.map((label, i) => ({ label, id: ids[i] }))

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: absoluteUrl(v.path),
        name: body.h1,
        description: v.description,
        inLanguage: lang + '-CH',
        ...(v.updated ? { dateModified: v.updated } : {}),
        publisher: { '@id': origin + '/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: absoluteUrl(item.path),
        })),
      },
    ],
  }
  const sidebar = (
    <aside className={s.side}>
      <details className={s.toc}>
        <summary>{ui.onThisPage[lang]}</summary>
        <nav aria-label={ui.onThisPage[lang]}>
          <ol>
            {toc.map((item) => (
              <li key={item.id}>
                <a href={'#' + item.id}>{item.label}</a>
              </li>
            ))}
          </ol>
        </nav>
      </details>
      <div className={s.sideCta}>
        <p>
          {ui.phone[lang]} : <a href="tel:+41215526022">+41 21 552 60 22</a>
        </p>
        <a href={'#' + formId} data-lead-cta="consultation" className={cx(s.btn, s.btnBlock)}>
          {primaryAction.cta} <span className={s.arrow} aria-hidden="true">↗</span>
        </a>
      </div>
    </aside>
  )
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
      />
      <main className={cx(s.scope, s.root)}>
        <div className={s.wrap}>
          <Breadcrumbs trail={trail} lang={lang} />
          <header className={cx(s.hero, !visual && s.heroSimple)}>
            <div>
              {eyebrow && <span className={s.eyebrow}>{eyebrow}</span>}
              <h1 className={cx(s.h1, body.h1.length > 60 && s.h1Long)}>{body.h1}</h1>
              {lead && 'p' in lead && (
                <p className={s.lead}>
                  <Inline text={lead.p} lang={lang} />
                </p>
              )}
              <div className={s.actions}>
                <a href={'#' + formId} data-lead-cta="consultation" className={s.btn}>
                  {primaryAction.cta} <span className={s.arrow} aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            {visual && (
              <div className={s.visual}>
                <Illustration id={page.id} />
                <p className={s.visualNote}>
                  {ui.phone[lang]} : <a href="tel:+41215526022">+41 21 552 60 22</a>
                </p>
              </div>
            )}
          </header>
          {quote ? (
            standfirst.length > 0 && (
              <div className={s.single}>
                <div className={cx(s.article, s.prose)}>
                  <Blocks blocks={standfirst} lang={lang} formId={formId} label={body.h1} />
                </div>
              </div>
            )
          ) : (
            <div className={s.bodyLayout}>
              <article className={s.article}>
                {standfirst.length > 0 && (
                  <div className={cx(s.prose, s.standfirst)}>
                    <Blocks blocks={standfirst} lang={lang} formId={formId} label={body.h1} />
                  </div>
                )}
                {before.map((section, i) => (
                  <ContentSection key={section.h2} id={beforeIds[i]} section={section} lang={lang} formId={formId} />
                ))}
              </article>
              {sidebar}
            </div>
          )}
        </div>
        <Footer key={page.id} part="contact" form={body.form} category={page.category} />
        <div className={s.wrap}>
          <div className={quote ? s.bodyLayout : s.single}>
            <article className={s.article}>
              {after.map((section, i) => (
                <ContentSection key={section.h2} id={afterIds[i]} section={section} lang={lang} formId={formId} />
              ))}
              <section id={faqId} className={cx(s.section, s.faq)} aria-labelledby={faqId + '-h'}>
                <h2 id={faqId + '-h'} className={s.h2}>
                  {body.faq.h2}
                </h2>
                {body.faq.items.map(([question, answer]) => (
                  <details key={question}>
                    <summary>{question}</summary>
                    {answer.map((text) => (
                      <p key={text}>
                        <Inline text={text} lang={lang} />
                      </p>
                    ))}
                  </details>
                ))}
              </section>
              <ContentSection id={closingId} section={body.closing} lang={lang} formId={formId} />
            </article>
            {quote && sidebar}
          </div>
          <section className={s.blockTight} aria-labelledby="more-h">
            <div className={s.blockHead}>
              <h2 id="more-h" className={s.h2}>
                {body.more.h2}
              </h2>
            </div>
            <ul className={cx(s.related, s.relatedLinks)}>
              {moreLinks.map(({ label, href }) => (
                <li key={href} className={s.card}>
                  <Link href={href}>{label}</Link>
                  <span className={s.cardLink} aria-hidden="true">→</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer part="links" category={page.category} />
    </>
  )
}
