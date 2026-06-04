import { Star, Quote } from 'lucide-react'
import translations, { type Language } from '@/lib/translations'

interface WhyUsSectionProps {
  lang: Language
  asH1: boolean
}

export default function WhyUsSection({ lang, asH1 }: WhyUsSectionProps) {
  const locale = translations[lang].whyUs
  return (
    <>
      {/* Why Choose Us */}
      <section id="why-us" className="py-20 bg-white" aria-labelledby="why-us-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left — Heading */}
            <div>
              <p
                id="why-us-heading"
                className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight text-balance"
              >
                {locale.headingPrefix}{' '}
                <span className="text-[#E91E8C]">{locale.headingHighlight}</span>
              </p>
              <p className="font-sans text-gray-500 mt-4 leading-relaxed">
                {locale.description}
              </p>
            </div>

            {/* Right — Numbered reasons */}
            <div className="flex flex-col gap-8">
              {locale.reasons.map((reason) => (
                <div
                  key={reason.number}
                  className="flex gap-5 group"
                  aria-label={`Raison ${reason.number}: ${reason.title}`}
                >
                  {/* Number */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#E91E8C]/10 group-hover:bg-[#E91E8C] flex items-center justify-center transition-colors duration-300">
                    <span className="font-serif font-bold text-[#E91E8C] group-hover:text-white text-lg transition-colors duration-300">
                      {reason.number}
                    </span>
                  </div>

                  {/* Content */}
                  { asH1 ? (
                    <div className="pt-1">
                      <h1 className="font-sans font-bold text-[#1a1a1a] mb-2">
                        {reason.title}
                      </h1>
                      <h2 className="font-sans text-gray-500 text-sm leading-relaxed">
                        {reason.description}
                      </h2>
                    </div>
                  ) : (
                    <div className="pt-1">
                      <h4 className="font-sans font-bold text-[#1a1a1a] mb-2">
                        {reason.title}
                      </h4>
                      <p className="font-sans text-gray-500 text-sm leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="py-20 bg-[#f3f3f3]"
        aria-labelledby="testimonials-heading"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <p
              id="testimonials-heading"
              className="font-serif text-4xl md:text-5xl font-bold text-[#E91E8C] italic"
            >
              {locale.testimonialsHeading}
            </p>
            <p className="font-sans text-gray-500 mt-3 max-w-xl">
              {locale.testimonialsDescription}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {locale.testimonials.map((t) => (
              <article
                key={t.name}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4"
                aria-label={`Témoignage de ${t.name}`}
              >
                {/* Quote icon */}
                <Quote
                  className="w-8 h-8 text-[#E91E8C]/30"
                  aria-hidden="true"
                />

                {/* Stars */}
                <div className="flex gap-0.5" aria-label={`Note: ${t.rating} étoiles sur 5`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-[#E91E8C] fill-[#E91E8C]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="font-sans text-gray-600 text-sm leading-relaxed flex-1 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3D006E] to-[#E91E8C] flex items-center justify-center text-white font-bold text-sm font-sans">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-sans font-bold text-sm text-[#1a1a1a]">{t.name}</div>
                    <div className="font-sans text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
