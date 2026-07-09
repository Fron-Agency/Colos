import Image from 'next/image'
import translations, { Language } from '@/lib/translations'

const insurers = [
  { name: 'CSS', src: '/cssLogo.svg' },
  { name: 'Helsana', src: '/helsanaLogo.png' },
  { name: 'SWICA', src: '/swicaLogo.png' },
  { name: 'Assura', src: '/assuraLogo.png' },
  { name: 'Sanitas', src: '/sanitasLogo.png' },
  { name: 'Visana', src: '/visanaLogo.svg' },
  { name: 'Concordia', src: '/concordiaLogo.png' },
  { name: 'KPT', src: '/kptLogo.png' },
]

export function InsurerLogos({ lang }: { lang: Language }) {
  const locale = translations[lang].insurerLogos

  return (
    <section id="assurances" className="py-20 bg-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Partner logos */}
        <p className="text-center text-[10px] font-semibold tracking-[0.25em] uppercase text-white/30 mb-10">
          {locale.tagline}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-5 mb-16">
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

        {/* Divider */}
        <div className="border-t border-white/10 mb-16" />

        {/* Coverage types */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
          {locale.coverageTypes.map(({ label, sub }) => (
            <div
              key={label}
              className="bg-foreground px-8 py-7 hover:bg-[#2E2C45] transition-colors group"
            >
              <p className="text-[10px] font-semibold tracking-widest text-[#C4356A] uppercase mb-2">
                {sub}
              </p>
              <p className="text-white font-medium text-[15px] leading-snug group-hover:text-white/90">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
