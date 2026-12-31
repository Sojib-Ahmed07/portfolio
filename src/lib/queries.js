// src/lib/queries.js
import "server-only";
import { and, asc, desc, eq } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import { experiences, profile, projects, projectSkills, skillGroups, skills } from "@/db/schema.js";

const emptyProfile = {
  name: "Your name", role: "", headline: "Sign in at /admin to write your headline.", intro: "", about: "", location: "",
  photoUrl: "", email: "", whatsapp: "", cvUrl: "", githubUrl: "", linkedinUrl: "",
};

export const getProfile = cache(async () => (await db.select().from(profile).where(eq(profile.id, 1)))[0] ?? emptyProfile);
export const getExperiences = cache(() => db.select().from(experiences).orderBy(asc(experiences.sortOrder), asc(experiences.id)));

/** [{ id, name, skills: [...] }] in the order set in the admin panel. */
export const getSkillGroups = cache(async ({ all = false } = {}) => {
  const [groups, rows] = await Promise.all([
    db.select().from(skillGroups).orderBy(asc(skillGroups.sortOrder), asc(skillGroups.id)),
    db.select().from(skills).where(all ? undefined : eq(skills.visible, true)).orderBy(asc(skills.sortOrder), asc(skills.id)),
  ]);
  const out = groups.map((g) => ({ ...g, skills: rows.filter((s) => s.groupId === g.id) }));
  return all ? out : out.filter((g) => g.skills.length);
});

const inOrder = [asc(projects.sortOrder), desc(projects.id)];
export const getPublishedProjects = cache(() => db.select().from(projects).where(eq(projects.published, true)).orderBy(...inOrder));
export const getAllProjects = () => db.select().from(projects).orderBy(...inOrder);

/** Published projects for each skill: { skillId: [{ title, slug }] } */
export const getProjectsBySkill = cache(async () => {
  const rows = await db
    .select({ skillId: projectSkills.skillId, title: projects.title, slug: projects.slug })
    .from(projectSkills)
    .innerJoin(projects, eq(projects.id, projectSkills.projectId))
    .where(eq(projects.published, true))
    .orderBy(...inOrder);
  const map = {};
  for (const { skillId, ...p } of rows) (map[skillId] ??= []).push(p);
  return map;
});

export const getProject = cache(async (slug) => {
  const [p] = await db.select().from(projects).where(and(eq(projects.slug, slug), eq(projects.published, true)));
  if (!p) return null;
  const used = await db
    .select({ id: skills.id, name: skills.name, logo: skills.logo })
    .from(projectSkills)
    .innerJoin(skills, eq(skills.id, projectSkills.skillId))
    .where(and(eq(projectSkills.projectId, p.id), eq(skills.visible, true)))
    .orderBy(asc(skills.sortOrder));
  return { ...p, skills: used };
});
