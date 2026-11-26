-- Prior conversions have no recorded product or qualification decision.
ALTER TABLE "LeadConversion"
  ADD COLUMN "insuranceLine" TEXT,
  ADD COLUMN "requestKind" TEXT,
  ADD COLUMN "qualifiedAt" TIMESTAMP(3);
