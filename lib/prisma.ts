import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// The pg adapter needs a direct postgres:// URL. Depending on the environment,
// PRISMA_DATABASE_URL is either direct (Vercel) or a prisma+postgres://
// Accelerate URL (local .env) that only the Prisma CLI can use.
const connectionString =
  [
    process.env.PRISMA_DATABASE_URL,
    process.env.DATABASE_URL,
    process.env.POSTGRES_URL,
    process.env.PRISMA_DATABASE_DATABASE_URL,
    process.env.PRISMA_DATABASE_POSTGRES_URL,
  ].find((url) => url && /^postgres(ql)?:\/\//.test(url)) ?? "";

const adapter = new PrismaPg(connectionString);

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
