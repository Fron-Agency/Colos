import { Plus } from 'lucide-react'
import translations, { type Language, type Translation } from '@/lib/translations'
import { localizedHref } from '@/lib/localized-routes'
import { homeAnchors } from '@/lib/home-anchors'

export function FAQ({ lang }: { lang: Language }) {
  const locale: Translation['faqSection'] = translations[lang].faqSection

  return (
    <section id="faq" className="scroll-mt-20 py-24 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[1fr_1.45fr] gap-10 lg:gap-20 items-start">

        {/* Header */}
        <div className="lg:sticky lg:top-28">
          <span className="rule-brand mb-5" aria-hidden="true" />
          <p className="text-[11px] font-semibold tracking-[0.2em] text-accent uppercase mb-4">
            {locale.eyebrow}
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance mb-5">
            {locale.title}
          </h2>
          <p className="text-muted-foreground leading-relaxed">{locale.description}</p>
        </div>

        <div>
          <div className="divide-y divide-border border-y border-border">
            {locale.items.map(({ question, answer, link }) => (
              <details key={question} name="homepage-faq" className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[15px] font-medium leading-snug hover:text-accent [&::-webkit-details-marker]:hidden">
                  {question}
                  <Plus className="mt-0.5 size-4 shrink-0 text-accent transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="pb-5 pr-7 text-[15px] text-muted-foreground leading-relaxed">
                  {answer}
                  {link && (
                    <> <a href={localizedHref(link.href, lang)} className="font-medium text-foreground underline underline-offset-4 hover:text-accent">{link.label}</a></>
                  )}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-8">
            <p className="text-muted-foreground text-sm mb-5">{locale.footerText}</p>
            <a
              href={'#' + homeAnchors[lang].form}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-foreground text-foreground text-sm font-semibold hover:bg-foreground hover:text-background transition-colors"
            >
              {locale.footerCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
