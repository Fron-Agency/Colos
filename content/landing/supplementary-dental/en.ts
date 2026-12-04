import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Dental insurance in Switzerland: treatment and orthodontics",
  intro: md("Braces, a crown and routine dental treatment present different costs. When comparing supplementary dental policies, start with the treatments you want to cover and check the conditions that apply to the insured person."),
  sections: sections(`
## What does basic insurance cover?
Compulsory Swiss health insurance generally does not pay for routine dental care. The FOPH sets out specific exceptions, including some serious conditions. For an accidental dental injury, check which insurer is responsible. Supplementary dental insurance is optional and has separate policy terms.

## Compare by treatment type
Separate preventive care, restorative treatment, prosthetics and orthodontics. A policy may apply different limits to check-ups, crowns and braces. For children and teenagers, ask whether an age limit applies when treatment starts or finishes. For adults, check the terms for dental prosthetics and whether any treatment abroad is eligible.

## Prepare for admission and an estimate
An insurer may require a dental certificate and apply waiting periods or exclusions. A treatment already recommended is not automatically eligible. For expensive treatment, obtain an estimate from the dentist and ask whether the insurer needs to approve the costs in writing before treatment starts. Keep medical records out of the initial enquiry.

## Read the percentage alongside the cap
In an illustrative example, 50% of eligible braces costing CHF 3,000 would be CHF 1,500 before applying the limit. If the policy caps reimbursement at CHF 1,000 and the whole allowance remains available, it would pay no more than CHF 1,000, subject to other terms. Compare premiums over several years as well. This calculation is not a quote.

[FOPH – basic insurance benefits](https://www.bag.admin.ch/en/health-insurance-benefits-and-tariffs)
`),
  form: {
    id: 'dental-advice',
    heading: "Request dental insurance advice",
    intro: [],
    title: "Request dental insurance advice",
    description: "Tell us which dental benefits you want to compare.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send enquiry",
    disclaimer: ["This form does not create a policy. Do not send diagnoses or medical documents.", "[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does basic insurance pay for ordinary braces?
Generally no. Check the statutory exceptions listed by the FOPH.

### Do I have to wait for an orthodontist’s estimate?
You can make enquiries in advance. If treatment is already planned, ask the insurer whether it may be covered.

### Should I check my current outpatient policy?
Yes. Review the dental benefits and limits you already have before buying separate cover.
`),
  },
  closing: section("## Request dental insurance advice\nTell us which dental benefits you want to compare."),
  more: {
    h2: "Related information",
    links: [
      ["Outpatient supplementary health insurance", 'page:supplementary-outpatient'],
      ["Compulsory basic health insurance", 'page:health'],
    ],
  },
}

export default body
