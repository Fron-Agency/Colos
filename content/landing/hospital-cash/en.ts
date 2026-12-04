import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Hospitalisation cash benefit insurance in Switzerland",
  intro: md("Check the payout conditions and how a lump-sum hospital benefit could fit your budget."),
  sections: sections(`
## Check what triggers a payout
Hospital cash cover can pay an agreed lump sum when a stay meets the policy conditions. Check the required type and duration of the stay, insured causes and exclusions. An outpatient procedure and an overnight admission can be treated differently.

## Review the costs you would need to fund
List expenses during a stay and after discharge, such as help at home or relatives’ travel. Check amounts, limits for repeated stays and required documentation. Review medical-cost reimbursement and ward choice separately.

[Visana – example market product (German)](https://www.visana.ch/privatpersonen/versicherungen/krankheit-und-unfall/zusatzversicherungen/spital/spitalkapital)
`),
  form: {
    id: 'hospital-cash-advice',
    product: 'hospitalCapital',
    heading: "Request advice on hospital cash benefits",
    intro: [],
    title: "Request advice on hospital cash benefits",
    description: "Describe the type of benefit you want to review. Leave out diagnoses and medical records.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does every stay qualify?
Eligible stays, any waiting period and other conditions depend on the contract. Ask for the written terms before choosing.
`),
  },
  closing: section("## Request advice on hospital cash benefits\nDescribe the type of benefit you want to review. Leave out diagnoses and medical records."),
  more: {
    h2: "Related guidance",
    links: [["Supplementary hospital insurance", 'page:supplementary-hospital']],
  },
}

export default body
