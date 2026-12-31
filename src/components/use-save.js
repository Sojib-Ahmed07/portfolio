// src/components/use-save.js
"use client";
import { useState, useTransition } from "react";

/** Runs a server action. Typed values stay in the form when something is wrong. */
export function useSave() {
  const [pending, start] = useTransition();
  const [result, setResult] = useState(null);
  const save = (action, onOk) =>
    start(async () => {
      let r;
      try { r = await action(); } catch { r = { ok: false, error: "No connection. Try again." }; }
      setResult(r);
      if (r.ok) onOk?.(r);
    });
  return { pending, save, result, error: result?.ok === false ? result.error : null, fields: result?.fields ?? {}, clear: () => setResult(null) };
}
