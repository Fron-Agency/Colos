import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Sickness daily allowance insurance for employers",
  intro: md("Review the waiting period, insured salary and benefit duration for employee illness."),
  sections: sections(`
## Clarify salary continuation
For illness, start with the employer’s obligations under applicable law, employment contracts and any collective agreement. Check how much the employer must fund during the waiting period. Compare offers on the same salary basis.

## Compare benefit periods
Ask what share of salary is insured, what caps apply, when payments begin and how long they can continue. Check treatment of part-time staff and recurring absences. Decide who will notify the insurer.

[SECO – inability to work (French)](https://www.seco.admin.ch/fr/faq-empechement-de-travailler)
`),
  form: {
    id: 'sickness-allowance-advice',
    product: 'dailyAllowance',
    heading: "Request sickness daily allowance advice",
    intro: [],
    title: "Request sickness daily allowance advice",
    description: "Include industry, team size and proposed waiting period. Leave out employee medical records.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### What should I prepare for an initial review?
Bring headcount by staff group, pay bands and the proposed waiting period. Individual medical details are unnecessary.
`),
  },
  closing: section("## Request sickness daily allowance advice\nInclude industry, team size and proposed waiting period. Leave out employee medical records."),
  more: {
    h2: "Employer accident insurance",
    links: [["Employer accident insurance", 'page:occupational-accident']],
  },
}

export default body
