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

## Identify which insurance can respond
Articles 17 to 19a of the Swiss Health Insurance Benefits Ordinance list the indications for which basic insurance covers dental treatment in cases of illness. The FOPH distinguishes serious, unavoidable disorders of the chewing system, dental problems resulting from a serious general illness and dental care required to treat a serious general illness. A standard filling for tooth decay or braces to correct ordinary misalignment generally do not qualify. If the dentist suspects an indication listed in the ordinance, ask what evidence would be needed for assessment before budgeting for a payment. [FOPH – Benefits and tariffs](https://www.bag.admin.ch/en/health-insurance-benefits-and-tariffs).
For a tooth damaged in an accident, notify the insurer responsible for accident cover on the date of the event. Basic insurance covers accident-related dental treatment if no other insurance pays for the treatment. Ask how to submit the accident report and the estimate and how follow-up care is assessed. Use the insurer’s reporting channel for an existing claim. Buying supplementary dental cover for ordinary treatment is a separate decision.

## Use a comparison grid based on what you expect to spend
| Treatment | Questions to ask before signing |
| Check-up, cleaning or preventive care | Which items qualify and how often? Is the benefit a fixed amount or subject to an annual cap? |
| Restorative care | Which procedures and materials are covered? Are payments based on the bill or the insurer’s recognised tariff? |
| Crown, bridge or other prosthesis | Are the dentist’s fee, laboratory work and materials assessed together? Is there a separate cap? |
| Orthodontics | Do assessment, fitting, adjustments and retention count? At what stage is the applicable age limit checked? |
| Treatment outside Switzerland | Which countries and providers are eligible, and which tariff evidence and documents are required? |

Ask the insurer to identify which items share the same limit. Two plans can advertise 50% while applying it to different procedures or different amounts. A policy might contribute to orthodontics but exclude prostheses from that benefit. If you already have [outpatient supplementary insurance](page:supplementary-outpatient), check its benefits table for dental contributions. Ask how the policies coordinate before assuming the maximum payments can be added together.

## Choose cover for the person’s age and circumstances
For a young child, ask when you can apply, whether the insurer needs a dental certificate or examination and how any age limits work. The insurer assesses admission under the supplementary policy’s own terms. Applying early can help a family explore orthodontic protection before a need is identified. It does not guarantee acceptance or future reimbursement for braces. For a broader review of a child’s insurance needs, see [COLOS Junior](page:colos-junior).
For a teenager whose treatment could take years, ask how each stage counts, from assessment and adjustments to retention. Confirm what happens if the policy’s age limit is reached while a brace is still in place. An adult comparing cover for crowns or prostheses should start with exclusions for already necessary or recommended treatment and cosmetic work. A later invoice date does not automatically make a known treatment eligible.
Before cancelling useful cover, obtain the new insurer’s written acceptance, any restrictions and the start date. The application date, acceptance and end of a waiting period can differ. [FINMA’s guide to buying supplementary insurance](https://www.finma.ch/fr/finma-public/s%C3%A9rie-d%27articles-%2C-c-%2C-la-finma-%C3%A0-l%27ouvrage/artikelserie/krankenzusatzversicherung_ii) sets out points to check, in French.

## Put premiums, available limits and your own costs on one timeline
Consider a qualifying procedure that costs CHF 2,000. Cover at 50% gives CHF 1,000 before limits. If the limit is CHF 700 and CHF 250 has already been used, at most CHF 450 remains, subject to the other terms. This illustration assumes that the insurer recognises the entire bill. Excluded laboratory charges or a lower recognised tariff can change the result.
To compare offers over three years, line up the premiums, remaining limits and expected dates of treatment. Distinguish caps per calendar year, per course of treatment and over the life of the policy. If planned work spans two years, ask which date the insurer uses: the procedure, the start of treatment or another defined date. Work out what the household would have to fund even if the claim were declined. Saving towards costs and buying insurance can meet different needs.

## Clarify the estimate and supporting documents in writing
Ask the dentist for an estimate that separates stages, professional fees and laboratory charges. Check whether the insurer requires written approval before treatment, how long it lasts and what to do if the plan changes. For treatment abroad, confirm the country, practitioner’s qualifications, tariff basis, currency and supporting documents. Get written confirmation under your policy before relying on a reimbursement in your budget.
For an initial consultation, share the age group, the type of benefits you want to compare and any cover you already hold. Keep X-rays, medical reports and detailed dental records for a channel agreed with the recipient if those records are needed later.

## Compare two children’s needs separately
A family compares dental cover for two children. One has no treatment planned. The dentist has already recommended an orthodontic assessment for the other. The family requests a written answer for each child on admission, how any known needs will be treated and which age limit applies. It checks whether the limits are per person or per contract. In its budget, it separates routine visits from the cost of braces and sets aside the amount it might have to cover if the insurer declined that treatment.
> Request dental insurance advice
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

### Does cover start when I sign?
Check the start date and when the waiting period ends for the particular benefit. If treatment takes several visits, ask which date the policy uses for the assessment.

### Are laboratory costs included in the eligible amount?
Ask whether laboratory charges and materials are counted with the dentist’s fee or whether a separate rule applies. Have the itemised estimate checked.

### Is an overseas invoice enough for a reimbursement claim?
The policy may specify countries, a recognised tariff or supporting documents. Check the requirements before budgeting for a reimbursement.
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
