// src/components/admin/skills-manager.jsx
"use client";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { useSave } from "@/components/use-save";
import { deleteGroup, deleteSkill, saveGroup, saveOrder, saveSkill } from "@/lib/actions/admin";
import { Check, Dialog, Field, Move, moved } from "./bits";
import { LogoPicker } from "./logo-picker";

export function SkillsManager({ groups }) {
  const [skill, setSkill] = useState(null); // the skill being added or edited
  const [group, setGroup] = useState(null);
  const { pending, save, error } = useSave();
  const order = (kind, list) => (from, to) => save(() => saveOrder(kind, moved(list, from, to).map((x) => x.id)));

  return (
    <>
      <div className="page-head">
        <h1>Skills</h1>
        <div className="row">
          <button className="b" onClick={() => setGroup({ name: "" })}>Add group</button>
          <button className="b b-main" disabled={!groups.length} onClick={() => setSkill({ name: "", groupId: groups[0].id, logo: null, learning: false, visible: true })}>Add skill</button>
        </div>
      </div>
      {error && <p className="err" role="alert">{error}</p>}
      {!groups.length && <p className="empty">Start by adding a group, like Languages or Backend. Then add skills to it.</p>}
      {groups.map((g, gi) => (
        <section className="group" key={g.id}>
          <header>
            <h2>{g.name}</h2>
            <div className="row tight">
              <Move i={gi} n={groups.length} name={g.name} disabled={pending} onMove={order("groups", groups)} />
              <button className="ib" onClick={() => setGroup(g)} aria-label={`Rename ${g.name}`} title="Rename"><Pencil /></button>
              <button className="ib" disabled={pending} onClick={() => save(() => deleteGroup(g.id))} aria-label={`Remove group ${g.name}`} title="Remove group"><Trash2 /></button>
            </div>
          </header>
          {!g.skills.length && <p className="hint">No skills here yet.</p>}
          <ul className="list">
            {g.skills.map((s, i) => (
              <li key={s.id} data-off={!s.visible}>
                <span className="on-dark"><Logo logo={s.logo} /></span>
                <span className="grow">{s.name}{s.learning && <small>learning</small>}{!s.visible && <small>hidden</small>}</span>
                <Move i={i} n={g.skills.length} name={s.name} disabled={pending} onMove={order("skills", g.skills)} />
                <button className="ib" onClick={() => setSkill(s)} aria-label={`Edit ${s.name}`} title="Edit"><Pencil /></button>
                <button className="ib" disabled={pending} aria-label={`Remove ${s.name}`} title="Remove"
                  onClick={() => confirm(`Remove ${s.name} from your skills? Projects that use it stay as they are.`) && save(() => deleteSkill(s.id))}><Trash2 /></button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {skill && <SkillDialog start={skill} groups={groups} onClose={() => setSkill(null)} />}
      {group && <GroupDialog start={group} onClose={() => setGroup(null)} />}
    </>
  );
}

function SkillDialog({ start, groups, onClose }) {
  const [d, setD] = useState({ id: start.id, name: start.name, groupId: start.groupId, logo: start.logo, learning: start.learning, visible: start.visible });
  const { pending, save, error, fields } = useSave();
  const set = (patch) => setD((x) => ({ ...x, ...patch }));
  return (
    <Dialog title={start.id ? `Edit ${start.name}` : "Add skill"} onClose={onClose}>
      <form className="stack" noValidate onSubmit={(e) => { e.preventDefault(); save(() => saveSkill({ ...d, logo: d.logo ?? undefined }), onClose); }}>
        <div className="skill-name">
          <span className="on-dark big">{d.logo ? <Logo logo={d.logo} /> : <i>?</i>}</span>
          <Field id="s-name" label="Name" error={fields.name}>
            <input id="s-name" value={d.name} onChange={(e) => set({ name: e.target.value })} autoFocus maxLength={60} autoComplete="off" />
          </Field>
        </div>
        <Field label="Logo" error={fields.logo && (d.logo ? fields.logo : "Pick a logo below.")}>
          <LogoPicker name={d.name} value={d.logo} auto={!start.id} onChange={(logo) => set({ logo })} />
        </Field>
        <Field id="s-group" label="Group" error={fields.groupId}>
          <select id="s-group" value={d.groupId} onChange={(e) => set({ groupId: Number(e.target.value) })}>{groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select>
        </Field>
        <Check label="Show on the site" checked={d.visible} onChange={(e) => set({ visible: e.target.checked })} />
        <Check label="Show a “learning” badge" hint="Off by default." checked={d.learning} onChange={(e) => set({ learning: e.target.checked })} />
        {error && <p className="err" role="alert">{error}</p>}
        <button className="b b-main" disabled={pending}>{pending ? "Saving" : start.id ? "Save skill" : "Add skill"}</button>
      </form>
    </Dialog>
  );
}
function GroupDialog({ start, onClose }) {
  const [name, setName] = useState(start.name);
  const { pending, save, error, fields } = useSave();
  return (
    <Dialog title={start.id ? "Rename group" : "Add group"} onClose={onClose}>
      <form className="stack" noValidate onSubmit={(e) => { e.preventDefault(); save(() => saveGroup({ id: start.id, name }), onClose); }}>
        <Field id="g-name" label="Group name" error={fields.name}><input id="g-name" value={name} onChange={(e) => setName(e.target.value)} autoFocus maxLength={60} /></Field>
        {error && !fields.name && <p className="err" role="alert">{error}</p>}
        <button className="b b-main" disabled={pending}>{pending ? "Saving" : start.id ? "Save group" : "Add group"}</button>
      </form>
    </Dialog>
  );
}
