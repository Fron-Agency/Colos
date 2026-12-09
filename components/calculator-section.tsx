"use client";

import { useRouter } from "next/navigation";
import { cx, s } from "./interior/ui";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  UserPlus,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { trackAcquisition } from "@/lib/gtm";
import { useLeadSubmission } from "@/hooks/use-lead-submission";
import { regionBlockedMessage } from "@/lib/lead-geo";
import { useLanguage } from "@/components/app-shell";
import { existingTranslation } from "@/lib/translations";
import { localizedHref } from "@/lib/localized-routes";
import {
  ADULT_FRANCHISES,
  CHILD_FRANCHISES,
  MAX_PERSONS,
  PERSON_RELATIONS,
  combineHousehold,
  franchiseOptions,
  householdText,
  isChild,
  validBirthYear,
  type HouseholdPerson,
  type HouseholdRow,
  type PersonRelation,
} from "@/lib/household";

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

type OfferRow = HouseholdRow<PremiumRow>;

type HouseholdPremiums = {
  rows: OfferRow[];
  cheapest: OfferRow | null;
};

type ModelSelection = "STANDARD" | "HAUSARZT" | "HMO" | "TELMED";

const submitError = { fr: 'Envoi impossible. Veuillez réessayer.', de: 'Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.', en: 'Unable to send your request. Please try again.', it: 'Invio non riuscito. La preghiamo di riprovare.' };
const lookupErrors = {
  fr: ['Les localités ne sont pas disponibles.', 'Impossible de charger les caisses maladie.', 'Impossible de charger les primes.'],
  en: ['Locations are unavailable.', 'Unable to load insurers.', 'Unable to load premiums.'],
  de: ['Die Ortsliste ist nicht verfügbar.', 'Die Krankenkassen konnten nicht geladen werden.', 'Die Prämien konnten nicht geladen werden.'],
  it: ['Le località non sono disponibili.', 'Impossibile caricare le casse malati.', 'Impossibile caricare i premi.'],
};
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

function newPerson(
  id: string,
  relation: PersonRelation,
  birthYear = ""
): HouseholdPerson {
  return {
    id,
    relation,
    firstName: "",
    birthYear,
    franchise: relation === "CHILD" ? 0 : 300,
    accident: relation === "CHILD",
    continues: true,
  };
}

// Until the birth year is complete, the relationship decides the tariff.
function personFranchiseOptions(person: HouseholdPerson): number[] {
  const yob = Number(person.birthYear);
  if (validBirthYear(yob)) return franchiseOptions(yob);
  return person.relation === "CHILD" ? CHILD_FRANCHISES : ADULT_FRANCHISES;
}

