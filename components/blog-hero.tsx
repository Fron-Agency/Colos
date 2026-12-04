'use client'

import { existingTranslation } from '@/lib/translations'
import { useLanguage } from './app-shell'

export function BlogHero() {
  const { lang } = useLanguage()
  const t = existingTranslation(lang).blog

  return (
    <div className="px-6 pt-36 pb-10 text-center bg-gradient-to-r from-[#3D006E] to-[#6B1A8A]">
      <h1 className="font-serif text-4xl md:text-5xl text-white font-medium mb-4 text-balance mx-auto max-w-4xl">
        {t.heroTitlePrefix}
      </h1>
      <p className="text-white text-lg leading-relaxed max-w-2xl mx-auto">
        {t.heroSubtitle}
      </p>
    </div>
  )
}
