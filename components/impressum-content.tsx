'use client'

import translations from '@/lib/translations'
import { useLanguage } from './app-shell'
import { Breadcrumbs, cx, s, trailFor } from './interior/ui'
import { pageFor } from '@/lib/localized-routes'

export function ImpressumContent() {
  const { lang } = useLanguage()
  const locale = translations[lang].impressumPage

  return (
    <main className={cx(s.scope, s.root)}>
      <div className={s.wrap}>
        <Breadcrumbs trail={trailFor(pageFor('/impressum')!, lang)} lang={lang} />
        <header className={cx(s.hero, s.heroSimple)}>
          <div>
            <h1 className={s.h1}>{locale.title}</h1>
            <p className={s.lead}>{locale.subtitle}</p>
          </div>
        </header>

        <article className={s.legal}>
          <section>
            <h2 className={s.h2}>{locale.siteOwnerHeading}</h2>
            <p>COLOS SA</p>
            <p>{locale.hqLabel}</p>
            <p>{locale.salesOfficeLabel}</p>
            <p>{locale.countryLabel}</p>
          </section>

          <section>
            <h2 className={s.h2}>{locale.contactHeading}</h2>
            <p>
              {locale.phoneLabel}:{' '}
              <a href="tel:+41215526022">
                +41 21 552 60 22
              </a>
            </p>
            <p>
              {locale.emailLabel}:{' '}
              <a href="mailto:info@colos.ch">
                info@colos.ch
              </a>
            </p>
          </section>

          <section>
            <h2 className={s.h2}>{locale.legalIdHeading}</h2>
            <p>{locale.legalFormLabel} : {locale.legalForm}</p>
            <p>{locale.uidLabel} : CHE-298.621.528</p>
            <p>{locale.finmaRegistryLabel} : F01459929</p>
          </section>

          <section>
            <h2 className={s.h2}>{locale.supervisoryHeading}</h2>
            <p>{locale.supervisoryBody}</p>
            <p>
              {locale.supervisoryAddress} —{' '}
              <a
                href="https://www.finma.ch"
                target="_blank"
                rel="noopener noreferrer"
               
              >
                www.finma.ch
              </a>
            </p>
          </section>

          <section>
            <h2 className={s.h2}>{locale.liabilityHeading}</h2>
            <p>{locale.liabilityBody}</p>
          </section>

          <section>
            <h2 className={s.h2}>{locale.ipHeading}</h2>
            <p>{locale.ipBody}</p>
          </section>

          <section>
            <h2 className={s.h2}>{locale.lawHeading}</h2>
            <p>{locale.lawBody}</p>
          </section>
        </article>
      </div>
    </main>
  )
}
