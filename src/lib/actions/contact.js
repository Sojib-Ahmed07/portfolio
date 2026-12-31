// src/lib/actions/contact.js
"use server";
import { createHash } from "node:crypto";
import { and, count, eq, gt } from "drizzle-orm";
import { headers } from "next/headers";
import { db } from "@/db";
import { messages } from "@/db/schema.js";
import { fieldErrors, messageSchema } from "@/lib/validation";

export async function sendMessage(input) {
  if (input?.website) return { ok: true }; // hidden field: only bots fill it in
  const r = messageSchema.safeParse(input);
  if (!r.success) return { ok: false, error: "Check the marked fields.", fields: fieldErrors(r.error) };
  try {
    const ip = ((await headers()).get("x-forwarded-for") ?? "").split(",")[0].trim();
    const ipHash = createHash("sha256").update(`${ip}|${process.env.BETTER_AUTH_SECRET}`).digest("hex");
    const [{ n }] = await db.select({ n: count() }).from(messages)
      .where(and(eq(messages.ipHash, ipHash), gt(messages.createdAt, new Date(Date.now() - 3600_000))));
    if (n >= 4) return { ok: false, error: "You’ve sent several messages already. Try again in an hour." };
    await db.insert(messages).values({ ...r.data, ipHash });
    return { ok: true };
  } catch (e) {
    console.error("[contact]", e);
    return { ok: false, error: "Your message didn’t send. Check your connection and try again." };
  }
}
