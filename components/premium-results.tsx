import { useEffect, useState } from "react";
import type { Translation } from "@/lib/translations";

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
  preFillPhone?: string
  preFillEmail?: string
  postCode: string
  town: string
  locationId: string
  currentInsurer: string
  yearOfBirth: string
  franchise: number
  calculatorLocale: Translation["calculator"]
  modalLocale: Translation["applicationModal"]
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
  onSelect,
  locale,
  modalLocale
}: {
  premiumKey: string;
  premium: PremiumResult;
  index: number;
  onSelect: () => void
  locale: Translation["calculator"]
  modalLocale: Translation["applicationModal"]
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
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

      <div 
        onClick={onSelect} 
        className="
          group relative 
          bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 
          cursor-pointer 
          transition-all duration-200 ease-out 
          hover:bg-white/[0.18] hover:-translate-y-0.5 hover:scale-[1.01] 
          hover:border-white/40 hover:ring-1 hover:ring-fuchsia-400/50 
          active:scale-[0.99]
          "
        >
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-semibold text-white">
              {MODEL_LABELS[premiumKey] ?? premiumKey}
            </h3>
            <p className="text-purple-100 text-sm mt-1">{premium.model}</p>
            <p className="text-purple-200/70 text-xs">{premium.insurer}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-white">
              CHF {premium.monthly_premium}
            </p>
            <p className="text-purple-200 text-sm">{locale.perMonth}</p>
          </div>
        </div>

        {/* Rebate + yearly */}
        <div className="flex justify-between text-xs mt-2">
          <span className="text-purple-200">{locale.monthlyRebate}</span>
          <span className="text-green-300 font-medium">
            − CHF {premium.monthly_rebate}
          </span>
        </div>

        <div className="mt-3 pt-3 border-t border-white/10 space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-purple-200">{locale.yearly}</span>
            <span className="text-white font-medium">
              CHF {premium.yearly_total}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-purple-200">{locale.yearlyRebate}</span>
            <span className="text-green-300 font-medium">
              − CHF {premium.yearly_rebate}
            </span>
          </div>
        </div>

        {/* "Select" hint on hover */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <span>{modalLocale.selectPlanHint}</span>
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

// ─── Application Form Modal ───────────────────────────────────────────────────

type SelectedPlan = {
  key: string;
  label: string;
  insurer: string;
  monthly_premium: string;
  postCode: string;
  town: string;
  locationId: string;
  currentInsurer: string;
  yearOfBirth: string;
  franchise: number;
  accidentIncluded: boolean;
};

type FormData = {
  firstName: string;
  surname: string;
  dob: string;
  persons: string;
  phone: string;
  email: string;
};

function ApplicationModal({
  plan,
  onClose,
  onSubmit,
  prefillPhone,
  prefillEmail,
  locale,
}: {
  plan: SelectedPlan;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  prefillPhone?: string;
  prefillEmail?: string;
  locale: Translation["applicationModal"];
}) {
  const [form, setForm] = useState<FormData>({
    firstName: "",
    surname: "",
    dob: "",
    persons: "",
    phone: prefillPhone ?? "",   // ← pre-filled
    email: prefillEmail ?? "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.surname.trim()) e.surname = "Required";
    if (!form.persons) e.persons = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    const response = await fetch("/api/quote", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        postcode: plan.postCode,
        town: plan.town,
        locationId: plan.locationId,
        currentInsurer: plan.currentInsurer,
        yearOfBirth: plan.yearOfBirth,
        franchise: plan.franchise,
        accidentIncluded: plan.accidentIncluded,
        selectedTariff: plan.label,

        contact: {
          name: form.firstName,
          surname: form.surname,
          email: form.email,
          phone: form.phone,
          yearOfBirth: form.dob,
          householdSize: form.persons,
        },
      }),
    });

    const data = await response.json()

    if(!response.ok){
      alert(data.error || "Failed to send application")
      return;
    }

    setSubmitted(true);
  };

  const inputCls = (field: keyof FormData) =>
    `w-full bg-white/8 border rounded-xl px-3 py-2.5 text-sm text-white placeholder-white/30 outline-none transition-all duration-150 focus:bg-white/12 ${
      errors[field]
        ? "border-red-400/70 focus:border-red-400"
        : "border-white/15 focus:border-fuchsia-400/60"
    }`;

  return (
    // Backdrop
    <form
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-md mx-4 bg-[#2d1060] border border-white/15 rounded-2xl p-7 shadow-2xl animate-in fade-in zoom-in-95 duration-200">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-white/8 hover:bg-white/16 text-white/60 hover:text-white transition-all text-base"
        >
          ✕
        </button>

        {!submitted ? (
          <>
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 bg-fuchsia-500/15 border border-fuchsia-400/30 rounded-full px-3 py-1 text-xs text-fuchsia-200 mb-4">
              <span>🛡</span>
              <span>{plan.label} — {plan.insurer} · CHF {plan.monthly_premium}{locale.perMonth}</span>
            </div>

            <h2 className="text-lg font-semibold text-white mb-1">
              {locale.completeDetails}
            </h2>
            <p className="text-sm text-purple-200/70 mb-5">
              {locale.detailsSubtitle}
            </p>

            {/* Name row */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-xs text-purple-200/80 font-medium mb-1.5 tracking-wide">
                  {locale.firstName}
                </label>
                <input
                  className={inputCls("firstName")}
                  placeholder={locale.firstNamePlaceholder}
                  value={form.firstName}
                  onChange={set("firstName")}
                />
              </div>
              <div>
                <label className="block text-xs text-purple-200/80 font-medium mb-1.5 tracking-wide">
                  {locale.surname}
                </label>
                <input
                  className={inputCls("surname")}
                  placeholder={locale.surnamePlaceholder}
                  value={form.surname}
                  onChange={set("surname")}
                />
              </div>
            </div>

            {/* DOB */}
            <div className="mb-3">
              <label className="block text-xs text-purple-200/80 font-medium mb-1.5 tracking-wide">
                {locale.dob}
              </label>
              <input
                type="date"
                className={inputCls("dob")}
                value={form.dob}
                onChange={set("dob")}
              />
            </div>

            {/* Persons */}
            <div className="mb-3">
              <label className="block text-xs text-purple-200/80 font-medium mb-1.5 tracking-wide">
                {locale.persons}
              </label>
              <select
                className={inputCls("persons")}
                value={form.persons}
                onChange={set("persons")}
              >
                <option className="text-black" value="">{locale.personsSelect}</option>
                <option className="text-black" value="1">{locale.personsOption1}</option>
                <option className="text-black" value="2">{locale.personsOption2}</option>
                <option className="text-black" value="3">{locale.personsOption3}</option>
                <option className="text-black" value="4">{locale.personsOption4}</option>
                <option className="text-black" value="5+">{locale.personsOption5}</option>
              </select>
            </div>

            {/* Phone */}
            <div className="mb-5">
              <label className="block text-xs text-purple-200/80 font-medium mb-1.5 tracking-wide">
                {locale.phone}
              </label>
              <input
                type="tel"
                className={inputCls("phone")}
                placeholder="+383 49 000 000"
                value={form.phone}
                onChange={set("phone")}
              />
            </div>

            {/* Actions */}
            <div className="flex gap-2.5">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl border border-white/20 text-white/70 text-sm hover:bg-white/8 transition-colors"
              >
                {locale.cancel}
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="flex-[2] py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all"
              >
                {locale.confirmApply}
              </button>
            </div>
          </>
        ) : (
          // Success state
          <div className="text-center py-4">
            <div className="w-14 h-14 rounded-full bg-green-400/15 border border-green-400 flex items-center justify-center text-green-300 text-2xl mx-auto mb-4">
              ✓
            </div>
            <p className="text-white font-semibold text-lg mb-2">{locale.applicationSentTitle}</p>
            <p className="text-purple-200/70 text-sm mb-6">
              {locale.applicationSentDescription}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {locale.done}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export function PremiumResults({
  results,
  isLoading,
  preFillPhone,
  preFillEmail,
  postCode,
  town,
  locationId,
  currentInsurer,
  yearOfBirth,
  franchise,
  calculatorLocale,
  modalLocale
  }: PremiumResultsProps) {

  const [animKey, setAnimKey] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan | null>(null);

  useEffect(() => {
    if (results) setAnimKey((k) => k + 1);
  }, [results]);

  const handleSelect = (key: string, premium: PremiumResult) => {
    setSelectedPlan({
      key,
      label: MODEL_LABELS[key] ?? key,
      insurer: premium.insurer,
      monthly_premium: premium.monthly_premium,
      postCode,
      town,
      locationId,
      currentInsurer,
      yearOfBirth,
      franchise,
      accidentIncluded: false,
    });
  };

  const handleSubmit = (formData: FormData) => {
    console.log("Submitting application:", { plan: selectedPlan, ...formData });
    // call your API here
  };

  return (
    <>
      <div className="space-y-4">
        <h2 className="text-lg text-white">{calculatorLocale.insuranceComparison}</h2>
        <div className="grid gap-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <SkeletonCard key={i} index={i} />
              ))
            : results
            ? Object.entries(results).map(([key, premium], i) => (
                <PremiumCard
                  key={`${animKey}-${key}`}
                  premiumKey={key}
                  premium={premium}
                  index={i}
                  onSelect={() => handleSelect(key, premium)}
                  locale={calculatorLocale}
                  modalLocale={modalLocale}
                />
              ))
            : null}
        </div>
      </div>

      {selectedPlan && (
        <ApplicationModal
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
          onSubmit={handleSubmit}
          prefillPhone={preFillPhone}
          prefillEmail={preFillEmail}
          locale={modalLocale}
        />
      )}
    </>
  );
}