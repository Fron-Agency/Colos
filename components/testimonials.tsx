import { Star } from 'lucide-react'
import { existingTranslation, type Language } from '@/lib/translations'

export function Testimonials({ lang }: { lang: Language }) {
  const locale = existingTranslation(lang).testimonialsSection
  const testimonials = locale.items

  return (
    <section id="temoignages" className="py-28 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-lg">
            <span className="rule-brand mb-5" aria-hidden="true" />
            <p className="text-[11px] font-semibold tracking-[0.2em] text-accent uppercase mb-4">
              {locale.eyebrow}
            </p>
            <h4 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
              {locale.title}
            </h4>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-[#C4356A] text-[#C4356A]" aria-hidden="true" />
              ))}
            </div>
            <span className="text-foreground font-semibold">4.9</span>
            <span className="text-muted-foreground text-sm">{locale.ratingSuffix}</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="bg-card border border-border p-8 flex flex-col gap-5 hover:border-accent/30 hover:shadow-md transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1" aria-label={`${t.rating} ${locale.starsLabel}`}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-[#C4356A] text-[#C4356A]" aria-hidden="true" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-[15px] text-foreground/75 leading-relaxed flex-1 font-light">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              {/* Author */}
              <figcaption className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-9 h-9 rounded-full bg-foreground flex items-center justify-center text-background text-[11px] font-bold flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-[11px] text-muted-foreground">{t.location} · {t.since}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
