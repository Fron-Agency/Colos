import type { Language } from '@/lib/translations'

// Conversion anchors from the FR-01 / DE-01 editorial documents. The site footer keeps
// `#contact`; the inquiry band inside it also carries the localized form anchor, so
// both `#contact` and the documented anchor reach the same form.
// `coverage` is the id of the insurance grid; `explore` is the hero's secondary link target.
export const homeAnchors: Record<Language, { form: string; explore: string; coverage: string }> = {
  fr: { form: 'demande-conseil', explore: 'nos-assurances', coverage: 'nos-assurances' },
  de: { form: 'beratung-anfragen', explore: 'versicherungen', coverage: 'versicherungen' },
  en: { form: 'contact', explore: 'approche', coverage: 'assurances' },
  it: { form: 'richiesta-consulenza', explore: 'assicurazioni', coverage: 'assicurazioni' },
}
