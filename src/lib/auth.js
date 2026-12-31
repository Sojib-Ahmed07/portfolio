// src/lib/auth.js
import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import * as schema from "@/db/schema.js";

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),
  // Nobody can register. Admins are made with: npm run admin:create
  emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: 10 },
  session: { expiresIn: 60 * 60 * 24 * 14 },
  rateLimit: { enabled: true, storage: "database", customRules: { "/sign-in/email": { window: 300, max: 8 } } },
  plugins: [nextCookies()],
});

export async function getAdmin() {
  const s = await auth.api.getSession({ headers: await headers() });
  return s?.user ?? null;
}
/** For admin pages: sends visitors to the sign-in page. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
