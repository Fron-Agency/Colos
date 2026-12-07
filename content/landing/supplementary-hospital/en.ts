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

## Decide which part of the hospital stay you want to change
Rank three priorities: the hospital, the choice of doctor and the room. Extended general ward cover may suit someone looking for a wider choice of hospitals without always wanting a single room. Semi-private or private cover may suit people who place more value on room comfort or continuity with a particular doctor. A Flex policy may suit changing preferences if the possible cost share per stay fits the budget. The same ward label can come with different hospital lists, limits and conditions.

| Ward to compare | Typical priority | What to confirm |
| Extended general ward | More hospitals to choose from in the general ward | Recognised locations and treatments, and cover for any tariff difference |
| Semi-private | Often a twin room and additional options for choosing a doctor | Room availability, eligible doctors, fees and any exclusions |
| Private | Often a single room and additional options for choosing a doctor | Eligible hospital and doctors for the particular treatment, and any remaining costs |
| Flex | A choice of ward for each admission, if the contract allows it | Decision deadline, basis of calculation, maximum cost share and restrictions |

A single room allocated for operational reasons does not necessarily mean that the hospital will charge for a private ward. A private policy cannot guarantee room availability on admission. Ask the hospital to separate the room allocation from the ward it will bill. If an offer mentions help finding specialists, booking appointments or obtaining a second opinion, ask who provides the service, how to request it and what limits apply. These services do not guarantee priority or availability of a particular specialist.

## Check the hospital list for the treatment you need
For compulsory basic insurance, identify a suitable hospital on the list of either your canton of residence or the canton where the hospital is located. List entries can apply to specific treatments only. Check the site, department and treatment before relying on the name of the hospital. Confirm the applicable tariff with your basic insurer. If you choose a hospital listed only in its own canton for personal reasons, its tariff can exceed the reference tariff in your home canton. You may have to pay the difference unless your supplementary policy covers it.

Different rules apply in an emergency or when no listed hospital in your home canton provides the treatment. For planned treatment out of canton for medical reasons, check whether a payment guarantee is required and who obtains it. A hospital absent from all cantonal lists can sometimes have a contract with your basic insurer. Check funding for a contractual hospital separately. The [Federal Office of Public Health explains the different hospital arrangements](https://www.bag.admin.ch/en/hospital-treatment).

## Build an estimate by separating the cost items
Request a breakdown of cover under basic insurance, the extra benefits under the supplementary contract and the amount left for you to pay. Basic cost sharing can include the deductible, retention fee and daily hospital contribution, subject to applicable exemptions. A Flex contribution, an out-of-canton tariff difference or an excluded service are separate items. Ask which limits apply per day, stay or insurance year. Clarify who receives the invoice and whether you must pay any charges upfront.

In an illustrative example, each of two admissions generates CHF 3,000 in eligible additional costs. At a 25% cost share, you would pay CHF 750 per stay and CHF 1,500 in total. With a fixed fee of CHF 1,000 per stay, you would pay CHF 2,000 in total. These figures exclude premiums, basic insurance costs, other charges and possible policy caps. To compare real offers, add the annual premium to each scenario. Ask how the bill would change if the doctor or some charges were not eligible. For a planned stay, request a written estimate and confirm how long it remains valid.

## Confirm the doctor, follow-up care and treatment location
If you already have a surgeon in mind, ask the hospital who takes responsibility for your care and who might take part in the procedure. Ask the insurer whether it recognises that doctor and hospital for the treatment, which fees it covers and what would happen if the team changed. Room and doctor choices may have different terms. A written confirmation of cover can clarify payment. The hospital makes decisions about staff, rooms and how it organises care.

Check inpatient rehabilitation, maternity and treatment abroad separately. Ask whether the contract treats prescribed rehabilitation after a stay, a specialist facility or planned treatment abroad differently. Ask who authorises a transfer and what limit would apply. For maternity, check any waiting period and the terms that apply to the mother and newborn. A provision describing the costs of delivery does not settle how care for the baby would be billed.

## Prepare a planned admission or a change of insurer
Before an admission, use the appropriate channel to provide the details the insurer requests. Confirm the ward, hospital site, eligible fees and maximum amount you expect to pay. If a payment guarantee is required, ask the hospital whether it has one. Keep the estimate and check the bill against your ward and the services provided. Ask the hospital to itemise unexpected charges and discuss the breakdown with the insurer.

Supplementary insurance is governed by insurance contract law. Depending on the admission terms, insurers can ask health questions, offer exclusions or decline the application. If you already expect treatment, check that specific situation. When changing insurers, wait for written acceptance, including the start date and any exclusions, before cancelling your existing policy. [FINMA provides guidance on checking notices and invoices](https://www.finma.ch/en/finma-public/article-series%2C-c-%2C-finma-at-work/artikelserie/krankenzusatzversicherung_ii/).

## Choose the right type of insurance to ask about
For a comparison with COLOS, give your canton of residence, one or two preferred hospitals, the comfort you want and the amount you could afford per stay. Start with [compulsory basic health insurance](page:health) for statutory costs. If you want a defined sum for household expenses during an admission, review [hospital cash insurance](page:hospital-cash). For reimbursed services outside an inpatient stay, consider [outpatient supplementary insurance](page:supplementary-outpatient). Share diagnoses and medical documents only with authorised parties that need them.

## Match the budget to the way you live
A household moving close to a cantonal border might start with the hospitals that relatives could reach most easily. It can estimate the tariff exposure before paying for more room comfort. Someone who particularly values a single room might instead start by identifying where the policy will pay for one and setting an annual budget for that preference. Family members may have different priorities, so review the cover and needs of each person.

Ask which factors apply to the premium quoted for your circumstances. Depending on the tariff they may include age, residence, ward and agreed cost share. Check how the insurer would communicate a premium change or a move to another age band. Compare your options for reducing cover in the future as well. Moving to a lower level now does not give you an automatic right to return to the former benefits later. Ask for the written terms before you decide.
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

### Which document should I request before a planned out-of-canton stay?
Ask which list and tariff apply to the treatment. Request a breakdown of basic cover, supplementary cover and personal costs. Check who obtains a payment guarantee if one is required.

### Does a new policy cover an operation I already expect to have?
The insurer decides on admission and possible exclusions. Obtain written confirmation for the specific situation before relying on a new policy.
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
