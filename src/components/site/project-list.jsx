// src/components/site/project-list.jsx
import Link from "next/link";
import { ProjectStage } from "./project-stage";

export function ProjectList({ projects }) {
  return (
    <div className="projects">
      {projects.map((p) => (
        <Link key={p.id} href={`/work/${p.slug}`} className="project">
          <ProjectStage title={p.title} coverUrl={p.coverUrl} gallery={p.gallery} />
          <div className="project-text">
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            {p.year && <time>{p.year}</time>}
          </div>
        </Link>
      ))}
    </div>
  );
}
