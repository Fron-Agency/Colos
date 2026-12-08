import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Pet insurance for dogs and cats in Switzerland",
  intro: md("Compare veterinary benefits, deductibles and admission requirements for your dog or cat."),
  sections: sections(`
## Plan for veterinary expenses for a dog or cat
Optional pet insurance can contribute towards the veterinary expenses your contract recognises after illness or an accident. Separate predictable costs, such as routine preventive appointments, from unexpected treatment with examinations, surgery and monitoring. Ask the vet how the cost is worked out and, when you can do so without delaying care, what examinations and follow-up are included in the estimate. Decide what care is appropriate with your vet based on the animal’s welfare. Approval from an insurer does not replace that decision.

Standard procedures and individually planned treatment can be billed differently. An estimate for a complex operation may depend on the time needed, the procedures and the medicines. Ask whether the same estimate includes tests, anaesthesia, a clinic stay and follow-up. Check separately whether the insurer recognises those items. The vet’s invoice alone does not establish how much the policy will pay.

[Swiss State Secretariat for Economic Affairs — Displaying prices for veterinary services, in French](https://www.seco.admin.ch/dam/fr/sd-web/hqOVgDWFPhyo/PBV-Brosch%C3%BCren-tier%C3%A4rztliche%20Dienstleistungen-SECO-FR.pdf#page=4)

## Compare individual benefits
| Example of an expense | Question for the insurer |
| Consultation and X-ray after a fall | Accident-only or accident and illness cover, eligible items and deductible |
| Examinations, surgery and a clinic stay for illness | Eligible costs, annual and per-condition limits and any approval |
| Medicines and repeated checks | Prescription rules, duration and management of a chronic condition |
| Vaccination, neutering or other prevention | Specific benefit, services eligible and separate limit |
| Dental care or treatment abroad | Type of procedure, territory, accepted vet and restrictions |

An accident-only policy could leave you paying for an appointment related to illness. Check how each offer defines an accident and treats a condition when the cause is unclear. A wider policy can still exclude routine services. Ask which term addresses prevention, dental treatment and congenital or hereditary conditions. Verify whether medicine needs a veterinary prescription and whether the vet must be recognised in the territory covered. Compare the same list of services and scenarios against the actual written terms.

## Check admission and waiting periods before switching
Provide the same profile to each insurer: dog or cat, age, breed if requested, required health history and current cover. Check entry age limits and how the premium and cover may change as the animal ages. Ask whether the waiting period runs from the application date, acceptance or policy start. Accident, illness and additional benefits can have different waiting periods. An application or price indication is not confirmation of acceptance.

A policy can define a pre-existing condition using the first symptoms, first examination or diagnosis. Ask which date matters and how the new offer handles recurrences and related care. If your pet is already treated, ask whether the new contract excludes the condition or a group of related conditions. Obtain written confirmation before cancelling current cover. If you adopted an animal with an incomplete history, check which records are needed and supply the information you have.

## Estimate the actual payout
Assume a fully eligible bill of CHF 1 800. Under a fictional policy with a CHF 300 deductible followed by reimbursement of 80% of the balance, CHF 1 500 would remain after the deductible and the theoretical payment would be CHF 1 200. Your share would be CHF 600 before premiums if no limit reduces the payment. If only CHF 900 remained in the relevant benefit, the payment would be no more than CHF 900, leaving you CHF 900 to pay. These figures demonstrate the calculation and are not a policy or an offer from COLOS.

Check whether the deductible applies per year, event or condition. An examination, operation and two check-ups do not necessarily count as four events. Ask how the insurer groups invoices related to the same condition and which period it assigns them to. Check whether the cap is annual, per treatment or shared with other services, and at what stage non-eligible costs are removed. Work out how much of a bill you could advance while the insurer reviews it. Keep a budget for the premium and any costs the policy leaves with you.

## Review continuing treatment at renewal
A chronic condition can require medication and follow-up for several years. Before buying, ask how the insurer handles ongoing care after renewal, which limits apply and when the premium or benefits can change. Note the date when a new annual benefit starts. If surgery is in December and the follow-up is in January, ask which period each item will count against. A limit that renews every year works differently from a limit per condition. Also ask what happens if you change the level of cover while keeping the same insurer.

## Run two annual budgets on the same assumptions
Compare a year with routine care against one with an urgent intervention and several follow-up appointments. In each case record the premium, ineligible costs, deductible, your share of the balance and anything you might have to advance. A lower premium can fit if you have a reserve and can afford what remains with you. Savings can give you flexibility for minor bills and may fall short if expensive treatment is needed while the reserve is still small. Compare the two scenarios using estimates from your practice and the money you could make available.

## Prepare the paperwork for a claim
For planned care, ask whether you need a quote or advance approval, what reporting deadline applies and whether the practice needs to prepare a report. If your pet needs urgent care, discuss it with the vet first and check the insurer’s process as soon as possible. Keep itemised bills, dates, prescriptions and proof of payment. Before travelling, ask whether emergency treatment outside Switzerland would be covered, which records the insurer accepts and what you would need to pay yourself.

## Separate veterinary expenses from third-party damage
If your dog injures someone or damages their property, the issue is the person keeping the animal’s liability. Check requirements in your canton and the terms of your [personal liability insurance](page:liability). Your own veterinary bill concerns a separate risk. The [ch.ch portal](https://www.ch.ch/en/insurance/personal-liability-insurance/) explains that liability cover is compulsory for dog owners in most cantons.

## Prepare a comparison with COLOS
Note the species, age, type of cover you want and amount you can reserve for treatment that is not reimbursed. Pick two priorities, such as emergency treatment after an accident and an illness requiring several examinations. Compare premiums, deductibles, exclusions and what each bill would mean for your budget. Leave veterinary files out of the initial form. Use the insurer’s designated channel if they request supporting records.
`),
  form: {
    id: 'pets-advice',
    heading: "Request pet insurance advice",
    intro: [],
    title: "Request pet insurance advice",
    description: "Include the species, age and benefits you want to compare.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form does not create an insurance contract.", "[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Are vaccination and neutering reimbursed?
Check whether the offer includes prevention benefits, which procedures qualify and whether the benefit has a separate cap.

### Can I insure a pet that is already receiving treatment?
The insurer decides whether to accept the application. Ask which previous problems and related treatments would remain excluded if accepted.

### Do cats and dogs pay the same premiums?
Compare a quote for your own pet. Species, age, breed if considered, and the cover chosen can all affect the premium.

### Can I choose the veterinary practice?
Check the policy’s provider and territory rules, whether you need approval and how specialists and emergencies are treated.

### Does dog insurance replace liability cover?
Your animal’s veterinary bills and damage it causes to others are separate risks. Check liability cover and the rules in your canton.

### When does cover start?
Ask for the effective date and the end of each waiting period. An advice enquiry does not confirm insurance.
`),
  },
  closing: section("## Request pet insurance advice\nInclude the species, age and benefits you want to compare."),
  more: {
    h2: "Related guidance",
    links: [["Personal liability insurance", 'page:liability']],
  },
}

export default body
