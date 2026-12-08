import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Editorial translation (en-CH) of DE-02 « autoversicherung vergleich ».
const body: LandingBody = {
  h1: 'Compare car insurance: which cover suits your car?',
  intro: md(`
Bought a new car? Has your insurance premium gone up? Or do you want to know whether you are paying too much for your current car insurance?
When you **compare car insurance in Switzerland**, it pays to look beyond the price. What matters is which damage is covered, how high your deductible is and which benefits you actually need.
COLOS SA helps you review your current situation and discuss suitable insurance options.
> Have my car insurance reviewed
~ You send us your enquiry. An adviser contacts you to discuss the next steps. No automatic price comparison is made.
`),
  sections: sections(`
## Prepare a car insurance comparison
For a new car, note the model, first registration and how it is financed. To compare an existing policy, record its premium, cover and renewal date. Our [guide to switching car insurance](page:switch-car) explains the separate cancellation process.
> Start my insurance enquiry

## Liability, partial casco or comprehensive casco: what is the difference?
The right cover depends among other things on the age, value and use of your car.
### Motor third-party liability insurance
In Switzerland, motor vehicle liability insurance is compulsory to register a car.
Within the policy conditions, it covers personal injury and property damage that you cause to third parties with your vehicle.
Damage to your own car in an accident you caused is generally not covered.
### Partial casco insurance
Partial casco supplements liability insurance and protects your own vehicle against certain external events.
Depending on the contract, these may include:
- Theft and break-ins
- Hail, storms and other natural hazards
- Glass breakage
- Damage caused by martens or other animals
- Fire
Which events are insured and which exclusions apply differs between offers.
### Comprehensive casco insurance
Comprehensive casco usually includes partial casco plus collision cover.
This means damage to your own vehicle can also be insured if you cause an accident yourself.
For a new, high-value or leased car, this cover can be particularly relevant.
Whether it is worthwhile financially depends on the vehicle's value, the premium and your personal risk.
> Discuss suitable cover

## Compare the same private car on identical assumptions
| Cover | Example and what to check |
| Motor liability | Collision with another vehicle: check covered third-party losses and driver terms. |
| Partial casco | Hail or theft: check the listed events, deductible and glass benefit. |
| Collision cover | A manoeuvre damages your car: check whether the damage qualifies as a collision and which deductible applies. |
| Options | Parking damage, roadside assistance or a replacement car: check terms, duration and limits. |

Article 63 of the Swiss Road Traffic Act requires motor liability insurance before a vehicle is used on public roads. Request proof of insurance for registration and confirm the start date and documents with the cantonal vehicle licensing office. Casco is a separate decision unless a contract, such as a lease, requires it. [Fedlex – Road Traffic Act, Article 63, in French](https://www.fedlex.admin.ch/eli/cc/1959/679_705_685/fr).
Compare two hypothetical policies with identical benefits: a CHF 900 annual premium with a CHF 1,000 collision deductible versus a CHF 1,050 premium and a CHF 500 deductible. In a claim-free year the first costs CHF 150 less. After one covered collision costing more than both deductibles, the annual premium and deductible together would be CHF 1,900 and CHF 1,550 respectively. These figures are illustrations rather than quoted prices.
For an electric car, check the onboard battery, charging cable and assistance if the vehicle cannot continue. For a total loss, compare market value with any supplementary valuation. With a lease, check the contract and who receives the payment. Provide estimated mileage, regular drivers and business use. A [business fleet](page:motor-fleet) or [motorcycle](page:motorcycle) has different coverage considerations.

## Comparing car insurance: what to look for on price
Two offers with different annual premiums cannot be meaningfully compared without also checking the benefits.
### 1. The annual premium
The premium depends among other things on the vehicle model, place of residence, vehicle value, driving profile, experience and claims history.
A general average price therefore says little about the premium you will personally be offered.
### 2. The deductible
A higher deductible can reduce your premium.
In the event of a claim, however, you pay a larger amount yourself. So consider what financial risk you are willing to take.
### 3. The actual scope of cover
Do not just compare terms like "comprehensive", but the specific benefits and exclusions.
The conditions for parking damage, glass breakage, vandalism or gross negligence can differ.
### 4. Compensation for a total loss
In the event of a total loss, how the vehicle's value is determined is decisive.
Check whether the contract provides, for example, compensation at current value or an additional compensation rule.
### 5. Contract term and cancellation
Contract terms, automatic renewals and notice periods are also part of a complete comparison.
A lower premium is not automatically the better decision if important benefits are missing.
**Already received an insurance quote?**
Send an enquiry and tell us which aspects you would like to compare.
> Have my quote reviewed

## When is it worth switching car insurance?
Switching can be particularly worthwhile when your vehicle, your circumstances or your existing contract has changed.
### After a premium increase
If your premium rises, it is worth looking at the new contract conditions.
Under certain conditions, a premium adjustment gives you an extraordinary right to cancel. The insurer's notice and the applicable contract conditions are decisive.
### When you buy a different vehicle
A change of vehicle is a good moment to reassess the cover you need.
Insurance that made sense for your old car does not automatically suit the new one.
### When your vehicle has got older
As the vehicle's value falls, it can make sense to reconsider the ratio between the comprehensive casco premium and the possible compensation.
Consider whether you could finance major damage yourself.
### When your needs have changed
Different use, additional drivers or a new parking situation can affect your insurance needs.
! Important: do not cancel an existing policy before you have clarified the notice periods and the follow-on cover you need.
> Review a switch

## Which add-on covers make sense for your car?
Not every add-on is necessary for every driver.
When comparing, it is worth taking a closer look at the following options.
### Parking damage cover
Useful if your car is regularly parked where unknown third parties could cause damage. Check the exact conditions and any limits.
### Breakdown assistance
Can provide help in the event of a breakdown or vehicle failure. Check first whether you are already covered through a membership or another contract.
### Bonus protection
Can, under certain conditions, prevent an insured claim from affecting your bonus level. Conditions vary by insurer.
### Gross negligence cover
Can, under certain contractual conditions, reduce the risk of reduced benefits due to grossly negligent behaviour. Exceptions remain possible.
### Traffic legal protection
Can help with certain legal disputes relating to road traffic. You will also find information on our [legal protection insurance](page:legal-protection) page.
What matters is not having the largest number of add-ons, but the ones that make sense for your situation.

## Requesting car insurance: how it works at COLOS
You do not need to understand all the policy conditions or choose a provider first.
### Describe your request
Tell us whether you want to insure a new car, review an existing contract or discuss possible alternatives.
### COLOS contacts you
An adviser can clarify with you which information is needed for the review.
Vehicle details, an existing policy or specific policy conditions may become relevant.
### Discuss the next steps
You can ask questions about cover, deductibles and available insurance solutions.
An enquiry through this page is not yet an insurance contract.
> Request car insurance now
`),
  form: {
    id: 'car-insurance-request',
    heading: 'Your car insurance enquiry',
    intro: [
      'Would you like to know which cover is suitable for your vehicle?',
      'Briefly describe your situation. We will forward your enquiry to the COLOS team.',
    ],
    title: 'Have your car insurance reviewed',
    description: 'Enter your contact details and tell us what you need help with.',
    topicLabel: 'Your request',
    topics: ['Insure a new car', 'Compare my current insurance', 'Switch insurer', 'Other question'],
    postcode: true,
    submit: 'Send my car insurance enquiry',
    disclaimer: [
      'By submitting, you send a contact request to COLOS SA. You do not take out any insurance and do not automatically receive a binding quote.',
      'You can optionally mention the make and model of your vehicle in your message.',
    ],
  },
  faq: {
    h2: 'Frequently asked questions about car insurance in Switzerland',
    items: faq(`
### How much does car insurance cost in Switzerland?
The annual premium depends in particular on the vehicle, driver profile, place of residence, chosen cover and deductible.
A meaningful offer has to take these factors into account. A flat price is therefore not suitable as a personal quote.
### Which car insurance is the cheapest?
That depends on your vehicle and the benefits you want.
The lowest premium does not necessarily mean the cheapest protection when you make a claim. Also compare deductibles, compensation and exclusions.
### Is comprehensive casco compulsory for a leased car?
The law does not generally require comprehensive casco.
However, many leasing contracts require comprehensive cover. Check the conditions of your leasing contract before choosing insurance.
### Is comprehensive casco worth it for a five-year-old car?
This cannot be decided on the basis of the vehicle's age alone.
What matters is the current vehicle value, the cost of comprehensive casco and your ability to pay for repairs or a total loss yourself.
An individual comparison therefore makes more sense than a fixed age rule.
### Which is better: partial or comprehensive casco?
Partial casco covers certain damage to your own vehicle, for example from theft or natural hazards, depending on the contract.
Comprehensive casco usually adds collision damage you cause yourself.
Which option makes more sense depends on the vehicle and your risk.
### Does partial casco cover parking damage?
Not all parking damage is automatically covered by partial casco.
For damage caused by unknown vehicles, additional parking damage cover may be relevant. The exact cover must be checked in the policy.
### Can I switch car insurance at any time?
No, not without further ado.
A switch is possible, for example, when the contract expires normally or, under certain conditions, when you change vehicles, after a premium change or after an insured claim.
The respective contract conditions and notice periods apply.
### How can I make my car insurance cheaper?
Possible approaches include an adjusted deductible, reviewing your casco cover and removing add-ons you do not need.
Do not just reduce the premium; also consider the risks that remain with you.
### Can I take out car insurance without comprehensive casco?
Yes. For a regularly registered vehicle, it is in principle motor vehicle liability insurance that is required by law.
Whether casco insurance is also necessary or useful depends among other things on your vehicle and any contractual obligations.
### What information do I need for a car insurance quote?
A specific quote usually requires details about the vehicle, the keeper, its use and the cover you want.
For your first enquiry to COLOS, you do not need to gather all this information. Simply describe your request in the form.
### Can I have my existing car insurance reviewed?
You can contact COLOS to discuss your current cover and possible alternatives.
If you already have a policy or quote, mention it in your enquiry. The team can then tell you which documents are relevant.
### Does an enquiry to COLOS cost anything?
The form lets you make initial contact. Whether further services incur costs, or how brokerage is remunerated, should be clarified transparently before you give any mandate.
Submitting the enquiry itself is not an insurance contract.
`),
  },
  closing: section(`
## Review your car insurance before you decide
Would you like to compare your premium, choose different cover or insure a new vehicle?
Start with a short enquiry.
COLOS SA helps you clarify the next steps for your personal insurance situation.
> Have my car insurance compared
~ Your enquiry is the first step – no automatic quote and no insurance contract.
`),
  more: {
    h2: 'More information',
    links: [
      ['Switching car insurance', 'page:switch-car'],
      ['All COLOS insurance services', 'page:services'],
      ['Contact', 'page:contact'],
    ],
  },
}

export default body
