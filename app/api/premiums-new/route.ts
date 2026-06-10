import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { Redis } from "@upstash/redis";
import * as crypto from "crypto";
import { validateOrigin } from "../../../lib/api-sec"

export const dynamic = "force-dynamic";

const MODELS = ["BASE", "HAM", "HMO", "DIV"];

// Initialize Upstash Redis client
const redis = Redis.fromEnv();

// Generate cache key from URL
function getCacheKey(url: string): string {
  return `premiums:${crypto.createHash("md5").update(url).digest("hex")}`;
}

// Read from Redis cache
async function readFromCache(cacheKey: string): Promise<CheapestResult | null> {
  const cached = await redis.get(cacheKey);
  if (cached) {
    return cached as CheapestResult;
  }
  return null;
}

// Write to Redis cache
async function writeToCache(
  cacheKey: string,
  data: CheapestResult
): Promise<void> {
  // Cache for 24 hours (86400 seconds)
  await redis.set(cacheKey, data, { ex: 86400 });
}

type PremiumRow = {
  insurer: string;
  model: string;
  monthly_premium: string;
  monthly_rebate: string;
  monthly_total: string;
  yearly_premium: string;
  yearly_rebate: string;
  yearly_total: string;
};

type CheapestResult = PremiumRow | { error: string; status?: number };

export async function GET(request: Request) {
  // Validate origin
  if (!validateOrigin(request as NextRequest)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
  const { searchParams } = new URL(request.url);
  const baseUrl = "https://www.priminfo.admin.ch/de/praemien";
  const results: Record<string, CheapestResult> = {};

  for (const model of MODELS) {
    // Clone searchParams for each model
    const params = new URLSearchParams();

    // Copy all parameters except models[], franchise, and yob
    for (const [key, value] of searchParams.entries()) {
      if (key !== "models[]" && key !== "franchise" && key !== "yob") {
        params.append(key, value);
      }
    }

    // Add the franchise in the correct format
    const franchise = searchParams.get("franchise");
    if (franchise) {
      params.append("franchise[0]", franchise);
    }

    // Add the year of birth in the correct format
    const yob = searchParams.get("yob");
    if (yob) {
      params.append("yob[0]", yob);
    }

    // Add the model and coverage
    params.append("models[]", model);
    params.append("coverage[0]", "0"); // Add hardcoded coverage parameter
    params.append("display", "savings"); // Add hardcoded display parameter
    params.append("plan", ""); // Add hardcoded plan parameter with empty value

    const url = baseUrl + "?" + params.toString();

    // Check Redis cache first
    const cacheKey = getCacheKey(url);
    const cachedResult = await readFromCache(cacheKey);

    if (cachedResult) {
      results[model] = cachedResult;
      continue;
    }

    // Cache miss - fetch from external API
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; JustCompareBot/1.0)",
      },
    });

    if (!res.ok) {
      const errorResult = {
        error: "Failed to fetch external data",
        status: res.status,
      };
      results[model] = errorResult;
      // Cache error responses too (optional)
      await writeToCache(cacheKey, errorResult);
      continue;
    }

    const html = await res.text();
    const $ = cheerio.load(html);
    const rows = $("#savingsTable tbody tr");
    let cheapest: (PremiumRow & { _premium: number }) | null = null;

    rows.each((_, row) => {
      const cols = $(row).find("th, td");
      const monthly_premium_str = $(cols[2])
        .text()
        .trim()
        .replace(/[^\d.,]/g, "");
      // Convert to float (handle comma as decimal separator)
      const monthly_premium = parseFloat(
        monthly_premium_str.replace(/\./g, "").replace(",", ".")
      );
      const rowData: PremiumRow = {
        insurer: $(cols[0]).text().trim(),
        model: $(cols[1]).text().trim(),
        monthly_premium: monthly_premium_str,
        monthly_rebate: $(cols[3]).text().trim(),
        monthly_total: $(cols[4]).text().trim(),
        yearly_premium: $(cols[5]).text().trim(),
        yearly_rebate: $(cols[6]).text().trim(),
        yearly_total: $(cols[7]).text().trim(),
      };
      if (!isNaN(monthly_premium)) {
        if (!cheapest || monthly_premium < cheapest._premium) {
          cheapest = { ...rowData, _premium: monthly_premium };
        }
      }
    });

    let result: CheapestResult;
    if (cheapest) {
      const c = cheapest as PremiumRow & { _premium: number };
      result = {
        insurer: c.insurer,
        model: c.model,
        monthly_premium: c.monthly_premium,
        monthly_rebate: c.monthly_rebate,
        monthly_total: c.monthly_total,
        yearly_premium: c.yearly_premium,
        yearly_rebate: c.yearly_rebate,
        yearly_total: c.yearly_total,
      };
    } else {
      result = { error: "No valid data found" };
    }

    results[model] = result;
    // Cache the result in Redis
    await writeToCache(cacheKey, result);
  }

  return NextResponse.json({ results });
}
