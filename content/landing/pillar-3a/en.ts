import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Pillar 3a in Switzerland",
  intro: md("Compare a pillar 3a account, investments and an insurance policy based on your time horizon, contributions and protection needs."),
  sections: sections(`
## Who can contribute?
Pillar 3a is tied retirement provision. In general, you need earned income subject to Swiss old-age insurance contributions. Your limit depends in part on whether you belong to an occupational pension fund. Check the ceiling for the year you pay in and how withdrawals are taxed.

## Compare three ways to build savings
A 3a savings account pays interest under its terms. Investments can fluctuate and have fees. An insurance policy can combine saving with death or incapacity cover, depending on the contract. Ask how the premium is split and what happens if you reduce or pause payments.

[FSIO – the third pillar (French)](https://www.bsv.admin.ch/fr/le-troisieme-pilier)
`),
  form: {
    id: 'pillar-3a-advice',
    product: 'p3a',
    heading: "Request pillar 3a advice",
    intro: [],
    title: "Request pillar 3a advice",
    description: "Tell us your employment status, time horizon and savings goal. Leave out tax documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not open an account or enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### When can I access my savings?
Your money is tied up until retirement, subject to statutory time limits and exceptions. Buying a home for your own use can qualify for early withdrawal. Get the conditions confirmed before committing.
`),
  },
  closing: section("## Request pillar 3a advice\nTell us your employment status, time horizon and savings goal. Leave out tax documents."),
  more: {
    h2: "Life insurance and family protection",
    links: [["Life insurance and family protection", 'page:life']],
  },
}

export default body
