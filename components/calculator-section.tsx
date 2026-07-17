"use client";

import translations from "@/lib/translations";
import { useLanguage } from "@/components/app-shell";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PremiumResults } from "./premium-results";
import Image from "next/image";

type PremiumApiResult = {
  [model: string]: {
    insurer: string;
    model: string;
    monthly_premium: string;
    monthly_rebate: string;
    monthly_total: string;
    yearly_premium: string;
    yearly_rebate: string;
    yearly_total: string;
    error?: string;
    status?: number;
  };
};

type ContactData = {
  name: string;
  surname: string;
  email: string; // Optional
  phone: string;
  yearOfBirth: string;
  householdSize: string;
};

export default function CalculatorClient() {
  const { lang } = useLanguage();
  const locale = translations[lang].calculator;
  const [locationsData, setLocationsData] = useState<any>(null)
  const [postcode, setPostcode] = useState("")
  const [town, setTown] = useState("")
  const [locationId, setLocationId] = useState("")
  const [results, setResults] = useState<any[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [ageGroup, setAgeGroup] = useState("")
  const [insurers, setInsurers] = useState<
    Array<{ value: string; name: string }>
  >([]);
  const [franchise, setFranchise] = useState<number>(500);
  const [insurer, setInsurer] = useState("")
  const [telephone, setTelephone] = useState("")
  const [email, setEmail] = useState("")
  const [insurersLoading, setInsurersLoading] = useState(true);
  const [insurersError, setInsurersError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiPremiums, setApiPremiums] = useState<PremiumApiResult | null>(null);
  const [selectedTariff, setSelectedTariff] = useState<string>("STANDARD");
  const [contactData, setContactData] = useState<ContactData>({
    name: "",
    surname: "",
    email: "",
    phone: "",
    yearOfBirth: "",
    householdSize: "",
  });
  const [showResults, setShowResults] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [yearOfBirth, setYearOfBirth] = useState("");
  const router = useRouter()
  const FRANCHISES = [300, 500, 1000, 1500, 2000, 2500];

  const handlePostcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value

    setPostcode(value)

    if (!locationsData || value.length < 2) {
      setResults([])
      return
    }

    const matches: any[] = []

    Object.keys(locationsData.index).forEach((key) => {
      if (key.startsWith(value) && /^\d+$/.test(key)) {
        locationsData.index[key].forEach((id: string) => {
          matches.push({
            id,
            postcode: key,
            name: locationsData.names[id]
          })
        })
      }
    })

    setResults(matches.slice(0, 10))
    setShowDropdown(true)
  }

  useEffect(() => {
    fetch("/locations.json")
      .then((r) => r.json())
      .then(setLocationsData)
  }, [])

  const fetchInsurersForLocation = async (locationId: string) => {
    setInsurersLoading(true);
    setInsurersError(null);
    try {
      const response = await fetch("/api/get-insurers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location_id: locationId }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch insurers");
      }

      const data = await response.json();
      setInsurers(data.insurers);
    } catch (err: unknown) {
      setInsurersError(
        err instanceof Error ? err.message : "Error fetching insurers"
      );
    } finally {
      setInsurersLoading(false);
    }
  };

  const fetchPremiums = async (franchiseOverride?: number) => {
    setIsLoading(true);
    setError(null);
    try {
      if (!locationId) {
        throw new Error("Location Id Required");
      }

      const params = new URLSearchParams({
        location_id: locationId, // Use location_id instead of postcode
        insurer: insurer,
        yob: String(yearOfBirth), // Send calculated year as 'yob' parameter
        franchise: String(franchise),
      });
      const response = await fetch(`/api/premiums-new?${params.toString()}`);
      if (!response.ok) {
        throw new Error("Fetch failed1");
      }
      const { results } = await response.json();
      setApiPremiums(results); // { BASE: {...}, HAM: {...}, ... }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Error Unknown");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!franchise) return;

    fetchPremiums();
  }, [franchise]);

  const handleShowResults = async () => {
    setValidationError("");

    // Required fields
    if (!telephone) {
      setValidationError("Telephone required");
      return;
    }
    if (!locationId) {
      setValidationError("Bitte Ort auswählen");
      return;
    }

    if (!insurer) {
      setValidationError("Bitte Krankenkasse auswählen");
      return;
    }

    try {
      await fetch("/api/lead-contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: telephone,
          email,
        }),
      });

      await fetchPremiums();
      setShowResults(true);

      document
      .getElementById("results-section")
      ?.scrollIntoView({ behavior: "smooth" })
    } catch {
      setValidationError("Berechnung konnte nicht geladen werden");
    }
  };

  return (
    <section
      id="calculator"
      className="relative min-h-screen overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/backgroundOfAlps.png"
          alt="Panorama des Alpes suisses au coucher du soleil"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Layered overlay: darker at bottom for text, lighter at top */}
        <div className="absolute inset-0 bg-[#1C1B2E]/40" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#1C1B2E]/80 to-transparent" />
      </div>

      <div className="relative max-w-5xl mx-auto px-2 py-30">
        {/* Header */}
        <div className="text-start mb-2">
          <h1 className="text-2xl font-bold text-white mb-4">
            {locale.heading}
          </h1>

        </div>

        <div className="grid lg:grid-cols-[380px_1fr] gap-32 rounded-4xl">

          {/* LEFT SIDE */}
          <div>

            <h2 className="text-lg text-white mb-8">
              {locale.details}
            </h2>

            {/* LOCATION */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-white mb-2">
                {locale.location}
              </label>

              <div className="relative">
                <input
                  value={postcode}
                  onChange={handlePostcodeChange}
                  placeholder={locale.enterPostcode}
                  className="w-full h-10 border-slate-600 px-4 bg-white text-slate-800 border"
                />

                {showDropdown && results.length > 0 && (
                  <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-xl border max-h-64 overflow-y-auto z-50">
                    {results.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="w-full text-left px-4 py-3 hover:bg-slate-50"
                        onClick={async () => {
                          setPostcode(item.postcode)
                          setTown(item.name)
                          setLocationId(item.id)
                          setShowDropdown(false)

                          await fetchInsurersForLocation(item.id)
                        }}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {town && (
                <p className="mt-2 text-sm text-white">
                  {town.replace(/^\d+\s*/, "")}
                </p>
              )}
            </div>

            {/* AGE */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-white mb-2">
                {locale.yob}
              </label>

              <input
                type="text"
                min="1900"
                max={new Date().getFullYear()}
                placeholder={locale.enterYob}
                value={yearOfBirth}
                onChange={(e) => setYearOfBirth(e.target.value)}
                className="w-full h-10 border border-slate-600 px-4 bg-white text-slate-800"
              />
            </div>

            {/* FRANCHISE */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-white mb-2">
                {locale.franchise}
              </label>

              <select 
                value={franchise}
                onChange={(e) => setFranchise(Number(e.target.value))}
                className="w-full h-10 border border-slate-600 px-4 text-slate-800 bg-white">
                {FRANCHISES.map(k => (
                  <option key={k} value={k} className="text-black">
                    {"CHF " + k}
                  </option>
                ))}

              </select>
            </div>

            {/* INSURER */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                {locale.currentInsurer}
              </label>

              <select
                value={insurer}
                onChange={(e) => setInsurer(e.target.value)}
                className="w-full h-10 border border-slate-600 px-4 text-slate-800 bg-white"
              >
                <option className="text-black" value="">
                  {locale.selectInsurer}
                </option>

                {insurers.map((item) => (
                  <option
                    className="text-black"
                    key={item.value}
                    value={item.name}
                  >
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-6 mt-6">
              <label className="block text-sm font-medium text-white mb-2">
                {locale.telephone}
              </label>

              <input
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                placeholder={locale.enterTelephone}
                className="w-full h-10 border-slate-600 px-4 bg-white text-slate-800 border"
              />
            </div>

            <div className="mb-6 mt-6">
              <label className="block text-sm font-medium text-white mb-2">
                {locale.email}
              </label>

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={locale.enterEmail}
                className="w-full h-10 border-slate-600 px-4 bg-white text-slate-800 border"
              />
            </div>
            <button type="button" onClick={handleShowResults} disabled={isLoading} className="container">
              <div className="button type--C">
                <div className="button__line"></div>
                <div className="button__line"></div>
                <span className="button__text">{locale.calculate}</span>
                <div className="button__drow1"></div>
                <div className="button__drow2"></div>
              </div>
            </button>

            {validationError && (
              <p className="text-red-500 mt-2">
                {validationError}
              </p>
            )}
          </div>

          {/* RIGHT SIDE */}
          <div className="text-white">
            <div className="right-panel">
              {(showResults || isLoading) ? (
                <PremiumResults
                  results={apiPremiums}
                  isLoading={isLoading}
                  preFillPhone={telephone}
                  preFillEmail={email}
                  postCode={postcode}
                  town={town}
                  locationId={locationId}
                  currentInsurer={insurer}
                  yearOfBirth={yearOfBirth}
                  franchise={franchise}
                  calculatorLocale={locale}
                  modalLocale={translations[lang].applicationModal}
                />
              ) : (
                <div className="results-placeholder">
                  <h3>{locale.insuranceComparison}</h3>
                  <h3 className="mt-8 flex flex-col">
                    {locale.detail1}
                    <span>
                      {locale.detail2}
                    </span>
                  </h3>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}