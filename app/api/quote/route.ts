import { leadDetails, escapeHtml, attributionHtml, recordLead } from "../../../lib/lead-receipt";
import { sendLeadConfirmation } from "../../../lib/lead-confirmation";
import { validateOrigin } from "../../../lib/api-sec";
import { defaultIntent } from "../../../lib/health-intents";
import { prisma } from "../../../lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "../../generated/prisma/client";
import {
  ADULT_FRANCHISES,
  CHILD_FRANCHISES,
  MAX_PERSONS,
  PERSON_RELATIONS,
  isChild,
  validBirthYear,
  type PersonRelation,
} from "../../../lib/household";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const dynamic = "force-dynamic";

type QuotePersonInput = {
  relation: PersonRelation;
  firstName: string | null;
  yearOfBirth: number;
  franchise: number;
  accidentIncluded: boolean;
  monthlyPremium: number | null;
  continues: boolean;
};

// Returns null when the list is malformed. A missing list means a single-person request.
function parsePersons(raw: unknown): QuotePersonInput[] | null | undefined {
  if (raw === undefined) return undefined;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_PERSONS) return null;
  const persons: QuotePersonInput[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const person = item as Record<string, unknown>;
    const relation = person.relation as PersonRelation;
    const yearOfBirth = Number(person.yearOfBirth);
    const franchise = Number(person.franchise);
    const firstName =
      typeof person.firstName === "string" ? person.firstName.trim().slice(0, 60) : "";
    const monthlyPremium =
      typeof person.monthlyPremium === "number" && Number.isFinite(person.monthlyPremium)
        ? person.monthlyPremium
        : null;
    if (
      !PERSON_RELATIONS.includes(relation) ||
      !validBirthYear(yearOfBirth) ||
      !(isChild(yearOfBirth) ? CHILD_FRANCHISES : ADULT_FRANCHISES).includes(franchise) ||
      typeof person.accidentIncluded !== "boolean" ||
      typeof person.continues !== "boolean"
    ) {
      return null;
    }
    persons.push({
      relation,
      firstName: firstName || null,
      yearOfBirth,
      franchise,
      accidentIncluded: person.accidentIncluded,
      monthlyPremium,
      continues: person.continues,
    });
  }
  return persons.some((person) => person.continues) ? persons : null;
}

const RELATION_LABELS: Record<PersonRelation, string> = {
  SELF: "Main person",
  PARTNER: "Spouse / partner",
  CHILD: "Child",
  PARENT: "Mother / father",
  SIBLING: "Brother / sister",
  OTHER: "Other",
};

const chf = (value: number) =>
  `CHF ${new Intl.NumberFormat("de-CH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}`;

// Inline styles: several mail clients drop the <style> block.
function personsHtml(persons: QuotePersonInput[] | undefined) {
  if (!persons) return "";
  const continuing = persons.filter((person) => person.continues);
  const cell = "padding:8px 6px;border-bottom:1px solid #eee;text-align:left;vertical-align:top;";
  const head = `${cell}background:#f8f9fa;color:#2c3e50;font-size:12px;`;
  const rows = persons
    .map((person, index) => {
      const muted = person.continues ? "" : "color:#9aa0a6;";
      return `
                <tr>
                  <td style="${cell}${muted}">${index + 1}</td>
                  <td style="${cell}${muted}"><strong>${escapeHtml(person.firstName || "—")}</strong><br><span style="font-size:12px;">${escapeHtml(RELATION_LABELS[person.relation])}</span></td>
                  <td style="${cell}${muted}">${escapeHtml(person.yearOfBirth)}${isChild(person.yearOfBirth) ? '<br><span style="font-size:12px;">child tariff</span>' : ""}</td>
                  <td style="${cell}${muted}">CHF ${escapeHtml(person.franchise)}</td>
                  <td style="${cell}${muted}">${person.accidentIncluded ? "Yes" : "No"}</td>
                  <td style="${cell}${muted}white-space:nowrap;">${person.monthlyPremium === null ? "—" : escapeHtml(chf(person.monthlyPremium))}</td>
                  <td style="${cell}${person.continues ? "color:#1e8e3e;" : "color:#9aa0a6;"}"><strong>${person.continues ? "Yes" : "No"}</strong></td>
                </tr>`;
    })
    .join("");
  const total = continuing.every((person) => person.monthlyPremium !== null)
    ? continuing.reduce((sum, person) => sum + (person.monthlyPremium ?? 0), 0)
    : null;
  return `
            <div class="section">
              <h3>Persons to insure — ${continuing.length} of ${persons.length} continue with the request</h3>
              <table style="width:100%;border-collapse:collapse;font-size:13px;">
                <tr>
                  <th style="${head}">#</th>
                  <th style="${head}">Person</th>
                  <th style="${head}">Born</th>
                  <th style="${head}">Franchise</th>
                  <th style="${head}">Accident</th>
                  <th style="${head}">Monthly</th>
                  <th style="${head}">Continues</th>
                </tr>
                ${rows}
              </table>
              ${total === null ? "" : `<p style="margin:10px 0 0;text-align:right;"><strong>Monthly total for persons who continue: ${escapeHtml(chf(total))}</strong></p>`}
            </div>`;
}

