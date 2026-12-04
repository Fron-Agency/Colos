import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Income protection for loss of earning capacity",
  intro: md("Estimate how much income you could lose if a health condition limits your ability to earn over the long term."),
  sections: sections(`
## Review existing benefits
List benefits that might apply given your work status and the cause of incapacity. For a lasting loss, check disability insurance, occupational pension benefits and accident cover separately. Confirm eligibility, amounts and coordination with each institution.

## Work out the income gap
Compare essential expenses with the income still available. Consider partial work and a longer interruption. For any private policy, check how it defines incapacity, when it pays, how much it pays, for how long and how it coordinates with existing benefits.

[FSIO – disability benefits](https://www.bsv.admin.ch/en/invalidity-benefits-contributions)
`),
  form: {
    id: 'income-protection-advice',
    product: 'incapacity',
    heading: "Review my income protection",
    intro: [],
    title: "Review my income protection",
    description: "Include your work status and the income you want to protect. Leave out diagnoses and medical records.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Is this my employer’s sickness allowance?
This advice concerns your individual long-term protection needs. Review the employer’s group policy and temporary salary continuation separately.
`),
  },
  closing: section("## Review my income protection\nInclude your work status and the income you want to protect. Leave out diagnoses and medical records."),
  more: {
    h2: "Related guidance",
    links: [["Life insurance", 'page:life']],
  },
}

export default body
