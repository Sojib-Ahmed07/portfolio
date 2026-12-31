// src/app/admin/(panel)/projects/page.jsx
import { ProjectsList } from "@/components/admin/projects-list";
import { requireAdmin } from "@/lib/auth";
import { getAllProjects } from "@/lib/queries";
export default async function ProjectsPage() {
  await requireAdmin();
  const list = await getAllProjects();
  return <ProjectsList projects={list.map(({ id, title, slug, coverUrl, published, featured }) => ({ id, title, slug, coverUrl, published, featured }))} />;
}
