// src/components/admin/project-form.jsx
"use client";
import { X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { useSave } from "@/components/use-save";
import { saveProject } from "@/lib/actions/admin";
import { Check, Field } from "./bits";
import { ImageField } from "./image-field";

const blank = { title: "", slug: "", summary: "", body: "", myRole: "", year: "", coverUrl: "", videoUrl: "", gallery: [], liveUrl: "", repoUrl: "", published: false, featured: true, skillIds: [] };
const slugify = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

export function ProjectForm({ start, groups, uploads }) {
  const router = useRouter();
  const [d, setD] = useState(start ?? blank);
  const [ownSlug, setOwnSlug] = useState(!!start);
  const [saved, setSaved] = useState(false);
  const { pending, save, error, fields } = useSave();
  const set = (patch) => { setSaved(false); setD((x) => ({ ...x, ...patch })); };
  const text = (name, label, { hint, area, ...props } = {}) => {
    const Tag = area ? "textarea" : "input";
    return <Field id={`p-${name}`} label={label} hint={hint} error={fields[name]}><Tag id={`p-${name}`} value={d[name]} onChange={(e) => set({ [name]: e.target.value })} {...props} /></Field>;
  };
  const toggleSkill = (id) => set({ skillIds: d.skillIds.includes(id) ? d.skillIds.filter((x) => x !== id) : [...d.skillIds, id] });

  return (
    <form className="stack wide" noValidate onSubmit={(e) => {
      e.preventDefault();
      save(() => saveProject(d), (r) => { if (d.id) setSaved(true); else router.replace(`/admin/projects/${r.id}`); });
    }}>
      <div className="page-head"><h1>{d.id ? start.title : "Add project"}</h1><Link href="/admin/projects">All projects</Link></div>
      <Field id="p-title" label="Title" error={fields.title}>
        <input id="p-title" value={d.title} maxLength={120} onChange={(e) => set({ title: e.target.value, ...(!ownSlug && { slug: slugify(e.target.value) }) })} />
      </Field>
      <Field id="p-slug" label="Page address" hint={`Your project will be at /work/${d.slug || "my-project"}`} error={fields.slug}>
        <input id="p-slug" value={d.slug} maxLength={120} onChange={(e) => { setOwnSlug(true); set({ slug: e.target.value }); }} />
      </Field>
      {text("summary", "Summary", { area: true, rows: 2, maxLength: 300, hint: "One or two sentences: what it is and who it’s for." })}
      <div className="two">
        {text("myRole", "Your role", { maxLength: 120 })}
        {text("year", "Year", { maxLength: 20 })}
        {text("liveUrl", "Live site", { type: "url", placeholder: "https://" })}
        {text("repoUrl", "Code", { type: "url", placeholder: "https://github.com/", hint: "Leave empty for private client work." })}
      </div>
      <ImageField id="p-cover" label="Cover picture" hint="A wide screenshot, 1600 pixels or more. Paste an address, or a file from the public folder like /work/my-project/home.webp." value={d.coverUrl} onChange={(v) => set({ coverUrl: v })} uploads={uploads} error={fields.coverUrl} />
      {text("videoUrl", "Video", { type: "url", placeholder: "https://", hint: "Optional. A direct link to an MP4 file. It replaces the cover on the project page." })}
      <fieldset>
        <legend>More pictures</legend>
        <p className="hint">The first tall one (a phone screenshot) stands in front of the cover on the home page.</p>
        {d.gallery.map((g, i) => (
          <div className="gallery-row" key={i}>
            <ImageField id={`p-g${i}`} value={g} uploads={uploads} onChange={(v) => set({ gallery: d.gallery.map((x, j) => (j === i ? v : x)) })} />
            <button type="button" className="ib" onClick={() => set({ gallery: d.gallery.filter((_, j) => j !== i) })} aria-label={`Remove picture ${i + 1}`}><X /></button>
          </div>
        ))}
        {fields.gallery && <p className="err">{fields.gallery}</p>}
        {d.gallery.length < 20 && <button type="button" className="b b-small" onClick={() => set({ gallery: [...d.gallery, ""] })}>Add picture</button>}
      </fieldset>
      {text("body", "Case study", { area: true, rows: 14, hint: "Leave a blank line between paragraphs. Start a line with ## for a heading, or - for a list." })}
      <fieldset>
        <legend>Built with</legend>
        {groups.filter((g) => g.skills.length).map((g) => (
          <div className="skill-pick" key={g.id}>
            <span>{g.name}</span>
            <div>{g.skills.map((s) => <button key={s.id} type="button" aria-pressed={d.skillIds.includes(s.id)} onClick={() => toggleSkill(s.id)}><Logo logo={s.logo} />{s.name}</button>)}</div>
          </div>
        ))}
      </fieldset>
      <Check label="Published" hint="Turn off to keep it as a draft only you can see." checked={d.published} onChange={(e) => set({ published: e.target.checked })} />
      <Check label="Show on the home page" checked={d.featured} onChange={(e) => set({ featured: e.target.checked })} />
      <div className="save-bar">
        <button className="b b-main" disabled={pending}>{pending ? "Saving" : d.id ? "Save project" : "Add project"}</button>
        {error && <p className="err" role="alert">{error}</p>}
        {saved && !error && <p role="status">Project saved.</p>}
      </div>
    </form>
  );
}
