// src/lib/actions/admin.js
"use server";
import { count, eq, inArray, max } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { experiences, messages, profile, projects, projectSkills, skillGroups, skills } from "@/db/schema.js";
import { auth, getAdmin } from "@/lib/auth";
import { extraLogos } from "@/lib/extra-logos";
import { experienceSchema, fieldErrors, groupSchema, profileSchema, projectSchema, skillSchema } from "@/lib/validation";

const refresh = () => revalidatePath("/", "layout");
const isDuplicate = (e) => (e?.code ?? e?.cause?.code) === "23505";

/** Every action below goes through here: checks the sign-in, checks the input, turns failures into a message. */
async function run(schema, input, fn, duplicate) {
  if (!(await getAdmin())) return { ok: false, error: "You’ve been signed out. Sign in again, then save." };
  let data = input;
  if (schema) {
    const r = schema.safeParse(input);
    if (!r.success) return { ok: false, error: "Check the marked fields.", fields: fieldErrors(r.error) };
    data = r.data;
  }
  try {
    const extra = await fn(data);
    if (extra?.error) return { ok: false, ...extra };
    refresh();
    return { ok: true, ...extra };
  } catch (e) {
    if (duplicate && isDuplicate(e)) return { ok: false, error: "Check the marked fields.", fields: duplicate };
    console.error("[admin action]", e);
    return { ok: false, error: "That didn’t save. Check your connection and try again." };
  }
}
const isId = (v) => Number.isInteger(v) && v > 0;

/* ---------- Skills ---------- */
export async function saveSkill(input) {
  return run(skillSchema, input, async ({ id, ...d }) => {
    if (id) {
      const [old] = await db.select().from(skills).where(eq(skills.id, id));
      if (!old) return { error: "That skill was already removed." };
      if (old.groupId !== d.groupId) d.sortOrder = await nextSkillOrder(d.groupId);
      await db.update(skills).set(d).where(eq(skills.id, id));
    } else await db.insert(skills).values({ ...d, sortOrder: await nextSkillOrder(d.groupId) });
  }, { name: "You already have a skill with this name." });
}
async function nextSkillOrder(groupId) {
  const [{ m }] = await db.select({ m: max(skills.sortOrder) }).from(skills).where(eq(skills.groupId, groupId));
  return (m ?? -1) + 1;
}
export async function deleteSkill(id) {
  return run(null, id, async () => { if (isId(id)) await db.delete(skills).where(eq(skills.id, id)); });
}
export async function saveGroup(input) {
  return run(groupSchema, input, async ({ id, name }) => {
    if (id) await db.update(skillGroups).set({ name }).where(eq(skillGroups.id, id));
    else {
      const [{ m }] = await db.select({ m: max(skillGroups.sortOrder) }).from(skillGroups);
      await db.insert(skillGroups).values({ name, sortOrder: (m ?? -1) + 1 });
    }
  }, { name: "You already have a group with this name." });
}
export async function deleteGroup(id) {
  return run(null, id, async () => {
    if (!isId(id)) return;
    const [{ n }] = await db.select({ n: count() }).from(skills).where(eq(skills.groupId, id));
    if (n) return { error: "Move or remove the skills in this group first." };
    await db.delete(skillGroups).where(eq(skillGroups.id, id));
  });
}

const sortable = { skills, groups: skillGroups, projects, experiences };
/** Save a new order: ids from first to last. */
export async function saveOrder(kind, ids) {
  return run(null, null, async () => {
    const table = Object.hasOwn(sortable, kind) ? sortable[kind] : null;
    if (!table || !Array.isArray(ids) || ids.length > 500 || !ids.every(isId)) return { error: "That order couldn’t be saved." };
    await db.transaction(async (tx) => {
      for (const [i, id] of ids.entries()) await tx.update(table).set({ sortOrder: i }).where(eq(table.id, id));
    });
  });
}

