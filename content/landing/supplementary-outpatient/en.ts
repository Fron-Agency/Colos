import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Outpatient supplementary health insurance in Switzerland",
  intro: md("Outpatient supplementary insurance can contribute to certain expenses beyond compulsory basic health insurance. Compare the benefits you are likely to use, the limits that apply and the insurer’s admission conditions. Start with what you actually spend rather than the number of benefits listed in a brochure."),
  sections: sections(`
## Separate basic and supplementary cover
Different rules apply to compulsory basic cover under LAMal/KVG and optional supplementary insurance. A supplementary policy sets its own benefits, exclusions, premiums and admission terms. Holding outpatient cover does not automatically entitle you to reimbursement for glasses, preventive care, medicines, medical transport or treatment abroad.

## Check complementary medicine before booking
Basic insurance covers certain services, including acupuncture, when billed by a doctor with the required qualifications. For sessions with a non-physician therapist, check your supplementary policy. Ask the insurer to confirm the exact method, practitioner and practice address in writing. Before booking a series of sessions, check the per-session maximum, annual limit and reimbursement procedure.

[FOPH – compulsory health insurance guide](https://www.bag.admin.ch/dam/en/sd-web/eW3bxVwcU0qg/BAG_Ratgeber_Obligatorische_KV_e_2025.pdf#page=8)

## Compare limits benefit by benefit
For glasses or contact lenses, check the amount payable, who qualifies and how often you can claim. For prevention, ask which activities and providers the insurer recognises. For medicines, check the eligible list and whether a prescription is needed. For transport and care abroad, review territorial limits, maximum payments and any requirement for advance authorisation. Recognition of a practitioner does not necessarily cover all services they provide.

## Read the percentage and the annual limit together
Suppose a hypothetical benefit reimburses 50% of an eligible expense, up to CHF 150 per year. On a CHF 400 invoice, 50% comes to CHF 200, but the benefit would pay at most CHF 150. Check whether several benefits share a single limit and compare likely reimbursements with the annual premium. This example is neither a policy nor a COLOS offer.

## Check acceptance before replacing an existing policy
Insurers may ask for health information and decide whether to accept an application. Wait for written confirmation of acceptance, the effective date and any exclusions before cancelling existing cover. Basic cover can stay with another insurer. Check whether any discount depends on keeping a bundle of policies together.

## Prepare for a comparison
List your expenses from the last twelve months and separate frequent costs from rare, expensive events. Note the premium, limits and payments under your existing policy. Review private hospital rooms and primarily dental cover separately. Specify the benefits that matter to you in your enquiry. Share health information only through the insurer’s secure process.

[FOPH – guidance on basic and supplementary insurance](https://www.bag.admin.ch/en/premiums-and-costs-answers-to-frequently-asked-questions)
`),
  form: {
    id: 'supplementary-advice',
    heading: "Request advice on outpatient supplementary cover",
    intro: [],
    title: "Request advice on outpatient supplementary cover",
    description: "Tell us which benefits you want to compare.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send enquiry",
    disclaimer: ["This form does not create a policy. Do not send diagnoses or medical documents.", "[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Is supplementary insurance compulsory?
No. It complements basic cover according to your needs and the contract.

### Are glasses always reimbursed?
No. Check the amount, how often you can claim and who qualifies.

### Does outpatient supplementary cover include a private hospital room?
Review the hospital benefit separately. It addresses a different need from outpatient cover.

### Can I carry forward amounts I do not use?
Check the policy’s benefit period and its carry-forward terms.

### Does requesting advice switch my insurer?
No. An enquiry clarifies your needs and does not cancel your cover.
`),
  },
  closing: section("## Review the terms before deciding\nRequest advice to review your priorities and the policy terms that determine reimbursement."),
  more: {
    h2: "Related information",
    links: [
      ["Compulsory basic health insurance", 'page:health'],
      ["All insurance options", 'page:services'],
    ],
  },
}

export default body
