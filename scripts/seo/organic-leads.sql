-- Run on a reporting connection. Cohorts use the Zurich month of submission.
-- qualifiedAt is populated only from a confirmed outcome from the broker.
SELECT
  date_trunc('month', "submittedAt" AT TIME ZONE 'UTC' AT TIME ZONE 'Europe/Zurich')::date AS submission_month,
  "landingPage" AS entrance,
  locale AS submission_language,
  coalesce("insuranceLine", 'unknown') AS insurance_line,
  coalesce("requestKind", 'unknown') AS request_kind,
  count(*) AS delivered_enquiries,
  count("qualifiedAt") AS recorded_qualified_leads
FROM "LeadConversion"
WHERE source IN ('google_organic', 'other_organic')
GROUP BY 1, 2, 3, 4, 5
ORDER BY 1 DESC, 6 DESC, 2, 3, 4, 5;
