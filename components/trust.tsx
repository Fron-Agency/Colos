import Link from '@/components/localized-link'
import translations, { type Language } from '@/lib/translations'

export function Trust({ lang }: { lang: Language }) {
  const locale = translations[lang].trustSection

  return (
    <section id="avis" className="scroll-mt-20 bg-muted/50 py-24 lg:py-28">
      <div id="temoignages" className="scroll-mt-24 max-w-7xl mx-auto px-6 lg:px-10">
        <span className="rule-brand mb-5" aria-hidden="true" />
        <p className="text-[11px] font-semibold tracking-[0.2em] text-accent uppercase mb-4">
          {locale.eyebrow}
        </p>
        <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance mb-5">
          {locale.title}
        </h2>
        <p className="text-muted-foreground leading-relaxed max-w-2xl mb-10">{locale.description}</p>
        <div className="grid md:grid-cols-3 gap-5">
          {locale.cards.map(({ title, description, label, href }) => (
            <article key={href} className="flex flex-col items-start border border-border bg-background p-7">
              <h3 className="font-semibold text-foreground text-lg mb-3">{title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5">{description}</p>
              <Link href={href} className="mt-auto text-sm font-semibold underline underline-offset-4 hover:text-accent transition-colors">
                {label} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
