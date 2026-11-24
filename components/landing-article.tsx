import Link from 'next/link'
import type { ReactNode } from 'react'
import { Footer } from './footer'
import { CopyButton } from './copy-button'
import {
  available,
  origin,
  pageById,
  pageFor,
  type Language,
  type Page,
} from '@/lib/localized-routes'
import type { Block, LandingBody, Section } from '@/content/landing/types'

const crumbs: Record<Language, [home: string, services: string, nav: string]> = {
  fr: ['Accueil', 'Assurances', 'Fil d’Ariane'],
  de: ['Startseite', 'Versicherungen', 'Brotkrumennavigation'],
  en: ['Home', 'Insurance', 'Breadcrumbs'],
  it: ['Home', 'Assicurazioni', 'Percorso di navigazione'],
}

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
          <a key={i} href={href} rel="noopener" className="underline underline-offset-4">
            {link[1]}
          </a>
        ) : (
          <Link key={i} href={href} className="underline underline-offset-4">
            {link[1]}
          </Link>
        )
      })}
    </>
  )
}

function Blocks({ blocks, lang, formId }: { blocks: Block[]; lang: Language; formId: string }) {
  return blocks.map((block, i): ReactNode => {
    if ('p' in block)
      return (
        <p key={i} className="my-4 leading-relaxed">
          <Inline text={block.p} lang={lang} />
        </p>
      )
    if ('h3' in block)
      return (
        <h3 key={i} className="mb-2 mt-8 font-serif text-xl md:text-2xl">
          {block.h3}
        </h3>
      )
    if ('ul' in block)
      return (
        <ul key={i} className="my-4 list-disc space-y-2 pl-6 leading-relaxed">
          {block.ul.map((item) => (
            <li key={item}>
              <Inline text={item} lang={lang} />
            </li>
          ))}
        </ul>
      )
    if ('cta' in block)
      return (
        <p key={i} className="my-6">
          <a
            href={'#' + formId}
            className="inline-block rounded-full bg-white px-6 py-3 font-semibold text-[#3D006E] hover:bg-white/90"
          >
            {block.cta}
          </a>
        </p>
      )
    if ('note' in block)
      return (
        <p key={i} className="my-4 text-sm italic text-white/80">
          <Inline text={block.note} lang={lang} />
        </p>
      )
    if ('callout' in block)
      return (
        <p key={i} className="my-6 border-l-4 border-[#C4356A] bg-white/10 p-4 font-semibold leading-relaxed">
          <Inline text={block.callout} lang={lang} />
        </p>
      )
    if ('table' in block) {
      const [head, ...rows] = block.table
      return (
        <div key={i} className="my-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm md:text-base">
            <thead>
              <tr>
                {head.map((cell) => (
                  <th key={cell} scope="col" className="border-b border-white/40 p-3 font-semibold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, c) => (
                    <td key={c} className="border-b border-white/20 p-3 align-top">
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
      <div key={i} className="my-6 rounded-xl bg-white p-5 text-[#1f1230] md:p-8">
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed md:text-base">{text}</pre>
        <div className="mt-5">
          <CopyButton text={text} lang={lang} />
        </div>
      </div>
    )
  })
}

function ContentSection({ section, lang, formId }: { section: Section; lang: Language; formId: string }) {
  return (
    <section className="border-t border-white/15 py-10">
      <h2 className="font-serif text-3xl leading-tight md:text-4xl">{section.h2}</h2>
      <Blocks blocks={section.blocks} lang={lang} formId={formId} />
    </section>
  )
}

export function LandingArticle({ page, lang, body }: { page: Page; lang: Language; body: LandingBody }) {
  const v = available(page, lang)!
  const t = crumbs[lang]
  const formId = body.form.id
  const trail = [
    { name: t[0], path: available(pageFor('/')!, lang)!.path },
    { name: t[1], path: available(pageFor('/services')!, lang)!.path },
    { name: v.label ?? v.title, path: v.path },
  ]
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: origin + v.path,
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
          item: origin + item.path,
        })),
      },
    ],
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
      />
      <main className="bg-gradient-to-br from-[#3D006E] via-[#662984] to-[#503361] text-white">
        <div className="mx-auto max-w-3xl px-4 pb-6 pt-28 sm:px-6 lg:pt-36">
          <nav aria-label={t[2]}>
            <ol className="flex flex-wrap gap-2 text-sm text-white/85">
              {trail.map((item, i) => (
                <li key={item.path}>
                  {i > 0 && <span aria-hidden="true">/ </span>}
                  {i < 2 ? (
                    <Link href={item.path} className="underline">
                      {item.name}
                    </Link>
                  ) : (
                    <span aria-current="page">{item.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <header className="py-10">
            <h1 className="font-serif text-4xl leading-tight md:text-5xl">{body.h1}</h1>
            <div className="text-lg">
              <Blocks blocks={body.intro} lang={lang} formId={formId} />
            </div>
          </header>
          {body.sections.map((section) => (
            <ContentSection key={section.h2} section={section} lang={lang} formId={formId} />
          ))}
        </div>
      </main>
      <Footer part="contact" form={body.form} category={page.category} />
      <div className="bg-gradient-to-br from-[#3D006E] via-[#662984] to-[#503361] text-white">
        <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
          {body.after?.map((section) => (
            <ContentSection key={section.h2} section={section} lang={lang} formId={formId} />
          ))}
          <section className="py-10">
            <h2 className="mb-4 font-serif text-3xl leading-tight md:text-4xl">{body.faq.h2}</h2>
            {body.faq.items.map(([question, answer]) => (
              <details key={question} className="border-b border-white/30 py-4">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                {answer.map((text) => (
                  <p key={text} className="mt-3 leading-relaxed">
                    <Inline text={text} lang={lang} />
                  </p>
                ))}
              </details>
            ))}
          </section>
          <ContentSection section={body.closing} lang={lang} formId={formId} />
          <section className="border-t border-white/15 pt-10">
            <h2 className="mb-4 font-serif text-2xl">{body.more.h2}</h2>
            <ul className="flex flex-col gap-3">
              {body.more.links.map(([label, target]) => {
                const href = resolve(target, lang)
                return href ? (
                  <li key={label}>
                    <Link href={href} className="underline underline-offset-4">
                      {label}
                    </Link>
                  </li>
                ) : null
              })}
            </ul>
          </section>
        </div>
      </div>
      <Footer part="links" category={page.category} />
    </>
  )
}
