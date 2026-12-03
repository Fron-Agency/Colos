'use client'

import translations from '@/lib/translations'
import { useLanguage } from './app-shell'

export function ServicesHero() {
  const { lang } = useLanguage()
  const t = translations[lang].servicesPage

  return (
    <div className="max-w-4xl mx-auto px-6 pt-36 pb-8 text-center">
      <h1 className="font-serif text-4xl md:text-5xl text-white font-medium mb-4 text-balance">
        {t.heroTitlePrefix} <span className="italic brand-gradient-text">{t.heroTitleHighlight}</span> {t.heroTitleSuffix}
      </h1>
      <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
        {t.heroSubtitle}
      </p>
      <a href="#enquiry-form" data-lead-cta="consultation" className="mt-5 inline-block rounded-full bg-white px-6 py-3 font-semibold text-[#3D006E]">
        {{ fr: "Demander conseil", de: "Beratung anfragen", en: "Request advice", it: "Richiedere una consulenza" }[lang]}
      </a>
    </div>
  )
}
