import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Motorcycle insurance in Switzerland: liability and casco",
  intro: md("Whether you commute on a scooter or only ride your motorcycle in summer, compare cover around your actual use and equipment. The premium alone tells you little about what happens after a fall, theft or a period off the road."),
  sections: sections(`
## Separate third-party liability from cover for your bike
A motorcycle or scooter that requires registration needs the corresponding liability insurance. Liability addresses damage to third parties. For your own bike, check partial casco for insured events such as theft or hail and collision cover for insured falls or impacts. Compare excesses and how the insurer values the bike after a loss.

## Declare use and check equipment
Tell the insurer whether you commute, ride for leisure or use the bike for work. Declare modifications and check any track-use exclusions. Ask whether fitted accessories, luggage, protective clothing and helmets are covered and which limits apply. Check rider and passenger injury protection separately.

## Plan for winter storage and riding abroad
If you surrender your plates, ask in writing whether theft cover continues in your garage and how cover resumes. For trips abroad, check covered territories, towing and vehicle repatriation. Prepare the model, first registration, accessory value and parking arrangements for your enquiry.

[Motorcycle cover – example terms from an insurer](https://www.axa.ch/en/private-customers/offers/vehicle-travel/motorcycle-insurance.html)

## Insure the motorcycle before taking it onto the road
Article 63 of the Swiss Road Traffic Act requires motor third-party liability insurance before a motor vehicle is used on public roads. For a motorcycle or scooter requiring registration, arrange the certificate for the right vehicle and keeper. If you buy a used motorcycle, agree with the seller how the registration document will be handed over and ask the cantonal road traffic office which steps apply. Confirm the policy start before riding home. If you are unsure how the two-wheeler is classified, ask the office which vehicle category and registration rules apply. Do not assume the same terms apply to a different vehicle.

[Fedlex — Road Traffic Act, Article 63, in French](https://www.fedlex.admin.ch/eli/cc/1959/679_705_685/fr)

## Compare cover against real riding scenarios
| Scenario | Cover or condition to review |
| You damage another person's parked car while manoeuvring | Motorcycle third-party liability and reporting requirements |
| Your motorcycle falls over and the fairing is damaged | Collision casco, deductible and the basis for valuing repairs |
| A scooter is stolen while parked on the street | Theft cover, security requirements, evidence and parking location |
| A helmet, gloves or luggage bag is damaged | Equipment extension, insured events, evidence and cap |
| A breakdown stops the motorcycle during a trip | Assistance territory, towing, and transport home for the rider and vehicle |

A daily city scooter may spend hours parked on the street and need an immediate replacement after a breakdown. A recreational motorcycle may spend the winter in a garage and then travel long distances across several countries in a few days. For the scooter, ask how the policy treats theft from a public parking space, what security it expects and whether alternative transport is available. For the motorcycle, check what help is available after a crash abroad, how far the vehicle can be towed and what it would cost to return it or continue the trip. Give each insurer comparable information about where you park and where you ride.

## Separate the motorcycle, equipment and people
List the value of the motorcycle, permanently fitted items and removable equipment separately. A pannier and mounting bracket can be treated differently from what you put inside it. Ask whether the policy includes a top box, navigation unit or accessories added after purchase. For helmets and protective clothes, check whether an accident involving the bike is required, whether theft is included and whether wear or age reduces the value. Keep useful invoices and photographs. For a vintage or modified motorcycle, ask how it will be valued and which changes you must declare before they are insured.

If someone is injured, consider treatment and other personal benefits separately from the repair of the motorcycle. The rider and passenger may rely on different insurance arrangements. Review your [personal accident insurance](page:personal-accident) and any optional rider or passenger benefits in the motor policy. Check exclusions for training on a circuit, races or riding courses before taking part. If you ride for deliveries or another business use, describe the actual work to the insurer before choosing the policy.

## Plan winter storage and returning to the road
Ask the cantonal office about depositing and retrieving your plates. Have the insurer confirm when motor liability stops or resumes and whether casco remains in place while the bike is parked. Use two examples, theft from a locked garage and water damage at the same address. Check whether the location, garage security or a change of address affects the claim. Before riding again, coordinate your insurance certificate, cantonal formalities and the date cover resumes. Leaving a motorcycle in a garage does not by itself confirm suspension of the policy.

Before riding abroad, give your insurer the destination and transit countries. Confirm the documents to carry, which assistance number to use and whether you need authorisation before arranging towing. Towing to a nearby workshop and transporting the motorcycle or people home may be separate benefits. Check time, distance and cost limits. [Travel insurance](page:travel) may address other expenses or disruptions. Compare the contracts for the specific support you need on the trip.

## Compare the cost using the same repair
Two fictional offers have the same cover but collision deductibles of CHF 300 and CHF 700. For an insured fall with eligible repairs costing CHF 1 800, the payments would be CHF 1 500 and CHF 1 100 respectively if no other limit applies. Compare the difference of CHF 400 with the premium saving and the amount you can pay at short notice. Ask how the policy values a total loss and whether accessories consume the same limit. These figures illustrate the comparison rather than an offer or a guaranteed payout.

For a review, note the model, year, motorcycle and accessory values, riders, mileage, journeys, parking and any current policy. Choose the two risks you most want to compare, such as a fall during a weekend ride and scooter theft. If you also drive a car, review [car insurance](page:car) with its own terms and actual use in mind.

## Collect the records for a claim
For a fall or collision, record the date, place, circumstances and visible damage. Keep the parties' contact details, available photographs and the repair estimate. If the insurer needs an inspection, wait for clearance before changing the vehicle. For theft, confirm the reporting deadlines for the police and insurer and which copies, keys or evidence of security you need to provide. Before non-urgent repair work, check whether you need approval, an approved workshop or a quotation. Confirm what work is authorised and file towing and repair receipts separately so you can identify which benefit each relates to.
`),
  form: {
    id: 'motorcycle-advice',
    heading: "Request motorcycle insurance advice",
    intro: [],
    title: "Request motorcycle insurance advice",
    description: "Tell us the motorcycle model and planned use.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send enquiry",
    disclaimer: ["This enquiry does not create a policy.", "[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does liability cover damage to my motorcycle?
Liability concerns third parties. Check separate cover for theft, collision and other damage to your own bike.

### Is my helmet covered by casco?
It depends on the wording. Ask separately about helmets, protective clothing and removable equipment.

### Can I surrender the plates over winter?
Check your canton’s procedure and ask your insurer to confirm which cover remains while the motorcycle is off the road.

### Is theft from the street insured?
Check whether casco includes theft at that location and what the policy requires for parking, locking and reporting.

### Can I ride on a circuit under this policy?
Check clauses on training, courses and competitions. Ask for confirmation for your particular activity before taking part.

### What if I fit a top box or other accessory?
Ask whether you must declare the accessory, its price or installation and check which limit applies.
`),
  },
  closing: section("## Request motorcycle insurance advice\nTell us the motorcycle model and planned use."),
  more: {
    h2: "Related information",
    links: [["Car insurance", 'page:car']],
  },
}

export default body
