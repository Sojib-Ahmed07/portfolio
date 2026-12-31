// src/components/admin/profile-form.jsx
"use client";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { useSave } from "@/components/use-save";
import { deleteExperience, saveExperience, saveOrder, saveProfile } from "@/lib/actions/admin";
import { Dialog, Field, Move, moved } from "./bits";
import { ImageField } from "./image-field";

function useFields(start) {
  const [d, setD] = useState(start);
  const s = useSave();
  const set = (patch) => { s.clear(); setD((x) => ({ ...x, ...patch })); };
  const text = (name, label, { hint, area, ...props } = {}) => {
    const Tag = area ? "textarea" : "input";
    return <Field key={name} id={`f-${name}`} label={label} hint={hint} error={s.fields[name]}><Tag id={`f-${name}`} value={d[name]} onChange={(e) => set({ [name]: e.target.value })} {...props} /></Field>;
  };
  return { d, set, text, ...s };
}
export function ProfileForm({ start, uploads }) {
  const { d, set, text, save, pending, error, fields, result } = useFields(start);
  const url = { type: "url", placeholder: "https://" };
  return (
    <form className="stack wide" noValidate onSubmit={(e) => { e.preventDefault(); save(() => saveProfile(d)); }}>
      <div className="page-head"><h1>Profile</h1></div>
      <div className="two">{text("name", "Name")}{text("role", "Role")}</div>
      {text("headline", "Headline", { area: true, rows: 2, maxLength: 140, hint: "The big words at the top. Under 60 characters looks best." })}
      {text("intro", "Introduction", { area: true, rows: 2, maxLength: 300, hint: "One sentence under the headline." })}
      {text("about", "About", { area: true, rows: 8, hint: "Leave a blank line between paragraphs." })}
      <ImageField id="f-photo" label="Your photo" hint="Upright photos fit best." value={d.photoUrl} onChange={(v) => set({ photoUrl: v })} uploads={uploads} error={fields.photoUrl} />
      <div className="two">
        {text("email", "Email", { type: "email", hint: "Shown on the site. Leave empty to use only the form." })}
        {text("whatsapp", "WhatsApp number", { type: "tel", placeholder: "+880" })}
        {text("location", "Location")}
        {text("cvUrl", "CV link", url)}
        {text("githubUrl", "GitHub", url)}
        {text("linkedinUrl", "LinkedIn", url)}
      </div>
      <div className="save-bar">
        <button className="b b-main" disabled={pending}>{pending ? "Saving" : "Save profile"}</button>
        {error && <p className="err" role="alert">{error}</p>}
        {result?.ok && <p role="status">Profile saved.</p>}
      </div>
    </form>
  );
}
export function ExperienceManager({ jobs }) {
  const [job, setJob] = useState(null);
  const { pending, save, error } = useSave();
  return (
    <section className="group">
      <header><h2>Experience</h2><button className="b" onClick={() => setJob({ role: "", company: "", companyUrl: "", period: "", summary: "" })}>Add experience</button></header>
      {error && <p className="err" role="alert">{error}</p>}
      <ul className="list">
        {jobs.map((j, i) => (
          <li key={j.id}>
            <span className="grow">{j.role}, {j.company}{j.period && <small>{j.period}</small>}</span>
            <Move i={i} n={jobs.length} name={j.company} disabled={pending} onMove={(a, b) => save(() => saveOrder("experiences", moved(jobs, a, b).map((x) => x.id)))} />
            <button className="ib" onClick={() => setJob(j)} aria-label={`Edit ${j.company}`} title="Edit"><Pencil /></button>
            <button className="ib" disabled={pending} onClick={() => confirm(`Remove ${j.company} from your experience?`) && save(() => deleteExperience(j.id))} aria-label={`Remove ${j.company}`} title="Remove"><Trash2 /></button>
          </li>
        ))}
      </ul>
      {job && <JobDialog start={job} onClose={() => setJob(null)} />}
    </section>
  );
}
function JobDialog({ start, onClose }) {
  const { d, text, save, pending, error } = useFields(start);
  return (
    <Dialog title={start.id ? "Edit experience" : "Add experience"} onClose={onClose}>
      <form className="stack" noValidate onSubmit={(e) => { e.preventDefault(); save(() => saveExperience(d), onClose); }}>
        {text("role", "Role")}{text("company", "Company")}{text("companyUrl", "Company website", { type: "url", placeholder: "https://" })}
        {text("period", "Period", { placeholder: "2025 to present" })}{text("summary", "What you do there", { area: true, rows: 4 })}
        {error && <p className="err" role="alert">{error}</p>}
        <button className="b b-main" disabled={pending}>{pending ? "Saving" : start.id ? "Save experience" : "Add experience"}</button>
      </form>
    </Dialog>
  );
}
