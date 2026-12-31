// src/components/site/contact-form.jsx
"use client";
import { useSave } from "@/components/use-save";
import { sendMessage } from "@/lib/actions/contact";

export function ContactForm() {
  const { pending, save, result, error, fields } = useSave();
  if (result?.ok) return <p className="sent" role="status">Message sent. I’ll reply to your email.</p>;
  const field = (name, label, props = {}, Tag = "input") => (
    <div className="field">
      <label htmlFor={`c-${name}`}>{label}</label>
      <Tag id={`c-${name}`} name={name} required aria-invalid={!!fields[name]} aria-describedby={fields[name] ? `c-${name}-e` : undefined} {...props} />
      {fields[name] && <p className="err" id={`c-${name}-e`}>{fields[name]}</p>}
    </div>
  );
  return (
    <form className="contact-form" noValidate onSubmit={(e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.currentTarget));
      save(() => sendMessage(data));
    }}>
      {field("name", "Your name", { autoComplete: "name", maxLength: 80 })}
      {field("email", "Your email", { type: "email", autoComplete: "email", maxLength: 200 })}
      {field("body", "What do you need?", { rows: 5, maxLength: 4000 }, "textarea")}
      <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error && <p className="err" role="alert">{error}</p>}
      <button className="btn btn-main" disabled={pending}>{pending ? "Sending" : "Send message"}</button>
    </form>
  );
}
