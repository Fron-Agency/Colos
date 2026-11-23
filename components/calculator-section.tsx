"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useLeadSubmission } from "@/hooks/use-lead-submission";
import { useLanguage } from "@/components/app-shell";
import { existingTranslation } from "@/lib/translations";
import { localizedHref } from "@/lib/localized-routes";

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
  yearly_premium_value: number;
  yearly_total_value: number;
};

type PremiumApiResult = {
  rows: PremiumRow[];
  cheapest: PremiumRow | null;
  count: number;
};

type PremiumCategory = "HAM" | "HMO" | "BASE" | "TELMED";
type ModelSelection = "STANDARD" | "HAUSARZT" | "HMO" | "TELMED";

const submitError = { fr: 'Envoi impossible. Veuillez réessayer.', de: 'Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.', en: 'Unable to send your request. Please try again.', it: 'Invio non riuscito. Riprovi.' };
const lookupErrors = {
  fr: ['Les localités ne sont pas disponibles.', 'Impossible de charger les caisses maladie.', 'Impossible de charger les primes.'],
  en: ['Locations are unavailable.', 'Unable to load insurers.', 'Unable to load premiums.'],
  de: ['Die Ortsliste ist nicht verfügbar.', 'Die Krankenkassen konnten nicht geladen werden.', 'Die Prämien konnten nicht geladen werden.'],
  it: ['Località non disponibili.', 'Impossibile caricare le casse malati.', 'Impossibile caricare i premi.'],
};
const FRANCHISE_OPTIONS = [300, 500, 1000, 1500, 2000, 2500];
const CHILD_FRANCHISE_OPTIONS = [0, 100, 200, 300, 400, 500, 600];
const PREMIUMS_PER_PAGE = 10;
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
  padding: "11px 12px",
  border: "1px solid #E2DDD8",
  borderRadius: 5,
  background: "#FFFFFF",
  color: "#1C1B2E",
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

