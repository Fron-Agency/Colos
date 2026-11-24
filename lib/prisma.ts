import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// The pg adapter needs a direct postgres:// URL. PRISMA_DATABASE_URL is a
// prisma+postgres:// Accelerate URL, which only the Prisma CLI can use.
const adapter = new PrismaPg(
  process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? ""
);

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
