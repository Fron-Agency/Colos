import { Footer } from '@/components/footer'
import { SavingsCalculator } from '@/components/savings-calculator'
import { ServicesHero } from '@/components/services-hero'
import Link from 'next/link'
import { available, pages } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/services')
}

export default async function Services() {
  const lang = await requestLanguage()
  const services = pages
    .filter(
      (page) =>
        page.internal.startsWith('/services/') ||
        page.internal.startsWith('/advice/'),
    )
    .flatMap((page) => {
      const variant = available(page, lang)
      return variant ? [variant] : []
    })

  return (
    <main
      className="min-h-screen"
      style={{
        background:
          'linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)',
      }}
    >
      <ServicesHero />
      <div className="py-24">
        <ul className="mx-auto grid max-w-6xl gap-4 px-6 pb-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((v) => (
            <li key={v.path}>
              <Link
                href={v.path}
                className="block h-full rounded-xl bg-white p-6 text-foreground"
              >
                <h2 className="font-serif text-2xl">{v.title}</h2>
                <p className="mt-3">{v.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        {lang !== 'it' && <SavingsCalculator />}
      </div>
      <Footer />
    </main>
  )
}
