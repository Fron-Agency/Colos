-- CreateEnum
CREATE TYPE "AgeGroup" AS ENUM ('CHILD', 'YOUNG_ADULT', 'ADULT');

-- CreateEnum
CREATE TYPE "TariffType" AS ENUM ('STANDARD', 'HMO', 'TELMED', 'HAUSARZT', 'OTHER');

-- CreateEnum
CREATE TYPE "QuoteSource" AS ENUM ('justcompare', 'colos');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'USER');

-- CreateTable
CREATE TABLE "Premium" (
    "id" SERIAL NOT NULL,
    "insurerId" TEXT NOT NULL,
    "canton" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "ageGroup" "AgeGroup" NOT NULL,
    "accidentIncluded" BOOLEAN NOT NULL,
    "tariffType" "TariffType" NOT NULL,
    "tariffName" TEXT NOT NULL,
    "franchise" INTEGER NOT NULL,
    "premium" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Premium_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Quote" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "postcode" TEXT NOT NULL,
    "town" TEXT NOT NULL,
    "locationId" TEXT NOT NULL,
    "currentInsurer" TEXT NOT NULL,
    "yearOfBirth" TEXT NOT NULL,
    "franchise" INTEGER NOT NULL,
    "accidentIncluded" BOOLEAN NOT NULL,
    "selectedTariff" TEXT NOT NULL,
    "source" "QuoteSource" NOT NULL DEFAULT 'justcompare',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Quote_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "colos_users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT,
    "role" "UserRole" NOT NULL DEFAULT 'USER',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "colos_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "colos_sessions" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "colos_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Premium_insurerId_canton_region_year_ageGroup_tariffType_fr_key" ON "Premium"("insurerId", "canton", "region", "year", "ageGroup", "tariffType", "franchise", "accidentIncluded");

-- CreateIndex
CREATE UNIQUE INDEX "colos_users_email_key" ON "colos_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "colos_sessions_token_key" ON "colos_sessions"("token");

-- CreateIndex
CREATE INDEX "colos_sessions_userId_idx" ON "colos_sessions"("userId");

-- AddForeignKey
ALTER TABLE "colos_sessions" ADD CONSTRAINT "colos_sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "colos_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
