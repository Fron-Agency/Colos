import { NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { Redis } from "@upstash/redis";
import * as crypto from "crypto";

export const dynamic = "force-dynamic";

/**
 * ============================================================
 * CONFIG
 * ============================================================
 */

const PRIMINFO_URL =
  "https://www.priminfo.admin.ch/de/praemien";

const CACHE_VERSION = "v2";

const CACHE_TTL = 60 * 60 * 24; // 24 hours

/**
 * These are the model filters accepted by Priminfo.
 *
 * IMPORTANT:
 * Priminfo's resulting "Modell" column contains the actual
 * tariff/model name, e.g.:
 *
 * Hausarztmodell 1
 * TelMed Basic
 * Multimed
 * HMO plus
 * etc.
 *
 * These values are the FILTER codes sent to Priminfo.
 */
const MODELS = [
  "BASE",
  "HAM",
  "HMO",
  "DIV",
  "FLEX",
  "PRAXIS",
  "TEL_DIG",
  "PHARM",
] as const;

type Model = (typeof MODELS)[number];

/**
 * ============================================================
 * REDIS
 * ============================================================
 */

const redis = Redis.fromEnv();

/**
 * ============================================================
 * TYPES
 * ============================================================
 */

export type PremiumRow = {
  insurer: string;

  model: string;

  source_model: Model;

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

type PremiumResults = {
  rows: PremiumRow[];

  cheapest: PremiumRow | null;

  count: number;
};

type ApiResponse = {
  source: "priminfo";

  cached: boolean;

  query: {
    location_id: string;
    yob: number;
    franchise: number;
    coverage: number;
    insurer?: string;
    models: Model[];
  };

  results: PremiumResults;
};

/**
 * ============================================================
 * MONEY PARSER
 * ============================================================
 *
 * Examples:
 *
 * "251.50"    -> 251.50
 * "251,50"    -> 251.50
 * "3'018.00"  -> 3018.00
 * "3'018,00"  -> 3018.00
 * "-95.15"    -> -95.15
 *
 * Priminfo currently renders Swiss-style numbers.
 */

function parseMoney(value: string): number {
  if (!value) {
    return NaN;
  }

  let normalized = value
    .trim()
    .replace(/[^\d.,'-]/g, "")
    .replace(/'/g, "");

  if (!normalized) {
    return NaN;
  }

  /**
   * Both "." and "," exist:
   *
   * 3.018,00
   * 3,018.00
   */
  if (
    normalized.includes(".") &&
    normalized.includes(",")
  ) {
    const lastComma =
      normalized.lastIndexOf(",");

    const lastDot =
      normalized.lastIndexOf(".");

    if (lastComma > lastDot) {
      normalized = normalized
        .replace(/\./g, "")
        .replace(",", ".");
    } else {
      normalized =
        normalized.replace(/,/g, "");
    }
  } else if (
    normalized.includes(",")
  ) {
    /**
     * 251,50
     */
    normalized =
      normalized.replace(",", ".");
  }

  return Number(normalized);
}

/**
 * ============================================================
 * CACHE KEY
 * ============================================================
 */

function getCacheKey(
  params: {
    locationId: string;
    yob: number;
    franchise: number;
    coverage: number;
    insurer?: string;
    models: Model[];
  }
): string {
  const normalized = JSON.stringify({
    locationId: params.locationId,
    yob: params.yob,
    franchise: params.franchise,
    coverage: params.coverage,
    insurer: params.insurer ?? "",
    models: [...params.models].sort(),
  });

  const hash = crypto
    .createHash("sha256")
    .update(normalized)
    .digest("hex");

  return `priminfo:${CACHE_VERSION}:${hash}`;
}

/**
 * ============================================================
 * BUILD PRIMINFO URL
 * ============================================================
 */

function buildPriminfoUrl(params: {
  locationId: string;
  yob: number;
  franchise: number;
  coverage: number;
  insurer?: string;
  models: Model[];
}): string {
  const searchParams =
    new URLSearchParams();

  /**
   * Location
   */
  searchParams.set(
    "location_id",
    params.locationId
  );

  /**
   * Person
   */
  searchParams.set(
    "yob[0]",
    String(params.yob)
  );

  /**
   * Franchise
   */
  searchParams.set(
    "franchise[0]",
    String(params.franchise)
  );

  /**
   * Accident coverage
   *
   * 0 = no accident
   *
   * The exact Priminfo value should be kept
   * consistent with your frontend.
   */
  searchParams.set(
    "coverage[0]",
    String(params.coverage)
  );

  /**
   * Priminfo savings view
   */
  searchParams.set(
    "display",
    "savings"
  );

  /**
   * Plan
   */
  searchParams.set(
    "plan",
    "BASE"
  );

  /**
   * Optional reference insurer.
   *
   * IMPORTANT:
   *
   * This does NOT mean "only return this insurer".
   *
   * In your supplied Priminfo URL:
   *
   * insurer=8
   *
   * still produced the complete savings table.
   */
  if (params.insurer) {
    searchParams.set(
      "insurer",
      params.insurer
    );
  }

  /**
   * Models
   */
  for (const model of params.models) {
    searchParams.append(
      "models[]",
      model
    );
  }

  return (
    PRIMINFO_URL +
    "?" +
    searchParams.toString()
  );
}

/**
 * ============================================================
 * PARSE PRIMINFO TABLE
 * ============================================================
 */

function parseSavingsTable(
  html: string,
  sourceModel: Model
): PremiumRow[] {
  const $ = cheerio.load(html);

  const rows: PremiumRow[] = [];

  /**
   * Priminfo currently uses:
   *
   * #savingsTable tbody tr
   *
   * The table has:
   *
   * 0 = Krankenkasse
   * 1 = Modell
   * 2 = monthly savings
   * 3 = yearly savings
   * 4 = monthly premium
   * 5 = monthly rebate
   * 6 = monthly total
   * 7 = yearly premium
   * 8 = yearly rebate
   * 9 = yearly total
   */
  $(
    "#savingsTable tbody tr"
  ).each((_, element) => {
    const columns =
      $(element).find("th, td");

    /**
     * Ignore malformed rows.
     */
    if (columns.length < 10) {
      return;
    }

    const insurer =
      $(columns[0])
        .text()
        .trim();

    const model =
      $(columns[1])
        .text()
        .trim();

    const monthlyPremium =
      $(columns[4])
        .text()
        .trim();

    const monthlyRebate =
      $(columns[5])
        .text()
        .trim();

    const monthlyTotal =
      $(columns[6])
        .text()
        .trim();

    const yearlyPremium =
      $(columns[7])
        .text()
        .trim();

    const yearlyRebate =
      $(columns[8])
        .text()
        .trim();

    const yearlyTotal =
      $(columns[9])
        .text()
        .trim();

    const monthlyPremiumValue =
      parseMoney(
        monthlyPremium
      );

    const monthlyTotalValue =
      parseMoney(
        monthlyTotal
      );

    const yearlyPremiumValue =
      parseMoney(
        yearlyPremium
      );

    const yearlyTotalValue =
      parseMoney(
        yearlyTotal
      );

    /**
     * Ignore rows where the actual premium
     * cannot be parsed.
     */
    if (
      !Number.isFinite(
        monthlyPremiumValue
      ) ||
      !Number.isFinite(
        monthlyTotalValue
      )
    ) {
      return;
    }

    rows.push({
      insurer,

      model,

      source_model:
        sourceModel,

      monthly_premium:
        monthlyPremium,

      monthly_rebate:
        monthlyRebate,

      monthly_total:
        monthlyTotal,

      yearly_premium:
        yearlyPremium,

      yearly_rebate:
        yearlyRebate,

      yearly_total:
        yearlyTotal,

      monthly_premium_value:
        monthlyPremiumValue,

      monthly_total_value:
        monthlyTotalValue,

      yearly_premium_value:
        yearlyPremiumValue,

      yearly_total_value:
        yearlyTotalValue,
    });
  });

  return rows;
}

/**
 * ============================================================
 * SORT PREMIUMS
 * ============================================================
 */

function sortPremiums(
  rows: PremiumRow[]
): PremiumRow[] {
  return [...rows].sort(
    (a, b) => {
      /**
       * We sort by TOTAL because this is the
       * actual amount the customer pays.
       */
      const difference =
        a.monthly_total_value -
        b.monthly_total_value;

      if (difference !== 0) {
        return difference;
      }

      /**
       * Stable secondary sorting.
       */
      return a.insurer.localeCompare(
        b.insurer,
        "de"
      );
    }
  );
}

/**
 * ============================================================
 * FIND CHEAPEST
 * ============================================================
 */

function findCheapest(
  rows: PremiumRow[]
): PremiumRow | null {
  if (rows.length === 0) {
    return null;
  }

  return rows.reduce(
    (
      cheapest,
      current
    ) => {
      if (
        current.monthly_total_value <
        cheapest.monthly_total_value
      ) {
        return current;
      }

      return cheapest;
    }
  );
}

/**
 * ============================================================
 * VALIDATION HELPERS
 * ============================================================
 */

function parsePositiveInteger(
  value: string | null,
  field: string
): number {
  if (!value) {
    throw new Error(
      `${field} is required`
    );
  }

  const number =
    Number(value);

  if (
    !Number.isInteger(number)
  ) {
    throw new Error(
      `${field} must be an integer`
    );
  }

  return number;
}

/**
 * ============================================================
 * GET /api/premiums
 * ============================================================
 *
 * Example:
 *
 * /api/premiums
 *   ?location_id=30182147406347
 *   &yob=2003
 *   &franchise=2500
 *   &coverage=0
 *   &insurer=8
 *   &models[]=BASE
 *   &models[]=FLEX
 *   &models[]=PRAXIS
 *   &models[]=TEL_DIG
 *   &models[]=PHARM
 *
 * ============================================================
 */

export async function GET(
  request: Request
) {
  /**
   * ----------------------------------------------------------
   * SECURITY
   * ----------------------------------------------------------
   */

  try {
    const {
      searchParams,
    } = new URL(
      request.url
    );

    /**
     * --------------------------------------------------------
     * INPUT
     * --------------------------------------------------------
     */

    const locationId =
      searchParams.get(
        "location_id"
      );

    if (!locationId) {
      return NextResponse.json(
        {
          error:
            "location_id is required",
        },
        {
          status: 400,
        }
      );
    }

    /**
     * --------------------------------------------------------
     * YEAR OF BIRTH
     * --------------------------------------------------------
     */

    const yob =
      parsePositiveInteger(
        searchParams.get(
          "yob"
        ),
        "yob"
      );

    /**
     * --------------------------------------------------------
     * FRANCHISE
     * --------------------------------------------------------
     */

    const franchise =
      parsePositiveInteger(
        searchParams.get(
          "franchise"
        ),
        "franchise"
      );

    /**
     * --------------------------------------------------------
     * COVERAGE
     * --------------------------------------------------------
     *
     * Your current frontend uses:
     *
     * 0 = no accident
     *
     * Keep this as a number because Priminfo
     * expects the URL parameter in this form.
     */

    const coverageRaw =
      searchParams.get(
        "coverage"
      ) ?? "0";

    const coverage =
      Number(coverageRaw);

    if (
      !Number.isInteger(
        coverage
      )
    ) {
      return NextResponse.json(
        {
          error:
            "coverage must be an integer",
        },
        {
          status: 400,
        }
      );
    }

    /**
     * --------------------------------------------------------
     * OPTIONAL INSURER
     * --------------------------------------------------------
     *
     * This is the insurer selected as the reference
     * in Priminfo.
     *
     * It does NOT restrict the savings table to one
     * insurer.
     */

    const insurer =
      searchParams
        .get("insurer")
        ?.trim() || undefined;

    /**
     * --------------------------------------------------------
     * MODELS
     * --------------------------------------------------------
     */

    const requestedModels =
      searchParams.getAll(
        "models[]"
      );

    let models: Model[];

    if (
      requestedModels.length === 0
    ) {
      /**
       * If frontend doesn't provide models,
       * use all supported models.
       */
      models = [...MODELS];
    } else {
      models =
        requestedModels.filter(
          (
            value
          ): value is Model =>
            MODELS.includes(
              value as Model
            )
        );
    }

    if (
      models.length === 0
    ) {
      return NextResponse.json(
        {
          error:
            "No valid models supplied",
          valid_models:
            MODELS,
        },
        {
          status: 400,
        }
      );
    }

    /**
     * --------------------------------------------------------
     * BUILD URL
     * --------------------------------------------------------
     */

    const priminfoUrl =
      buildPriminfoUrl({
        locationId,
        yob,
        franchise,
        coverage,
        insurer,
        models,
      });

    /**
     * --------------------------------------------------------
     * CACHE KEY
     * --------------------------------------------------------
     */

    const cacheKey =
      getCacheKey({
        locationId,
        yob,
        franchise,
        coverage,
        insurer,
        models,
      });

    /**
     * --------------------------------------------------------
     * REDIS CACHE
     * --------------------------------------------------------
     */

    try {
      const cached =
        await redis.get<ApiResponse>(
          cacheKey
        );

      if (cached) {
        return NextResponse.json({
          ...cached,
          cached: true,
        });
      }
    } catch (error) {
      /**
       * Redis failure should NOT make Priminfo
       * unavailable.
       */
      console.error(
        "Redis read failed:",
        error
      );
    }

    /**
     * --------------------------------------------------------
     * FETCH EACH PRIMINFO MODEL SEPARATELY
     * --------------------------------------------------------
     * Priminfo returns the actual product name in the
     * "Modell" column, while the request filter identifies
     * the selected model family. We must preserve the
     * source model in each result row.
     */

    const rowsByModel =
      await Promise.allSettled(
        models.map(
          async (sourceModel) => {
            const modelUrl =
              buildPriminfoUrl({
                locationId,
                yob,
                franchise,
                coverage,
                insurer,
                models: [sourceModel],
              });

            const response =
              await fetch(
                modelUrl,
                {
                  method: "GET",
                  headers: {
                    "User-Agent":
                      "Mozilla/5.0 (compatible; JustCompareBot/1.0)",
                    "Accept":
                      "text/html,application/xhtml+xml",
                  },
                  cache: "no-store",
                }
              );

            if (!response.ok) {
              console.warn(
                `Priminfo model ${sourceModel} returned ${response.status}`,
                modelUrl
              );
              return [] as PremiumRow[];
            }

            const html =
              await response.text();

            return parseSavingsTable(
              html,
              sourceModel
            );
          }
        )
      );

    const parsedRows =
      rowsByModel.flatMap(
        (result) =>
          result.status === "fulfilled"
            ? result.value
            : []
      );

    if (
      parsedRows.length === 0
    ) {
      /**
       * This is important.
       *
       * If Priminfo changes its HTML structure,
       * don't silently return an empty result.
       */

      console.error(
        "Priminfo returned zero premium rows",
        {
          url: priminfoUrl,
        }
      );

      return NextResponse.json(
        {
          error:
            "Priminfo returned no premium rows",
          message:
            "The Priminfo page structure may have changed.",
        },
        {
          status: 502,
        }
      );
    }

    /**
     * --------------------------------------------------------
     * SORT
     * --------------------------------------------------------
     */

    const rows =
      sortPremiums(
        parsedRows
      );

    /**
     * --------------------------------------------------------
     * CHEAPEST
     * --------------------------------------------------------
     */

    const cheapest =
      findCheapest(
        rows
      );

    /**
     * --------------------------------------------------------
     * RESULT
     * --------------------------------------------------------
     */

    const result: ApiResponse = {
      source:
        "priminfo",

      cached: false,

      query: {
        location_id:
          locationId,

        yob,

        franchise,

        coverage,

        ...(insurer
          ? { insurer }
          : {}),

        models,
      },

      results: {
        rows,

        cheapest,

        count:
          rows.length,
      },
    };

    /**
     * --------------------------------------------------------
     * CACHE
     * --------------------------------------------------------
     */

    try {
      await redis.set(
        cacheKey,
        result,
        {
          ex:
            CACHE_TTL,
        }
      );
    } catch (error) {
      console.error(
        "Redis write failed:",
        error
      );
    }

    /**
     * --------------------------------------------------------
     * RESPONSE
     * --------------------------------------------------------
     */

    return NextResponse.json(
      result
    );
  } catch (error) {
    console.error(
      "Premium API error:",
      error
    );

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}