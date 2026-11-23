'use client'

import Link from '@/components/localized-link'
import translations from '@/lib/translations'
import { useLanguage } from './app-shell'

export function ImpressumContent() {
  const { lang } = useLanguage()
  const locale = translations[lang].impressumPage

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#6B1A8A] hover:text-[#3D006E] mb-10 transition-colors"
        >
          {locale.backLabel}
        </Link>

        <h1 className="text-3xl font-bold text-[#3D006E] mb-2">{locale.title}</h1>
        <p className="text-gray-500 text-sm mb-10">{locale.subtitle}</p>

        <section className="space-y-8 text-gray-700 text-sm leading-relaxed">
          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">{locale.siteOwnerHeading}</h2>
            <p>COLOS SA</p>
            <p>{locale.hqLabel}</p>
            <p>{locale.salesOfficeLabel}</p>
            <p>{locale.countryLabel}</p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">{locale.contactHeading}</h2>
            <p>
              {locale.phoneLabel}:{' '}
              <a href="tel:+41215526022" className="text-[#C41578] hover:underline">
                +41 21 552 60 22
              </a>
            </p>
            <p>
              {locale.emailLabel}:{' '}
              <a href="mailto:info@colos.ch" className="text-[#C41578] hover:underline">
                info@colos.ch
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">{locale.legalIdHeading}</h2>
            <p>{locale.legalFormLabel} : {locale.legalForm}</p>
            <p>{locale.uidLabel} : CHE-298.621.528</p>
            <p>{locale.finmaRegistryLabel} : F01459929</p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">{locale.supervisoryHeading}</h2>
            <p>{locale.supervisoryBody}</p>
            <p className="mt-1">
              {locale.supervisoryAddress} —{' '}
              <a
                href="https://www.finma.ch"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C41578] hover:underline"
              >
                www.finma.ch
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">{locale.liabilityHeading}</h2>
            <p>{locale.liabilityBody}</p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">{locale.ipHeading}</h2>
            <p>{locale.ipBody}</p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">{locale.lawHeading}</h2>
            <p>{locale.lawBody}</p>
          </div>
        </section>
      </div>
    </main>
  )
}
