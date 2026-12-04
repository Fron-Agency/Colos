import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Occupational pensions for Swiss employers",
  intro: md("Review pension fund affiliation and compare occupational pension plans for your staff."),
  sections: sections(`
## Prepare for affiliation
Identify which employees need cover and when the first employment starts. Age, pay, contract terms and the applicable rules affect the obligation. Confirm your situation with the institution. A company can, for example, join an existing collective pension foundation.

## Compare two plans on the same basis
Compare insured salary, savings contributions, death and disability benefits, and fees. Ask for projections for anonymised full-time and part-time profiles using the same assumptions. Check the notice period of your current plan before setting a transfer date.

[FSIO – small and medium-sized businesses (French)](https://www.bsv.admin.ch/fr/pme-entreprises)
`),
  form: {
    id: 'employer-pension-advice',
    product: 'lpp',
    heading: "Request an occupational pension review",
    intro: [],
    title: "Request an occupational pension review",
    description: "Include your industry, team size and existing plan. Leave out employee names and individual records.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### What should I prepare?
Industry, approximate headcount, pay bands and objectives are enough for an initial discussion.
`),
  },
  closing: section("## Request an occupational pension review\nInclude your industry, team size and existing plan. Leave out employee names and individual records."),
  more: {
    h2: "Employer accident insurance",
    links: [["Employer accident insurance", 'page:occupational-accident']],
  },
}

export default body
