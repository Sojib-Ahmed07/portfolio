// src/components/admin/image-field.jsx
"use client";
import { useState } from "react";
import { img } from "@/lib/images";
import { signUpload } from "@/lib/actions/admin";
import { Field } from "./bits";

export async function uploadImage(file) {
  if (!file.type.startsWith("image/")) throw new Error("Choose a picture file.");
  if (file.size > 10 * 1024 * 1024) throw new Error("That picture is over 10 MB. Use a smaller one.");
  const s = await signUpload();
  if (s.error) throw new Error(s.error);
  const body = new FormData();
  body.append("file", file);
  body.append("api_key", s.key);
  body.append("folder", s.folder);
  body.append("timestamp", s.timestamp);
  body.append("signature", s.signature);
  const r = await fetch(`https://api.cloudinary.com/v1_1/${s.cloud}/image/upload`, { method: "POST", body });
  if (!r.ok) throw new Error("The upload didn’t work. Check the Cloudinary keys and try again.");
  return (await r.json()).secure_url;
}
export function ImageField({ id, label, hint, value, onChange, uploads, error }) {
  const [busy, setBusy] = useState(false);
  const [bad, setBad] = useState("");
  async function choose(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true); setBad("");
    try { onChange(await uploadImage(file)); } catch (err) { setBad(err.message); }
    setBusy(false);
  }
  return (
    <Field id={id} label={label} hint={hint} error={bad || error}>
      <div className="image-field">
        {/^(https?:\/\/|\/\w)/.test(value) && <img src={img(value, 300)} alt="" />}
        <input id={id} type="text" inputMode="url" value={value} onChange={(e) => onChange(e.target.value)} placeholder="https://" />
        {uploads && <label className="b">{busy ? "Uploading" : "Upload"}<input type="file" accept="image/*" onChange={choose} disabled={busy} /></label>}
      </div>
    </Field>
  );
}
