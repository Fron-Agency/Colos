import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Pillar 3b in Switzerland",
  intro: md("Compare unrestricted private provision based on liquidity, fees and the protection you need."),
  sections: sections(`
## Start with the goal
Savings for a family project in three years need different access from long-term capital. Savings accounts, investments and insurance policies have different risks and exit conditions. Keep an accessible reserve before committing to long-term premiums.

## What to check if you consider a policy
Get written confirmation of which benefits are guaranteed and which values are illustrations. Compare fees, death benefits, what happens if payments stop and the surrender value at dates that matter to your plans.

[FSIO – the third pillar (French)](https://www.bsv.admin.ch/fr/le-troisieme-pilier)
`),
  form: {
    id: 'pillar-3b-advice',
    product: 'p3b',
    heading: "Request pillar 3b advice",
    intro: [],
    title: "Request pillar 3b advice",
    description: "Describe your goal, your time horizon and when you might need the money. Leave out bank details.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not open an account or enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Do pillar 3a tax benefits apply?
Unrestricted provision does not follow the specific 3a deduction rules. Treatment depends on the contract structure and your circumstances. Get the details checked before signing.
`),
  },
  closing: section("## Request pillar 3b advice\nDescribe your goal, your time horizon and when you might need the money. Leave out bank details."),
  more: {
    h2: "Compare with pillar 3a",
    links: [["Compare with pillar 3a", 'page:pillar-3a'], ["Life insurance and family protection", 'page:life']],
  },
}

export default body
