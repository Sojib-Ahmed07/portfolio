// scripts/create-admin.js
// npm run admin:create -- --email you@example.com --password "at least 10 characters" --name "You"
// Running it again with the same email changes the password and signs that account out everywhere.
import { randomUUID } from "node:crypto";
import { parseArgs } from "node:util";
import { hashPassword } from "better-auth/crypto";
import pg from "pg";

const { values: v } = parseArgs({ options: { email: { type: "string" }, password: { type: "string" }, name: { type: "string" } } });
const email = v.email?.trim().toLowerCase();
if (!email?.includes("@") || (v.password ?? "").length < 10) {
  console.error('Use: npm run admin:create -- --email you@example.com --password "at least 10 characters" --name "You"');
  process.exit(1);
}
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  await client.query("begin");
  const { rows } = await client.query(
    `insert into "user" (id, name, email, email_verified) values ($1, $2, $3, true)
     on conflict (email) do update set updated_at = now() returning id`,
    [randomUUID(), v.name || "Admin", email],
  );
  const id = rows[0].id;
  await client.query(`delete from account where user_id = $1 and provider_id = 'credential'`, [id]);
  await client.query(`insert into account (id, account_id, provider_id, user_id, password) values ($1, $2, 'credential', $2, $3)`, [
    randomUUID(), id, await hashPassword(v.password),
  ]);
  await client.query(`delete from session where user_id = $1`, [id]);
  await client.query("commit");
  console.log(`Done. Sign in at /admin with ${email}`);
} catch (e) {
  await client.query("rollback");
  throw e;
} finally {
  await client.end();
}
