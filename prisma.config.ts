import path from "node:path";
import { defineConfig, env } from "prisma/config";
import { config } from "dotenv";

config({ path: [path.join(__dirname, ".env.local"), path.join(__dirname, ".env")], quiet: true });

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  migrations: {
    path: path.join("prisma", "migrations"),
  },
  datasource: {
    url: env("PRISMA_DATABASE_URL"),
  },
});
