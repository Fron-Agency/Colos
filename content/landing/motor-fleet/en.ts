import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Motor fleet insurance for Swiss businesses",
  intro: md("Prepare cover for company vehicles based on vehicle types, business use and replacement needs."),
  sections: sections(`
## Build a fleet inventory
List cars, vans, trucks and trailers with their actual use. Flag leased vehicles, journeys abroad and permitted personal use. Compare liability, own-damage cover and assistance by vehicle group.

## Plan for changes and claims
Ask how to add and remove vehicles, when changes take effect and who can report them. For a van that is essential to operations, check replacement times and vehicle class. Ask for written details of deductibles and cover for a collision between two vehicles in your fleet.

[AXA fleet policy wording](https://www.axa.ch/servlets/external/docstoredocument?accesscode=ajnxj)

## Insure each vehicle for the work it actually does
A company car used for client meetings, a fitted electrician’s van and a heavy goods vehicle making deliveries have different needs. Group vehicles with similar duties and downtime costs before comparing fleet terms. Record the registered keeper, financing, value, fixed equipment, trailers, mileage and countries of operation. Distinguish vehicles staff take home from those shared between teams at a depot. Declare permitted private use and occasional arrangements such as lending a van to another company in your group. It is easier to identify a gap while preparing the list than after a claim. Review the inventory when you change routes, take on different types of work or replace a vehicle with a model that carries different equipment.

## Maintain third-party liability and choose the other cover
Under article 63 of the Swiss Road Traffic Act, motor vehicles generally need third-party liability insurance before they are used on public roads. Fleet administration can be shared, while insurance and registration still need to be checked for each vehicle concerned. Third-party motor insurance addresses liability to others. Cover for damage to your own vehicles depends on the terms you buy. Compare the events included in partial casco and those that require collision cover. Ask how the insurer treats fixed accessories and whether their value needs to be declared. For leased vehicles, check the lessor’s requirements for cover and deductibles before selecting an offer. Check who is recorded as the keeper when another party owns the vehicle.

[Swiss Confederation — Road Traffic Act, article 63, in French](https://www.fedlex.admin.ch/eli/cc/1959/679_705_685/fr)

| Situation | Question to ask when comparing offers |
| Accident and damage to a third party | Which vehicles and uses have been declared, and what deductible applies if the contract provides for one? |
| Collision damaging your own vehicle | Which cover responds, what deductible do you retain and how will the vehicle be valued? |
| Tools stolen from a van | Which policy covers the tools, subject to what conditions and up to what limit? |
| Towing and replacement | What period, territory and vehicle category are covered? |
| Two vehicles in the same fleet involved | Which policy or section handles damage to each vehicle, and how are the deductibles applied? |

## Follow the operational effects of a claim
A fitted service van is off the road for ten days after a collision. In this example, the fleet manager checks vehicle damage, towing and the need for a replacement that can carry tools. Even when a policy offers a replacement, a passenger car may be unsuitable. Confirm payload, space, rental conditions, time to obtain a vehicle and maximum covered days. Compare the availability of a spare van with the cost of hiring the type your team needs if the allowance runs out. Where repairs involve fitted equipment, ask whether the workshop can restore it and what evidence the insurer needs to make a decision. For a firm that attends booked customer sites, the practical cost of a wait may include rescheduling or sending another team from a different depot.

In another scenario, a stolen van is recovered but its tools are missing. Vehicle repairs and carried property can fall under different policies. Separate permanent fittings, portable tools and customers’ goods. Check the parking, locking and reporting conditions of each policy, including overnight stops. [Business property and interruption insurance](page:business-property) and cargo insurance serve different needs from motor casco. Check separately what downtime would cost and how you would maintain deliveries if several vehicles were unavailable at once.

## Compare quotes on consistent vehicle data
Give each provider the same categories, values, uses and claims period. If an offer quotes an average premium, request a breakdown by vehicle group. Two offers with the same average can carry different deductibles or benefits. For a delivery fleet, compare exposure to frequent low-cost collisions and the cost of a suitable replacement vehicle. For older vehicles, ask how the insurer values a total loss. For newly financed vehicles, check the lessor’s requirements and what happens if an insurance payment leaves a balance due. Fleet terms can simplify administration. Whether the premium and protections suit you depends on the vehicle mix and claims record.

## Add, remove or replace a vehicle
Agree a written procedure between the vehicle supplier, insurer, fleet manager and vehicle registration authority. For a vehicle joining the fleet, check the certificate, cover start, registration requirements, drivers and handover of keys. On sale or return under a lease, ask who reports the removal, what happens to the plates and when the invoice is adjusted. If you use a rental or courtesy vehicle between deliveries, confirm what cover applies and who bears its deductible. Assign someone to confirm that the new vehicle is recorded in your inventory and brief the driver on how to report a claim. Check that the current vehicle lists used by payroll, fleet operations and the broker remain in sync where staff can use a company vehicle privately.

## Prepare for journeys abroad and internal reporting
Before driving outside Switzerland, confirm the policy territory, required documents, available assistance and the conditions for trailers. Check any rental or leasing restrictions as well. Give drivers the contact details for breakdowns and accidents. Ask what the insurer needs when a vehicle must be towed or repaired outside its usual network. At the depot, set out who collects the accident report, parties’ contact details, relevant photographs and dates. If an employee is injured, the [employer’s accident insurance](page:occupational-accident) has a separate reporting procedure. For a claim arising from work outside road use, also review [business liability insurance](page:business-liability).

## Compare deductibles against the same claims
Suppose two offers have van collision deductibles of CHF 500 and CHF 1,000. For three separate covered claims that each exceed the deductible, the difference could total CHF 1,500 before premium and benefit differences. Revisit the example if a lease requires another deductible or the policy treats several losses as one event. Ask whether the retained cost is different for glass damage, an incident in the depot or a loan vehicle. This is an illustration for comparing the company’s exposure. Actual premiums and claim decisions depend on the offer and the event.

## Prepare for an initial consultation
List vehicle numbers by category, business activity, countries, financing arrangements and replacement needs. Note renewals and changes already scheduled. Share an aggregate claims history and briefly describe what happens when one of the key vehicles is off the road. Detailed documents can be transferred through a suitable channel if needed. For the initial form, vehicle categories and quantities are enough to describe the fleet. Keep driving licences and staff personal information out of that first enquiry.

## Test the settlement value before replacing a financed van
Suppose a financed van is declared beyond repair. The lessor’s settlement statement shows an outstanding balance of CHF 28,000 and the valuation assumption in the insurance comparison is CHF 24,000 before any deductible. That difference of CHF 4,000 is a cost the business may still need to budget for even though the vehicle has casco. Ask how the offer determines value, who receives the payment and how the lessor handles closure fees. Check how the valuation treats work fittings and whether the offer provides separate cover for any gap. Repeat the exercise using the projected balance at renewal and after another year. If the two figures diverge at one point, explain to the person who authorises vehicle purchases why that timing matters. The amounts illustrate the comparison only and do not represent an offer or guaranteed payment.
`),
  form: {
    id: 'motor-fleet-advice',
    product: 'fleet',
    heading: "Request fleet insurance advice",
    intro: [],
    title: "Request fleet insurance advice",
    description: "Include vehicle counts and types, business use and any leasing. Leave out driving licences and driver details.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Is vehicle count enough to get a quote?
Vehicle types, business activity, use and claims history also matter. Each insurer sets its own criteria.

### Can I combine different vehicle categories?
It depends on the fleet terms. Provide the vehicle mix and request a vehicle or category schedule with applicable cover, exclusions and deductibles.

### Does fleet liability cover leased vehicles?
Check liability for each vehicle and review the lessor’s separate requirements for casco, deductibles and the steps to take after a total loss.

### Are tools and goods included in casco?
Check the relevant policies for those items. Describe fixed equipment, portable tools and customers’ goods separately.

### Can I use a new vehicle before receiving confirmation?
Coordinate the insurance certificate, registration and cover start before using it on public roads.

### Which drivers can I authorise?
Check any relevant age, experience, licence and usage criteria in the contract. Also check private use and whether temporary staff qualify.

### What should I ask about a replacement vehicle?
Specify payload, dimensions and fittings. Check the time limit, service territory, restrictions and any costs you will have to pay.
`),
  },
  closing: section("## Request fleet insurance advice\nInclude vehicle counts and types, business use and any leasing. Leave out driving licences and driver details."),
  more: {
    h2: "Car insurance",
    links: [["Car insurance", 'page:car']],
  },
}

export default body
