import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Occupational accident insurance for Swiss employers",
  intro: md("Prepare statutory accident cover when you hire staff. Identify which employees must be covered, their working hours with your company and which insurer is responsible."),
  sections: sections(`
## Confirm the insurer and prepare your details
Check whether your activity falls under Suva or another authorised insurer. Prepare the business activity, work locations, employment start date, headcount and expected weekly hours. Ask the insurer to confirm arrangements for posted staff and unusual employment statuses. Do not send medical files or identifiable payroll data in this form.

## Track changes after employment starts
Assign responsibility for updating hours and payroll, notifying the insurer of accidents and informing employees when cover changes. Request written confirmation that separates statutory cover from any optional top-up.

[ch.ch – accident cover at work](https://www.ch.ch/en/work/illness--accident--disability/absences-from-work-due-to-illness-or-accident/)

## Set up cover before the first employee starts
Record start dates, duties, weekly hours and workplaces by staff group. Compulsory Swiss accident insurance covers employees against occupational accidents and diseases. Include apprentices and check the status of trainees, temporary staff and people with several employers. For self-employed people, check their legal status and their insurance options separately. Identify the competent insurer for your activities before comparing offers. If Suva is responsible for compulsory cover, focus the comparison on areas where you have a choice, such as supplementary cover.

## Working hours and accidents outside work
| Situation | What to check |
| Employee working six hours a week for you | Occupational accidents are covered. For this job, commuting accidents count as occupational accidents. The employee should check cover for leisure accidents. |
| Employee working ten hours a week for you | The schedule reaches the eight-hour threshold with the same employer for non-occupational accident cover. |
| Irregular hours or multiple employers | Ask the insurer how to establish the relevant hours for each employment relationship. |
| Leaving a job or taking unpaid leave | Communicate the relevant end date and confirm how long the cover continues and how an extension might work. |

For example, a bakery hires a shop assistant for six hours each Saturday and a full-time apprentice. At induction, the bakery records their different duties and hours. It explains the commuting rule to the assistant and asks them to check their cover for sports and domestic accidents. It shows the apprentice how to report an accident during their holidays. If the assistant moves to ten hours a week, the employer reviews the premium treatment and confirms when the new cover takes effect.

## Compare statutory benefits and supplementary cover
Subject to the statutory conditions, accident insurance can pay for treatment and provide financial benefits in the event of incapacity, disability or death. Occupational diseases have their own qualifying criteria. When the cause of an absence is uncertain, record the facts and follow the relevant reporting procedures. Review [sickness daily allowance insurance](page:sickness-allowance) and [occupational pension cover](page:employer-pension) separately to understand how the benefits fit together.

For supplementary cover, specify the staff group, salary to insure, limits and waiting periods. Ask how the cover works alongside statutory benefits and what happens when an employee changes jobs. Benefits and exclusions under supplementary insurance depend on the policy offered. Compare compulsory premiums on a consistent payroll basis and confirm the applicable risk classifications. Employers pay occupational accident premiums. Employees normally bear non-occupational premiums, though an employer may pay them instead.

## Prepare reporting and follow-up
Appoint someone to report claims and designate a backup. Tell employees which channel to use and how to pass on the facts, dates, witness details and records the insurer requests. Share medical records through the appropriate channels. Keep prevention arrangements up to date as well, especially instructions, equipment and responsibilities for workshops and building sites.

For a discussion with COLOS, prepare aggregate payroll by activity, staff numbers, working hours, your current insurer and the supplementary cover you want to consider. Before switching, confirm the new insurer’s competence, your renewal date and how cover will continue. Use the existing consultation form to summarise your situation and keep medical files out of the initial enquiry.

[Suva — Employee accident insurance guide](https://www.suva.ch/1807.e)

## Before changing insurance or payroll
- Record the roles people actually perform, including office staff, field teams and apprentices. Disclose new activities and overseas assignments so the insurer can review the applicable regime.
- For irregular shifts, check the working-time records. Ask which reference period applies and when to reassess a changing schedule.
- Confirm which pay components must be reported and what limits apply to insured earnings. Compare the compulsory salary basis separately from that of any supplementary policy.
- Confirm the new cover’s start and the reporting procedure before cancelling an existing policy. Assign responsibilities across payroll, HR and team leads.
- Tell employees how to report an accident and what to check when their working hours change or employment ends.

## Compare two offers using the same payroll data
Ask for separate premiums for occupational accidents, non-occupational accidents and supplementary cover. Compare the same headcount and payroll, using the same activity descriptions and working hours. For an offer based on estimated payroll, ask how and when the final premium is calculated and who must provide the figures. Separate the employer’s costs from payroll deductions.

For example, a maintenance business compares two supplementary offers for its technicians. One can cover salary above the statutory basis and another enhances a specific benefit. The employer asks for a calculation with the same salaries and checks the limits, required degree of incapacity and coordination rules. It compares compulsory insurance costs and conditions separately. The scenario illustrates what to ask and the actual benefits depend on the offers.

## Plan for unpaid leave, departure and a new job
For staff insured against non-occupational accidents, cover generally ends after the 31st day following the end of entitlement to at least half their pay. Ask the insurer to confirm the date if benefits are paid in place of wages. Interim accident insurance can extend non-occupational cover for up to six months. Check the conditions and deadline before departure. For staff insured only against occupational accidents, the FOPH indicates that cover ends after the last journey home from work.

Suppose an employee takes two months of unpaid leave before returning. HR checks when salary entitlement ends and gives them the contact for arranging an extension. The employee asks their health insurer whether accident cover must be reinstated when full statutory accident cover no longer applies. If they move to another job, they also confirm their new start date and weekly hours. These checks go beyond the date written on the departure letter.

[FOPH — When accident insurance cover begins and ends](https://www.bag.admin.ch/en/when-does-accident-insurance-cover-begin-and-end)

## Distinguish salary from insured earnings after an accident
For complete incapacity for work, the statutory daily allowance is 80% of insured earnings, starting on the third day after the accident. It is adjusted for partial incapacity. Reconcile the earnings figure, dates and degree of incapacity with the insurer and check coordination with other benefits. Agree who tells the insurer when the employee returns in stages. The allowance does not necessarily equal 80% of their last pay packet.

[FOPH — Cash benefits under accident insurance, in French](https://www.bag.admin.ch/fr/prestations-en-especes-de-lassurance-accidents)
`),
  form: {
    id: 'employer-accident-advice',
    product: 'laa',
    heading: "Request employer accident insurance advice",
    intro: [],
    title: "Request employer accident insurance advice",
    description: "Tell us the business activity and expected start date.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send enquiry",
    disclaimer: ["This enquiry does not create a policy.", "[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Do the eight hours have to be with the same employer?
Yes. The threshold for non-occupational accident cover is assessed with the same employer.

### Can a business always choose its insurer?
That depends in part on its activity. Check whether Suva is the competent insurer.

### Does an enquiry create cover?
No. Ask the insurer to confirm the effective date and who is covered.

### Are apprentices and part-time employees insured?
Check occupational cover from the start date. For leisure accidents, the hours worked for the same employer matter.

### Does supplementary cover replace compulsory insurance?
It supplements statutory benefits according to the policy. Compare insured people and salaries, limits and exclusions.

### Do I report ordinary illness as an accident?
Use the procedure for the cause of the absence. If the facts are uncertain, record them and consult the appropriate contact.
`),
  },
  closing: section("## Request employer accident insurance advice\nTell us the business activity and expected start date."),
  more: {
    h2: "Related information",
    links: [["All insurance options", 'page:services']],
  },
}

export default body
