import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Income protection for loss of earning capacity",
  intro: md("Estimate how much income you could lose if a health condition limits your ability to earn over the long term."),
  sections: sections(`
## What changes when your earning capacity falls?
A medical certificate can establish that you cannot do your usual job for a time. A lasting loss of earning capacity concerns the income you can reasonably still earn despite a health impairment. Someone who cannot carry out a physically demanding role may still earn an income in adapted work. A return to work at reduced hours can also leave a material income gap. The date, cause and scope of the limitation therefore matter alongside the medical findings.

Swiss social insurance and private contracts use different tests. The federal invalidity insurance scheme, IV or AI, considers rehabilitation before deciding whether the rules for a pension are met. A pension fund and a private insurer review entitlement under their own applicable rules. Ask a private insurer which occupation it assesses, what evidence it requires and whether it relies on a public decision or makes a separate assessment. A certificate or decision from one institution does not establish the amount another will pay. [FSIO – invalidity benefits](https://www.bsv.admin.ch/en/invalidity-benefits-contributions)

For an IV pension, the general assessment includes an average incapacity for work of at least 40% for one year without significant interruption and an invalidity degree of at least 40% at the end of that period. Entitlement begins no earlier than six months after the application, subject to the other conditions. Under compulsory occupational pension rules, a relevant point is whether you were insured when the incapacity for work that led to the disability began. Ask the fund to confirm responsibility. [FSIO – invalidity pension conditions (French)](https://www.bsv.admin.ch/fr/rente-invalidite)

## Map the first weeks and the longer interruption
Find out who pays you now and how long that arrangement would last. Salary continuation and [sickness daily allowance](page:sickness-allowance) address a temporary interruption. The rules can differ by employer, policy and employment relationship. Ask payroll which arrangements apply to you, when payments start, how long they could continue and what changes if your employment ends. Verify separately the cover that applies to an accident or occupational disease. [FOPH – optional daily allowance insurance](https://www.bag.admin.ch/en/health-insurance-optional-daily-allowance-insurance)

| Source | Role in the budget | What to confirm |
| Salary continuation or sickness daily allowance | Temporary bridge after illness where applicable | Pay basis, waiting period, end date and cover after leaving employment |
| Accident insurance | Benefits for covered accidents or occupational diseases | Whether the event is covered, insured earnings, daily allowance and possible pension |
| Federal invalidity insurance | Rehabilitation and a pension where statutory conditions are met | Application, qualifying conditions and an assessment of entitlement |
| Occupational pension fund | Potential disability benefit under the applicable rules | Which fund is responsible, insured salary and expected coordination |
| Private earning-capacity cover | Potential supplement after a contractual trigger | Covered causes, degree thresholds, waiting period and end of benefit |

The roles can overlap, but the amounts should only be combined once coordination is understood. Federal invalidity benefits, a pension fund pension and accident benefits can follow different timetables. A pending application is not money available for a bill due next month. [FSIO – disability benefits in occupational pensions](https://www.bsv.admin.ch/en/disability-benefits-occupational-pension-plans) · [Suva – accident cover for employees](https://www.suva.ch/1807.e)

## Calculate the shortfall on consistent assumptions
Start with the household expenses that continue even if working hours fall. Include housing, health insurance, child care, debt payments and obligations to people outside your household where applicable. Identify costs that would change under a reduced schedule, and keep exceptional expenses separate from a monthly figure. Agree with your household how much of your cash reserve you can draw down and for how long before another source of money is needed.

Imagine essential outgoings of CHF 5,200 per month and CHF 3,800 of confirmed ongoing net resources in one phase. The gap for that phase is CHF 1,400 per month. If income declines when a daily allowance ends, prepare a separate budget for that phase instead of extending the CHF 3,800 indefinitely. If part-time work becomes possible, count the net pay you expect for the new schedule. Ask whether that return changes the benefit before treating both amounts as available. This is a planning example and does not estimate an insurance entitlement or premium.

Make a calendar covering the initial absence, the period of temporary benefits and the longer-term situation. Record the earliest possible start and expected end for each payment, its frequency and whether the amount is confirmed or provisional. Keep prospective payments in a separate column, even if the application appears straightforward. Ask how the relevant amounts should be declared for tax and whether they arrive gross or subject to a deduction. The treatment can vary with the source and form of payment and your tax position. [Federal Tax Administration – withholding tax (French)](https://www.estv.admin.ch/fr/impot-a-la-source)

## Compare your employer and self-employment arrangements
If you are an employee, obtain your pension certificate, pension fund rules and a summary of employer insurance. Check whether the insured salary matches your current workload and whether variable pay is included. An old pension certificate may no longer reflect a new job, a salary reduction or a change in scheme. If you have more than one employer, confirm what each one insures. Use the guide to [occupational pension provision](page:employer-pension) to understand the workplace framework, then request figures for your personal situation.

If you are self-employed, look separately at household income and business costs. Rent for a workshop, leasing payments and wages may continue even if you cannot bill clients. A policy insuring your own earning capacity may have a different trigger and insured amount from business cover. Confirm your position under occupational and accident insurance and any schemes you joined voluntarily. A change from employee to self-employed status is a good time to confirm which old benefits ended, which continuing cover was agreed and the date each replacement takes effect.

## Compare private policies on the same basis
Ask each insurer to quote on the same insured benefit, causes, waiting period and end age. For partial incapacity, find out whether a threshold must be reached and how the benefit changes at higher or lower degrees. Ask whether the insurer looks at your job, adapted work or another measure of reasonable earning capacity. If a policy requires proof of a loss or reduces payment for other benefits, compare the result under the same assumptions rather than relying on the headline insured amount.

- **Acceptance and exclusions:** Read the written offer, including any individual reservation. Confirm which illnesses and accidents are covered and which circumstances remain outside the policy.
- **Waiting period and recurrence:** Ask how the delay is counted, how a temporary return to work affects it and whether a relapse starts a new waiting period.
- **Duration and payment:** Check the end date, any periodic review, premium changes and whether premium waiver applies if that feature is included.
- **Coordination:** Ask how public or workplace benefits interact with the private payment. Check which institution should be notified first and what happens when a decision changes later.

This cover concerns earnings while you are alive. If your objective is to pay a capital amount to dependants following a death, compare [life and death cover](page:life). To coordinate household spending and pensions after your working life, see [retirement planning](page:retirement-planning).

## Prepare for a claim and a consultation
Check the reporting deadlines even when you are still waiting for a medical opinion or another institution’s decision. Keep the policy, employer documents, dates of absence and decisions that relate to other benefits. Ask which body needs the medical evidence and how to send it securely. Record when you send each item and keep the acknowledgement. If you return gradually, ask what changes you must report and whether an updated calculation is needed.

For the first COLOS consultation, bring the figures from your budget, the benefits you have verified, your current work status and the dates on which temporary income would stop. Mention whether your main concern is the first few months, a long-term loss or both. The consultation form should contain no diagnoses, medical records or other sensitive medical details.
`),
  form: {
    id: 'income-protection-advice',
    product: 'incapacity',
    heading: "Review my income protection",
    intro: [],
    title: "Review my income protection",
    description: "Include your work status and the income you want to protect. Leave out diagnoses and medical records.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Is this my employer’s sickness daily allowance?
No. Employer daily allowance generally addresses a temporary absence. This review focuses on the income you would still need if your ability to earn remains impaired. Check the amount and end date of the temporary cover before estimating a longer gap.

### Does a federal disability decision automatically trigger a private pension?
Not necessarily. Check what the private policy calls an insured event, how it measures partial incapacity, and what evidence it takes into account. Compare the effective dates and ask the insurer whether it requires a separate claim.

### Can I be insured if I am self-employed?
Admission and terms depend on the policy. First identify the earnings and work status the insurer will use. Separate household needs from business expenses, and look at any existing voluntary cover.

### Can I add benefits from all sources together?
Ask each institution about reductions and coordination. Calculate what is actually payable in the same period, based on confirmed information. An annual amount does not establish that payment will start in time to cover the first months.

### What should I check if I return to work part time?
Confirm the new net earnings and ask how the relevant institutions reassess benefits or require you to report a change. Update the budget with a new timeline rather than applying the same gap to every phase.

### Are disability benefits and income-replacement payments taxed alike?
Do not budget on the assumption that every payment is tax-free or treated in the same way. Ask the payer for an annual statement, and confirm declaration and withholding with the relevant tax authority for the actual benefit.
`),
  },
  closing: section("## Review my income protection\nInclude your work status and the income you want to protect. Leave out diagnoses and medical records."),
  more: {
    h2: "Related guidance",
    links: [["Life insurance", 'page:life']],
  },
}

export default body
