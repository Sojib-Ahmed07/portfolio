// src/components/admin/logo-picker.jsx
"use client";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { searchLogos } from "@/lib/actions/admin";
import { generalIcons } from "@/lib/general-icons";

const same = (a, b) => a?.kind === b?.kind && a?.title === b?.title && a?.name === b?.name && a?.src === b?.src;

/** Suggests a logo from the skill's name. auto = keep picking the exact match while the name is typed. */
export function LogoPicker({ name, value, onChange, auto }) {
  const [tab, setTab] = useState(value?.kind === "icon" ? "icon" : value?.kind === "image" ? "image" : "brand");
  const [query, setQuery] = useState("");
  const [found, setFound] = useState([]);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const picked = useRef(!auto);
  const change = useRef(onChange);
  change.current = onChange;
  const q = query || name;

  useEffect(() => {
    if (!q.trim()) { setFound([]); setState("idle"); if (!picked.current) change.current(null); return; }
    let stale = false;
    setState("loading");
    const t = setTimeout(async () => {
      let list = [];
      try { list = await searchLogos(q); } catch { if (!stale) setState("failed"); return; }
      if (stale) return;
      setFound(list); setState("done");
      if (!picked.current) { const { exact, ...first } = list[0] ?? {}; change.current(exact ? first : null); }
    }, 220);
    return () => { stale = true; clearTimeout(t); };
  }, [q]);

  const pick = (logo) => { picked.current = true; setError(""); onChange(logo); };

  async function upload(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!["image/svg+xml", "image/png", "image/webp"].includes(file.type)) return setError("Use an SVG, PNG or WebP file.");
    if (file.size > 100 * 1024) return setError("That file is too big. Use one under 100 KB.");
    const src = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); });
    pick({ kind: "image", src });
  }

  return (
    <div className="picker">
      <div className="tabs" role="group" aria-label="Where the logo comes from">
        {[["brand", "Brand logos"], ["icon", "General icons"], ["image", "Upload"]].map(([k, l]) => (
          <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>
      {tab === "brand" && (
        <>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={name ? `Searching for “${name}”` : "Search logos"} aria-label="Search logos" />
          <div className="logo-grid">
            {found.map(({ exact, ...l }) => (
              <button key={l.title + l.hex} type="button" aria-pressed={same(l, value)} onClick={() => pick(l)} title={l.title}><Logo logo={l} /><span>{l.title}</span></button>
            ))}
          </div>
          {state === "done" && !found.length && <p className="hint">No brand logo called “{q}”. Pick a general icon, or upload the logo.</p>}
          {state === "failed" && <p className="err">The search didn’t load. Try typing again.</p>}
        </>
      )}
      {tab === "icon" && (
        <div className="logo-grid">
          {Object.entries(generalIcons).map(([k, { label }]) => {
            const l = { kind: "icon", name: k };
            return <button key={k} type="button" aria-pressed={same(l, value)} onClick={() => pick(l)}><Logo logo={l} /><span>{label}</span></button>;
          })}
        </div>
      )}
      {tab === "image" && (
        <div className="upload-logo">
          {value?.kind === "image" && <span className="on-dark"><Logo logo={value} /></span>}
          <label className="b">Choose a file<input type="file" accept=".svg,.png,.webp" onChange={upload} /></label>
          <p className="hint">SVG, PNG or WebP, under 100 KB. The site is dark, so use a light or colourful logo.</p>
        </div>
      )}
      {error && <p className="err" role="alert">{error}</p>}
    </div>
  );
}
