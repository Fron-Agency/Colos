import translations, { Language } from '@/lib/translations'

const insurers = [
  { name: 'CSS', color: '#1A1A2E' },
  { name: 'helsana', color: '#C8102E' },
  { name: 'SWICA', color: '#007A3D' },
  { name: 'ASSURA', color: '#003087' },
  { name: 'SANITAS', color: '#C8102E' },
  { name: 'visana', color: '#00529B' },
  { name: 'CONCORDIA', color: '#004990' },
  { name: 'KPT', color: '#C8102E' },
  { name: 'sympany', color: '#004B87' },
  { name: 'GROUPE MUTUEL', color: '#1A1A2E' },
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
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 mb-16">
          {insurers.map(({ name }) => (
            <span
              key={name}
              className="text-white/25 hover:text-white/50 text-[13px] font-bold tracking-wide transition-colors uppercase"
            >
              {name}
            </span>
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
