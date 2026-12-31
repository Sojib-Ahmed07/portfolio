// drizzle.config.js
import { existsSync } from "node:fs";
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

export default {
  schema: "./src/db/schema.js",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL },
};
