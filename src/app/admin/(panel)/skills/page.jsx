// src/app/admin/(panel)/skills/page.jsx
import { SkillsManager } from "@/components/admin/skills-manager";
import { requireAdmin } from "@/lib/auth";
import { getSkillGroups } from "@/lib/queries";
export default async function SkillsPage() {
  await requireAdmin();
  return <SkillsManager groups={await getSkillGroups({ all: true })} />;
}
