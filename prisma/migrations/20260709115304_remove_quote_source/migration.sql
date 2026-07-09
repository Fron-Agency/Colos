-- AlterTable
ALTER TABLE "Quote" DROP COLUMN IF EXISTS "source";

-- DropEnum
DROP TYPE IF EXISTS "QuoteSource";
