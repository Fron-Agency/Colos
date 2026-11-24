import Image from 'next/image'
import Link from '@/components/localized-link'
import translations, { Language } from '@/lib/translations'
import { homeAnchors } from '@/lib/home-anchors'

// Swiss basic health insurers (KVG/LAMal), shown for information only.
const insurers = [
  { name: 'CSS', src: '/cssLogo.svg' },
  { name: 'Helsana', src: '/helsanaLogo.png' },
  { name: 'SWICA', src: '/swicaLogo.png' },
  { name: 'Assura', src: '/assuraLogo.png' },
  { name: 'Sanitas', src: '/sanitasLogo.png' },
  { name: 'Visana', src: '/visanaLogo.svg' },
  { name: 'Concordia', src: '/concordiaLogo.png' },
  { name: 'KPT', src: '/kptLogo.png' },
  { name: 'Sympany', src: '/sympanyLogo.png' },
]

export function InsurerLogos({ lang }: { lang: Language }) {
  const locale = translations[lang].insurerLogos

  return (
    <div className="py-16 bg-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <p className="text-center text-xs font-semibold tracking-widest uppercase text-white/75 mb-10">
          {locale.tagline}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-5">
          {insurers.map(({ name, src }) => (
            <div
              key={name}
              className="flex items-center justify-center h-14 w-32 rounded-lg bg-white px-4 py-2.5 opacity-70 hover:opacity-100 transition-opacity"
            >
              <Image
                  src={src}
                  alt={name}
                  width={120}
                  height={40}
                  className="max-h-8 w-auto object-contain"
                />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function InsuranceCoverage({ lang }: { lang: Language }) {
  const locale = translations[lang].insurerLogos

  return (
    <section id={homeAnchors[lang].coverage} className="scroll-mt-20 py-24 lg:py-28 bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <span className="rule-brand mb-5" aria-hidden="true" />
        <p className="text-xs font-semibold tracking-widest uppercase text-white/75 mb-4">{locale.eyebrow}</p>
        <h2 className="font-serif text-4xl lg:text-5xl leading-[1.1] text-balance mb-5">{locale.title}</h2>
        <p className="text-white/75 leading-relaxed max-w-2xl mb-10">{locale.description}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/20 border border-white/20">
          {locale.coverageTypes.map(({ id, label, sub, href }) => (
            <Link
              key={id}
              href={href}
              className="bg-foreground px-8 py-7 hover:bg-[#2E2C45] focus-visible:bg-[#2E2C45] transition-colors"
            >
              <p className="text-xs font-semibold tracking-widest text-white/70 uppercase mb-2">
                {sub}
              </p>
              <h3 className="font-medium text-lg leading-snug mb-3">
                {label}
              </h3>
              <span className="text-sm underline underline-offset-4">
                {locale.linkLabel} <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
        <a href={'#' + homeAnchors[lang].form} className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 brand-gradient text-white text-sm font-semibold hover:opacity-90 transition-opacity">
          {locale.cta} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}
