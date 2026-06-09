"use client";

import translations from "@/lib/translations";
import { useLanguage } from "@/components/app-shell";
import { useEffect, useState } from "react";

export default function CalculatorClient() {
  const { lang } = useLanguage();
  const locale = translations[lang].calculator;
  const [step, setStep] = useState(1);
  const [locationsData, setLocationsData] = useState<any>(null)
  const [postcode, setPostcode] = useState("")
  const [town, setTown] = useState("")
  const [locationId, setLocationId] = useState("")
  const [results, setResults] = useState<any[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [ageGroup, setAgeGroup] = useState("")
  const [showAgeDropdown, setShowAgeDropdown] = useState(false)
  const [insurers, setInsurers] = useState<{ id: string; name: string }[]>([])
  const [insurer, setInsurer] = useState("")
  const [showInsurerDropdown, setShowInsurerDropdown] = useState(false)
  const [franchise, setFranchise] = useState("300")
  const [model, setModel] = useState("standard")
  const [telephone, setTelephone] = useState("")
  const [email, setEmail] = useState("")

  const ageGroups = [
    "0-18 years old",
    "19-25 years old",
    "25+"
  ]

  const franchises = [
    "300",
    "500",
    "1000",
    "1500",
    "2000",
    "2500",
  ]

  const models = [
    "Standard",
    "Hausarzt",
    "Telmed",
    "HMO",
  ]

  useEffect(() => {
    fetch("/locations.json")
      .then((r) => r.json())
      .then(setLocationsData)
  }, [])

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

  const fetchInsurers = async (id: string) => {
    try {
      const response = await fetch(`/api/insurers?location=${id}`)

      const html = await response.text()

      const parser = new DOMParser()
      const doc = parser.parseFromString(html, "text/html")

      const options = Array.from(doc.querySelectorAll("option"))

      const insurerList = options
        .slice(1) // remove "Krankenkasse wählen"
        .map((option) => ({
          id: option.getAttribute("value") || "",
          name: option.textContent?.trim() || "",
        }))

      setInsurers(insurerList)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <section
      id="calculator"
      className="relative min-h-screen overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 py-30">
        {/* Header */}
        <div className="text-start mb-2">
          <h1 className="text-2xl font-bold text-white mb-4">
            {locale.heading}
          </h1>

        </div>

        <div className="grid lg:grid-cols-[380px_1fr] gap-32 p-4 rounded-4xl max-h-screen">

          {/* LEFT SIDE */}
          <div>

            <h2 className="text-lg text-white mb-8">
              Insurance Details
            </h2>

            {/* LOCATION */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-white mb-2">
                Location
              </label>

              <div className="relative">
                <input
                  value={postcode}
                  onChange={handlePostcodeChange}
                  placeholder="Enter postcode"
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

                          await fetchInsurers(item.id)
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
                Age Group
              </label>

              <select
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                className="w-full h-10 border border-slate-600 px-4 bg-white text-slate-800"
              >
                <option className="text-black" value="">Select age group</option>

                <option className="text-black" value="0-18">
                  0-18 years old
                </option>

                <option className="text-black" value="19-25">
                  19-25 years old
                </option>

                <option className="text-black" value="26+">
                  26+ years old
                </option>
              </select>
            </div>

            {/* FRANCHISE */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-white mb-2">
                Franchise
              </label>

              <select className="w-full h-10 border border-slate-600 px-4 text-slate-800 bg-white">
                <option className="text-black">CHF 300</option>
                <option className="text-black">CHF 500</option>
                <option className="text-black">CHF 1000</option>
                <option className="text-black">CHF 1500</option>
                <option className="text-black">CHF 2000</option>
                <option className="text-black">CHF 2500</option>
              </select>
            </div>

            {/* INSURER */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Current Insurer
              </label>

              <select
                value={insurer}
                onChange={(e) => setInsurer(e.target.value)}
                className="w-full h-10 border border-slate-600 px-4 text-slate-800 bg-white"
              >
                <option className="text-black" value="">
                  Select insurer
                </option>

                {insurers.map((item) => (
                  <option
                    className="text-black"
                    key={item.id}
                    value={item.name}
                  >
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-6 mt-6">
              <label className="block text-sm font-medium text-white mb-2">
                Telephone
              </label>

              <input
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                placeholder="Enter telephone"
                className="w-full h-10 border-slate-600 px-4 bg-white text-slate-800 border"
              />
            </div>

            <div className="mb-6 mt-6">
              <label className="block text-sm font-medium text-white mb-2">
                Email
              </label>

              <input
                value={email}
                onChange={(e) => setTelephone(e.target.value)}
                placeholder="Enter email"
                className="w-full h-10 border-slate-600 px-4 bg-white text-slate-800 border"
              />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="text-white">

            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg">
                Best Premiums
              </h2>

              <h3 className="text-sm">
                Basic Insurance
              </h3>
            </div>

            <div className="space-y-2">

              <div className="flex items-center justify-between border-slate-600 bg-white p-4">
                <div>
                  <p className="font-semibold text-slate-800">
                    Assura
                  </p>

                  <p className="text-sm text-slate-500">
                    Monthly premium
                  </p>
                </div>

                <div className="text-2xl font-semibold text-slate-800">
                  CHF 95.70
                </div>
              </div>

              <div className="flex items-center justify-between border-slate-600 bg-white p-4">
                <div>
                  <p className="font-semibold text-slate-800">
                    CSS
                  </p>

                  <p className="text-sm text-slate-600">
                    Monthly premium
                  </p>
                </div>

                <div className="text-2xl font-semibold text-slate-800">
                  CHF 99.20
                </div>
              </div>

              <div className="flex items-center justify-between border-slate-600 bg-white p-4">
                <div>
                    <p className="font-semibold text-slate-800">
                    Helsana
                  </p>

                  <p className="text-sm text-slate-600">
                    Monthly premium
                  </p>
                </div>

                <div className="text-2xl font-semibold text-slate-800">
                  CHF 103.40
                </div>
              </div>

              <div className="flex items-center justify-between border-slate-600 bg-white p-4">
                <div>
                    <p className="font-semibold text-slate-800">
                    Helsana
                  </p>

                  <p className="text-sm text-slate-600">
                    Monthly premium
                  </p>
                </div>

                <div className="text-2xl font-semibold text-slate-800">
                  CHF 103.40
                </div>
              </div>


              <div className="flex items-center justify-between border-slate-600 bg-white p-4">
                <div>
                    <p className="font-semibold text-slate-800">
                    Helsana
                  </p>

                  <p className="text-sm text-slate-600">
                    Monthly premium
                  </p>
                </div>

                <div className="text-2xl font-semibold text-slate-800">
                  CHF 103.40
                </div>
              </div>


              <div className="flex items-center justify-between border-slate-600 bg-white p-4">
                <div>
                    <p className="font-semibold text-slate-800">
                    Helsana
                  </p>

                  <p className="text-sm text-slate-600">
                    Monthly premium
                  </p>
                </div>

                <div className="text-2xl font-semibold text-slate-800">
                  CHF 103.40
                </div>
              </div>


              <div className="flex items-center justify-between border-slate-600 bg-white p-4">
                <div>
                    <p className="font-semibold text-slate-800">
                    Helsana
                  </p>

                  <p className="text-sm text-slate-600">
                    Monthly premium
                  </p>
                </div>

                <div className="text-2xl font-semibold text-slate-800">
                  CHF 103.40
                </div>
              </div>


              <div className="flex items-center justify-between border-slate-600 bg-white p-4">
                <div>
                    <p className="font-semibold text-slate-800">
                    Helsana
                  </p>

                  <p className="text-sm text-slate-600">
                    Monthly premium
                  </p>
                </div>

                <div className="text-2xl font-semibold text-slate-800">
                  CHF 103.40
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}