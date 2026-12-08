import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Personal accident insurance in Switzerland",
  intro: md("Check your cover for accidents at work and during leisure time before changing your basic health insurance."),
  sections: sections(`
## Check cover for leisure accidents
If you work at least eight hours per week for the same employer, that employer’s accident policy also covers non-occupational accidents. Below that threshold, your direct commute generally counts as an occupational accident. Check your leisure accident cover with your basic health insurer.

## Prepare for a job change
Before changing jobs or reducing your hours, ask when your current cover ends and check when the next policy starts. If you suspended the accident component of your basic health insurance, contact your insurer to reinstate it if needed.

[FOPH – compulsory accident insurance (French)](https://www.bag.admin.ch/fr/assurance-accidents-qui-est-assure-a-titre-obligatoire)

## Establish which insurer applies to your situation
The word accident can appear in several contracts without meaning the same protection. First identify who would handle an accident at work and who would consider an injury at home or during sport. If you have several jobs, record the hours and obtain confirmation for each employer. Two jobs below eight hours do not automatically count together for leisure accident cover. If hours vary, ask how the insurer determines the working time for the purpose of this rule.

| Personal situation | First record to check | What to confirm |
| At least eight hours a week with one employer | Employer's insurance confirmation | Who covers occupational and non-occupational accidents? |
| Employment below the threshold | Schedule and confirmation from the health insurer | What covers the direct commute and what covers an accident during leisure time? |
| Student, child or retiree without statutory accident insurance | Compulsory health policy | Is accident cover included and from what date? |
| Self-employment or leaving a job | Status and expiry of previous cover | Is voluntary cover, a temporary extension or reinstatement with the health insurer needed? |
| Unemployment with benefit entitlement | Information from the unemployment fund | On which dates does cover related to benefit entitlement start and end? |

For example, suppose you work six hours a week at one shop and four at another. A fall on the direct commute can fall under occupational accident cover. For a fall while cycling on Sunday, check the accident component of basic health insurance if neither job provides leisure accident cover. If your weekly hours increase with one employer, get a fresh confirmation before changing your basic policy.

## Compare benefits and costs you would pay
Swiss statutory accident insurance can pay for treatment and, when the legal conditions are met, provide daily allowances or pensions. Accident cover under compulsory health insurance pays for treatment under the basic scheme, which applies the deductible and retention fee. If you have not used your annual deductible, a first bill can leave a substantial amount to pay. Cover for treatment alone does not protect your income.

To compare costs, ask for the basic health premium with and without accident cover if you are entitled to suspend the cover. Check any payroll deduction for non-occupational accident insurance. The employee generally bears that premium unless the employer pays it. Suspension requires full cover under statutory accident insurance and a request to the health insurer. Keep its written confirmation of the effective date. For a longer loss of income, review [incapacity and income protection](page:income-protection) separately.

## Arrange the transition before leaving
Suppose an employee goes from full-time work to six hours a week. Before the change, they ask the employer when the new schedule takes effect and confirm with the insurer when non-occupational cover ends. They check whether another job continues to provide cover. If they suspended the accident component of compulsory health insurance, they notify the health insurer and get confirmation that cover resumes without a gap.

For people with statutory non-occupational cover, insurance ends on the 31st day following the end of entitlement to at least half the previous salary. That reference date need not be the last working day. An interim agreement taken out in time can extend non-occupational cover for up to six months. Ask the insurer about the deadline, charge and steps needed after expiry. For unpaid leave, retirement or unemployment with or without benefit entitlement, confirm the dates and responsible insurer instead of assuming the same transition applies. The [Federal Office of Public Health explains when accident cover ends](https://www.bag.admin.ch/en/when-does-accident-insurance-cover-begin-and-end).

## Report an accident and prepare for travel abroad
If employed, notify your employer using the relevant procedure. Record the time and place, what you were doing and any treatment received. If more than one insurer could be involved, give the facts and establish who will handle the claim. Retain contact details, relevant evidence and correspondence. Notification allows the insurer to consider responsibility and benefits. It is not confirmation of payment. The [employer accident insurance page](page:occupational-accident) explains how employers arrange cover for their staff.

Before travelling, ask about limits for treatment at the destination, transport, rescue and repatriation. Find out which number to call and when prior approval is necessary. The country, applicable scheme and circumstances can affect how much you pay. For higher-risk activities, check policy limitations and when cash benefits may be reduced. Review [travel assistance](page:travel) for the trip. For a COLOS review, give your employment status, hours by employer, transition dates and questions about cover. Leave medical documents out of the initial request.

## Keep a dated record of the transition
Write down the last confirmed day of current cover, the first day of the next cover and the end of any extension. Ask who reinstates the accident component of basic insurance and when. If the employer, accident insurer and health insurer provide conflicting dates, obtain written clarification before the change.

## Check your status when leaving or returning to employment
If you are entitled to unemployment compensation, you are generally insured against accidents with Suva. Confirm when cover starts and how it relates to any cover that is about to end. Registering as unemployed does not by itself prove eligibility for compensation. Ask the unemployment fund for the dates. A student taking paid work or a pensioner returning to employment should have the hours and cover for the new job confirmed. A self-employed person can ask whether voluntary statutory accident insurance is available. Decide what to do with the basic health accident component after you clarify the old and new cover.

## Separate treatment and income replacement
Suppose a self-employed person with accident cover through compulsory health insurance is injured and cannot work for several weeks. They can submit the treatment costs to the health insurer under its rules. The loss of earnings is a separate matter. Check how much income you would need during an absence, the waiting period for any private cover and whether it includes accidents. An employee with statutory accident cover can likewise ask separately about treatment reimbursement and eligibility for daily allowances during incapacity.
`),
  form: {
    id: 'personal-accident-advice',
    product: 'accident',
    heading: "Review my accident cover",
    intro: [],
    title: "Review my accident cover",
    description: "Describe your employment status and weekly hours for each employer. Leave out medical information.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Can I suspend accident cover in basic health insurance?
If you have full statutory accident cover through your employer, apply to your health insurer for suspension. Ask for written confirmation of the effective date.

### What should I do if my hours increase?
Confirm full statutory accident cover with the employer and then apply to your health insurer if you want to suspend its accident component. Check the effective date and tell the health insurer if the circumstances change.

### Is my last working day always the last insured day?
The last day at work may differ from the end of entitlement to at least half your salary. Ask the accident insurer to confirm the relevant date and how long any remaining cover lasts.

### Does accident insurance always pay for repatriation to Switzerland?
Treatment, transport, rescue and repatriation follow separate rules. Check limits and the emergency number before leaving. If you have an accident, follow the directions of emergency responders and the competent insurer.
`),
  },
  closing: section("## Review my accident cover\nDescribe your employment status and weekly hours for each employer. Leave out medical information."),
  more: {
    h2: "Personal accident insurance",
    links: [["Basic health insurance", 'page:health']],
  },
}

export default body
