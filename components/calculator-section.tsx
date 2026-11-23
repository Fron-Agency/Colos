"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useLanguage } from "@/components/app-shell";
import translations from "@/lib/translations";

type LocationData = {
  index: Record<string, string[]>;
  names: Record<string, string>;
};

type Location = {
  id: string;
  name: string;
  postcode: string;
};

type SourceModel =
  | "BASE"
  | "HAM"
  | "HMO"
  | "DIV"
  | "FLEX"
  | "PRAXIS"
  | "TEL_DIG"
  | "PHARM";

type PremiumRow = {
  insurer: string;
  model: string;
  source_model: SourceModel;
  monthly_premium: string;
  monthly_rebate: string;
  monthly_total: string;
  yearly_premium: string;
  yearly_rebate: string;
  yearly_total: string;
  monthly_premium_value: number;
  monthly_total_value: number;
};

type PremiumApiResult = {
  rows: PremiumRow[];
  cheapest: PremiumRow | null;
  count: number;
};

type PremiumCategory = "HAM" | "HMO" | "BASE" | "TELMED";
type ModelSelection = "STANDARD" | "HAUSARZT" | "HMO" | "TELMED";

const FRANCHISE_OPTIONS = [300, 500, 1000, 1500, 2000, 2500];
const CHILD_FRANCHISE_OPTIONS = [0, 100, 200, 300, 400, 500, 600];
const SOURCE_MODELS: SourceModel[] = [
  "BASE",
  "HAM",
  "HMO",
  "DIV",
  "FLEX",
  "PRAXIS",
  "TEL_DIG",
  "PHARM",
];

const inputStyle: CSSProperties = {
  width: "100%",
  fontSize: 15,
  padding: "12px 14px",
  border: "1.5px solid #D1D5DB",
  borderRadius: 10,
  background: "#fff",
  color: "#0F1B3D",
  fontFamily: "inherit",
  outline: "none",
};

