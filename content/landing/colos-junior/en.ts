import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "COLOS Junior: insurance review for children",
  intro: md("Review your child’s cover after birth and prepare for future expenses."),
  sections: sections(`
## Review cover as your child grows
Gather the policies for each child. List concerns such as dental care, sport or travel. For each item check whether benefits already exist, what conditions apply and what limits you have.

## Review protection and savings separately
Insuring a risk and saving for education are two different decisions. Set a realistic time horizon and amount for savings. Ask about admissions, exclusions and paperwork for insurance. The consultation helps establish your priorities before discussing options.

[FOPH – supplementary insurance (French)](https://www.bag.admin.ch/fr/assurance-maladie-assurances-complementaires)

## Review priorities at school age and in the teenage years
A family need not review every policy on each birthday. The prospect of braces, a new sport, a school trip abroad or an education goal gives you a more useful starting point. Gather current policies and sort your questions by timing: a cost expected this year, the possible consequences of an uncertain event or a project to fund several years from now. You can review one need first and return to the others.

| Stage | Question for the family | Document or fact to check |
| Starting school | Which health benefits already apply and which costs keep coming up? | Basic and supplementary policies, claims statements |
| Taking up a sport | Who would pay for treatment, rescue or damage to somebody else’s property? | Accident cover, liability policy and the club’s arrangements |
| Teen years and travel | Does cover follow the child on a trip or school stay? | Destination, duration, assistance contact and exclusions |
| Education or first home | How much needs to be available and when? | Budget, ownership, fees and withdrawal terms |

When your child starts school, glasses, regular healthcare and dental bills may take priority. A teenager travelling alone may need the assistance number and the policy terms for sport. When they start an apprenticeship or a job, check accident cover with their employer. Junior helps you review these later changes. For steps around birth, see [COLOS Baby](page:health-newborn).

## Separate expected spending from the risks you want to insure
Start with [compulsory health insurance](page:health), including accident cover where the child does not have it through another scheme. Depending on the contract, supplementary insurance can reimburse eligible costs for glasses, prevention, dental care or a hospital stay. For each benefit, check who is insured, eligible providers, the limit, the period and the share the family pays. Ask whether several benefits draw on the same limit. Reimbursement can require a prescription or approval in advance.

An expected expense can go in the household budget while you review insurance for other events. If lenses need replacing this year, compare the estimate with the amount available under the current policy. For an offer with new cover, compare the premium over the same period with the benefit that could actually be payable. Confirm whether the expense is eligible and when, especially if a waiting period applies. The headline limit does not establish what you would receive.

## Treat orthodontics as a separate decision
The [Federal Office of Public Health describes the limited cases in which basic insurance pays for dental care](https://www.bag.admin.ch/fr/soins-dentaires) in French. Basic cover generally does not pay for routine braces. When treatment becomes likely, request a quote that separates the treatment plan, follow-up appointments and additional costs. A supplementary policy can set age limits, waiting periods, maximum payments, eligible providers and conditions of admission. The word dental alone does not tell you what the insurer will reimburse.

Suppose a family gets an estimate for braces and also wants to review a new sport. The family first asks what the existing dental policy covers and sets money aside for the uncovered share. It then examines accident and liability cover separately to identify overlap without losing useful protection. See [supplementary dental insurance](page:supplementary-dental) for benefit limits and admission. For treatment already expected, obtain written confirmation before relying on a new policy.

## Check sport, foreign travel and damage to others
For a club activity, ask what the club’s arrangements cover, who is insured and when the cover starts. Ask the insurer responsible for the child about treatment after an accident, transport and rescue. For a school trip abroad, record the country, length of the stay, activities and emergency number. Review [travel assistance](page:travel) for expenses that may fall outside ordinary treatment cover.

If your child damages someone else’s equipment, the question differs from who pays for the child’s own treatment. Check who qualifies under the [private liability policy](page:liability), including when the child spends time in two households. Ask how the insurer treats borrowed items and organised activities. The contract describes insured people, exclusions and the excess. Before relying on cover for borrowed equipment, ask whether the actual use and damage would come within the terms.

## Give the savings goal an amount and a date
For studies, training or a first home, decide how much needs to be accessible and when. Setting aside CHF 100 a month for ten years adds up to CHF 12,000 before interest, fees or changes in value. At CHF 50 a month, contributions total CHF 6,000. These are contribution totals, with no return assumed. Ask what would happen if you paused payments or needed part of the savings early. If income varies, estimate how long the goal would take on a lower monthly contribution.

Compare who owns the account or policy, who can give instructions and how the funds pass to the child. A savings account, an investment and a policy combining protection and savings work differently. For investments, check possible fluctuations and your time horizon. For a policy, ask which part pays for protection, what fees apply and how exiting would affect the amount available. The [Federal Social Insurance Office explains eligibility for pillar 3a](https://www.bsv.admin.ch/fr/le-troisieme-pilier) in French. Saving for a child does not automatically qualify as a pillar 3a arrangement.

## Prepare a focused consultation
Tell COLOS the child’s age range, the policies you want to review and the first decision you need to make. For a new policy, ask for its exclusions and start date, and keep useful existing cover until you receive written confirmation. [FINMA provides guidance on switching supplementary policies](https://www.finma.ch/en/finma-public/article-series%2C-c-%2C-finma-at-work/artikelserie/krankenzusatzversicherung_ii/). Leave minors’ names, diagnoses and records out of the initial enquiry.

## Identify overlaps within the household
Compare the child’s cover with the household’s policies benefit by benefit. If two contracts appear to address the same cost, ask who receives the invoice and how the insurer treats the other policy. Two limits do not necessarily produce two reimbursements. Check what happens when the child moves, starts training or the household changes. Retain the latest written confirmation so the next review starts from the current terms.

Prepare a simple annual comparison for each offer that separates the premium, the share of an expected expense the family would pay and the amount set aside for savings. If the offer bundles benefits, ask for an illustration without the extra module you are considering.
`),
  form: {
    id: 'colos-junior-advice',
    product: 'junior',
    heading: "Request an insurance review for my child",
    intro: [],
    title: "Request an insurance review for my child",
    description: "Include an age range and the cover you want to discuss. Leave out minors’ names and medical records.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Do I need to share my child’s name?
An age range and your questions are enough for an initial conversation. Share any necessary details only through the appropriate channel.

### Is COLOS Junior a single policy?
It is a review of your needs and existing cover. Benefits, admission and prices depend on the actual offers considered.

### Are braces covered automatically?
Have the treatment, eligible providers, limits and conditions checked under the dental policy.

### Can we review insurance alone?
Yes. The discussion can focus on one question. Saving for the child can be a separate decision.

### Can all savings for children go into pillar 3a?
Pillar 3a has rules on work and income. Check eligibility and when the money would be accessible before deciding.
`),
  },
  closing: section("## Request an insurance review for my child\nInclude an age range and the cover you want to discuss. Leave out minors’ names and medical records."),
  more: {
    h2: "Related guidance",
    links: [["Family health insurance", 'page:health-family']],
  },
}

export default body
