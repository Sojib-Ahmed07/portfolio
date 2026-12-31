// src/app/admin/(panel)/layout.jsx
import { count, eq } from "drizzle-orm";
import { AdminNav } from "@/components/admin/admin-nav";
import { db } from "@/db";
import { messages } from "@/db/schema.js";
import { signOut } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";

export default async function Panel({ children }) {
  await requireAdmin();
  const [{ n }] = await db.select({ n: count() }).from(messages).where(eq(messages.read, false));
  return (
    <div className="panel">
      <aside>
        <AdminNav unread={n} />
        <div className="aside-foot">
          <a href="/" target="_blank">View site</a>
          <form action={signOut}><button className="linkish">Sign out</button></form>
        </div>
      </aside>
      <main>{children}</main>
    </div>
  );
}
