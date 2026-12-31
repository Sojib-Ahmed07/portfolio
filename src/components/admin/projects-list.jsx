// src/components/admin/projects-list.jsx
"use client";
import { ExternalLink, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useSave } from "@/components/use-save";
import { deleteProject, saveOrder, setPublished } from "@/lib/actions/admin";
import { img } from "@/lib/images";
import { Move, moved } from "./bits";

export function ProjectsList({ projects }) {
  const { pending, save, error } = useSave();
  return (
    <>
      <div className="page-head"><h1>Projects</h1><Link className="b b-main" href="/admin/projects/new">Add project</Link></div>
      {error && <p className="err" role="alert">{error}</p>}
      {!projects.length && <p className="empty">No projects yet. The Work section stays off your site until you publish the first one.</p>}
      <ul className="list">
        {projects.map((p, i) => (
          <li key={p.id} data-off={!p.published}>
            <span className="thumb">{p.coverUrl && <img src={img(p.coverUrl, 200)} alt="" />}</span>
            <Link className="grow" href={`/admin/projects/${p.id}`}>{p.title}{!p.published && <small>draft</small>}{p.published && !p.featured && <small>not on home page</small>}</Link>
            <button className="b b-small" disabled={pending} onClick={() => save(() => setPublished(p.id, !p.published))}>{p.published ? "Unpublish" : "Publish"}</button>
            <Move i={i} n={projects.length} name={p.title} disabled={pending} onMove={(a, b) => save(() => saveOrder("projects", moved(projects, a, b).map((x) => x.id)))} />
            {p.published && <a className="ib" href={`/work/${p.slug}`} target="_blank" aria-label={`View ${p.title}`} title="View"><ExternalLink /></a>}
            <Link className="ib" href={`/admin/projects/${p.id}`} aria-label={`Edit ${p.title}`} title="Edit"><Pencil /></Link>
            <button className="ib" disabled={pending} aria-label={`Delete ${p.title}`} title="Delete"
              onClick={() => confirm(`Delete ${p.title} for good? To hide it instead, use Unpublish.`) && save(() => deleteProject(p.id))}><Trash2 /></button>
          </li>
        ))}
      </ul>
    </>
  );
}
