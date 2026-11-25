import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (en-CH) of FR-04 « devis assurance auto ». Not published until reviewed.
// Quote-request intent; the general page stays /en/car-insurance.
const body: LandingBody = {
  h1: 'Car insurance quote in Switzerland: which cover should you choose?',
  intro: md(`
Have you just bought a car? Has your insurance premium gone up? Or do you want to check whether your current car insurance still meets your needs?
Before requesting a car insurance quote, it is important to know what you want to protect. In Switzerland, cover, deductibles and policy conditions can vary from one contract to another. A lower premium therefore doesn’t necessarily mean you have better cover.
COLOS SA lets you send your request so that your situation can be reviewed and suitable insurance options discussed.
Whether you are looking for motor liability insurance, partial comprehensive or fully comprehensive cover, start by telling us what you need.
> Request my car insurance quote
~ Your request is sent to COLOS. It does not automatically generate a price and is not a policy application.
`),
  sections: sections(`
## In what situation are you looking for car insurance?
### I have just bought a new car
You want to insure a new or used vehicle before putting it on the road.
The cover to consider depends in particular on the value of the car, how it is financed and how you plan to use it.
Motor liability insurance is required to register the vehicle in Switzerland. Comprehensive cover can then be reviewed depending on your situation.
> Request a quote for my new car
### I find my current premium too high
You have received your new bill and want to know whether your insurance is still right for you.
It can be useful to compare cover, deductibles, additional benefits and cancellation conditions.
A lower premium should always be assessed together with the level of protection it provides.
### I want to switch car insurance
You already have a policy but are considering another insurer or different cover.
Before deciding, check your contract term, notice periods and any special cancellation rights.
Don’t cancel your current cover until you have made sure your compulsory insurance continues without a gap. See also our page on [switching car insurance](page:switch-car).
### I don’t know which comprehensive cover to choose
You are hesitating between partial and fully comprehensive cover.
The current value of the vehicle, the risk of a collision, your budget and your ability to pay for a major repair yourself are all factors to consider.
### I want an existing quote reviewed
You have received a car insurance quote and want to understand its cover better.
You can contact COLOS to ask what information would be needed to review the offer.
> Have my situation reviewed
`),
  form: {
    id: 'car-insurance-quote',
    heading: 'Request your car insurance quote',
    intro: [],
    title: 'Your car insurance request',
    description:
      'Give us some information about your vehicle and the cover you are looking for. The COLOS team can contact you to clarify your request.',
    topicLabel: 'Type of request',
    topics: [
      'Insure a new car',
      'Compare my current insurance',
      'Switch car insurance',
      'Review an existing quote',
      'Other question',
    ],
    postcode: true,
    submit: 'Send my car insurance request',
    disclaimer: [
      'In your message, you can mention the vehicle make and model and the cover you are looking for (liability, partial comprehensive, fully comprehensive or not sure yet).',
      'Submitting the form is a contact request. It does not automatically produce a personalised quote, guarantee a premium or conclude a contract.',
      'Please avoid sending sensitive personal documents at this first contact.',
    ],
  },
  after: sections(`
## Liability, partial or fully comprehensive: what are the differences?
Not all car insurance covers the same damage. Before requesting a quote, it helps to distinguish the main types of cover available in Switzerland.
| Cover | Main purpose |
| Motor liability | Covers certain damage caused to third parties with your vehicle; compulsory for registration |
| Partial comprehensive | Protects the vehicle against certain insured external events; cover and exclusions vary |
| Fully comprehensive | Adds protection in particular against certain collisions of the insured vehicle; to be assessed based on the vehicle’s value and the contract |
### Motor liability insurance
Within the applicable legal and contractual limits, motor liability insurance covers personal injury and property damage caused to third parties through the use of your vehicle.
It is the compulsory cover for registering a motor vehicle in Switzerland.
However, it generally does not pay for damage to your own car in an accident for which you are responsible.
### Partial comprehensive cover
Partial comprehensive cover protects your vehicle against certain damage that does not result from a collision caused by your driving.
Depending on the policy conditions, it can include events such as:
- Theft of the vehicle
- Certain damage from hail or other natural events
- Glass breakage
- Fire
- Certain damage caused by animals
- Other events specifically listed in the policy
Not all partial comprehensive policies include the same benefits. Compensation limits, deductibles and exclusions should be checked.
### Fully comprehensive cover
Fully comprehensive cover usually includes the partial comprehensive benefits plus additional protection for certain collision damage to your own vehicle.
It can be particularly relevant for a new, recent, high-value or leased car.
However, it is not necessary in every situation. The decision depends in particular on the vehicle, the cost of the insurance and the financial risk you are willing to bear.
> Discuss the right cover for my car

## How much does car insurance cost in Switzerland?
There is no single annual premium that applies to all drivers. The price depends on several factors.
### The vehicle
The make, model, engine, power, age and value of the vehicle can influence the premium.
Two cars at a similar price do not necessarily have the same risk profile.
### The driver
Factors taken into account can include driving experience and claims history, depending on the insurer and product.
### Place of residence
Where you live can influence the risk assessment and therefore the amount offered.
A quote calculated for another postcode does not necessarily match your situation.
### Use of the vehicle
Expected annual mileage, private or business use and certain parking conditions can be relevant.
### The cover chosen
Liability-only cover is not comparable to insurance that includes several comprehensive covers.
Additional benefits can also increase the premium.
### The deductible
A higher deductible can sometimes lower the premium. In return, you bear a larger share of the costs when an insured claim occurs.
The right quote is one that lets you understand the price, the protection and the costs you might have to bear yourself.
> Request a quote for my situation

## What should you compare between two car insurance quotes?
Have you received two offers with different premiums? Before choosing, look at the following points.
### 1. The cover actually included
Check whether each offer includes the same covers: liability, partial comprehensive, fully comprehensive and any additional cover.
Two contracts with a similar name may provide different benefits.
### 2. The deductible
A cheaper offer may have a higher deductible.
Compare the annual premium and your possible share of the costs in the event of a claim.
### 3. Exclusions
Certain situations may be excluded from cover or subject to special conditions.
Exclusions are as important as the list of benefits.
### 4. Compensation for a total loss
Ask how the value of your car is determined in the event of an insured total loss.
The vehicle’s current value and the compensation rules affect the amount that could be paid.
### 5. Additional covers
Breakdown assistance, parking damage, bonus protection or gross negligence protection: check whether they are useful and under what conditions they apply.
Some benefits may already be included in another contract or an existing membership.
### 6. Contract conditions
Check the contract term, renewals, notice periods and options for adjustment.
It is better to understand these conditions before signing.
> Have the differences between two quotes reviewed

## Car insurance for a leased car
If your vehicle is leased, the requirements of your financing contract must be taken into account.
Many lease agreements require fully comprehensive cover. This obligation comes from the lease’s contractual conditions, not from a general legal obligation to take out fully comprehensive cover for every car.
Before requesting a quote, check:
- The cover required by the lease agreement
- The permitted or recommended deductible
- The conditions that apply in the event of a total loss
- Any additional cover required
- The expected duration of cover
You can mention in your request that the vehicle is leased so that this is taken into account when we contact you.
> Request a quote for a leased car

## Can you reduce your car insurance premium?
A high premium sometimes deserves a fresh look, but reducing the price should not mean dropping important protection without understanding the consequences.
### Review your comprehensive cover
A vehicle’s value changes over time. Cover suited to a new car may no longer match the same needs several years later.
### Check additional options
Some covers are useful for one driver but less relevant for another. Look at what is necessary and what may duplicate other contracts.
### Adjust the deductible
A higher deductible can affect the premium. But make sure you could afford that amount if a claim occurs.
### Compare equivalent offers
A meaningful comparison looks at comparable cover. Cheaper insurance with fewer benefits is not automatically a better solution.
### Review your current contract
Switching insurer isn’t always necessary. Certain changes to your cover may be possible to discuss with your current company.
> Have my current premium reviewed

## How does your request with COLOS work?
### Step 1 — Describe your vehicle and your needs
Use the form to tell us whether you are looking for new insurance, want to switch contracts or want a quote reviewed.
A few details are enough for a first contact.
### Step 2 — COLOS reviews your request
The team can contact you to clarify the vehicle details, the cover you want and the information needed for the next steps.
If you already have a policy, you can ask how to send it for review through an appropriate channel.
### Step 3 — Review the options proposed
Depending on your situation and the products available, a conversation can help you better understand the possible options.
Always check the cover, exclusions, deductibles and conditions of the final offer.
### Step 4 — You make your decision
Submitting a form does not commit you to taking out a contract. Any application requires separate steps and documents.
> Start my car insurance request

## Why request a car insurance quote through COLOS?
Requesting a quote is not just about finding the lowest price.
Before deciding, it can help to clarify the risks that concern you and the cover you really need.
COLOS SA receives your request and can discuss with you the insurance options worth considering.
You don’t need to know all the technical terms before the first contact. You can also ask for your current insurance to be reviewed instead of switching straight away.
The range of offers reviewed, any advisory fees and the applicable remuneration should be clarified before any commitment.
> Contact COLOS about my car insurance
`),
  faq: {
    h2: 'Frequently asked questions about car insurance quotes in Switzerland',
    items: faq(`
### How do I get a car insurance quote in Switzerland?
For a personalised offer, you generally need to provide information about the vehicle, its use, the driver and the cover you want.
You can start by sending a request to COLOS. The team can tell you the next steps and the information needed.
### Is requesting a quote free of charge?
The form lets you send a contact request with no automatic policy application.
Any fees for an advisory service or the remuneration arrangements should be clarified before any commitment.
### Will I receive a price immediately?
No. The COLOS form does not automatically calculate a premium.
Any personalised offer requires additional information and depends on the products available and the underwriting conditions.
### Which car insurance is compulsory in Switzerland?
Motor liability insurance is required to register a motor vehicle.
Comprehensive insurance is additional cover, which may however be required by certain contracts, especially leases.
### What is the difference between partial and fully comprehensive cover?
Partial comprehensive covers certain insured events, such as theft or hail, depending on the contract.
Fully comprehensive usually adds cover for certain collisions of the insured vehicle. The exact benefits must be checked in the policy conditions.
### Can I insure a car with liability cover only?
Yes, in principle, if you have no contractual obligation requiring additional cover.
However, this does not automatically cover damage to your own vehicle.
### Is fully comprehensive cover necessary for a used car?
Not necessarily.
It depends on the value of the vehicle, the price of the cover, your financial ability to bear a loss and any contractual obligations.
### Is cheaper car insurance always better?
No. You should also compare deductibles, benefit limits, exclusions and contract conditions.
### Can I switch car insurance at any time?
Not always.
Whether you can cancel depends in particular on your contract, its expiry date and any special cancellation rights. Check the conditions before taking any step.
### Do I need to own a car already to request a quote?
No. You can prepare a request for a vehicle you are thinking of buying.
A final offer may require precise information about the vehicle concerned.
### Can I request a quote for a leased car?
Yes. Simply mention that your vehicle is leased.
The cover required by the lease agreement will need to be taken into account.
### Which documents should I prepare?
Depending on the request, information from the vehicle registration document, your current policy or an existing quote can be useful.
You don’t need to send all these documents with the first form.
### Can I request a quote if I am already insured?
Yes. You can ask to discuss your current cover and the options for adjusting or switching.
### Does submitting the form commit me to switching insurance?
No. Your request does not cancel your current contract and does not take out any new insurance.
### Does COLOS compare all insurance companies in Switzerland?
You should not assume that an intermediary automatically has offers from every company.
The range of products and insurers reviewed can be clarified with COLOS when you make your request.
`),
  },
  closing: section(`
## Your car deserves cover that fits your needs
Have you just bought a vehicle, want to review your current premium or are looking for different car insurance?
Start with a simple request. Tell us about your situation and the cover you are interested in. COLOS SA can contact you to clarify the next steps.
> Request my car insurance quote
~ Contact request with no obligation to sign up. No automatic price and no guaranteed savings.
`),
  more: {
    h2: 'More information',
    links: [
      ['Car insurance', 'page:car'],
      ['Switching car insurance', 'page:switch-car'],
      ['All our insurance', 'page:services'],
      ['Contact us', 'page:contact'],
      ['Privacy policy', 'page:privacy'],
    ],
  },
}

export default body
