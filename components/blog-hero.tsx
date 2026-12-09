'use client'

import { existingTranslation } from '@/lib/translations'
import { useLanguage } from './app-shell'
import { cx, s } from './interior/ui'

export function BlogHero() {
  const { lang } = useLanguage()
  const t = existingTranslation(lang).blog

  return (
    <header className={cx(s.hero, s.heroSimple)}>
      <div>
        <h1 className={s.h1}>{t.heroTitlePrefix}</h1>
        <p className={s.lead}>{t.heroSubtitle}</p>
      </div>
    </header>
  )
}
