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

## Separate three needs after admission
For inpatient treatment covered by compulsory health insurance, the bill follows the statutory rules. Cost sharing can include the deductible, co-payment and a hospital contribution of CHF 15 per day. The FOPH lists exemptions, including children, young adults under 25 in education and maternity benefits. These rules apply to the medical bill. For hospital lists, tariffs or treatment outside your canton, confirm what your [basic health insurance](page:health) pays and what needs a separate review. [FOPH – Benefits and tariffs](https://www.bag.admin.ch/en/health-insurance-benefits-and-tariffs) · [FOPH – Cost sharing](https://www.bag.admin.ch/en/health-insurance-co-payment-for-persons-resident-in-switzerland).
If what matters is a choice of clinic, doctor or ward, review [supplementary hospital cover](page:supplementary-hospital) and any provider agreements. Hospital cash serves a different purpose. It can pay a fixed sum or allowance when a stay meets the policy’s conditions. That benefit can help a household organise itself without changing which hospital costs are covered or which room is available. For a loss of pay that continues after coming home, consider [protection against loss of earning capacity](page:income-protection) separately.

## Compare how a stay qualifies and how the benefit is calculated
| Point to compare | What to confirm in writing |
| Qualifying stay | Is an overnight stay, a minimum number of days or admission to an acute hospital required? |
| Benefit type | Does the policy pay a lump sum per event, a daily allowance or an amount based on length of stay? |
| Days counted | Do admission, discharge, transfers or breaks during the stay count? |
| Reasons and locations | Are illness and accident both covered? Which hospitals, rehabilitation stays and countries qualify? |
| Limits and repeat stays | Which caps apply per stay, per year or over the life of the policy? Is readmission a new case? |

Ask the insurer to apply the rules to three cases: a same-day procedure, admission for one night and a transfer from acute care to rehabilitation. Ask which clause controls the answer in each case. A visit to the emergency department alone does not prove that an admission qualifies. If you regularly spend time outside Switzerland, confirm the territory, the difference between planned and emergency care and which facilities are recognised.

## Put waiting periods and exclusions on one timeline
There may be a waiting period after the policy starts and a separate rule for the first days of a qualifying stay. The policy may also require a minimum length of stay. For each offer, record the start of cover, when each kind of event would first qualify, the first day for which a benefit would be paid and the maximum days that count. Ask whether the rule applies separately to each stay or groups related admissions.
For pregnancy, a known condition or a scheduled intervention, ask about exclusions, reservations and any special waiting period. Maternity benefits under compulsory insurance and cash payable under a private policy are assessed separately. Check the age limits for entry and end of cover and whether there is a health questionnaire. Acceptance under one product does not carry over automatically to another. Read the general and supplementary terms and wait for confirmation of replacement cover before cancelling a useful policy. [FINMA – Choosing supplementary insurance](https://www.finma.ch/en/finma-public/article-series%2C-c-%2C-finma-at-work/artikelserie/krankenzusatzversicherung_ii/).

## Test the benefit against household costs
Suppose a stay has four qualifying days. CHF 100 per day with no days excluded gives CHF 400. If the first two days are unpaid, the result would be CHF 200. A policy that pays a fixed lump sum would not necessarily use that calculation. Ask whether the full amount is payable when the stay just reaches the minimum length. These figures compare possible mechanisms. They are not an offer.
A household forecasts CHF 240 for childcare, CHF 90 for relatives’ travel and CHF 120 for temporary help after discharge, a total of CHF 450. It lists which costs must be paid immediately and which it can meet from savings before a benefit arrives. It checks cover already available and works out the premiums for one year and over several years. If a policy pays cash with no restriction on how it is used, get that confirmed before planning to use it for a specific expense.

## Compare a readmission with one continuous hospital stay
Someone returns home after three nights and is readmitted two weeks later for the same illness. Ask whether the policy joins the stays, applies a minimum length again or treats them as separate cases. If the lump sum is CHF 500 per event, a second payment will depend in part on the definition of the event and the remaining annual limit. For a daily allowance, establish how many eligible days are still available. If a stay begins in December and ends in January, ask which year the insurer allocates the benefit to. Give each insurer the same scenario with the same dates and ask which clause governs the calculation. The amount on the front page cannot answer these questions.

## Weigh available savings against a conditional payment
Someone living alone might need to pay for travel or a few hours of help at home. A household with children and a relative who provides care might have to pay for visits and temporary replacement care at the same time. List the remaining costs and check for any help from an insurer, an employer or a local service. Test a stay that would fall outside the offer as well. If your savings cover it, compare the benefit of the cash payment with the premiums you would still pay in years with no claim. Note how long you could meet the higher costs and which bills could not wait. This helps you judge whether the amount, duration and conditions suit the household’s finances.

## Check the documents and prepare for a consultation
Ask what proves the admission, dates and type of stay. Confirm where and when to send it and what extra documents a transfer requires. Keep the benefit statement and ask which wording the insurer applies if some days are not included. Payment may follow discharge and review of the evidence. Budget for any amounts you may need to advance until then.
For an initial discussion, share the benefit type you are considering, the expenses you want to cover and your existing insurance. Keep medical records, diagnoses and hospital documents for an agreed channel if they are needed later.
> Request advice on hospital cash benefits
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

### Does the cash benefit settle the hospital bill?
The insurer responsible for the treatment assesses the bill under its own rules. A fixed benefit is separate and does not itself confer a right to a particular ward.

### Is this cover compulsory?
No. Compare this optional cover with household expenses, accessible savings and benefits already available before taking on a new premium.

### Can I use the money for childcare?
Check the wording. An unrestricted payment can go towards such household expenses. Ask whether the insurer requires evidence only of the admission or also of particular expenses.

### Is a health questionnaire always required?
Admission requirements differ between offers. Ask what information is required, which restrictions may apply and when cover starts. Check for a separate waiting period for the benefit you want.
`),
  },
  closing: section("## Request advice on hospital cash benefits\nDescribe the type of benefit you want to review. Leave out diagnoses and medical records."),
  more: {
    h2: "Related guidance",
    links: [["Supplementary hospital insurance", 'page:supplementary-hospital']],
  },
}

export default body
