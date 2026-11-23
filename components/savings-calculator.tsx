'use client'

import { useState } from 'react'
import { TrendingDown, Calendar, Wallet, ArrowRight } from 'lucide-react'
import { existingTranslation } from '@/lib/translations'
import { useLanguage } from './app-shell'
import { localizedHref } from '@/lib/localized-routes'

const monthlyPremiums: Record<number, { best: number; average: number; worst: number }> = {
  300: { best: 298, average: 387, worst: 478 },
  500: { best: 260, average: 345, worst: 430 },
  1000: { best: 228, average: 305, worst: 378 },
  1500: { best: 208, average: 278, worst: 346 },
  2000: { best: 192, average: 258, worst: 322 },
  2500: { best: 178, average: 240, worst: 298 },
}

export function SavingsCalculator() {
  const { lang } = useLanguage()
  const t = existingTranslation(lang).savingsCalculator
  const [deductible, setDeductible] = useState(300)
  const [age, setAge] = useState(32)

  const premiums = monthlyPremiums[deductible] || monthlyPremiums[300]
  const ageMultiplier = age < 25 ? 0.82 : age < 40 ? 1 : age < 55 ? 1.22 : 1.42
  const best = Math.round(premiums.best * ageMultiplier)
  const avg = Math.round(premiums.average * ageMultiplier)
  const worst = Math.round(premiums.worst * ageMultiplier)
  const yearlySaving = (avg - best) * 12

  const bars = [
    { label: t.bestOffer, amount: best, color: 'bg-primary', pct: (best / worst) * 100 },
    { label: t.marketAvg, amount: avg, color: 'bg-blue-300', pct: (avg / worst) * 100 },
    { label: t.mostExpensive, amount: worst, color: 'bg-muted', pct: 100 },
  ]

  return (
    <section className="py-24 lg:py-4 bg-background" id="calculator">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
            {t.eyebrow}
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground text-balance">
            {t.headingPrefix}{' '}
            <span className="italic text-primary">{t.headingHighlight}</span>
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-lg mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Calculator card */}
        <div className="max-w-4xl mx-auto bg-card rounded-3xl shadow-xl border border-border overflow-hidden">
          {/* Controls */}
          <div className="p-8 lg:p-10 border-b border-border">
            <div className="grid sm:grid-cols-2 gap-8">
              {/* Age slider */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-foreground">{t.ageLabel}</label>
                  <span className="text-2xl font-bold text-primary font-serif">{age}</span>
                </div>
                <input
                  type="range"
                  min={18}
                  max={65}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #0057FF ${((age - 18) / (65 - 18)) * 100}%, #E2E8F0 ${((age - 18) / (65 - 18)) * 100}%)`,
                  }}
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1.5">
                  <span>18</span>
                  <span>65+</span>
                </div>
              </div>

              {/* Deductible selector */}
              <div>
                <label className="text-sm font-semibold text-foreground mb-3 block">
                  {t.deductibleLabel}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[300, 500, 1000, 1500, 2000, 2500].map((d) => (
                    <button
                      key={d}
                      onClick={() => setDeductible(d)}
                      className={`py-2 px-3 rounded-xl text-sm font-semibold transition-all border ${
                        deductible === d
                          ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                          : 'bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="p-8 lg:p-10">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              {/* Bar chart */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-5">
                  {t.comparisonLabel}
                </p>
                <div className="flex flex-col gap-4">
                  {bars.map((bar) => (
                    <div key={bar.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-foreground">{bar.label}</span>
                        <span className="text-base font-bold text-foreground">CHF {bar.amount}</span>
                      </div>
                      <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${bar.color} transition-all duration-500`}
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="flex flex-col gap-4">
                {/* Big savings number */}
                <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingDown className="w-5 h-5 text-primary" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {t.yearlySavings}
                    </p>
                  </div>
                  <p className="text-5xl font-bold text-foreground font-serif">
                    CHF{' '}
                    <span className="text-primary">{yearlySaving.toLocaleString()}</span>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t.vsMarketAverage}
                  </p>
                </div>

                {/* Monthly + Yearly */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-muted rounded-2xl p-4 text-center">
                    <Wallet className="w-5 h-5 text-muted-foreground mx-auto mb-1.5" />
                    <p className="text-2xl font-bold text-foreground">CHF {best}</p>
                    <p className="text-xs text-muted-foreground mt-1">{t.bestMonthly}</p>
                  </div>
                  <div className="bg-muted rounded-2xl p-4 text-center">
                    <Calendar className="w-5 h-5 text-muted-foreground mx-auto mb-1.5" />
                    <p className="text-2xl font-bold text-foreground">CHF {best * 12}</p>
                    <p className="text-xs text-muted-foreground mt-1">{t.bestYearly}</p>
                  </div>
                </div>

                <a
                  href={localizedHref('/calculator', lang)}
                  className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-4 rounded-2xl hover:bg-primary/90 transition-all hover:shadow-lg"
                >
                  {t.claimSavings}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4">
          {t.disclaimer}
        </p>
      </div>
    </section>
  )
}