export async function POST(request: Request) {
  // Validate origin
  if (!validateOrigin(request as NextRequest)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
  try {
    const body = await request.json();
    const {
      postcode,
      town,
      locationId,
      currentInsurer,
      yearOfBirth,
      franchise,
      accidentIncluded,
      selectedTariff,
      contact,
    } = body;
    const persons = parsePersons(body.persons);
    if (persons === null) {
      return NextResponse.json(
        { error: "Invalid persons list" },
        { status: 400 }
      );
    }

    // Basic validation
    if (
      !contact?.name ||
      !contact?.surname ||
      !contact?.phone ||
      !contact?.yearOfBirth ||
      !contact?.householdSize
    ) {
      return NextResponse.json(
        {
          error:
            "Contact information (name, surname, phone, year of birth, household size) is required",
        },
        { status: 400 }
      );
    }

    if (
      !postcode ||
      !town ||
      !locationId ||
      !currentInsurer ||
      !yearOfBirth ||
      !selectedTariff
    ) {
      return NextResponse.json(
        { error: "All form fields are required" },
        { status: 400 }
      );
    }

    // Validate Resend API key
    if (!process.env.RESEND_API_KEY) {
      console.error(
        "Resend API key missing. Please set RESEND_API_KEY environment variable."
      );
      return NextResponse.json(
        { error: "Email service not configured" },
        { status: 500 }
      );
    }

    const details = leadDetails(body.attribution, "calculator");
    // The premium calculator handles compulsory basic health coverage.
    if (defaultIntent(details.insurance_category) !== "basic_health") {
      return NextResponse.json(
        { error: "Unsupported insurance category" },
        { status: 400 }
      );
    }
    // Prepare email content as HTML string
    const emailHtml = `
      <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background-color: #f8f9fa;
              padding: 20px;
              border-radius: 8px;
              margin-bottom: 20px;
            }
            .section {
              margin-bottom: 20px;
            }
            .section h3 {
              color: #2c3e50;
              border-bottom: 2px solid #3498db;
              padding-bottom: 5px;
            }
            .info-list {
              list-style: none;
              padding: 0;
            }
            .info-list li {
              padding: 8px 0;
              border-bottom: 1px solid #eee;
            }
            .info-list li strong {
              color: #2c3e50;
              min-width: 150px;
              display: inline-block;
            }
            .timestamp {
              color: #7f8c8d;
              font-style: italic;
              text-align: center;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 1px solid #eee;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2 style="margin: 0; color: #2c3e50;">New Quote Request From Colos.ch</h2>
            </div>
            
            <div class="section">
              <h3>Contact Information</h3>
              <ul class="info-list">
                <li><strong>Name:</strong> ${escapeHtml(contact.name)}</li>
                <li><strong>Surname:</strong> ${escapeHtml(contact.surname)}</li>
                <li><strong>Email:</strong> ${escapeHtml(contact.email || "Not provided")}</li>
                <li><strong>Phone:</strong> ${escapeHtml(contact.phone)}</li>
                <li><strong>Year of Birth:</strong> ${escapeHtml(contact.yearOfBirth)}</li>
                <li><strong>Household Size:</strong> ${escapeHtml(contact.householdSize)}</li>
              </ul>
            </div>

            ${personsHtml(persons)}

            <div class="section">
              <h3>Quote Details</h3>
              <ul class="info-list">
                <li><strong>Postcode:</strong> ${escapeHtml(postcode)}</li>
                <li><strong>Town:</strong> ${escapeHtml(town)}</li>
                <li><strong>Location ID:</strong> ${escapeHtml(locationId)}</li>
                <li><strong>Current Insurer:</strong> ${escapeHtml(currentInsurer)}</li>
                <li><strong>Year of Birth:</strong> ${escapeHtml(yearOfBirth)}</li>
                <li><strong>Franchise:</strong> ${escapeHtml(franchise || 2500)}</li>
                <li><strong>Accident Included:</strong> ${escapeHtml(accidentIncluded !== false ? "Yes" : "No")}</li>
                <li><strong>Selected Tariff:</strong> ${escapeHtml(selectedTariff)}</li>
              </ul>
            </div>
            
            ${attributionHtml(details)}
            <div class="timestamp">
              Quote request submitted on: ${escapeHtml(details.submitted_at)}
            </div>
          </div>
        </body>
      </html>
    `;

    // Persist the quote request with its persons. A retried submission
    // (same leadId) is stored once.
    try {
      await prisma.quote.create({
        data: {
          leadId: details.lead_id,
          name: `${contact.name} ${contact.surname}`,
          email: contact.email || "",
          phone: contact.phone,
          postcode,
          town,
          locationId,
          currentInsurer,
          yearOfBirth,
          franchise: franchise ?? 2500,
          accidentIncluded: accidentIncluded !== false,
          selectedTariff,
          ...(persons
            ? {
                persons: {
                  create: persons.map((person, position) => ({
                    position,
                    ...person,
                  })),
                },
              }
            : {}),
        },
      });
    } catch (error) {
      if (
        !(error instanceof Prisma.PrismaClientKnownRequestError) ||
        error.code !== "P2002"
      ) {
        throw error;
      }
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL || "Quote System <onboarding@resend.dev>",
      to: [process.env.ADMIN_EMAIL || "admin@yourdomain.com"],
      subject: `New Quote Request from ${contact.name} ${contact.surname}${
        persons && persons.length > 1
          ? ` (${persons.filter((person) => person.continues).length} of ${persons.length} persons)`
          : ""
      } on Colos.ch`,
      html: emailHtml,
      replyTo:
        contact.email || process.env.ADMIN_EMAIL || "admin@yourdomain.com",
    }, { idempotencyKey: "quote/" + details.lead_id });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send quote request" },
        { status: 500 }
      );
    }

    await recordLead(details);
    await sendLeadConfirmation(resend, contact.email, details);
    return NextResponse.json({
      success: true,
      lead_id: details.lead_id,
      message: "Quote request sent successfully",
      emailId: data?.id,
    });
  } catch (error) {
    console.error("/api/quote resend error:", error);

    // Handle specific Resend errors
    if (error instanceof Error) {
      if (error.message.includes("API key")) {
        return NextResponse.json(
          { error: "Email service authentication failed" },
          { status: 500 }
        );
      }
      if (error.message.includes("rate limit")) {
        return NextResponse.json(
          { error: "Email service rate limit exceeded" },
          { status: 429 }
        );
      }
    }

    return NextResponse.json(
      { error: "Failed to send quote request" },
      { status: 500 }
    );
  }
}
