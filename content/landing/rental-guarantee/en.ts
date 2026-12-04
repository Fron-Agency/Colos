import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Rental deposit guarantees in Switzerland",
  intro: md("Compare a bank deposit and a paid guarantee based on cash needs, tenancy duration and landlord requirements."),
  sections: sections(`
## Check how a bank deposit works
A cash deposit for residential accommodation must be held in an account in the tenant’s name. Article 257e of the Code of Obligations caps residential rental security at three months’ rent. Check the amount and setup with the property manager.

## Compare a paid guarantee
Confirm the landlord will accept it. Add up the premiums and fees over the expected tenancy. Ask when the guarantor might seek repayment from you after paying the landlord and how the guarantee ends.

[Fedlex – Code of Obligations, Art. 257e (French)](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/fr)
`),
  form: {
    id: 'rental-guarantee-advice',
    product: 'rentDeposit',
    heading: "Request rental deposit guarantee advice",
    intro: [],
    title: "Request rental deposit guarantee advice",
    description: "Include the amount, move-in date and accepted form of security. Leave out identity documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Do I get a premium back like a deposit?
A premium pays for the guarantee service. Check fees, renewal and recovery in the written terms.
`),
  },
  closing: section("## Request rental deposit guarantee advice\nInclude the amount, move-in date and accepted form of security. Leave out identity documents."),
  more: {
    h2: "Related guidance",
    links: [["Household contents insurance", 'page:household']],
  },
}

export default body
