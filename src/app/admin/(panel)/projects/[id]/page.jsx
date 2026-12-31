// src/app/admin/(panel)/projects/[id]/page.jsx   (id = a number, or "new")
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/project-form";
import { db } from "@/db";
import { projects, projectSkills } from "@/db/schema.js";
import { requireAdmin } from "@/lib/auth";
import { getSkillGroups } from "@/lib/queries";
import { uploadsOn } from "@/lib/uploads-on";

export default async function ProjectEdit({ params }) {
  await requireAdmin();
  const { id } = await params;
  const groups = await getSkillGroups({ all: true });
  if (id === "new") return <ProjectForm groups={groups} uploads={uploadsOn()} />;
  const n = Number(id);
  if (!Number.isInteger(n) || n < 1 || n > 2147483647) notFound();
  const [p] = await db.select().from(projects).where(eq(projects.id, n));
  if (!p) notFound();
  const used = await db.select({ id: projectSkills.skillId }).from(projectSkills).where(eq(projectSkills.projectId, n));
  const { createdAt, updatedAt, sortOrder, ...start } = p;
  return <ProjectForm key={p.id} start={{ ...start, skillIds: used.map((u) => u.id) }} groups={groups} uploads={uploadsOn()} />;
}