function modelSelectionForRow(row: PremiumRow): ModelSelection {
  switch (row.source_model) {
    case "BASE":
      return "STANDARD";
    case "HAM":
      return "HAUSARZT";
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
    if (
      !cheapest ||
      row.monthly_premium_value < cheapest.monthly_premium_value
    ) {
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

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label
        style={{
          display: "block",
          fontSize: 12.5,
          fontWeight: 600,
          color: "#1C1B2E",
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
  const submitLead = useLeadSubmission();
  const text = existingTranslation(lang).calculatorWizard;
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
  const [premiumPage, setPremiumPage] = useState(0);
  const [premiumDetails, setPremiumDetails] = useState<PremiumRow | null>(null);
  const [isCheapestSelection, setIsCheapestSelection] = useState(false);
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
      .catch(() => {
        if (active) {
          setApiError(lookupErrors[lang][0]);
        }
      });

    return () => {
      active = false;
      if (animationFrame.current !== null) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [lang]);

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
    } catch {
      setInsurers([]);
      setApiError(lookupErrors[lang][1]);
    } finally {
      setInsurersLoading(false);
    }
  }, [lang]);

  const fetchPremiums = useCallback(
    async (selectedFranchise = franchise) => {
      if (!locationId || !insurer) return;

      setPremiumsLoading(true);
      setApiError(null);
      setPremiumPage(0);
      setPremiumDetails(null);
      setIsCheapestSelection(false);
      setModel(null);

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
          selectedRows[categories.indexOf("BASE")]?.monthly_premium_value ?? null;
        const prices = selectedRows
          .map((row) => row?.monthly_premium_value)
          .filter((value): value is number => Number.isFinite(value));

        if (basePrice !== null && prices.length > 0) {
          const bestPrice = Math.min(...prices);
          const yearlySavings =
            Math.round(((basePrice - bestPrice) * 12) / 10) * 10;
          animateSavings(Math.max(0, yearlySavings));
        } else {
          animateSavings(0);
        }
      } catch {
        setPremiums(null);
        setApiError(lookupErrors[lang][2]);
      } finally {
        setPremiumsLoading(false);
      }
    },
    [animateSavings, birthYear, franchise, insurer, insurers, locationId, lang]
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
  const premiumRows = premiums?.rows ?? [];
  const premiumPageCount = Math.ceil(
    premiumRows.length / PREMIUMS_PER_PAGE
  );
  const visiblePremiumRows = premiumRows.slice(
    premiumPage * PREMIUMS_PER_PAGE,
    (premiumPage + 1) * PREMIUMS_PER_PAGE
  );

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
  const selectedPriceRow =
    premiumDetails ??
    (selectedModelDefinition
      ? selectedRows[selectedModelDefinition.category]
      : null);

  const goToStepTwo = () => {
    if (canContinue) {
      setApiError(null);
      setStep(1);
      void fetchPremiums(franchise);
    }
  };

  const handleFindCheapest = () => {
    const cheapest = premiums?.cheapest;
    if (!cheapest) return;

    setPremiumDetails(cheapest);
    setModel(modelSelectionForRow(cheapest));
    setIsCheapestSelection(true);
    setApiError(null);
  };

  const handleSelectPremium = (row: PremiumRow) => {
    setPremiumDetails(row);
    setModel(modelSelectionForRow(row));
    setIsCheapestSelection(false);
    setApiError(null);
  };

  const isPremiumSelected = (row: PremiumRow) =>
    premiumDetails?.insurer === row.insurer &&
    premiumDetails?.model === row.model &&
    premiumDetails?.source_model === row.source_model;

  const handleSubmit = async () => {
    if (!canSubmit || !model) return;

    setIsSubmitting(true);
    setApiError(null);

    try {
      await submitLead("/api/quote", {
          postcode,
          town,
          locationId,
          currentInsurer:
            premiumDetails?.insurer ?? (insurerName || insurer),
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
      }, "basic-health");

      router.push(localizedHref("/thank-you", lang));
    } catch {
      setApiError(submitError[lang]);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="calculator"
      className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-8 sm:py-14 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <header className="border-b border-border pb-5">
          <div className="flex items-center justify-between gap-4">
              <h1 style={{ fontSize: 16, fontWeight: 650, color: "#1C1B2E" }}>
                {text.title}
              </h1>
              <span style={{ fontSize: 12, fontWeight: 500, color: "#6E6B80" }}>
                {text.stepCounter
                  .replace("{step}", String(step + 1))
                  .replace("{total}", String(totalSteps))}
              </span>
          </div>
        </header>

        <main className="pt-7">
            {step === 0 ? (
              <div style={{ animation: "riseIn .4s ease both" }}>
                <h2
                  style={{
                    fontSize: 26,
                    fontWeight: 650,
                    letterSpacing: "-.02em",
                    color: "#1C1B2E",
                    marginBottom: 6,
                  }}
                >
                  {text.step0.heading}
                </h2>
                <p style={{ fontSize: 14, color: "#6E6B80", marginBottom: 24 }}>
                  {text.step0.subtext}
                </p>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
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
                          borderColor: locationId ? "#6B2D8B" : "#E2DDD8",
                          background: locationId ? "#FAF8F5" : "#FFFFFF",
                        }}
                      />
                      {locationId && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-green-600">
                          ✓ {town.split(" ").slice(1).join(" ")}
                        </span>
                      )}
                      {showLocationDropdown && (
                        <div className="absolute z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-md border border-border bg-card shadow-lg">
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
                              className="w-full border-b border-border px-4 py-3 text-left text-sm text-foreground hover:bg-secondary"
                            >
                              <span className="font-semibold">
                                {location.postcode}
                              </span>{" "}
                              <span className="text-muted-foreground">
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
                      <p className="text-sm text-muted-foreground">
                        {text.step2.loadingInsurers}
                      </p>
                    ) : (
                      <select
                        value={insurer}
                        onChange={(event) => setInsurer(event.target.value)}
                        style={{
                          ...inputStyle,
                          borderColor: insurer ? "#6B2D8B" : "#E2DDD8",
                          background: insurer ? "#FAF8F5" : "#FFFFFF",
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
                  <p role="alert" className="mt-4 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                    {apiError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={goToStepTwo}
                  disabled={!canContinue}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md brand-gradient px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
                >
                  {text.next}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : step === 1 ? (
              <div style={{ animation: "riseIn .4s ease both" }}>
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h2 style={{ fontSize: 26, fontWeight: 650, color: "#1C1B2E" }}>
                      {text.step2.heading}
                    </h2>
                    <p className="text-sm text-muted-foreground">{text.step2.subtext}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="inline-flex shrink-0 items-center gap-1 px-2 py-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    {text.back}
                  </button>
                </div>
                <p className="mb-5 text-sm text-muted-foreground">
                  {postcode} {town.replace(/^\d+\s*/, "")}
                </p>

                <Field label={text.step3.franchiseLabel}>
                  <div className="grid grid-cols-3 gap-1 sm:grid-cols-6 sm:gap-2">
                    {franchiseOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setFranchise(option);
                          void fetchPremiums(option);
                        }}
                        className={`w-full min-w-0 border-b-2 px-1 py-2.5 text-[13px] font-semibold transition-colors sm:px-2 sm:text-sm ${
                          franchise === option
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-transparent text-muted-foreground hover:border-accent/40 hover:bg-secondary"
                        }`}
                      >
                        CHF {option}
                      </button>
                    ))}
                  </div>
                </Field>

                {premiumDetails && (
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="brand-gradient mt-6 grid w-full grid-cols-1 gap-3 rounded-md p-4 text-left shadow-md transition-opacity hover:opacity-95 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:px-5 sm:py-4"
                  >
                    <span className="min-w-0">
                      <span className="mb-1 inline-flex rounded-sm bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                        {isCheapestSelection
                          ? text.bestChoice
                          : text.step2.selectedChoice}
                      </span>
                      <span className="block break-words text-base font-semibold leading-snug text-white">
                        {premiumDetails.insurer} — {premiumDetails.model}
                      </span>
                      <span className="mt-1 block text-xs text-white/70">
                        {selectedModelDefinition?.label} · {premiumDetails.source_model}
                      </span>
                    </span>
                    <span className="flex items-center justify-between gap-3 sm:justify-end">
                      <span className="text-left sm:text-right">
                        <span className="block text-lg font-bold text-white">
                          CHF {formatCHF(premiumDetails.monthly_premium_value)}
                        </span>
                        <span className="block text-xs text-white/70">
                          {text.perMonth}
                        </span>
                        <span className="mt-1 block text-[11px] text-white/60">
                          {text.step2.monthlyTotalColumn}: {premiumDetails.monthly_total}
                        </span>
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-white"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                )}

                {premiums && !premiumsLoading && premiumRows.length > 0 && (
                  <section className="mt-8">
                    <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {text.step2.resultsHeading}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {premiumRows.length} {text.step2.rowsCount}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {text.step2.selectAnyOption}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={!premiums.cheapest}
                        onClick={handleFindCheapest}
                        className="whitespace-nowrap rounded-sm brand-gradient px-3 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {text.step2.findCheapest}
                      </button>
                    </div>

                    <div className="overflow-x-auto border-y border-border">
                      <table className="w-full min-w-[800px] border-collapse text-left text-xs text-foreground">
                        <colgroup span={2} />
                        <colgroup span={3} className="border-l border-border" />
                        <colgroup span={3} className="border-l border-border" />
                        <thead className="bg-secondary text-[11px] uppercase text-primary">
                          <tr>
                            <th scope="col" rowSpan={2} className="px-3 py-2">
                              {text.step2.insurerColumn}
                            </th>
                            <th scope="col" rowSpan={2} className="px-3 py-2">
                              {text.step2.modelColumn}
                            </th>
                            <th
                              scope="colgroup"
                              colSpan={3}
                              className="px-3 py-2 text-center"
                            >
                              {text.step2.monthlyGroup}
                            </th>
                            <th
                              scope="colgroup"
                              colSpan={3}
                              className="px-3 py-2 text-center"
                            >
                              {text.step2.yearlyGroup}
                            </th>
                          </tr>
                          <tr className="border-t border-border">
                            <th scope="col" className="px-3 py-2">{text.step2.premiumColumn}</th>
                            <th scope="col" className="px-3 py-2">{text.step2.rebateColumn}</th>
                            <th scope="col" className="px-3 py-2">{text.step2.totalColumn}</th>
                            <th scope="col" className="px-3 py-2">{text.step2.premiumColumn}</th>
                            <th scope="col" className="px-3 py-2">{text.step2.rebateColumn}</th>
                            <th scope="col" className="px-3 py-2">{text.step2.totalColumn}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {visiblePremiumRows.map((row, index) => (
                            <tr
                              key={`${row.insurer}-${row.model}-${row.source_model}-${premiumPage * PREMIUMS_PER_PAGE + index}`}
                              className={`border-b border-border transition-colors hover:bg-secondary/70 ${
                                isPremiumSelected(row)
                                  ? "bg-primary/10"
                                  : "odd:bg-card even:bg-background"
                              }`}
                            >
                              <td className="px-3 py-2">
                                <label className="flex cursor-pointer items-center gap-2">
                                  <input
                                    type="radio"
                                    name="selected-premium"
                                    checked={isPremiumSelected(row)}
                                    onChange={() => handleSelectPremium(row)}
                                    aria-label={`${text.step2.selectOption}: ${row.insurer} — ${row.model}`}
                                    className="h-4 w-4 shrink-0 accent-primary"
                                  />
                                  {row.insurer}
                                </label>
                              </td>
                              <td className="px-3 py-2">{row.model}</td>
                              <td className="px-3 py-2 tabular-nums">{row.monthly_premium}</td>
                              <td className="px-3 py-2 tabular-nums">{row.monthly_rebate}</td>
                              <td className="px-3 py-2 tabular-nums">{row.monthly_total}</td>
                              <td className="px-3 py-2 tabular-nums">{row.yearly_premium}</td>
                              <td className="px-3 py-2 tabular-nums">{row.yearly_rebate}</td>
                              <td className="px-3 py-2 tabular-nums">{row.yearly_total}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                      <button
                        type="button"
                        onClick={() => setPremiumPage((page) => Math.max(0, page - 1))}
                        disabled={premiumPage === 0}
                        className="px-2 py-1.5 font-medium text-primary underline decoration-accent/50 underline-offset-2 transition-colors hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {text.step2.previousPage}
                      </button>
                      <span>
                        {text.step2.pageOf} {premiumPage + 1} / {premiumPageCount}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPremiumPage((page) =>
                            Math.min(premiumPageCount - 1, page + 1)
                          )
                        }
                        disabled={premiumPage >= premiumPageCount - 1}
                        className="px-2 py-1.5 font-medium text-primary underline decoration-accent/50 underline-offset-2 transition-colors hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {text.step2.nextPage}
                      </button>
                    </div>

                  </section>
                )}

                {apiError && (
                  <p role="alert" className="mt-4 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                    {apiError}
                  </p>
                )}
              </div>
            ) : (
              <div style={{ animation: "riseIn .4s ease both" }}>
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <h2 style={{ fontSize: 26, fontWeight: 650, color: "#1C1B2E" }}>
                      {text.step4.heading}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {text.step4.privacyNote}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setApiError(null);
                    }}
                    className="inline-flex shrink-0 items-center gap-1 px-2 py-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    {text.back}
                  </button>
                </div>

                {selectedModelDefinition && selectedPriceRow && (
                  <div className="mb-5 flex items-center justify-between border-y border-border py-4">
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        {selectedModelDefinition.label}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {selectedPriceRow.insurer} — {selectedPriceRow.model}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-foreground">
                        CHF {formatCHF(selectedPriceRow.monthly_premium_value)}
                      </p>
                      <p className="text-xs text-muted-foreground">{text.perMonth}</p>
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
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                  <p role="alert" className="mb-3 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                    {apiError}
                  </p>
                )}

                <p className="mb-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {text.step4.privacyNote}
                </p>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setApiError(null);
                    }}
                    className="px-3 py-3 text-sm font-semibold text-primary underline decoration-accent/50 underline-offset-2 transition-colors hover:text-accent"
                  >
                    {text.back}
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!canSubmit || !model || isSubmitting}
                    className="flex-1 rounded-md brand-gradient p-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {isSubmitting ? text.submitting : text.submit}
                  </button>
                </div>
              </div>
            )}
        </main>
      </div>
    </section>
  );
}
