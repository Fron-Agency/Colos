'use client'

import translations from '@/lib/translations'
import { useLanguage } from './app-shell'
import { Breadcrumbs, cx, s, trailFor } from './interior/ui'
import { pageFor } from '@/lib/localized-routes'

export function PrivacyContent() {
  const { lang } = useLanguage()
  const locale = translations[lang].privacyPage

  return (
    <main className={cx(s.scope, s.root)}>
      <div className={s.wrap}>
        <Breadcrumbs trail={trailFor(pageFor('/privacy')!, lang)} lang={lang} />
        <header className={cx(s.hero, s.heroSimple)}>
          <div>
            <h1 className={s.h1}>{locale.title}</h1>
            <p className={s.lead}>{locale.lastUpdated}</p>
          </div>
        </header>
        <article className={s.legal}>
          {locale.sections.map((section) => (
            <section key={section.heading}>
              <h2 className={s.h2}>{section.heading}</h2>
              {section.body.map((p, i) => (
                <p key={i} className={s.preLine}>
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </main>
  )
}
