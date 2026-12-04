import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Retirement planning in Switzerland",
  intro: md("Compare expected retirement income with spending and prepare decisions across all three pillars."),
  sections: sections(`
## Compare income and expenses over the same period
Gather a Swiss state pension estimate and your occupational pension statement. Include private savings you plan to use. Convert income and spending to the same period, then allow for housing, premiums, tax and variable costs.

## Compare two retirement dates
Early, standard or phased retirement changes how long your money must last and can affect benefits. Request updated projections for two realistic dates. Check your pension fund’s deadlines for choosing a pension or lump sum.

[FSIO – retirement provision (French)](https://www.bsv.admin.ch/fr/prevoyance-vieillesse)
`),
  form: {
    id: 'retirement-planning-advice',
    product: 'retirement',
    heading: "Request retirement planning advice",
    intro: [],
    title: "Request retirement planning advice",
    description: "Include your time horizon, the question you want to discuss and approximate budget. Leave out pension and tax documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### What should I prepare for an initial conversation?
Note a possible retirement date, your approximate budget and expected benefits. Confirm decisions with the responsible organisations.
`),
  },
  closing: section("## Request retirement planning advice\nInclude your time horizon, the question you want to discuss and approximate budget. Leave out pension and tax documents."),
  more: {
    h2: "Life insurance",
    links: [["Life insurance", 'page:life']],
  },
}

export default body
