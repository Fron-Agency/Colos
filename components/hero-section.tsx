import { ArrowRight, Calculator, CalculatorIcon, LucideCalculator } from 'lucide-react'
import translations, { type Language } from '@/lib/translations'

interface HeroSectionProps {
  lang: Language
}

export default function HeroSection({ lang }: HeroSectionProps) {
  const locale = translations[lang].hero

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden text-center"
      aria-labelledby="hero-heading"
    >
      {/* Gradient background — deep purple left to light right */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#E91E8C] animate-pulse" aria-hidden="true" />
            <span className="text-white/90 text-xs font-semibold tracking-widest uppercase">
              {locale.badge}
            </span>
          </div>

          {/* Heading */}
          <h1
            id="hero-heading"
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance mb-6"
          >
            {locale.titlePrefix}{' '}
            <span className="text-[#E91E8C]">{locale.titleHighlight}</span>{' '}
            {locale.titleSuffix}
          </h1>

          <p className="mx-auto font-sans text-xl md:text-2xl text-white/80 leading-relaxed mb-6 max-w-2xl">
            {locale.subtitle}
          </p>

          {/* Description */}
          <p className="mx-auto font-sans text-white/75 text-base md:text-lg leading-relaxed mb-10 max-w-2xl">
            {locale.description}
          </p>

          {/* CTA */}
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/calculator"
              className="inline-flex items-center gap-2 bg-[#E91E8C] hover:bg-[#c41578] text-white font-semibold px-7 py-3.5 rounded-md transition-all duration-200 shadow-lg shadow-[#E91E8C]/30 hover:shadow-[#E91E8C]/50 hover:translate-y-[-1px]"
            >
              {locale.startComparision}
              <Calculator className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-[#E91E8C] hover:bg-[#c41578] text-white font-semibold px-7 py-3.5 rounded-md transition-all duration-200 shadow-lg shadow-[#E91E8C]/30 hover:shadow-[#E91E8C]/50 hover:translate-y-[-1px]"
            >
              {locale.primaryCta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 text-white/90 hover:text-white font-semibold px-7 py-3.5 rounded-md border border-white/30 hover:bg-white/10 transition-all duration-200"
            >
              {locale.secondaryCta}
            </a>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-10 mt-16 pt-8 border-t border-white/15">
            {locale.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-white/60 text-xs mt-1 leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 z-10"
        style={{ background: 'linear-gradient(to bottom, transparent, white)' }}
        aria-hidden="true"
      />
    </section>
  )
}
