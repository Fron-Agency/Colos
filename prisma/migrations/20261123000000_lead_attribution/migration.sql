ALTER TABLE "Quote" ADD COLUMN "leadId" TEXT;
CREATE UNIQUE INDEX "Quote_leadId_key" ON "Quote"("leadId");

CREATE TABLE "LeadConversion" (
  "leadId" TEXT PRIMARY KEY,
  "source" TEXT NOT NULL,
  "landingPage" TEXT NOT NULL,
  "pageId" TEXT NOT NULL,
  "locale" TEXT NOT NULL,
  "campaign" TEXT NOT NULL,
  "submittedAt" TIMESTAMP(3) NOT NULL
);
