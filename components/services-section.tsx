"use client"

import type { ComponentType } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import translations from '@/lib/translations'
import Link from 'next/link'
import { useLanguage } from './app-shell'

const serviceIconMap: Record<string, ComponentType<{ className?: string }>> = {
  sante: HealthIcon,
  vie: LifeIcon,
  juridique: LegalIcon,
  habitation: HomeIcon,
  voyage: TravelIcon,
  animaux: PetIcon,
  voiture: CarIcon,
}

const serviceSlugMap: Record<string, string> = {
  sante: '/services/assurance-sante',
  vie: '/services/assurance-vie',
  juridique: '/services/assurance-protection-juridique',
  habitation: '/services/assurance-habitation',
  voyage: '/services/assurance-voyage',
  animaux: '/services/assurance-animaux',
  voiture: '/services/assurance-voiture',
}

export default function ServicesSection({ asH1 } : { asH1: boolean }) {
  const { lang } = useLanguage()
  const locale = translations[lang].services
  const serviceItems = locale.items.map((item) => ({
    ...item,
    icon: serviceIconMap[item.id],
    slug: serviceSlugMap[item.id] ?? '/services',
  }))
  return (
    <section id="services" className="py-20 bg-[#f3f3f3]" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        { asH1 ? (
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-400 block mb-2">
              {locale.headerLabel}
            </span>
            <h1
              id="services-heading"
              className="font-serif text-4xl md:text-5xl font-bold text-[#E91E8C] italic"
            >
              {locale.title}
            </h1>
            <h2 className="font-sans text-lg text-gray-500 mt-4 max-w-md mx-auto text-balance">
              {locale.subtitle}
            </h2>
            <h3 className="font-sans text-gray-500 mt-3 max-w-md mx-auto text-balance">
              {locale.description}
            </h3>
          </div>
        ) : (
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-400 block mb-2">
              {locale.headerLabel}
            </span>
            <h3
              id="services-heading"
              className="font-serif text-4xl md:text-5xl font-bold text-[#E91E8C] italic"
            >
              {locale.title}
            </h3>
            <p className="font-sans text-lg text-gray-500 mt-4 max-w-md mx-auto text-balance">
              {locale.subtitle}
            </p>
            <p className="font-sans text-gray-500 mt-3 max-w-md mx-auto text-balance">
              {locale.description}
            </p>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {serviceItems.map((service, i) => {
            const Icon = service.icon
            // Make the last row (cards 5, 6, 7) span fewer columns on lg
            const isLastThree = i >= 4
            return (
              <article
                key={service.id}
                className={cn(
                  'group bg-[#ebebeb] hover:bg-white rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:shadow-xl hover:shadow-[#3D006E]/10 hover:-translate-y-1',
                  isLastThree && 'lg:col-span-1'
                )}
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 flex items-center justify-center rounded-xl bg-white group-hover:bg-[#E91E8C]/5 transition-colors duration-300"
                  aria-hidden="true"
                >
                  <Icon className="w-8 h-8 text-[#E91E8C]" />
                </div>

                {/* Title */}
                <p className="font-sans font-bold text-[#1a1a1a] text-sm leading-tight">
                  {service.title}
                </p>

                {/* Description */}
                <p className="font-sans text-gray-500 text-xs leading-relaxed flex-1">
                  {service.description}
                </p>

                {/* Link */}
                <Link
                  href={service.slug}
                  className="inline-flex items-center gap-1.5 text-[#E91E8C] text-xs font-bold hover:gap-2.5 transition-all duration-200 mt-auto uppercase tracking-wide"
                  aria-label={`${locale.readMore} ${service.title}`}
                >
                  {locale.readMore}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </article>
            )
          })}

          {/* Filler card — decorative CTA */}
          <div
            className="hidden lg:flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#3D006E] to-[#7B2D8B] p-6 text-center"
            aria-hidden="true"
          >
            <p className="font-serif text-white font-bold text-lg leading-tight mb-4">
              {locale.contactCardTitle}
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#E91E8C] text-white text-xs font-bold px-4 py-2.5 rounded-md hover:bg-[#c41578] transition-colors"
            >
              {locale.contactButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── SVG Icon Components ─── */

function HealthIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 35c-1-1-15-9-15-19a9 9 0 0 1 15-6.7A9 9 0 0 1 35 16c0 10-14 18-15 19Z" />
      <path d="M16 18h8M20 14v8" />
    </svg>
  )
}

function LifeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" />
      <path d="M10 32h20M20 24v8" />
      <circle cx="20" cy="20" r="14" strokeDasharray="4 2" />
    </svg>
  )
}

function LegalIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 4l3 8h-6l3-8z" />
      <path d="M20 12v10" />
      <path d="M8 28l12-6 12 6" />
      <path d="M4 34h32" />
      <path d="M10 22v6M30 22v6" />
      <path d="M18 34v-4h4v4" />
    </svg>
  )
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18L20 6l14 12" />
      <path d="M10 18v14h8v-8h4v8h8V18" />
      <circle cx="20" cy="10" r="3" />
      <path d="M16 32v-4a4 4 0 0 1 8 0v4" />
    </svg>
  )
}

function TravelIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="20" cy="20" r="14" />
      <path d="M6 20h28M20 6c-4 4-6 9-6 14s2 10 6 14M20 6c4 4 6 9 6 14s-2 10-6 14" />
      <path d="M10 12l5 3-3 5 8-2 2-8-5 3z" />
    </svg>
  )
}

function PetIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="20" cy="22" r="10" />
      <circle cx="13" cy="10" r="3" />
      <circle cx="27" cy="10" r="3" />
      <circle cx="7" cy="17" r="2.5" />
      <circle cx="33" cy="17" r="2.5" />
      <path d="M16 24c1 2 7 2 8 0" />
      <circle cx="17" cy="21" r="1" fill="currentColor" />
      <circle cx="23" cy="21" r="1" fill="currentColor" />
    </svg>
  )
}

function CarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 24h28M8 24v4h4v-4M28 24v4h4v-4" />
      <path d="M10 24l3-8h14l3 8" />
      <circle cx="14" cy="28" r="2" />
      <circle cx="26" cy="28" r="2" />
      <path d="M14 16h12" />
      <path d="M28 20l3-1 2 5" />
      <path d="M12 20l-3-1-2 5" />
      <path d="M20 10l2 3-4 1 2-4z" />
    </svg>
  )
}
