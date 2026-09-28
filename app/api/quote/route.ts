import { validateOrigin } from "../../../lib/api-sec";
import { prisma } from "../../../lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const dynamic = "force-dynamic";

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
                <li><strong>Name:</strong> ${contact.name}</li>
                <li><strong>Surname:</strong> ${contact.surname}</li>
                <li><strong>Email:</strong> ${contact.email || "Not provided"}</li>
                <li><strong>Phone:</strong> ${contact.phone}</li>
                <li><strong>Year of Birth:</strong> ${contact.yearOfBirth}</li>
                <li><strong>Household Size:</strong> ${contact.householdSize}</li>
              </ul>
            </div>
            
            <div class="section">
              <h3>Quote Details</h3>
              <ul class="info-list">
                <li><strong>Postcode:</strong> ${postcode}</li>
                <li><strong>Town:</strong> ${town}</li>
                <li><strong>Location ID:</strong> ${locationId}</li>
                <li><strong>Current Insurer:</strong> ${currentInsurer}</li>
                <li><strong>Year of Birth:</strong> ${yearOfBirth}</li>
                <li><strong>Franchise:</strong> ${franchise || 2500}</li>
                <li><strong>Accident Included:</strong> ${accidentIncluded !== false ? "Yes" : "No"}</li>
                <li><strong>Selected Tariff:</strong> ${selectedTariff}</li>
              </ul>
            </div>
            
            <div class="timestamp">
              Quote request submitted on: ${new Date().toLocaleString()}
            </div>
          </div>
        </body>
      </html>
    `;

    // Persist the quote request
    await prisma.quote.create({
      data: {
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
      },
    });
    

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL || "Quote System <onboarding@resend.dev>",
      to: [process.env.ADMIN_EMAIL || "admin@yourdomain.com"],
      subject: `New Quote Request from ${contact.name} ${contact.surname} on Colos.ch`,
      html: emailHtml,
      replyTo:
        contact.email || process.env.ADMIN_EMAIL || "admin@yourdomain.com",
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send quote request" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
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
