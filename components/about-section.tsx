"use client"

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import translations from '@/lib/translations'
import { useLanguage } from './app-shell'

export default function AboutSection({ asH1 } : { asH1: boolean}) {
  const { lang } = useLanguage()

  const locale = translations[lang].about

  return (
    <section id="about" className="py-20 bg-transparent overflow-hidden" aria-label="À propos de COLOS">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            {/* Decorative pink bar */}
            <div
              className="absolute -left-3 top-8 w-1.5 h-24 bg-[#E91E8C] rounded-full z-10"
              aria-hidden="true"
            />

            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#3D006E]/10">
              <Image
                src="/images/team-meeting.webp"
                alt="Équipe COLOS en réunion dans un bureau moderne"
                width={640}
                height={480}
                className="w-full h-[420px] object-cover"
                priority={false}
              />
              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl px-5 py-4 shadow-lg">
                <div className="font-serif text-2xl font-bold text-[#3D006E]">15+</div>
                <div className="text-xs text-gray-500 font-sans mt-0.5">
                  années d&apos;expérience
                </div>
              </div>
            </div>

            {/* Decorative circle */}
            <div
              className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full border-4 border-[#E91E8C]/20 z-0"
              aria-hidden="true"
            />
          </div>

          {/* Content */}
          <div className="lg:pl-6">
            {asH1 ? (
              <>
              <h1 className="inline-block text-[#E91E8C] text-xs font-bold tracking-widest uppercase mb-4">
                {locale.eyebrow}
              </h1>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1a1a1a] leading-tight text-balance mb-6">
                {locale.titlePrefix}{' '}
                <span className="text-[#3D006E]">{locale.titleHighlight}</span>
              </h2>
              </>
            ) : (
              <>
              <h2 className="inline-block text-[#E91E8C] text-xs font-bold tracking-widest uppercase mb-4">
                {locale.eyebrow}
              </h2>
              <p className="font-serif text-3xl md:text-4xl font-bold text-[#1a1a1a] leading-tight text-balance mb-6">
                {locale.titlePrefix}{' '}
                <span className="text-[#3D006E]">{locale.titleHighlight}</span>
              </p>
              </>
            )}

            {locale.paragraphs.map((paragraph, index) => (
              <p key={index} className="font-sans text-gray-600 text-base leading-relaxed mb-6">
                {paragraph}
              </p>
            ))}

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {locale.highlights.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full bg-[#E91E8C] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-gray-700 font-sans">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#services"
              className="inline-flex items-center gap-2 text-[#E91E8C] font-bold text-sm tracking-wide hover:gap-3 transition-all duration-200 uppercase"
            >
              {locale.cta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