function formatCHF(value: number): string {
  return new Intl.NumberFormat("de-CH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatSavings(value: number): string {
  return new Intl.NumberFormat("de-CH", {
    maximumFractionDigits: 0,
  }).format(value);
}

function classifyPremiumCategory(row: PremiumRow): PremiumCategory {
  switch (row.source_model) {
    case "BASE":
      return "BASE";
    case "HAM":
      return "HAM";
    case "HMO":
      return "HMO";
    default:
      return "TELMED";
  }
}

function cheapestByCategory(
  rows: PremiumRow[],
  category: PremiumCategory
): PremiumRow | null {
  return rows.reduce<PremiumRow | null>((cheapest, row) => {
    if (classifyPremiumCategory(row) !== category) return cheapest;
    if (!cheapest || row.monthly_total_value < cheapest.monthly_total_value) {
      return row;
    }
    return cheapest;
  }, null);
}

function selectedInsurerByCategory(
  rows: PremiumRow[],
  category: PremiumCategory,
  insurerName: string
): PremiumRow | null {
  const selected = rows.find(
    (row) =>
      classifyPremiumCategory(row) === category &&
      row.insurer.trim().toLocaleLowerCase() ===
        insurerName.trim().toLocaleLowerCase()
  );

  return selected ?? cheapestByCategory(rows, category);
}

function ProgressBar({ step, total }: { step: number; total: number }) {
  const percent = (step / (total - 1)) * 100;

  return (
    <div
      style={{
        height: 4,
        background: "rgba(255,255,255,.2)",
        borderRadius: 100,
        marginTop: 16,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${percent}%`,
          background: "linear-gradient(90deg, #6B2D8B, #C4356A)",
          borderRadius: 100,
          transition: "width .5s cubic-bezier(.22,.61,.36,1)",
        }}
      />
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label
        style={{
          display: "block",
          fontSize: 12.5,
          fontWeight: 600,
          color: "rgba(255,255,255,.78)",
          marginBottom: 7,
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

export default function CalculatorSection() {
  const { lang } = useLanguage();
  const text = translations[lang].calculatorWizard;
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [postcode, setPostcode] = useState("");
  const [locationId, setLocationId] = useState("");
  const [town, setTown] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [insurer, setInsurer] = useState("");
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [insurers, setInsurers] = useState<Array<{ value: string; name: string }>>([]);
  const [insurersLoading, setInsurersLoading] = useState(false);
  const [model, setModel] = useState<ModelSelection | null>(null);
  const [franchise, setFranchise] = useState(300);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [premiums, setPremiums] = useState<PremiumApiResult | null>(null);
  const [premiumsLoading, setPremiumsLoading] = useState(false);
  const [savingsDisplay, setSavingsDisplay] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const animationFrame = useRef<number | null>(null);
  const displayedSavings = useRef(0);
  const totalSteps = 3;

  const animateSavings = useCallback((target: number) => {
    if (animationFrame.current !== null) {
      cancelAnimationFrame(animationFrame.current);
    }

    const start = displayedSavings.current;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / 700);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(start + (target - start) * eased);

      displayedSavings.current = value;
      setSavingsDisplay(value);

      if (progress < 1) {
        animationFrame.current = requestAnimationFrame(tick);
      } else {
        animationFrame.current = null;
      }
    };

    animationFrame.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    let active = true;

    fetch("/locations.json")
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Unable to load locations.");
        }
        return (await response.json()) as LocationData;
      })
      .then((data) => {
        if (active) setLocationData(data);
      })
      .catch((error: unknown) => {
        if (active) {
          setApiError(
            error instanceof Error ? error.message : "Unable to load locations."
          );
        }
      });

    return () => {
      active = false;
      if (animationFrame.current !== null) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, []);

  const locationResults = useMemo(() => {
    if (!locationData || postcode.length < 2) return [];
    const matches: Location[] = [];

    Object.keys(locationData.index).forEach((key) => {
      if (key.startsWith(postcode) && /^\d+$/.test(key)) {
        (locationData.index[key] ?? []).forEach((id) => {
          const name = locationData.names[id];
          if (name) matches.push({ id, name, postcode: key });
        });
      }
    });

    return matches
      .filter((match, index, all) =>
        all.findIndex((candidate) => candidate.id === match.id) === index
      )
      .slice(0, 8);
  }, [postcode, locationData]);

  const fetchInsurers = useCallback(async (selectedLocationId: string) => {
    setInsurersLoading(true);
    setApiError(null);
    setInsurer("");

    try {
      const response = await fetch("/api/get-insurers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location_id: selectedLocationId }),
      });

      const data = (await response.json()) as {
        insurers?: Array<{ value: string; name: string }>;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Unable to load insurers.");
      }
      if (!Array.isArray(data.insurers) || data.insurers.length === 0) {
        throw new Error("No insurers were found for this location.");
      }

      setInsurers(data.insurers);
    } catch (error: unknown) {
      setInsurers([]);
      setApiError(
        error instanceof Error ? error.message : "Unable to load insurers."
      );
    } finally {
      setInsurersLoading(false);
    }
  }, []);

  const fetchPremiums = useCallback(
    async (selectedFranchise = franchise) => {
      if (!locationId || !insurer) return;

      setPremiumsLoading(true);
      setApiError(null);

      try {
        const params = new URLSearchParams({
          location_id: locationId,
          insurer,
          yob: birthYear,
          franchise: String(selectedFranchise),
          coverage: "0",
        });
        SOURCE_MODELS.forEach((sourceModel) =>
          params.append("models[]", sourceModel)
        );

        const response = await fetch(`/api/premiums?${params.toString()}`);
        const data = (await response.json()) as {
          results?: PremiumApiResult;
          error?: string;
          message?: string;
        };

        if (!response.ok) {
          throw new Error(data.message || data.error || "Unable to load premiums.");
        }
        if (!data.results || !Array.isArray(data.results.rows)) {
          throw new Error("The premium response was invalid.");
        }

        setPremiums(data.results);

        const insurerName =
          insurers.find((item) => item.value === insurer)?.name ?? insurer;
        const categories: PremiumCategory[] = ["HAM", "HMO", "BASE", "TELMED"];
        const selectedRows = categories.map((category) =>
          selectedInsurerByCategory(data.results!.rows, category, insurerName)
        );
        const basePrice =
          selectedRows[categories.indexOf("BASE")]?.monthly_total_value ?? 350;
        const prices = selectedRows
          .map((row) => row?.monthly_total_value)
          .filter((value): value is number => Number.isFinite(value));

        if (prices.length > 0) {
          const bestPrice = Math.min(...prices);
          const yearlySavings =
            Math.round(((basePrice - bestPrice) * 12) / 10) * 10;
          animateSavings(Math.max(0, yearlySavings));
        } else {
          animateSavings(0);
        }
      } catch (error: unknown) {
        setPremiums(null);
        setApiError(
          error instanceof Error ? error.message : "Unable to load premiums."
        );
      } finally {
        setPremiumsLoading(false);
      }
    },
    [animateSavings, birthYear, franchise, insurer, insurers, locationId]
  );

  const age = Number(birthYear)
    ? new Date().getFullYear() - Number(birthYear)
    : 30;
  const franchiseOptions =
    age <= 18 ? CHILD_FRANCHISE_OPTIONS : FRANCHISE_OPTIONS;
  const insurerName = insurers.find((item) => item.value === insurer)?.name ?? "";

  const selectedRows = {
    HAM: premiums
      ? selectedInsurerByCategory(premiums.rows, "HAM", insurerName)
      : null,
    HMO: premiums
      ? selectedInsurerByCategory(premiums.rows, "HMO", insurerName)
      : null,
    BASE: premiums
      ? selectedInsurerByCategory(premiums.rows, "BASE", insurerName)
      : null,
    TELMED: premiums
      ? selectedInsurerByCategory(premiums.rows, "TELMED", insurerName)
      : null,
  };

  const visiblePrices = Object.values(selectedRows)
    .map((row) => row?.monthly_total_value)
    .filter((value): value is number => Number.isFinite(value));
  const bestModelPrice =
    visiblePrices.length > 0 ? Math.min(...visiblePrices) : Number.POSITIVE_INFINITY;

  const year = Number(birthYear);
  const canContinue =
    postcode.length >= 4 &&
    Boolean(locationId) &&
    year >= 1900 &&
    year <= new Date().getFullYear() &&
    Boolean(insurer);
  const canSubmit =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    phone.trim().length > 0 &&
    /.+@.+\..+/.test(email);

  const modelDefinitions: Array<{
    key: ModelSelection;
    category: PremiumCategory;
    label: string;
    description: string;
  }> = [
    {
      key: "HAUSARZT",
      category: "HAM",
      label: text.step2.modelHausarzt,
      description: text.step2.modelHausarztDesc,
    },
    {
      key: "STANDARD",
      category: "BASE",
      label: text.step2.modelStandard,
      description: text.step2.modelStandardDesc,
    },
    {
      key: "HMO",
      category: "HMO",
      label: text.step2.modelHmo,
      description: text.step2.modelHmoDesc,
    },
    {
      key: "TELMED",
      category: "TELMED",
      label: text.step2.modelTelmed,
      description: text.step2.modelTelmedDesc,
    },
  ];

  const selectedModelDefinition = modelDefinitions.find(
    (definition) => definition.key === model
  );
  const selectedPriceRow = selectedModelDefinition
    ? selectedRows[selectedModelDefinition.category]
    : null;

  const goToStepTwo = () => {
    if (canContinue) {
      setApiError(null);
      setStep(1);
      void fetchPremiums(franchise);
    }
  };

  const handleSubmit = async () => {
    if (!canSubmit || !model) return;

    setIsSubmitting(true);
    setApiError(null);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postcode,
          town,
          locationId,
          currentInsurer: insurerName || insurer,
          ageGroup: age <= 25 ? "18-25" : "26+",
          yearOfBirth: birthYear,
          franchise,
          accidentIncluded: false,
          selectedTariff: model,
          contact: {
            name: firstName,
            surname: lastName,
            email,
            phone,
            yearOfBirth: birthYear,
            householdSize: "1",
          },
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error || "Unable to submit your request.");
      }

      router.push("/thank-you");
    } catch (error: unknown) {
      setApiError(
        error instanceof Error ? error.message : "Unable to submit your request."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="calculator"
      className="relative min-h-screen overflow-hidden px-4 py-16 sm:py-24"
    >
      <div className="absolute inset-0">
        <Image
          src="/backgroundOfAlps.png"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1B2E]/80 via-[#1C1B2E]/42 to-[#1C1B2E]/18" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B2E]/45 via-transparent to-[#1C1B2E]/10" />
      </div>

      <div className="relative mx-auto grid min-h-[72vh] max-w-7xl items-center gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(420px,500px)]">
        <div
          style={{
            background: "rgba(28,27,46,.52)",
            border: "1px solid rgba(255,255,255,.24)",
            borderRadius: 26,
            boxShadow: "0 30px 90px -38px rgba(0,0,0,.65)",
            overflow: "hidden",
            backdropFilter: "blur(24px) saturate(140%)",
            WebkitBackdropFilter: "blur(24px) saturate(140%)",
          }}
        >
          <div className="px-5 pt-5 sm:px-7 sm:pt-6">
            <div className="flex items-center justify-between">
              <span style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,.9)" }}>
                {text.title}
              </span>
              <span style={{ fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,.65)" }}>
                {text.stepCounter
                  .replace("{step}", String(step + 1))
                  .replace("{total}", String(totalSteps))}
              </span>
            </div>
            <ProgressBar step={step} total={totalSteps} />
          </div>

          <div className="px-5 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
            {step === 0 ? (
              <div style={{ animation: "riseIn .4s ease both" }}>
                <h2
                  style={{
                    fontSize: 20,
                    fontWeight: 600,
                    letterSpacing: "-.01em",
                    color: "#fff",
                    marginBottom: 4,
                  }}
                >
                  {text.step0.heading}
                </h2>
                <p style={{ fontSize: 13.5, color: "rgba(255,255,255,.68)", marginBottom: 20 }}>
                  {text.step0.subtext}
                </p>

                <div className="flex flex-col gap-4">
                  <Field label={text.step0.postcodeLabel}>
                    <div className="relative">
                      <input
                        value={postcode}
                        onChange={(event) => {
                          const value = event.target.value
                            .replace(/[^0-9]/g, "")
                            .slice(0, 4);
                          setShowLocationDropdown(value.length >= 2);
                          setPostcode(value);
                          setLocationId("");
                          setTown("");
                          setInsurer("");
                          setInsurers([]);
                          setPremiums(null);
                          setApiError(null);
                        }}
                        onFocus={() =>
                          locationResults.length > 0 &&
                          setShowLocationDropdown(true)
                        }
                        onBlur={() =>
                          setTimeout(() => setShowLocationDropdown(false), 150)
                        }
                        inputMode="numeric"
                        placeholder={text.step0.postcodePlaceholder}
                        style={{
                          ...inputStyle,
                          borderColor: locationId ? "#2563EB" : "#D1D5DB",
                          background: locationId ? "#EFF4FF" : "#fff",
                        }}
                      />
                      {locationId && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-green-600">
                          ✓ {town.split(" ").slice(1).join(" ")}
                        </span>
                      )}
                      {showLocationDropdown && (
                        <div className="absolute z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl">
                          {locationResults.map((location) => (
                            <button
                              key={location.id}
                              type="button"
                              onMouseDown={() => {
                                setPostcode(location.postcode);
                                setTown(location.name);
                                setLocationId(location.id);
                                setShowLocationDropdown(false);
                                setInsurers([]);
                                setPremiums(null);
                                void fetchInsurers(location.id);
                              }}
                              className="w-full border-b border-gray-100 px-4 py-3 text-left text-sm text-[#0F1B3D] hover:bg-gray-50"
                            >
                              <span className="font-semibold">
                                {location.postcode}
                              </span>{" "}
                              <span className="text-gray-600">
                                {location.name.split(" ").slice(1).join(" ")}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </Field>

                  <Field label={text.step1.birthYearLabel}>
                    <input
                      value={birthYear}
                      onChange={(event) =>
                        setBirthYear(
                          event.target.value.replace(/[^0-9]/g, "").slice(0, 4)
                        )
                      }
                      inputMode="numeric"
                      placeholder={text.step1.birthYearPlaceholder}
                      style={inputStyle}
                    />
                  </Field>

                  <Field label={text.step2.insurerLabel}>
                    {insurersLoading ? (
                      <p className="text-sm text-gray-400">
                        {text.step2.loadingInsurers}
                      </p>
                    ) : (
                      <select
                        value={insurer}
                        onChange={(event) => setInsurer(event.target.value)}
                        style={{
                          ...inputStyle,
                          borderColor: insurer ? "#2563EB" : "#D1D5DB",
                          background: insurer ? "#EFF4FF" : "#fff",
                        }}
                      >
                        <option value="">{text.step2.insurerPlaceholder}</option>
                        {insurers.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </Field>
                </div>

                {apiError && (
                  <p role="alert" className="mt-3 rounded-xl border border-red-300/30 bg-red-950/30 px-3 py-2 text-sm text-red-100">
                    {apiError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={goToStepTwo}
                  disabled={!canContinue}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl brand-gradient p-3.5 text-base font-semibold text-white shadow-lg shadow-[#6B2D8B]/20 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {text.next}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : step === 1 ? (
              <div style={{ animation: "riseIn .4s ease both" }}>
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 600, color: "#fff" }}>
                      {text.step2.heading}
                    </h2>
                    <p className="text-sm text-white/65">{text.step2.subtext}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white/75 transition-colors hover:bg-white/10"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    {text.back}
                  </button>
                </div>
                <p className="mb-4 text-xs text-white/55">
                  {postcode} {town.replace(/^\d+\s*/, "")}
                </p>

                <Field label={text.step3.franchiseLabel}>
                  <div className="flex flex-wrap gap-1.5">
                    {franchiseOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setFranchise(option);
                          void fetchPremiums(option);
                        }}
                        className={`rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                          franchise === option
                            ? "border-[#F2B9DC] bg-white/20 text-white shadow-sm"
                            : "border-white/20 bg-white/5 text-white/75 hover:bg-white/10"
                        }`}
                      >
                        CHF {option}
                      </button>
                    ))}
                  </div>
                </Field>

                <div className="mt-4">
                  <Field label={text.step2.modelLabel}>
                    {premiumsLoading ? (
                      <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-4 text-sm text-white/60">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/25 border-t-[#F2B9DC]" />
                        {text.step3.loadingPremiums}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {modelDefinitions.map((definition) => {
                          const selected = model === definition.key;
                          const row = selectedRows[definition.category];
                          const price = row?.monthly_total_value;
                          const isBest =
                            price !== undefined &&
                            Number.isFinite(bestModelPrice) &&
                            Math.abs(price - bestModelPrice) < 0.005;

                          return (
                            <button
                              key={definition.key}
                              type="button"
                              onClick={() => {
                                setModel(definition.key);
                                setApiError(null);
                                setStep(2);
                              }}
                              disabled={!row || premiumsLoading}
                              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                                selected
                                  ? "border-[#F2B9DC]/80 bg-white/15 shadow-lg shadow-black/10"
                                  : "border-white/15 bg-white/5 hover:bg-white/10"
                              }`}
                            >
                              <span>
                                <span className="flex items-center gap-2">
                                  <span
                                    className={`text-sm font-semibold ${
                                      selected ? "text-[#F2B9DC]" : "text-white"
                                    }`}
                                  >
                                    {definition.label}
                                  </span>
                                  {isBest && (
                                    <span className="rounded border border-emerald-300/30 bg-emerald-400/15 px-1.5 py-0.5 text-[10px] font-bold uppercase text-emerald-100">
                                      {text.bestChoice}
                                    </span>
                                  )}
                                </span>
                                <span className="block text-xs text-white/60">
                                  {definition.description}
                                </span>
                                {row && (
                                  <span className="mt-1 block text-[11px] text-white/55">
                                    {row.insurer} — {row.model}
                                  </span>
                                )}
                              </span>
                              <span className="ml-3 shrink-0 text-right">
                                {price !== undefined ? (
                                  <>
                                    <span className="block text-lg font-bold text-white">
                                      CHF {formatCHF(price)}
                                    </span>
                                    <span className="block text-[11px] text-white/55">
                                      {text.perMonth}
                                    </span>
                                  </>
                                ) : (
                                  <span className="text-sm text-white/45">—</span>
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </Field>
                </div>

                {apiError && (
                  <p role="alert" className="mt-3 rounded-xl border border-red-300/30 bg-red-950/30 px-3 py-2 text-sm text-red-100">
                    {apiError}
                  </p>
                )}
              </div>
            ) : (
              <div style={{ animation: "riseIn .4s ease both" }}>
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 600, color: "#fff" }}>
                      {text.step4.heading}
                    </h2>
                    <p className="mt-1 text-sm text-white/65">
                      {text.step4.privacyNote}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setApiError(null);
                    }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white/75 transition-colors hover:bg-white/10"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    {text.back}
                  </button>
                </div>

                {selectedModelDefinition && selectedPriceRow && (
                  <div className="mb-5 flex items-center justify-between rounded-2xl border border-[#F2B9DC]/35 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {selectedModelDefinition.label}
                      </p>
                      <p className="mt-1 text-xs text-white/60">
                        {selectedPriceRow.insurer} — {selectedPriceRow.model}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-white">
                        CHF {formatCHF(selectedPriceRow.monthly_total_value)}
                      </p>
                      <p className="text-xs text-white/60">{text.perMonth}</p>
                    </div>
                  </div>
                )}

                <div className="mb-4">
                  <div className="mb-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Field label={text.step4.firstNameLabel}>
                      <input
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                        placeholder={text.step4.firstNamePlaceholder}
                        style={inputStyle}
                      />
                    </Field>
                    <Field label={text.step4.lastNameLabel}>
                      <input
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                        placeholder={text.step4.lastNamePlaceholder}
                        style={inputStyle}
                      />
                    </Field>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <Field label={text.step4.phoneLabel}>
                      <input
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        inputMode="tel"
                        placeholder={text.step4.phonePlaceholder}
                        style={inputStyle}
                      />
                    </Field>
                    <Field label={text.step4.emailLabel}>
                      <input
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        inputMode="email"
                        placeholder={text.step4.emailPlaceholder}
                        style={inputStyle}
                      />
                    </Field>
                  </div>
                </div>

                {apiError && (
                  <p role="alert" className="mb-3 rounded-xl border border-red-300/30 bg-red-950/30 px-3 py-2 text-sm text-red-100">
                    {apiError}
                  </p>
                )}

                <p className="mb-4 flex items-start gap-2 text-xs leading-relaxed text-white/60">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B9DC]" aria-hidden="true" />
                  {text.step4.privacyNote}
                </p>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setApiError(null);
                    }}
                    className="rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10"
                  >
                    {text.back}
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!canSubmit || !model || isSubmitting}
                    className="flex-1 rounded-xl brand-gradient p-3 text-base font-semibold text-white shadow-lg shadow-[#6B2D8B]/20 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {isSubmitting ? text.submitting : text.submit}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
