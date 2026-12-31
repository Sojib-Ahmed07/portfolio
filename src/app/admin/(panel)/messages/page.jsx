// src/app/admin/(panel)/messages/page.jsx
import { desc } from "drizzle-orm";
import { MessagesList } from "@/components/admin/messages-list";
import { db } from "@/db";
import { messages } from "@/db/schema.js";
import { requireAdmin } from "@/lib/auth";
export default async function MessagesPage() {
  await requireAdmin();
  const rows = await db.select().from(messages).orderBy(desc(messages.id)).limit(200);
  const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" });
  return <MessagesList messages={rows.map(({ ipHash, createdAt, ...m }) => ({ ...m, date: date.format(createdAt) }))} />;
}
