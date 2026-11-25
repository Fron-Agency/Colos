import Image from 'next/image'
import Link from '@/components/localized-link'
import translations, { Language } from '@/lib/translations'
import { homeAnchors } from '@/lib/home-anchors'

function AnimaliaLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290 53" fill="none" width="100%" height="100%" style={{ display: 'block' }} className="max-h-8 w-auto">
      <path fill="#292929" d="M48.877 14.295h12.66v5.145c2.373-2.968 5.735-5.936 10.878-5.936 7.715 0 12.264 5.145 12.264 13.258v23.547H71.822v-19.59c0-3.957-1.978-6.134-5.143-6.134s-5.34 2.177-5.34 6.134v19.59h-12.66V14.295h.198ZM91.403 14.295h12.66v36.211h-12.66v-36.21ZM91.206 1.83h13.253v9.3H91.206v-9.3ZM111.185 14.295h12.66v4.947c2.373-2.968 5.736-5.738 10.681-5.738 4.747 0 8.505 2.177 10.483 5.936 3.165-3.562 6.726-5.936 12.066-5.936 7.715 0 12.264 4.749 12.264 13.258v23.745H156.68v-19.59c0-3.958-1.978-5.936-4.945-5.936-2.967 0-5.143 1.978-5.143 5.936v19.59h-12.659v-19.59c0-3.958-1.979-5.936-4.945-5.936-2.968 0-5.143 1.978-5.143 5.936v19.59h-12.66V14.295ZM197.031 37.448v-1.583c-1.187-.594-3.165-.99-4.945-.99-3.759 0-5.737 1.78-5.737 4.551v.198c0 2.375 1.78 3.958 4.55 3.958 3.56-.198 6.132-2.573 6.132-6.134Zm-22.945 2.77c0-7.52 5.736-11.477 14.241-11.477 3.363 0 6.528.594 8.704 1.385v-.594c0-3.76-2.374-5.936-7.121-5.936-3.758 0-6.726.792-9.89 1.979l-2.572-8.904c4.154-1.583 8.506-2.77 14.638-2.77 6.527 0 10.879 1.582 13.846 4.353 2.769 2.77 3.956 6.332 3.956 11.476v20.777h-12.462v-3.76c-2.571 2.77-5.934 4.552-10.681 4.552-7.319 0-12.659-3.958-12.659-11.081ZM228.876 1.83h-12.659v48.676h12.659V1.83Z" />
      <path fill="#FECF39" d="M236.197 14.295h12.66v36.211h-12.66v-36.21ZM236 1.83h13.252v9.3H236v-9.3ZM277.143 37.446v-1.583c-1.187-.594-3.165-.99-4.945-.99-3.759 0-5.737 1.782-5.737 4.552v.198c0 2.374 1.781 3.957 4.55 3.957 3.56-.198 6.132-2.572 6.132-6.134Zm-22.945 2.77c0-7.519 5.736-11.476 14.241-11.476 3.363 0 6.528.593 8.704 1.385v-.594c0-3.76-2.374-5.936-7.121-5.936-3.759 0-6.725.791-9.89 1.979l-2.572-8.905c4.154-1.583 8.506-2.77 14.638-2.77 6.527 0 10.878 1.583 13.845 4.353 2.769 2.77 3.957 6.332 3.957 11.477v20.777h-12.462v-3.76c-2.373 2.77-5.934 4.551-10.681 4.551-7.319 0-12.659-3.957-12.659-11.08Z" />
      <path fill="#292929" d="M29.888 37.45v-1.584c-1.187-.593-3.165-.989-4.945-.989-3.758 0-5.736 1.781-5.736 4.551v.198c0 2.375 1.78 3.958 4.55 3.958 3.56-.198 6.131-2.573 6.131-6.135ZM6.943 40.22c0-7.52 5.736-11.477 14.242-11.477 3.362 0 6.527.594 8.703 1.385v-.593c0-3.76-2.373-5.937-7.12-5.937-3.76 0-6.726.792-9.891 1.979l-2.571-8.904c4.154-1.583 8.505-2.77 14.637-2.77 6.528 0 10.88 1.582 13.846 4.353 2.77 2.77 3.956 6.332 3.956 11.476V50.51H30.285v-3.76c-2.374 2.77-5.934 4.552-10.682 4.552-7.318 0-12.66-3.958-12.66-11.081Z" />
      <path stroke="#FECF39" strokeMiterlimit="10" d="M13.865 41.206 2.788 44.768m32.638-7.915 11.077-3.562m-11.077 7.915 11.077 3.562m-32.638-7.915L2.788 33.29" />
    </svg>
  )
}

// Swiss insurers (health and other lines), shown for information only - no partnership implied.
const insurers = [
  { name: 'CSS', src: '/cssLogo.svg' },
  { name: 'Helsana', src: '/helsanaLogo.png' },
  { name: 'SWICA', src: '/swicaLogo.png' },
  { name: 'Assura', src: '/assuraLogo.png' },
  { name: 'Sanitas', src: '/sanitasLogo.png' },
  { name: 'Visana', src: '/visanaLogo.svg' },
  { name: 'Concordia', src: '/concordiaLogo.png' },
  { name: 'KPT', src: '/kptLogo.png' },
  { name: 'Allianz', src: '/allianzLogo.png' },
  { name: 'AXA', src: '/axaLogo.png' },
  { name: 'animalia', svg: true },
  { name: 'Baloise', src: '/baloiseLogo.jpg' },
  { name: 'Belsura', src: '/belsuraLogo.webp' },
  { name: 'Dextra', src: '/dextraLogo.jpg' },
  { name: 'Emilia', src: '/emiliaLogo.webp' },
  { name: 'Generali', src: '/generaliLogo.webp' },
  { name: 'ORION', src: '/orionLogo.jpg' },
  { name: 'Pax', src: '/paxLogo.png' },
  { name: 'SwissLife', src: '/swisslifeLogo.webp' },
  { name: 'Sympany', src: '/sympanyLogo.png' },
  { name: 'Vaudoise', src: '/vaudoiseLogo.png' },
  { name: 'Zurich', src: '/zurichLogo.png' },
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
          {insurers.map(({ name, src, svg }) => (
            <div
              key={name}
              className="flex items-center justify-center h-14 w-32 rounded-lg bg-white px-4 py-2.5 opacity-70 hover:opacity-100 transition-opacity"
            >
              {svg ? (
                <span role="img" aria-label={name}><AnimaliaLogo /></span>
              ) : (
                <Image
                  src={src!}
                  alt={name}
                  width={120}
                  height={40}
                  className="max-h-8 w-auto object-contain"
                />
              )}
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
