import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: 'Life and death benefit insurance in Switzerland',
  intro: md(`
What would happen financially if your income suddenly stopped or your family had to manage without you?
Life insurance can help cover financial risks. But not every policy serves the same purpose. Some protect your loved ones in the event of death; others combine risk protection with long-term saving.
If you want to **compare life insurance in Switzerland**, you should therefore look beyond the monthly premium.
COLOS SA helps you assess your needs and discuss possible insurance solutions.
> Have my life insurance reviewed
~ Send a no-obligation contact request. A COLOS adviser can then clarify the next steps with you.
`),
  sections: sections(`
## What kind of life insurance are you looking for?
Not everyone needs the same protection. What matters is which financial commitments you have and whom you want to protect.
### I want to protect my family
If your partner or children depend on your income, term life insurance can be relevant.
You agree on a sum insured, which is paid to the beneficiaries under the contract in the event of an insured death.
### I want to protect my mortgage
Homeowners often have long-term financial commitments.
Term life insurance can help ensure your loved ones receive funds for the mortgage or other commitments in the event of death.
### I want to review my existing life insurance
Perhaps you took out a policy a few years ago.
Since then, your income, family, financial commitments or retirement goals may have changed.
A review can help you better understand your current cover and the contract conditions.
### I want to compare life insurance and retirement provision
Are you interested in an insurance solution within pillar 3a or 3b?
Then it is particularly important to look separately at risk protection, the savings component, costs and long-term commitments.
> Discuss my retirement situation

## Term life insurance or life insurance with savings?
When comparing life insurance, you will come across different types of product.
| Type of insurance | Main purpose | Points to watch |
| Term life insurance | Financial protection in the event of an insured death | Sum insured, term, premium |
| Endowment (mixed) life insurance | Risk protection combined with building capital | Costs, guarantees, surrender value |
| Unit-linked life insurance | Risk protection with investment-linked capital growth | Investment risks, fees, possible losses |
| Decreasing term cover | Cover a financial need that reduces over time | Amount still insured at each scheduled date |
### Term life insurance
With pure term life cover, you pay for the agreed protection.
If you are alive when the contract ends, pure term cover normally pays out no savings.
This option can be interesting if your main aim is to protect your family or other financially dependent people.
### Endowment life insurance
Endowment life insurance combines an insurance benefit with a savings component.
Such products can involve long-term commitments. It is therefore important to check acquisition costs, ongoing fees, guarantees and the consequences of early cancellation carefully.
### Unit-linked life insurance
With unit-linked solutions, the performance of the investment component depends on the chosen investments and the contract conditions.
The actual benefit may differ from illustrations. Depending on the product, a loss of capital is possible.
! Important: not every combination of insurance and saving is automatically advantageous. It is also worth considering separate solutions for risk protection and retirement provision.
> Clarify the differences personally

## How much does life insurance cost in Switzerland?
A flat premium cannot be reliably determined without personal details.
The cost depends in particular on the following factors:
### Age at the start of cover
Your entry age affects the risk assessment and can influence the premium.
### Desired sum insured
All else being equal, a higher death benefit generally leads to a higher premium.
### Term
It makes a difference whether the cover is to last ten, twenty or thirty years.
### Health and personal risk factors
Insurers may ask for health information during the application. Depending on the risk assessment, loadings, exclusions or a refusal are possible.
### Type of insurance
Pure term cover has a different cost structure from a policy with a savings or investment component.
### What should you compare between two quotes?
Pay particular attention to:
- The sum insured on death
- The total premiums over the term
- A constant or decreasing sum insured
- Insured risks and exclusions
- Conditions for premium waiver, if agreed
- Options to adjust or cancel
- Costs and surrender values for policies with savings
A lower monthly premium alone does not tell you whether a policy suits your needs better.
> Request a life insurance quote

## How high should your sum insured be?
The right death benefit depends on the financial consequences a death would have for your loved ones.
Start by asking yourself three questions:
### What ongoing commitments are there?
Consider, for example, a mortgage, other loans and regular household costs.
### Who depends on my income?
A family with young children may need different protection from a person with no financially dependent relatives.
### What benefits already exist?
The Swiss old-age and survivors' insurance (AHV/AVS), occupational pension provision and existing private insurance may already provide certain benefits.
Additional life insurance should therefore not be considered in isolation.
There is no sum insured that is right for every household.
If you are unsure which protection suits your situation, you can send your questions to COLOS using the form.

### An illustrative death benefit calculation
If the remaining need is CHF 30,000 a year for five years plus CHF 20,000 in one-off expenses, the gross need is CHF 170,000. Subtracting CHF 50,000 of genuinely available resources leaves CHF 120,000. This is an example, never a recommended amount. Ask the pension fund to confirm existing entitlements for each dependant. [FSIO – Occupational pension survivor benefits (French)](https://www.bsv.admin.ch/fr/prevoyance-survivants-prevoyance-professionnelle)

## Check the beneficiary clause and the policy framework
Ask who receives the benefit, in what order and in what proportions. Confirm what happens if a beneficiary dies first or if the policy is pledged, and review the clause after family changes. The designation must comply with the framework that governs the policy. [Pillar 3a](page:pillar-3a) has specific rules, including for beneficiaries. [Free provision under pillar 3b](page:pillar-3b) also includes arrangements outside insurance. For income lost while you are alive, review [loss-of-earning-capacity cover](page:income-protection). To coordinate pensions and spending after employment, see [retirement planning](page:retirement-planning).

For policies with a savings component, request surrender values at the dates that matter to you. Separate written guarantees from projections. [FINMA – Individual life insurance](https://www.finma.ch/en/supervision/insurers/sector-specific-tools/individual-life-insurance/)


## Existing life insurance: keep, adjust or switch?
Not every existing policy needs to be replaced.
With savings-based insurance in particular, early cancellation can cause financial disadvantages.
Before you decide, look at four points:
- **Current benefits:** which risks are insured and what sum insured is provided?
- **Remaining term:** how long are you still committed?
- **Surrender value:** how much would you actually receive if you terminated early?
- **New insurability:** which conditions apply to taking out a new policy?
Switching can involve new health checks and different premium conditions.
So do not cancel an existing policy just because of an attractive new quote.
If you want to understand your current life insurance or discuss possible alternatives, you can send an enquiry.
> Review my existing life insurance
`),
  form: {
    id: 'life-insurance-request',
    heading: 'Life insurance enquiry to COLOS',
    intro: [
      'You do not need to have chosen an insurance company yet.',
      'First, tell us what you want to achieve.',
    ],
    title: 'Request life insurance',
    description: 'Briefly describe your request. COLOS can then contact you and discuss the next steps with you.',
    topicLabel: 'My request',
    topics: [
      'Protect my family financially',
      'Protect my mortgage',
      'Review my existing life insurance',
      'Discuss pillar 3a / 3b',
      'Request a life insurance quote',
      'Other question',
    ],
    postcode: true,
    submit: 'Send my life insurance enquiry',
    disclaimer: [
      'By submitting, you make a contact request. You do not take out an insurance contract.',
      'Please do not enter medical diagnoses or detailed health data in this first form.',
    ],
  },
  faq: {
    h2: 'Frequently asked questions about life insurance',
    items: faq(`
### Which is the best life insurance in Switzerland?
There is no single best life insurance.
What matters is your need for protection, the desired sum insured, the contract term, the premium and the policy conditions.
For life insurance with savings, costs and investment risks must also be taken into account.
### How much does term life insurance cost per month?
The premium depends on age, term, death benefit, health assessment and other personal factors.
Without this information, a specific monthly amount would mean little.
### Do I need life insurance if I don't have children?
Not necessarily.
If nobody depends on you financially and you have no particular commitments, the need for death cover may be lower.
An individual review of your existing protection makes sense.
### Is life insurance useful for a mortgage?
Death cover can help reduce financial risks for your loved ones when there is a mortgage.
Whether this protection is necessary and at what level depends among other things on income, assets and existing pension benefits.
### What is the difference between term life insurance and life insurance?
Term life insurance is a form of life insurance focused on a benefit in the event of an insured death.
Other life insurance can also contain savings or investment components.
### Can I cancel my life insurance at any time?
Whether and with what consequences a contract can be terminated depends on the type of product and the policy conditions.
For savings-based life insurance, the surrender value can be considerably lower than the premiums paid, especially in the early years of the contract.
### Can I take out life insurance without a health assessment?
That depends on the insurance product and the insurer's acceptance rules.
For term life insurance, health information is often part of the application.
Always provide complete and accurate information.
### Can I increase my sum insured later?
Some contracts provide options to adjust, for example after certain family changes.
Whether an increase is possible and whether a new risk assessment is needed depends on the specific contract.
### What happens if I can no longer pay the premiums?
The consequences differ depending on the type of insurance.
For certain contracts, an adjustment, a premium-free policy or other contractual options may be available.
Early termination can cause financial disadvantages.
### Is life insurance in pillar 3a always better for tax?
No.
The tax advantages of pillar 3a depend on the legal conditions and your personal situation.
Whether an insurance product is better than other retirement solutions cannot be decided on tax savings alone.
### Can I have an existing life insurance policy compared?
You can contact COLOS to discuss questions about your policy and possible alternatives.
Mention in the form that you already have life insurance so that your enquiry can be classified accordingly.
### Will I receive a quote immediately after submitting the form?
No. The form first sends your enquiry.
A specific life insurance quote may require further information and an individual risk assessment.
`),
  },
  closing: section(`
## Want to protect your family or review your life insurance?
Life insurance is a long-term financial decision.
Before you take out or change a contract, you should know which benefits you need, what costs arise and which commitments you are making.
Start with a short enquiry to COLOS SA.
> Request life insurance now
~ A personal enquiry instead of an automatic quote. The form does not create an insurance contract.
`),
  more: {
    h2: 'More information',
    links: [
      ['All COLOS insurance services', 'page:services'],
      ['Contact COLOS', 'page:contact'],
      ['Legal notice', 'page:legal'],
    ],
  },
}

export default body
