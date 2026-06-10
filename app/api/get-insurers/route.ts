import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { Redis } from "@upstash/redis";
import * as crypto from "crypto";
import { validateOrigin } from "../../../lib/api-sec"

export const dynamic = "force-dynamic";

// Custom hardcoded insurers to add to the fetched list
const CUSTOM_INSURERS = [
  { value: "grenzgaenger", name: "Grenzgänger" },
  { value: "keine", name: "Keine" },
  { value: "neu-in-schweiz", name: "Neu in der Schweiz" },
  { value: "vorgeburt", name: "Vorgeburt" },
  { value: "amb", name: "AMB" },
  { value: "arcosana", name: "Arcosana" },
  { value: "avanex", name: "Avanex" },
  { value: "birchmeier", name: "Birchmeier" },
  { value: "compact", name: "Compact" },
  { value: "easy-sana", name: "Easy Sana" },
  { value: "flaachtal", name: "Flaachtal" },
  { value: "groupe-mutuel", name: "Groupe Mutuel" },
  { value: "ingenbohl", name: "Ingenbohl" },
  { value: "innova", name: "Innova" },
  { value: "intras", name: "Intras" },
  { value: "kmu", name: "Kmu" },
  { value: "kolping", name: "Kolping" },
  { value: "lumneziana", name: "Lumneziana" },
  { value: "luzerner-hinterland", name: "Luzerner Hinterland" },
  { value: "progres", name: "Progrès" },
  { value: "provita", name: "Provita" },
  { value: "sanagate", name: "Sanagate" },
  { value: "sanavals", name: "Sanavals" },
  { value: "sansan", name: "Sansan" },
  { value: "simplon", name: "Simplon" },
  { value: "sodalis", name: "Sodalis" },
  { value: "steffisburg", name: "Steffisburg" },
  { value: "stoffel", name: "Stoffel" },
  { value: "supra", name: "Supra" },
  { value: "turbenthal", name: "Turbenthal" },
  { value: "visperterminen", name: "Visperterminen" },
  { value: "waedenswil", name: "Wädenswil" },
];

// Initialize Upstash Redis client
const redis = Redis.fromEnv();

// Generate cache key from URL
function getCacheKey(url: string): string {
  return `insurers:${crypto.createHash("md5").update(url).digest("hex")}`;
}

// Read from Redis cache
async function readFromCache(
  cacheKey: string
): Promise<Array<{ value: string; name: string }> | null> {
  const cached = await redis.get(cacheKey);
  if (cached) {
    return cached as Array<{ value: string; name: string }>;
  }
  return null;
}

// Write to Redis cache
async function writeToCache(
  cacheKey: string,
  data: Array<{ value: string; name: string }>
): Promise<void> {
  // Cache for 24 hours (86400 seconds)
  await redis.set(cacheKey, data, { ex: 86400 });
}

export async function POST(request: Request) {
  // Validate origin
  if (!validateOrigin(request as NextRequest)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
  const body = await request.json();
  const { location_id } = body;

  if (!location_id) {
    return NextResponse.json(
      { error: "location_id is required" },
      { status: 400 }
    );
  }

  // Fetch insurers from external API
  const url = `https://www.priminfo.admin.ch/de/praemien/insurers?location=${location_id}`;

  // Check Redis cache first
  const cacheKey = getCacheKey(url);
  const cachedResult = await readFromCache(cacheKey);

  if (cachedResult) {
    // Combine cached external insurers with custom insurers
    const combinedInsurers = [...CUSTOM_INSURERS, ...cachedResult].sort(
      (a, b) => {
        // Keep the first 4 options (grenzgaenger, keine, neu-in-schweiz, vorgeburt) in their current order
        const specialOptions = [
          "grenzgaenger",
          "keine",
          "neu-in-schweiz",
          "vorgeburt",
        ];
        const aIsSpecial = specialOptions.includes(a.value);
        const bIsSpecial = specialOptions.includes(b.value);

        if (aIsSpecial && bIsSpecial) {
          // Both are special options, maintain their order
          return (
            specialOptions.indexOf(a.value) - specialOptions.indexOf(b.value)
          );
        } else if (aIsSpecial) {
          // A is special, B is not - A comes first
          return -1;
        } else if (bIsSpecial) {
          // B is special, A is not - B comes first
          return 1;
        } else {
          // Neither is special, sort alphabetically
          return a.name.localeCompare(b.name);
        }
      }
    );
    return NextResponse.json({ insurers: combinedInsurers });
  }

  const response = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; JustCompareBot/1.0)",
    },
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "Failed to fetch insurers from external API" },
      { status: 500 }
    );
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  // Parse option elements to extract insurers
  const externalInsurers: Array<{ value: string; name: string }> = [];

  $("option").each((_, element) => {
    const value = $(element).attr("value");
    const name = $(element).text().trim();

    // Skip the default option and only include options with values
    if (value && value !== "" && name !== "Krankenkasse wählen") {
      externalInsurers.push({
        value,
        name,
      });
    }
  });

  // Combine custom insurers with external insurers
  const combinedInsurers = [...CUSTOM_INSURERS, ...externalInsurers].sort(
    (a, b) => {
      // Keep the first 4 options (grenzgaenger, keine, neu-in-schweiz, vorgeburt) in their current order
      const specialOptions = [
        "grenzgaenger",
        "keine",
        "neu-in-schweiz",
        "vorgeburt",
      ];
      const aIsSpecial = specialOptions.includes(a.value);
      const bIsSpecial = specialOptions.includes(b.value);

      if (aIsSpecial && bIsSpecial) {
        // Both are special options, maintain their order
        return (
          specialOptions.indexOf(a.value) - specialOptions.indexOf(b.value)
        );
      } else if (aIsSpecial) {
        // A is special, B is not - A comes first
        return -1;
      } else if (bIsSpecial) {
        // B is special, A is not - B comes first
        return 1;
      } else {
        // Neither is special, sort alphabetically
        return a.name.localeCompare(b.name);
      }
    }
  );

  // Cache the external insurers result in Redis (without custom insurers to avoid duplication)
  await writeToCache(cacheKey, externalInsurers);

  return NextResponse.json({ insurers: combinedInsurers });
}
