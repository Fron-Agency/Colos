import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Insurance policy review in Switzerland",
  intro: md("Review existing policies, renewal dates and the risks that deserve attention first."),
  sections: sections(`
## List your existing policies
For each policy, record the people or property insured, covered events, limits, deductibles and renewal date. Add recent changes such as a move or a new job. Flag overlapping benefits and important situations where cover is unclear.

## Decide what to review first
Compare coverage and exclusions before comparing premiums. Start with risks that could put the most pressure on your budget. For any change, check dates and obtain written confirmation before cancelling existing cover.

[FINMA – insurance intermediary duties](https://www.finma.ch/en/supervision/versicherungsvermittler/pflichten-fuer-versicherungsvermittlerinnen-und--vermittler/)
`),
  form: {
    id: 'insurance-review-advice',
    product: 'review',
    heading: "Request an insurance review",
    intro: [],
    title: "Request an insurance review",
    description: "Include your situation and the categories you want reviewed. Leave out policy documents and identification details.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does a review change my contracts?
The request starts a conversation. Any contract change follows its own procedure and needs confirmation.
`),
  },
  closing: section("## Request an insurance review\nInclude your situation and the categories you want reviewed. Leave out policy documents and identification details."),
  more: {
    h2: "Related guidance",
    links: [["Contact COLOS", 'page:contact']],
  },
}

export default body
