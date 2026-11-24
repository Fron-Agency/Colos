'use client'

import Image from 'next/image'
import { CalendarCheck, UserCheck, FileCheck, Handshake } from 'lucide-react'
import translations, { Language } from '@/lib/translations'
import { homeAnchors } from '@/lib/home-anchors'

const stepIcons = [CalendarCheck, UserCheck, FileCheck, Handshake]

export default function HowItWorks({ lang } : { lang: Language }) {
  const locale = translations[lang].howItWorks
  const steps = locale.steps.map((step, i) => ({ ...step, icon: stepIcons[i] }))

  return (
    <section id="approche" className="scroll-mt-20 py-28 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Two-column intro */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
          <div>
            <span className="rule-brand mb-5" aria-hidden="true" />
            <p className="text-[11px] font-semibold tracking-[0.2em] text-accent uppercase mb-4">
              {locale.eyebrow}
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-[1.1] text-balance mb-6">
              {locale.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4 max-w-md">
              {locale.description}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
              {locale.detail}
            </p>
            <a
              href={'#' + homeAnchors[lang].form}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground border-b border-accent pb-0.5 hover:text-accent transition-colors"
            >
              {locale.cta}
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
            <Image
              src="/apple-icon.png"
              alt={locale.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute bottom-6 left-6 bg-[#FDFAF5] px-5 py-3.5 shadow-xl">
              <p className="font-serif text-lg text-foreground font-semibold">{locale.photoTitle}</p>
              <p className="text-xs text-muted-foreground">{locale.photoDescription}</p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-border">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className={`p-8 lg:p-10 flex flex-col gap-6 ${
                  i < steps.length - 1 ? 'border-b sm:border-b-0 sm:border-r lg:border-r border-border' : ''
                } hover:bg-muted/40 transition-colors`}
              >
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 flex items-center justify-center bg-foreground">
                    <Icon className="w-5 h-5 text-background" aria-hidden="true" />
                  </div>
                  <span className="font-serif text-5xl text-foreground/[0.07] font-semibold leading-none">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-[15px] mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
