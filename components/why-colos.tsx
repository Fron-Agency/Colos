import translations, { Language } from '@/lib/translations'
import { homeAnchors } from '@/lib/home-anchors'

export function WhyCOLOS({ lang }: { lang: Language }) {
  const locale = translations[lang].whyColos
  const { values, metrics } = locale

  return (
    <section className="py-28 lg:py-36 bg-background" id="pourquoi-colos">

      {/* Metrics band */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-border">
          {metrics.map(({ value, label }, i) => (
            <div
              key={label}
              className={`px-8 py-10 ${i < metrics.length - 1 ? 'border-b lg:border-b-0 lg:border-r border-border' : ''}`}
            >
              <p className="font-serif text-4xl lg:text-5xl text-foreground font-medium mb-2">
                {value}
              </p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Sticky heading */}
          <div className="lg:sticky lg:top-28">
            <span className="rule-brand mb-5" aria-hidden="true" />
            <p className="text-[11px] font-semibold tracking-[0.2em] text-accent uppercase mb-4">
              {locale.eyebrow}
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance mb-6">
              {locale.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              {locale.description}
            </p>
            <a href={'#' + homeAnchors[lang].form} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold border-b border-accent hover:text-accent transition-colors">
              {locale.cta}
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Value cards stacked */}
          <div className="flex flex-col divide-y divide-border">
            {values.map(({ number, title, body }) => (
              <div key={number} className="py-8 flex gap-6 group">
                <span className="font-serif text-[13px] text-accent/60 font-medium mt-0.5 w-8 flex-shrink-0">
                  {number}
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
