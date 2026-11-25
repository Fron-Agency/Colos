// HTTP 410 Gone for permanently retired URLs. Empty since 25 Nov 2026: the owner reinstated
// all insurance lines (car, household, liability, life & pension, legal protection, travel, pets)
// at their original URLs. The previous 410 list is in git history (commit 12e6119).
// Served by proxy.ts before route matching. Not redirected, not blocked in robots.txt,
// not in the sitemap. Previous route/content: git commit 524aaf4 and
// docs/url-mapping-backup-2026-11-25.json.
export const retiredUrls: readonly string[] = []

// Former aliases and /fr-prefixed forms that redirected to a retired URL. They answer
// 410 directly instead of redirecting first (no 308 -> 410 chain).
export const retiredAliases: readonly string[] = []

const gone = new Set([...retiredUrls, ...retiredAliases])
export const isRetired = (path: string) => gone.has(path.replace(/\/+$/, '') || '/')
