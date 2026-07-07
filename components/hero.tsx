'use client'

import Image from 'next/image'
import { ArrowRight, Award, MapPin, Clock } from 'lucide-react'
import translations, { Language } from '@/lib/translations'
import { SavingsCalculator } from './savings-calculator'


interface HeroSectionProps {
  lang: Language
}

export function Hero({ lang } : HeroSectionProps) {
  const locale = translations[lang].hero
  
  const stats = [
    { value: '15+', label: `${locale.stats[2].label}` },
    { value: '10k+', label: `${locale.stats[0].label}` },
    { value: '100%', label: `${locale.stats[1].label}` },
  ]
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Full-bleed Alps image */}
      <div className="absolute inset-0">
        <Image
          src="/backgroundOfAlps.png"
          alt="Panorama des Alpes suisses au coucher du soleil"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Layered overlay: darker at bottom for text, lighter at top */}
        <div className="absolute inset-0 bg-[#1C1B2E]/55" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#1C1B2E]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative flex-1 flex flex-col justify-end max-w-7xl mx-auto w-full px-6 lg:px-10 pt-36 pb-20 lg:pb-28">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="block w-5 h-px bg-[#C4356A]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C4356A] uppercase">
              {locale.broker}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-5xl md:text-6xl lg:text-[72px] leading-[1.04] text-white font-medium mb-6 text-balance">
            {locale.titlePrefix}{' '}
            <span className="italic brand-gradient-text">{locale.titleHighlight}</span>{' '}
            {locale.titleSuffix}
          </h1>

          <p className="text-white/65 text-lg leading-relaxed max-w-xl mb-10">
            {locale.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/calculator"
              className="inline-flex items-center gap-2.5 px-7 py-4 brand-gradient text-white text-sm font-bold tracking-wide hover:opacity-90 transition-opacity"
            >
              {locale.startComparision}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#approche"
              className="inline-flex items-center gap-2.5 px-7 py-4 border border-white/30 text-white text-sm font-medium hover:border-white/60 hover:bg-white/5 transition-colors"
            >
              {locale.primaryCta}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-4 border border-white/30 text-white text-sm font-medium hover:border-white/60 hover:bg-white/5 transition-colors"
            >
              {locale.secondaryCta}
            </a>
          </div>
        </div>
        
        {/* Stats bar */}
        <div className="flex flex-wrap items-center gap-8 mt-16 pt-8 border-t border-white/15">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p className="font-serif text-3xl text-white font-semibold">{value}</p>
              <p className="text-white/50 text-xs tracking-wide mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 animate-bounce" aria-hidden="true">
        <span className="w-px h-8 bg-white/25" />
        <span className="text-white/30 text-[10px] tracking-widest uppercase">{locale.scrollIndicator}</span>
      </div>
    </section>
  )
}
