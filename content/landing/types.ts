import type { Product } from '../../lib/home-content'

// Structured SEO landing content. Text supports **bold** and [label](target) where
// target is `page:<registry id>`, `#<anchor>` or an absolute https URL.
export type Block =
  | { p: string }
  | { h3: string }
  | { ul: string[] }
  | { cta: string }
  | { note: string }
  | { callout: string }
  | { table: string[][] }
  | { letter: string[] }

export type Section = { h2: string; blocks: Block[] }

export type LeadForm = {
  product?: Product
  id: string
  heading: string
  intro: string[]
  title: string
  description: string
  topicLabel: string
  topics: string[]
  postcode: boolean
  submit: string
  disclaimer: string[]
}

export type LandingBody = {
  h1: string
  intro: Block[]
  // Sections rendered before the inquiry form.
  sections: Section[]
  form: LeadForm
  // Optional sections between the form and the FAQ (when the document places the form mid-page).
  after?: Section[]
  faq: { h2: string; items: [question: string, answer: string[]][] }
  closing: Section
  more: { h2: string; links: [label: string, target: string][] }
}

export type LandingStatus = 'published' | 'draft'

export type LandingMeta = {
  path: string
  // Full <title>. A title containing "COLOS" is used verbatim.
  title: string
  description: string
  // Short name for breadcrumbs and internal link text.
  label: string
  status: LandingStatus
  // `source` = supplied editorial document. `translation` = generated draft that needs review.
  origin: 'source' | 'translation'
  document: string
  // Date of the last meaningful content change (sitemap lastmod).
  updated: string
  // Time-sensitive content (deadlines, premium year) must be reviewed by this date.
  reviewBy?: string
}
