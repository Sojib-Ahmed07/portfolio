// src/app/(site)/work/page.jsx
import { notFound } from "next/navigation";
import { Contact } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { ProjectList } from "@/components/site/project-list";
import { getProfile, getPublishedProjects } from "@/lib/queries";

export const metadata = { title: "Work" };

export default async function Work() {
  const [p, projects] = await Promise.all([getProfile(), getPublishedProjects()]);
  if (!projects.length) notFound();
  return (
    <>
      <Nav name={p.name} hasWork />
      <main className="section page-top"><h1>All projects</h1><ProjectList projects={projects} /></main>
      <Contact p={p} />
    </>
  );
}
