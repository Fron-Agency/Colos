-- CreateEnum
CREATE TYPE "PersonRelation" AS ENUM ('SELF', 'PARTNER', 'CHILD', 'PARENT', 'SIBLING', 'OTHER');

-- CreateTable
CREATE TABLE "QuotePerson" (
    "id" SERIAL NOT NULL,
    "quoteId" INTEGER NOT NULL,
    "position" INTEGER NOT NULL,
    "relation" "PersonRelation" NOT NULL,
    "firstName" TEXT,
    "yearOfBirth" INTEGER NOT NULL,
    "franchise" INTEGER NOT NULL,
    "accidentIncluded" BOOLEAN NOT NULL,
    "monthlyPremium" DOUBLE PRECISION,
    "continues" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "QuotePerson_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "QuotePerson_quoteId_idx" ON "QuotePerson"("quoteId");

-- AddForeignKey
ALTER TABLE "QuotePerson" ADD CONSTRAINT "QuotePerson_quoteId_fkey" FOREIGN KEY ("quoteId") REFERENCES "Quote"("id") ON DELETE CASCADE ON UPDATE CASCADE;
