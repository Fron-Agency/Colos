import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { Redis } from "@upstash/redis";
import * as crypto from "crypto";
import { validateOrigin } from "@/lib/api-sec";

export const dynamic = "force-dynamic";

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
    const insurers = [
      ...cachedResult,
    ];
    return NextResponse.json({ insurers });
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

  const insurers = [
    ...externalInsurers,
  ];

  // Cache the external insurer list without a duplicate CSS entry.
  await writeToCache(cacheKey, externalInsurers);

  return NextResponse.json({ insurers });
}
