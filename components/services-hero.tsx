'use client'

import translations from '@/lib/translations'
import { useLanguage } from './app-shell'
import { cx, s, ui } from './interior/ui'

export function ServicesHero() {
  const { lang } = useLanguage()
  const t = translations[lang].servicesPage

  return (
    <header className={cx(s.hero, s.heroSimple)}>
      <div>
        <h1 className={s.h1}>
          {t.heroTitlePrefix} <span>{t.heroTitleHighlight}</span> {t.heroTitleSuffix}
        </h1>
        <p className={s.lead}>{t.heroSubtitle}</p>
        <div className={s.actions}>
          <a href="#enquiry-form" data-lead-cta="consultation" className={s.btn}>
            {ui.advice[lang]} <span className={s.arrow} aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  )
}
