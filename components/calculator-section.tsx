"use client";

import translations from "@/lib/translations";
import { useLanguage } from "@/components/app-shell";

export default function CalculatorClient() {
  const { lang } = useLanguage();
  const locale = translations[lang].calculator;

  return (
<section
      id="calculator"
      className="relative min-h-screen flex items-center justify-center overflow-hidden text-center"
      aria-labelledby="calculator-heading"
    >
      {/* Gradient background — deep purple left to light right */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="max-w-3xl mx-auto">
          <h1
            id="calculator-heading"
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance mb-6"
          >
            {locale.heading}
          </h1>
          <h2 className="font-sans text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
            {locale.subtitle}
          </h2>
        </div>
      </div>
    </section>
  );
}