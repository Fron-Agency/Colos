import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Supplementary hospital insurance in Switzerland",
  intro: md("Supplementary hospital insurance can address comfort or your choice of hospital or doctor during an inpatient stay. Before comparing premiums, decide which ward you would want and check the conditions at the hospital you would prefer to use."),
  sections: sections(`
## Compare general, semi-private and private wards
The ward label alone does not tell you what the policy pays for. Check the room type, the terms for choosing a doctor, and whether the insurer lists the hospital for the planned treatment. Confirm room availability and admission terms separately.

## Separate the basic tariff from the top-up
Compulsory basic insurance covers hospital treatment under LAMal/KVG rules. A planned out-of-canton stay chosen for personal reasons can leave a tariff difference, depending on the circumstances. Request a written breakdown of what basic insurance pays, what the supplementary policy adds and what you would pay yourself.

## Check the cost of changing wards
A flexible policy may let you choose the ward before admission, with cost-sharing under the contract. Check whether any limit applies per stay or per year. For example, if eligible additional costs are CHF 3,000 and the policy assigns 25% to you, your share would be CHF 750 before other policy terms apply. These figures illustrate the calculation and are not quoted terms.

## Prepare your enquiry
List your canton, preferred hospitals and priorities for the room, doctor and maximum out-of-pocket costs. If you are replacing cover, check exclusions and wait for written acceptance before cancelling. Keep medical information out of the initial enquiry form.

[FOPH – hospital treatment and basic insurance](https://www.bag.admin.ch/en/health-insurance-benefits-and-tariffs)
`),
  form: {
    id: 'hospital-advice',
    heading: "Request supplementary hospital insurance advice",
    intro: [],
    title: "Request supplementary hospital insurance advice",
    description: "Tell us which ward and hospitals you want to compare.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send enquiry",
    disclaimer: ["This form does not create a policy. Do not send diagnoses or medical documents.", "[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Is a private room always available?
No. Check availability with the hospital and the terms for payment with the insurer.

### Can I choose the doctor treating me?
Check whether the relevant doctor and hospital are eligible and obtain confirmation before planned admission.

### Is outpatient supplementary insurance enough?
It serves a different need. Check inpatient hospital benefits separately.

### Does the policy pay a daily cash allowance?
Do not assume so. A fixed cash allowance serves a different purpose from reimbursing hospital expenses.
`),
  },
  closing: section("## Request supplementary hospital insurance advice\nTell us which ward and hospitals you want to compare."),
  more: {
    h2: "Related information",
    links: [
      ["Compulsory basic health insurance", 'page:health'],
      ["Outpatient supplementary health insurance", 'page:supplementary-outpatient'],
    ],
  },
}

export default body
