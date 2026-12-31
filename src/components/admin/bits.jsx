// src/components/admin/bits.jsx
"use client";
import { ArrowDown, ArrowUp, X } from "lucide-react";
import { useEffect, useRef } from "react";

export function Field({ id, label, hint, error, children }) {
  return (
    <div className="field" data-bad={!!error}>
      {label && <label htmlFor={id}>{label}</label>}
      {children}
      {error ? <p className="err">{error}</p> : hint && <p className="hint">{hint}</p>}
    </div>
  );
}
export function Check({ label, hint, ...props }) {
  return <label className="check"><input type="checkbox" {...props} /><span>{label}{hint && <small>{hint}</small>}</span></label>;
}
export function Dialog({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-label={title}>
      <div className="dialog-head"><h2>{title}</h2><button type="button" className="ib" onClick={() => ref.current.close()} aria-label="Close"><X /></button></div>
      {children}
    </dialog>
  );
}
/** Up and down buttons. onMove(from, to) */
export function Move({ i, n, onMove, name, disabled }) {
  return (
    <>
      <button type="button" className="ib" disabled={disabled || i === 0} onClick={() => onMove(i, i - 1)} aria-label={`Move ${name} up`} title="Move up"><ArrowUp /></button>
      <button type="button" className="ib" disabled={disabled || i === n - 1} onClick={() => onMove(i, i + 1)} aria-label={`Move ${name} down`} title="Move down"><ArrowDown /></button>
    </>
  );
}
export function moved(list, from, to) {
  const a = [...list];
  a.splice(to, 0, a.splice(from, 1)[0]);
  return a;
}
