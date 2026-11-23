'use client'

import { existingTranslation } from '@/lib/translations'
import { useLanguage } from './app-shell'

export function BlogHero() {
  const { lang } = useLanguage()
  const t = existingTranslation(lang).blog

  return (
    <div className="max-w-4xl mx-auto px-6 pt-36 pb-8 text-center">
      <h1 className="font-serif text-4xl md:text-5xl text-white font-medium mb-4 text-balance">
        {t.heroTitlePrefix} <span className="italic brand-gradient-text">{t.heroTitleHighlight}</span> {t.heroTitleSuffix}
      </h1>
      <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
        {t.heroSubtitle}
      </p>
    </div>
  )
}
