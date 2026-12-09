// Manually verified Google rating of COLOS SA: the ONLY place these numbers may be written.
// Used only when the Google Places API is not configured or does not answer (lib/company-rating.ts).
//
// To update: open the COLOS SA Google Business Profile (Renens), copy the average rating and the
// number of reviews, set `checkedOn` to today, `reviewBy` to at most 30 days later, and name who
// checked it. After `reviewBy` the rating is hidden everywhere until it is checked again, so a
// stale count is never shown.
export const manualGoogleRating = {
  ratingValue: 4.6,
  reviewCount: 37,
  // Owner-supplied screenshot of the Google Business Profile, received 2026-12-09.
  // Not independently confirmed: confirm (or correct) before deployment.
  checkedBy: 'Owner (Google Business Profile screenshot)',
  checkedOn: '2026-12-09',
  reviewBy: '2027-01-08',
  // Public Google Maps URL of the profile (e.g. https://maps.app.goo.gl/...). Unknown: no link shown.
  profileUrl: undefined as string | undefined,
}
