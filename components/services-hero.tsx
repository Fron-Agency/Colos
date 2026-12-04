'use client'

import translations from '@/lib/translations'
import { useLanguage } from './app-shell'

export function ServicesHero() {
  const { lang } = useLanguage()
  const t = translations[lang].servicesPage

  return (
    <div className="bg-gradient-to-r from-[#3D006E] to-[#6B1A8A] px-6 pt-36 pb-10 text-center">
      <h1 className="font-serif text-4xl md:text-5xl text-white font-medium mb-4 text-balance mx-auto max-w-4xl">
        {t.heroTitlePrefix} <span className="italic">{t.heroTitleHighlight}</span> {t.heroTitleSuffix}
      </h1>
      <p className="text-white text-lg leading-relaxed max-w-2xl mx-auto">
        {t.heroSubtitle}
      </p>
      <a href="#enquiry-form" data-lead-cta="consultation" className="mt-5 inline-block rounded-full bg-white px-6 py-3 font-semibold text-[#3D006E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        {{ fr: "Demander conseil", de: "Beratung anfragen", en: "Request advice", it: "Richiedere una consulenza" }[lang]}
      </a>
    </div>
  )
}
