// src/components/admin/login-form.jsx
"use client";
import { useState } from "react";

export function LoginForm() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.currentTarget));
    setPending(true); setError("");
    try {
      const r = await fetch("/api/auth/sign-in/email", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      if (r.ok) { window.location.href = "/admin"; return; }
      setError(r.status === 429 ? "Too many tries. Wait five minutes, then try again." : r.status < 500 ? "That email and password don’t match." : "Sign-in isn’t working. Check the database settings.");
    } catch { setError("No connection. Try again."); }
    setPending(false);
  }
  return (
    <form onSubmit={submit} className="stack">
      <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="username" required /></div>
      <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
      {error && <p className="err" role="alert">{error}</p>}
      <button className="b b-main" disabled={pending}>{pending ? "Signing in" : "Sign in"}</button>
    </form>
  );
}
