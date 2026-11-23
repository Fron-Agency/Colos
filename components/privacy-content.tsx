'use client'

import Link from '@/components/localized-link'
import translations from '@/lib/translations'
import { useLanguage } from './app-shell'

export function PrivacyContent() {
  const { lang } = useLanguage()
  const locale = translations[lang].privacyPage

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
        <p className="text-gray-500 text-sm mb-10">{locale.lastUpdated}</p>

        <section className="space-y-8 text-gray-700 text-sm leading-relaxed">
          {locale.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-semibold text-[#3D006E] text-base mb-2">{s.heading}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="whitespace-pre-line mt-2 first:mt-0">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}
