import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from '@/components/localized-link'
import { servicesData, getServiceBySlug, getRelatedServices } from '@/lib/services-data'
import { Footer } from '@/components/footer'
import { localizedMetadata } from '@/lib/request-language'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}

  const canonicalUrl = `/services/${service.slug}`

  return localizedMetadata(canonicalUrl, {
    title: service.metaTitleFr,
    description: service.metaDescFr,
    keywords: service.keywordsFr,
    openGraph: {
      title: service.metaTitleFr,
      description: service.metaDescFr,
      type: 'website',
      url: canonicalUrl,
      siteName: 'COLOS SA',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${service.titleFr} en Suisse — COLOS SA`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitleFr,
      description: service.metaDescFr,
      images: ['/og-image.png'],
    },
  })
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const relatedServices = getRelatedServices(service)

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl}/services/${service.slug}#service`,
    name: service.titleFr,
    serviceType: service.schemaServiceType,
    description: service.schemaDescription,
    provider: {
      '@type': 'InsuranceAgency',
      '@id': `${siteUrl}/#organization`,
      name: 'COLOS SA',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Switzerland',
    },
    url: `${siteUrl}/services/${service.slug}`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'CHF',
      description: 'Devis gratuit et sans engagement',
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Accueil',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Nos assurances',
        item: `${siteUrl}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.titleFr,
        item: `${siteUrl}/services/${service.slug}`,
      },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqFr.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main
        className="min-h-screen"
        style={{
          background:
            'linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)',
        }}
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Fil d'Ariane"
          className="max-w-5xl mx-auto px-6 pt-24 pb-2 text-sm text-white/70"
        >
          <ol className="flex items-center gap-2 flex-wrap">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                Nos assurances
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-white font-medium">{service.titleFr}</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            {service.h1Fr}
          </h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
            {service.introParagraphFr}
          </p>
          <Link
            href="/calculator"
            className="inline-block bg-white text-[#3D006E] font-semibold px-8 py-3 rounded-full hover:bg-purple-50 transition-colors mr-4"
          >
            {service.ctaTextFr}
          </Link>
          <Link
            href="/contact"
            className="inline-block border border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition-colors"
          >
            Parler à un expert
          </Link>
        </section>

        {/* Benefits */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h2 className="font-serif text-2xl font-bold text-white mb-6">
              Ce que COLOS SA vous offre
            </h2>
            <ul className="space-y-3">
              {service.benefitsFr.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 text-white/90">
                  <span
                    className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-[#C41578] flex items-center justify-center text-xs text-white font-bold"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <h2 className="font-serif text-2xl font-bold text-white mb-8">
            Questions fréquentes — {service.titleFr}
          </h2>
          <div className="space-y-4">
            {service.faqFr.map((item, i) => (
              <details
                key={i}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 group"
              >
                <summary className="font-semibold text-white cursor-pointer list-none flex justify-between items-start gap-4">
                  <span>{item.question}</span>
                  <span
                    className="flex-shrink-0 mt-0.5 text-white/60 group-open:rotate-45 transition-transform"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 text-white/80 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Related services */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <h2 className="font-serif text-2xl font-bold text-white mb-6">
            Nos autres assurances
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedServices.map((related) => (
              <Link
                key={related.slug}
                href={`/services/${related.slug}`}
                className="block bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-5 transition-colors group"
              >
                <p className="font-semibold text-white group-hover:underline">
                  {related.titleFr}
                </p>
                <p className="text-sm text-white/60 mt-1 line-clamp-2">
                  {related.metaDescFr.slice(0, 80)}…
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/services"
              className="text-white/70 hover:text-white text-sm underline underline-offset-4 transition-colors"
            >
              ← Voir toutes nos assurances
            </Link>
          </div>
        </section>

        {/* CTA strip */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="bg-[#C41578] rounded-2xl p-8 text-center">
            <h2 className="font-serif text-2xl font-bold text-white mb-3">
              Obtenez votre devis gratuit
            </h2>
            <p className="text-white/80 mb-6">
              Nos courtiers FINMA agréés vous répondent en moins de 24h.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/calculator"
                className="bg-white text-[#C41578] font-semibold px-8 py-3 rounded-full hover:bg-purple-50 transition-colors"
              >
                Calculer mes primes
              </Link>
              <Link
                href="/contact"
                className="border border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition-colors"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
