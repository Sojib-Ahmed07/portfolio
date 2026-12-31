// src/components/site/cursor.jsx
// The site's own cursor: a blinking code caret between two brackets, [|].
// The caret is always exactly where the mouse is. The brackets follow softly, close when you press, wrap around links,
// buttons and skills, and open wide over the portrait. Over a project they say "open".
// Only for a real mouse. Touch, text boxes and visitors who asked for less motion keep the normal cursor.
"use client";
import gsap from "gsap";
import { useEffect, useRef } from "react";

const WRAP = "a, button, .skill-row li";

export function Cursor() {
  const root = useRef(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current, page = document.documentElement;
    const [left, right, caret, word] = el.children;
    let x = 0, y = 0, on = false, target = null, mode = "", down = false, moved = 0, check = false;
    const b = { l: 0, r: 0, y: 0, h: 20 }; // the brackets now: left, right, middle, height

    const show = (yes) => {
      if (on === yes) return;
      on = yes;
      page.classList.toggle("own-cursor", yes);
      el.dataset.on = yes;
      if (yes) Object.assign(b, { l: x, r: x, y, h: 8 }); // they open from the point where the mouse came in
    };
    // what is under the mouse
    const look = (under) => {
      if (!under?.closest) return;
      const typing = under.closest("input, textarea, select");
      target = typing ? null : under.closest(WRAP);
      mode = typing ? "type" : under.closest(".project") ? "open" : target ? "wrap" : under.closest(".stage[data-face]") ? "face" : "";
      el.dataset.mode = mode;
      el.dataset.dark = !under.closest(".contact") && !!under.closest(".btn-main, .nav-contact:hover");
      el.dataset.paper = !!under.closest(".contact");
    };
    const move = (e) => {
      if (e.pointerType !== "mouse") return show(false);
      x = e.clientX; y = e.clientY; moved = gsap.ticker.time;
      show(true);
      look(e.target);
    };
    const press = () => { down = true; }, release = () => { down = false; };
    const out = (e) => { if (!e.relatedTarget) show(false); };
    const scrolled = () => { check = true; }; // the page moves under a resting mouse

    const tick = (t, ms) => {
      if (!on) return;
      if (check) { check = false; look(document.elementFromPoint(x, y)); }
      if (target && !target.isConnected) { target = null; mode = el.dataset.mode = ""; }
      let gap = mode === "face" ? 46 : mode === "open" ? 38 : 11, h = mode === "face" ? 74 : mode === "open" ? 34 : 22;
      let to = { l: x - gap, r: x + gap, y, h };
      if (mode === "wrap") {
        // a link can run over two lines: wrap the line under the mouse
        const rows = [...target.getClientRects()];
        const r = rows.find((k) => y >= k.top - 2 && y <= k.bottom + 2 && x >= k.left - 2 && x <= k.right + 2) || rows[0];
        const room = target.matches(".btn") ? 4 : 9; // buttons stand close together
        if (r) to = { l: r.left - room + (x - r.left - r.width / 2) * 0.05, r: r.right + room + (x - r.left - r.width / 2) * 0.05, y: r.top + r.height / 2 + (y - r.top - r.height / 2) * 0.08, h: Math.min(r.height + 4, 64) };
      }
      if (down) { to.l += 5; to.r -= 5; to.h *= 0.86; }
      const k = 1 - Math.exp(-Math.min(ms, 50) / (mode === "wrap" ? 62 : 42));
      for (const n in to) b[n] += (to[n] - b[n]) * k;
      const top = b.y - b.h / 2;
      left.style.transform = `translate3d(${b.l - 7}px, ${top}px, 0)`;
      right.style.transform = `translate3d(${b.r}px, ${top}px, 0)`;
      left.style.height = right.style.height = `${b.h}px`;
      caret.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      word.style.transform = `translate3d(${(b.l + b.r) / 2}px, ${b.y}px, 0)`;
      el.toggleAttribute("data-idle", t - moved > 0.5);
    };
    gsap.ticker.add(tick);

    const quiet = { passive: true };
    addEventListener("pointermove", move, quiet);
    addEventListener("pointerdown", press, quiet);
    addEventListener("pointerup", release, quiet);
    addEventListener("pointercancel", release, quiet);
    addEventListener("scroll", scrolled, quiet);
    document.addEventListener("mouseout", out, quiet);
    return () => {
      show(false);
      gsap.ticker.remove(tick);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", press);
      removeEventListener("pointerup", release);
      removeEventListener("pointercancel", release);
      removeEventListener("scroll", scrolled);
      document.removeEventListener("mouseout", out);
    };
  }, []);

  return (
    <div className="cursor" ref={root} aria-hidden="true">
      <i className="cursor-l" /><i className="cursor-r" /><i className="cursor-caret"><b /></i><i className="cursor-word"><b>open</b></i>
    </div>
  );
}
