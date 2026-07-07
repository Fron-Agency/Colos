'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import translations, { Language } from '@/lib/translations'

export function FAQ({ lang }: { lang: Language }) {
  const locale = translations[lang].faqSection
  const faqs = locale.items
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-28 lg:py-36 bg-muted/50">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="mb-14">
          <span className="rule-brand mb-5" aria-hidden="true" />
          <p className="text-[11px] font-semibold tracking-[0.2em] text-accent uppercase mb-4">
            {locale.eyebrow}
          </p>
          <h5 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance">
            {locale.title}
          </h5>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-border">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="text-[15px] font-medium text-foreground leading-snug group-hover:text-accent transition-colors">
                  {faq.question}
                </span>
                <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  {open === i
                    ? <Minus className="w-4 h-4 text-accent" aria-hidden="true" />
                    : <Plus className="w-4 h-4 text-foreground/40" aria-hidden="true" />
                  }
                </div>
              </button>

              {open === i && (
                <div className="pb-6 -mt-2">
                  <p className="text-[15px] text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-14 pt-10 border-t border-border text-center">
          <p className="text-muted-foreground text-sm mb-5">
            {locale.footerText}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-foreground text-foreground text-sm font-semibold hover:bg-foreground hover:text-background transition-colors"
          >
            {locale.footerCta}
          </a>
        </div>
      </div>
    </section>
  )
}
