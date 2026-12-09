// Entity-specific ratings (optional). EMPTY on purpose: COLOS has no directly collected,
// entity-specific reviews yet.
//
// Rules (docs/seo/structured-data.md):
// - Only genuine reviews collected for THIS entity (never the Google company rating).
// - The rating must be visible on the entity's page (`visibleOnPage: true`), otherwise no markup.
// - Only entity types eligible for Google review snippets get AggregateRating markup. Of the COLOS
//   entities that is the calculator (SoftwareApplication). Insurance services are Service entities
//   and are never re-typed as Product to obtain stars.
export type EntityRating = {
  ratingValue: number
  reviewCount: number
  bestRating: 5
  worstRating: 1
  // Where and how the reviews were collected (e.g. "post-calculation survey, 2027-01 to 2027-03").
  source: string
  checkedOn: string
  visibleOnPage: boolean
}

// Keyed by registry page id. Only ids whose structured data type is review-eligible are read.
export const entityRatings: Partial<Record<'calculator', EntityRating>> = {}