// `htmlFor` associates the visible label with its control (screen readers, click to focus).
function Field({ label, htmlFor, children }: { label: string; htmlFor?: string; children: ReactNode }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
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
  const household = householdText[lang];
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [postcode, setPostcode] = useState("");
  const [locationId, setLocationId] = useState("");
  const [town, setTown] = useState("");
  const [persons, setPersons] = useState<HouseholdPerson[]>([
    newPerson("p0", "SELF"),
  ]);
  const [insurer, setInsurer] = useState("");
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [insurers, setInsurers] = useState<Array<{ value: string; name: string }>>([]);
  const [insurersLoading, setInsurersLoading] = useState(false);
  const [model, setModel] = useState<ModelSelection | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [premiums, setPremiums] = useState<HouseholdPremiums | null>(null);
  const [premiumPage, setPremiumPage] = useState(0);
  const [premiumDetails, setPremiumDetails] = useState<OfferRow | null>(null);
  const [isCheapestSelection, setIsCheapestSelection] = useState(false);
  const [premiumsLoading, setPremiumsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const started = useRef(false);
  const completed = useRef(false);
  const nextPersonId = useRef(1);
  // Per-person premium rows keyed by the exact /api/premiums query.
  const premiumCache = useRef(new Map<string, PremiumRow[]>());
  const premiumRequest = useRef(0);
  const totalSteps = 3;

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

  const fetchPersonPremiums = useCallback(
    async (person: HouseholdPerson): Promise<PremiumRow[]> => {
      const params = new URLSearchParams({
        location_id: locationId,
        insurer,
        yob: person.birthYear,
        franchise: String(person.franchise),
        coverage: person.accident ? "1" : "0",
      });
      SOURCE_MODELS.forEach((sourceModel) =>
        params.append("models[]", sourceModel)
      );
      const query = params.toString();
      const cached = premiumCache.current.get(query);
      if (cached) return cached;

      const response = await fetch(`/api/premiums?${query}`);
      const data = (await response.json()) as {
        results?: { rows: PremiumRow[] };
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        throw new Error(data.message || data.error || "Unable to load premiums.");
      }
      if (!data.results || !Array.isArray(data.results.rows)) {
        throw new Error("The premium response was invalid.");
      }

      premiumCache.current.set(query, data.results.rows);
      return data.results.rows;
    },
    [insurer, locationId]
  );

  const fetchPremiums = useCallback(
    async (list: HouseholdPerson[]) => {
      if (!locationId || !insurer) return;

      const request = ++premiumRequest.current;
      setPremiumsLoading(true);
      setApiError(null);
      setPremiumPage(0);
      setPremiumDetails(null);
      setIsCheapestSelection(false);
      setModel(null);

      try {
        const perPerson = await Promise.all(list.map(fetchPersonPremiums));
        if (request !== premiumRequest.current) return;

        const rows = combineHousehold(perPerson);
        if (rows.length && !completed.current) {
          completed.current = true;
          trackAcquisition('calculator_complete', 'calculator');
        }
        setPremiums({ rows, cheapest: rows[0] ?? null });
      } catch {
        if (request !== premiumRequest.current) return;
        setPremiums(null);
        setApiError(lookupErrors[lang][2]);
      } finally {
        if (request === premiumRequest.current) setPremiumsLoading(false);
      }
    },
    [fetchPersonPremiums, insurer, locationId, lang]
  );

  const updatePerson = (id: string, patch: Partial<HouseholdPerson>) => {
    setPersons((current) =>
      current.map((person) => {
        if (person.id !== id) return person;
        const updated = { ...person, ...patch };
        const options = personFranchiseOptions(updated);
        if (!options.includes(updated.franchise)) {
          updated.franchise = options[0];
        }
        return updated;
      })
    );
    setPremiums(null);
  };

  const addPerson = () => {
    if (persons.length >= MAX_PERSONS) return;
    const relation: PersonRelation = persons.some(
      (person) => person.relation === "PARTNER"
    )
      ? "CHILD"
      : "PARTNER";
    setPersons((current) => [
      ...current,
      newPerson(`p${nextPersonId.current++}`, relation),
    ]);
    setPremiums(null);
  };

  const removePerson = (id: string) => {
    setPersons((current) =>
      current.length > 1 ? current.filter((person) => person.id !== id) : current
    );
    setPremiums(null);
  };

  const personTitle = (person: HouseholdPerson, index: number) =>
    person.firstName.trim() ||
    (persons.length > 1
      ? `${household.person.replace("{n}", String(index + 1))} · ${household.relations[person.relation]}`
      : household.person.replace("{n}", String(index + 1)));

  const insurerName = insurers.find((item) => item.value === insurer)?.name ?? "";

  const premiumRows = premiums?.rows ?? [];
  const premiumPageCount = Math.ceil(
    premiumRows.length / PREMIUMS_PER_PAGE
  );
  const visiblePremiumRows = premiumRows.slice(
    premiumPage * PREMIUMS_PER_PAGE,
    (premiumPage + 1) * PREMIUMS_PER_PAGE
  );

  const continuing = persons
    .map((person, index) => ({ person, index }))
    .filter(({ person }) => person.continues);
  const continuingMonthly = premiumDetails
    ? continuing.reduce(
        (total, { index }) =>
          total + (premiumDetails.perPerson[index]?.monthly_premium_value ?? 0),
        0
      )
    : 0;

  const canContinue =
    postcode.length >= 4 &&
    Boolean(locationId) &&
    Boolean(insurer) &&
    persons.every((person) => validBirthYear(Number(person.birthYear)));
  const canSubmit =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    phone.trim().length > 0 &&
    /.+@.+\..+/.test(email) &&
    continuing.length > 0;

  const modelLabels: Record<ModelSelection, string> = {
    HAUSARZT: text.step2.modelHausarzt,
    STANDARD: text.step2.modelStandard,
    HMO: text.step2.modelHmo,
    TELMED: text.step2.modelTelmed,
  };
  const selectedModelLabel = model ? modelLabels[model] : "";

  const goToStepTwo = () => {
    if (canContinue) {
      setApiError(null);
      setStep(1);
      void fetchPremiums(persons);
    }
  };

  const changeFranchise = (id: string, franchise: number) => {
    const updated = persons.map((person) =>
      person.id === id ? { ...person, franchise } : person
    );
    setPersons(updated);
    void fetchPremiums(updated);
  };

  const handleFindCheapest = () => {
    const cheapest = premiums?.cheapest;
    if (!cheapest) return;

    setPremiumDetails(cheapest);
    setModel(modelSelectionForRow(cheapest));
    setIsCheapestSelection(true);
    setApiError(null);
  };

  const handleSelectPremium = (row: OfferRow) => {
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

    const main = continuing[0].person;
    const age = new Date().getFullYear() - Number(main.birthYear);

    try {
      await submitLead("/api/quote", {
          postcode,
          town,
          locationId,
          currentInsurer:
            premiumDetails?.insurer ?? (insurerName || insurer),
          ageGroup: age <= 25 ? "18-25" : "26+",
          yearOfBirth: main.birthYear,
          franchise: main.franchise,
          accidentIncluded: main.accident,
          selectedTariff: model,
          persons: persons.map((person, index) => ({
            relation: person.relation,
            firstName: person.firstName.trim(),
            yearOfBirth: Number(person.birthYear),
            franchise: person.franchise,
            accidentIncluded: person.accident,
            monthlyPremium:
              premiumDetails?.perPerson[index]?.monthly_premium_value ?? null,
            continues: person.continues,
          })),
          contact: {
            name: firstName,
            surname: lastName,
            email,
            phone,
            yearOfBirth: persons[0].birthYear,
            householdSize: String(continuing.length),
          },
      }, "basic-health");

      router.push(localizedHref("/thank-you", lang));
    } catch (err) {
      setApiError(
        err instanceof Error && err.message === "region_not_supported"
          ? regionBlockedMessage[lang]
          : submitError[lang],
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleButton = (active: boolean) =>
    `flex-1 px-3 py-2.5 text-sm font-semibold transition-colors ${
      active
        ? "bg-primary/10 text-primary"
        : "bg-card text-muted-foreground hover:bg-secondary"
    }`;

  return (
    <section
      id="calculator"
      onChange={() => {
        if (started.current) return;
        started.current = true;
        trackAcquisition('enquiry_start', 'calculator');
      }}
      className={cx(s.scope, s.root, "min-h-screen scroll-mt-20 pb-10 text-foreground sm:pb-14")}
    >
      <div className={s.wrap}>
        <header className={s.crumbSpacer}>
          <div className={s.toolHero}>
              <h1 className={s.h1}>
                {text.title}
              </h1>
              <span className={s.stepCounter}>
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

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Field label={text.step0.postcodeLabel} htmlFor={"calc-postcode"}>
                    <div className="relative">
                      <input
                        id={"calc-postcode"}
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

                  <Field label={text.step2.insurerLabel} htmlFor={"calc-insurer"}>
                    {insurersLoading ? (
                      <p className="text-sm text-muted-foreground">
                        {text.step2.loadingInsurers}
                      </p>
                    ) : (
                      <select
                        id={"calc-insurer"}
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

                <section className="mt-8">
                  <h3 className="text-lg font-semibold text-foreground">
                    {household.personsHeading}
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {household.personsSubtext}
                  </p>

                  <div className="space-y-3">
                    {persons.map((person, index) => {
                      const yob = Number(person.birthYear);
                      const child =
                        validBirthYear(yob) && isChild(yob);
                      return (
                        <div
                          key={person.id}
                          className="rounded-lg border border-border bg-card p-4"
                        >
                          <div className="mb-3 flex items-center justify-between gap-3">
                            <p className="text-sm font-semibold text-primary">
                              {household.person.replace("{n}", String(index + 1))}
                              {child && (
                                <span className="ml-2 rounded-sm bg-secondary px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                                  {household.childTariff}
                                </span>
                              )}
                            </p>
                            {persons.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removePerson(person.id)}
                                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
                              >
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                                {household.removePerson}
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                            <Field label={household.relationLabel} htmlFor={`calc-${person.id}-relation`}>
                              <select
                                id={`calc-${person.id}-relation`}
                                value={person.relation}
                                onChange={(event) =>
                                  updatePerson(person.id, {
                                    relation: event.target.value as PersonRelation,
                                  })
                                }
                                style={inputStyle}
                              >
                                {PERSON_RELATIONS.map((relation) => (
                                  <option key={relation} value={relation}>
                                    {household.relations[relation]}
                                  </option>
                                ))}
                              </select>
                            </Field>
                            <Field label={household.firstNameLabel} htmlFor={`calc-${person.id}-first-name`}>
                              <input
                                id={`calc-${person.id}-first-name`}
                                value={person.firstName}
                                maxLength={60}
                                onChange={(event) =>
                                  updatePerson(person.id, {
                                    firstName: event.target.value,
                                  })
                                }
                                placeholder={household.firstNamePlaceholder}
                                style={inputStyle}
                              />
                            </Field>
                            <Field label={text.step1.birthYearLabel} htmlFor={`calc-${person.id}-birth-year`}>
                              <input
                                id={`calc-${person.id}-birth-year`}
                                value={person.birthYear}
                                onChange={(event) =>
                                  updatePerson(person.id, {
                                    birthYear: event.target.value
                                      .replace(/[^0-9]/g, "")
                                      .slice(0, 4),
                                  })
                                }
                                inputMode="numeric"
                                placeholder={text.step1.birthYearPlaceholder}
                                style={inputStyle}
                              />
                            </Field>
                            <Field label={household.franchiseLabel} htmlFor={`calc-${person.id}-franchise`}>
                              <select
                                id={`calc-${person.id}-franchise`}
                                value={person.franchise}
                                onChange={(event) =>
                                  updatePerson(person.id, {
                                    franchise: Number(event.target.value),
                                  })
                                }
                                style={inputStyle}
                              >
                                {personFranchiseOptions(person).map((option) => (
                                  <option key={option} value={option}>
                                    CHF {option}
                                  </option>
                                ))}
                              </select>
                            </Field>
                            <Field label={household.accidentLabel}>
                              <div className="flex overflow-hidden rounded-[5px] border border-[#E2DDD8]">
                                <button
                                  type="button"
                                  aria-pressed={person.accident}
                                  onClick={() =>
                                    updatePerson(person.id, { accident: true })
                                  }
                                  className={toggleButton(person.accident)}
                                >
                                  {household.yes}
                                </button>
                                <button
                                  type="button"
                                  aria-pressed={!person.accident}
                                  onClick={() =>
                                    updatePerson(person.id, { accident: false })
                                  }
                                  className={`border-l border-[#E2DDD8] ${toggleButton(!person.accident)}`}
                                >
                                  {household.no}
                                </button>
                              </div>
                            </Field>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {persons.length < MAX_PERSONS ? (
                    <button
                      type="button"
                      onClick={addPerson}
                      className="mt-3 inline-flex items-center gap-2 rounded-md border border-dashed border-primary/50 px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
                    >
                      <UserPlus className="h-4 w-4" aria-hidden="true" />
                      {household.addPerson}
                    </button>
                  ) : (
                    <p className="mt-3 text-xs text-muted-foreground">
                      {household.maxPersons.replace("{n}", String(MAX_PERSONS))}
                    </p>
                  )}
                </section>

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

                <div className="space-y-4">
                  {persons.map((person, index) => (
                    <Field
                      key={person.id}
                      label={
                        persons.length > 1
                          ? `${text.step3.franchiseLabel} — ${personTitle(person, index)} (${person.birthYear})${
                              isChild(Number(person.birthYear))
                                ? ` · ${household.childTariff}`
                                : ""
                            }`
                          : text.step3.franchiseLabel
                      }
                    >
                      <div
                        className={`grid grid-cols-3 gap-1 sm:gap-2 ${
                          personFranchiseOptions(person).length > 6
                            ? "sm:grid-cols-7"
                            : "sm:grid-cols-6"
                        }`}
                      >
                        {personFranchiseOptions(person).map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => changeFranchise(person.id, option)}
                            className={`w-full min-w-0 border-b-2 px-1 py-2.5 text-[13px] font-semibold transition-colors sm:px-2 sm:text-sm ${
                              person.franchise === option
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-transparent text-muted-foreground hover:border-accent/40 hover:bg-secondary"
                            }`}
                          >
                            CHF {option}
                          </button>
                        ))}
                      </div>
                    </Field>
                  ))}
                </div>

                {premiumsLoading && (
                  <p className="mt-6 text-sm text-muted-foreground" role="status">
                    {text.step3.loadingPremiums}
                  </p>
                )}

                {premiumDetails && (
                  <div className="brand-gradient mt-6 w-full rounded-xl p-4 text-white shadow-md sm:max-w-sm">
                    <span className="inline-flex rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-primary">
                      {isCheapestSelection
                        ? text.bestChoice
                        : text.step2.selectedChoice}
                    </span>
                    <p className="mt-2 break-words text-base font-semibold leading-snug">
                      {premiumDetails.insurer} — {premiumDetails.model}
                    </p>
                    {selectedModelLabel && (
                      <p className="mt-0.5 text-xs text-white/70">
                        {selectedModelLabel}
                      </p>
                    )}
                    <p className="mt-3 flex items-baseline gap-1.5">
                      <span className="text-2xl font-semibold">
                        CHF {formatCHF(premiumDetails.monthly_premium_value)}
                      </span>
                      <span className="text-sm text-white/70">
                        {text.perMonth}
                      </span>
                    </p>
                    {persons.length > 1 && (
                      <div className="mt-3 border-t border-white/25 pt-2">
                        <p className="text-[11px] font-semibold uppercase text-white/70">
                          {household.breakdown}
                        </p>
                        <ul className="mt-1 space-y-0.5 text-xs">
                          {persons.map((person, index) => (
                            <li key={person.id} className="flex justify-between gap-3">
                              <span className="truncate">{personTitle(person, index)}</span>
                              <span className="tabular-nums">
                                CHF {formatCHF(premiumDetails.perPerson[index]?.monthly_premium_value ?? 0)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                    >
                      {text.step2.continueWithOffer}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {premiums && !premiumsLoading && premiumRows.length === 0 && (
                  <p className="mt-6 rounded-md border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
                    {household.noCommonOffers}
                  </p>
                )}

                {premiums && !premiumsLoading && premiumRows.length > 0 && (
                  <section className="mt-8">
                    <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {text.step2.resultsHeading}
                        </h3>
                        {persons.length > 1 && (
                          <p className="text-sm font-medium text-primary">
                            {household.householdTotal.replace("{n}", String(persons.length))}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          {premiumRows.length} {text.step2.rowsCount}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {text.step2.selectAnyOption}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {household.sourceNote}{" "}
                          <a
                            href={household.sourceUrl}
                            className="underline underline-offset-2 hover:text-primary"
                          >
                            {household.sourceLink}
                          </a>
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

                {selectedModelLabel && premiumDetails && (
                  <div className="mb-5 flex items-center justify-between border-y border-border py-4">
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        {selectedModelLabel}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {premiumDetails.insurer} — {premiumDetails.model}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-foreground">
                        CHF {formatCHF(continuingMonthly)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {persons.length > 1 ? `${household.continuingTotal} · ` : ""}
                        {text.perMonth}
                      </p>
                    </div>
                  </div>
                )}

                {persons.length > 1 && (
                  <fieldset className="mb-5">
                    <legend className="text-sm font-semibold text-foreground">
                      {household.continueHeading}
                    </legend>
                    <p className="mb-3 text-xs text-muted-foreground">
                      {household.continueHint}
                    </p>
                    <div className="divide-y divide-border rounded-lg border border-border bg-card">
                      {persons.map((person, index) => (
                        <label
                          key={person.id}
                          className="flex cursor-pointer items-center gap-3 px-4 py-3"
                        >
                          <input
                            type="checkbox"
                            checked={person.continues}
                            onChange={(event) =>
                              setPersons((current) =>
                                current.map((item) =>
                                  item.id === person.id
                                    ? { ...item, continues: event.target.checked }
                                    : item
                                )
                              )
                            }
                            className="h-4 w-4 shrink-0 accent-primary"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-foreground">
                              {personTitle(person, index)}
                            </span>
                            <span className="block text-xs text-muted-foreground">
                              {household.relations[person.relation]} · {person.birthYear} · CHF {person.franchise}
                            </span>
                          </span>
                          {premiumDetails && (
                            <span className="text-sm tabular-nums text-foreground">
                              CHF {formatCHF(premiumDetails.perPerson[index]?.monthly_premium_value ?? 0)}
                            </span>
                          )}
                        </label>
                      ))}
                    </div>
                    {continuing.length === 0 && (
                      <p role="alert" className="mt-2 text-xs text-destructive">
                        {household.continueRequired}
                      </p>
                    )}
                  </fieldset>
                )}

                <div className="mb-4">
                  <div className="mb-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Field label={text.step4.firstNameLabel} htmlFor={"calc-first-name"}>
                      <input
                        id={"calc-first-name"}
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                        placeholder={text.step4.firstNamePlaceholder}
                        style={inputStyle}
                      />
                    </Field>
                    <Field label={text.step4.lastNameLabel} htmlFor={"calc-last-name"}>
                      <input
                        id={"calc-last-name"}
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                        placeholder={text.step4.lastNamePlaceholder}
                        style={inputStyle}
                      />
                    </Field>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Field label={text.step4.phoneLabel} htmlFor={"calc-phone"}>
                      <input
                        id={"calc-phone"}
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        inputMode="tel"
                        placeholder={text.step4.phonePlaceholder}
                        style={inputStyle}
                      />
                    </Field>
                    <Field label={text.step4.emailLabel} htmlFor={"calc-email"}>
                      <input
                        id={"calc-email"}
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