let library;
/** Search about 3,400 brand logos by name. */
export async function searchLogos(query) {
  if (!(await getAdmin())) return [];
  const q = String(query ?? "").trim().toLowerCase().slice(0, 60);
  if (!q) return [];
  library ??= import("simple-icons").then((m) => [
    ...extraLogos.map((l) => ({ ...l, names: [l.title, ...l.aliases].map((n) => n.toLowerCase()) })),
    ...Object.values(m).filter((i) => i?.path).map((i) => ({
      title: i.title, path: i.path, hex: i.hex,
      names: [i.title, i.slug, ...(i.aliases?.aka ?? [])].map((n) => n.toLowerCase()),
    })),
  ]);
  const plain = (s) => s.replace(/[^a-z0-9+#]/g, "");
  const pq = plain(q);
  const score = (names) => {
    let best = 9;
    for (const n of names) {
      const p = plain(n);
      if (n === q || (pq && p === pq)) best = Math.min(best, 0);
      else if (pq && (p === `${pq}js` || p === `${pq}dotjs`)) best = Math.min(best, 1);
      else if (n.startsWith(q)) best = Math.min(best, 2);
      else if (n.split(/[\s.-]+/).some((w) => w.startsWith(q))) best = Math.min(best, 3);
      else if (q.length > 2 && n.includes(q)) best = Math.min(best, 4);
      // "React Native" should still find React
      else if (q.split(/\s+/)[0].length > 2 && q.startsWith(`${n} `)) best = Math.min(best, 5);
    }
    return best;
  };
  return (await library)
    .map((l) => ({ l, s: score(l.names) }))
    .filter((x) => x.s < 9)
    .sort((a, b) => a.s - b.s || a.l.title.length - b.l.title.length)
    .slice(0, 12)
    .map(({ l, s }) => ({ kind: "brand", title: l.title, path: l.path, hex: l.hex, ...(l.viewBox && { viewBox: l.viewBox }), exact: s === 0 }));
}

/* ---------- Projects ---------- */
export async function saveProject(input) {
  return run(projectSchema, input, async ({ id, skillIds, ...d }) => {
    const savedId = await db.transaction(async (tx) => {
      let pid = id;
      if (id) {
        const r = await tx.update(projects).set(d).where(eq(projects.id, id)).returning({ id: projects.id });
        if (!r.length) return null;
        await tx.delete(projectSkills).where(eq(projectSkills.projectId, id));
      } else {
        const [{ m }] = await tx.select({ m: max(projects.sortOrder) }).from(projects);
        [{ id: pid }] = await tx.insert(projects).values({ ...d, sortOrder: (m ?? -1) + 1 }).returning({ id: projects.id });
      }
      const valid = skillIds.length ? await tx.select({ id: skills.id }).from(skills).where(inArray(skills.id, skillIds)) : [];
      if (valid.length) await tx.insert(projectSkills).values(valid.map((s) => ({ projectId: pid, skillId: s.id })));
      return pid;
    });
    return savedId ? { id: savedId } : { error: "That project was already deleted." };
  }, { slug: "Another project already uses this address." });
}
export async function deleteProject(id) {
  return run(null, id, async () => { if (isId(id)) await db.delete(projects).where(eq(projects.id, id)); });
}
export async function setPublished(id, published) {
  return run(null, id, async () => { if (isId(id)) await db.update(projects).set({ published: published === true }).where(eq(projects.id, id)); });
}

/* ---------- Profile and experience ---------- */
export async function saveProfile(input) {
  return run(profileSchema, input, async (d) => {
    await db.insert(profile).values({ id: 1, ...d }).onConflictDoUpdate({ target: profile.id, set: d });
  });
}
export async function saveExperience(input) {
  return run(experienceSchema, input, async ({ id, ...d }) => {
    if (id) await db.update(experiences).set(d).where(eq(experiences.id, id));
    else {
      const [{ m }] = await db.select({ m: max(experiences.sortOrder) }).from(experiences);
      await db.insert(experiences).values({ ...d, sortOrder: (m ?? -1) + 1 });
    }
  });
}
export async function deleteExperience(id) {
  return run(null, id, async () => { if (isId(id)) await db.delete(experiences).where(eq(experiences.id, id)); });
}

/* ---------- Messages ---------- */
export async function setRead(id, read) {
  return run(null, id, async () => { if (isId(id)) await db.update(messages).set({ read: read === true }).where(eq(messages.id, id)); });
}
export async function deleteMessage(id) {
  return run(null, id, async () => { if (isId(id)) await db.delete(messages).where(eq(messages.id, id)); });
}

/* ---------- Uploads (Cloudinary, optional) ---------- */
export async function signUpload() {
  if (!(await getAdmin())) return { error: "You’ve been signed out. Sign in again." };
  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env;
  if (!cloud || !key || !secret) return { error: "Uploads aren’t switched on yet. Paste a picture address instead." };
  const { v2 } = await import("cloudinary");
  const params = { folder: "portfolio", timestamp: Math.round(Date.now() / 1000) };
  return { cloud, key, ...params, signature: v2.utils.api_sign_request(params, secret) };
}

/* ---------- Sign out ---------- */
export async function signOut() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/admin/login");
}
