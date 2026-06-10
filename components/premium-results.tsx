import { useEffect, useState } from "react";

type PremiumResult = {
  insurer: string;
  model: string;
  monthly_premium: string;
  monthly_rebate: string;
  monthly_total: string;
  yearly_premium: string;
  yearly_rebate: string;
  yearly_total: string;
};

type PremiumResultsProps = {
  results: {
    [key: string]: PremiumResult;
  } | null;
  isLoading: any
};

const MODEL_LABELS: Record<string, string> = {
  BASE: "Standard",
  HAM: "Hausarzt",
  HMO: "HMO",
  DIV: "TelMed",
};

function SkeletonCard({ index }: { index: number }) {
  return (
    <div
      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 overflow-hidden relative"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {/* Shimmer sweep */}
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.4s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <div className="h-5 w-24 rounded-lg bg-white/20 animate-pulse" />
          <div className="h-3 w-36 rounded-lg bg-white/15 animate-pulse" />
          <div className="h-3 w-20 rounded-lg bg-white/10 animate-pulse" />
        </div>
        <div className="text-right space-y-2">
          <div className="h-8 w-32 rounded-lg bg-white/20 animate-pulse" />
          <div className="h-3 w-16 rounded-lg bg-white/10 animate-pulse ml-auto" />
        </div>
      </div>
    </div>
  );
}

function PremiumCard({
  premiumKey,
  premium,
  index,
}: {
  premiumKey: string;
  premium: PremiumResult;
  index: number;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Stagger each card's reveal
    const t = setTimeout(() => setVisible(true), index * 120);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <div
      className="relative overflow-hidden rounded-2xl"
      style={{
        // Paint-brush clip-path reveal: starts clipped from left, expands right
        clipPath: visible
          ? "inset(0% 0% 0% 0% round 1rem)"
          : "inset(0% 100% 0% 0% round 1rem)",
        transition: "clip-path 0.55s cubic-bezier(0.77, 0, 0.175, 1)",
      }}
    >
      {/* The paint-stroke "brush" overlay that sweeps across */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(105deg, transparent 40%, rgba(180,80,220,0.35) 50%, transparent 60%)",
          transform: visible ? "translateX(200%)" : "translateX(-100%)",
          transition: "transform 0.55s cubic-bezier(0.77, 0, 0.175, 1)",
        }}
      />

      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-semibold text-white">
              {MODEL_LABELS[premiumKey] ?? premiumKey}
            </h3>
            <p className="text-purple-100 text-sm mt-1">{premium.model}</p>
          </div>
          
          <div className="text-right">
            <p className="text-3xl font-bold text-white">
              CHF {premium.monthly_premium}
            </p>
            <p className="text-purple-200 text-sm">per month</p>
          </div>
        </div>

        <div className="flex justify-between text-xs mt-1">
          <span className="text-purple-200">
            Monthly Rabate
          </span>

          <span className="text-green-300 font-medium">
            CHF {premium.monthly_rebate}
          </span>
        </div>

        <div className="mt-3 pt-3 border-t border-white/10">
        <div className="flex justify-between text-xs">
          <span className="text-purple-200">
            Yearly
          </span>

          <span className="text-white font-medium">
            CHF {premium.yearly_total}
          </span>
        </div>

        <div className="flex justify-between text-xs mt-1">
          <span className="text-purple-200">
            Yearly Rabate
          </span>

          <span className="text-green-300 font-medium">
            CHF {premium.yearly_rebate}
          </span>
        </div>
      </div>
      </div>
    </div>
  );
}

export function PremiumResults({ results, isLoading }: PremiumResultsProps) {
  // Reset key forces re-animation on each new result
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (results) setAnimKey((k) => k + 1);
  }, [results]);

  return (
    <div className="space-y-4">
      <h2 className="text-lg text-white">Your Premium Comparison</h2>

      <div className="grid gap-4">
        {isLoading
          ? // Show 4 skeleton cards while loading
            Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} index={i} />
            ))
          : results
          ? Object.entries(results).map(([key, premium], i) => (
              <PremiumCard
                key={`${animKey}-${key}`}
                premiumKey={key}
                premium={premium}
                index={i}
              />
            ))
          : null}
      </div>
    </div>
  );
}