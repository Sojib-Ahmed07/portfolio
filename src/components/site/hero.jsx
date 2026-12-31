// src/components/site/hero.jsx
// The opening. Words on the left come into focus; on the right he is typed out in code, line by line.
// The pointer leaves a wake: letters are shoved aside and light up in editor colours, and the headline brightens too.
// Scrolling sends every line of code off sideways.
"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { createPortrait } from "./portrait-gl";

export function Hero({ name, role, headline, intro, hasWork }) {
  const root = useRef(null), holder = useRef(null);
  const [plain, setPlain] = useState(false); // no WebGL, or the visitor asked for less motion

  useEffect(() => {
    const el = root.current, stage = el.querySelector(".stage"), title = el.querySelector("h1");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setPlain(true); return; }
    gsap.registerPlugin(ScrollTrigger);
    const s = { in: 0, out: 0, kx: 0.25, ky: 0.1 };
    let gl = null, dead = false, visible = true, pointerAt = -10, over = 0;
    s.trail = new Float32Array(30); // the last 10 places of the pointer: x, y, strength
    const at = { x: 0.5, y: 0.5 }, head = { x: 0.5, y: 0.5 };
    let slot = 0;

    // where he stands, in screen pixels: x, y = top left of the picture, px = its size
    const place = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (w < 900) { const px = Math.min(w * 1.42, h * 0.78); return { w, h, px, x: w * 0.53 - px / 2, y: h * 0.1 - px * 0.11, floor: 0.68 }; }
      const px = Math.min(h * 1.2, w * 0.62);
      return { w, h, px, x: w * 0.745 - px * 0.49, y: Math.max(h * 0.13, h - px * 1.02) - px * 0.12, floor: 1.02 };
    };
    const box = () => { const { w, h, px, x, y, floor } = place(); return { x: x / w, y: y / h, w: px / w, h: px / h, floor: Math.min(floor, (y + px) / h) }; };

    const glow = { x: gsap.quickTo(s, "kx", { duration: 0.9, ease: "power3" }), y: gsap.quickTo(s, "ky", { duration: 0.9, ease: "power3" }) };

    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left - p.x) / p.px, y = (e.clientY - r.top - p.y) / p.px;
      pointerAt = gsap.ticker.time;
      if (!over) { head.x = x; head.y = y; }
      over = 1;
      at.x = x; at.y = y;
      glow.x(x); glow.y(y);
      stage.toggleAttribute("data-face", x > 0.3 && x < 0.68 && y > 0.12 && y < 0.62); // the cursor opens up over his face
    };
    stage.addEventListener("pointermove", move);
    const leave = () => { over = 0; stage.removeAttribute("data-face"); };
    stage.addEventListener("pointerleave", leave);

    // measured once, and again when the window changes
    let p, off;
    const measure = () => {
      p = place();
      const a = title.getBoundingClientRect(), b = stage.getBoundingClientRect();
      off = { x: p.x - (a.left - b.left), y: p.y - (a.top - b.top) };
    };
    measure();
    document.fonts?.ready.then(() => !dead && measure());
    let lx = 0, ly = 0;

    const tick = (t) => {
      if (!visible || dead) return;
      if (t - pointerAt > 5) { glow.x(0.5 + 0.45 * Math.sin(t * 0.4 - 1)); glow.y(0.14 + 0.1 * Math.sin(t * 0.55)); } // nobody moving: the light walks around him
      // the wake: a new mark whenever the pointer has moved on, older ones fade out
      const px = head.x, py = head.y;
      head.x += (at.x - head.x) * 0.22;
      head.y += (at.y - head.y) * 0.22;
      const calm = s.in < 0.98 || s.out > 0.02;
      for (let i = 2; i < 30; i += 3) s.trail[i] *= calm ? 0.8 : 0.955;
      const cur = slot * 3;
      if (over && !calm) {
        if (Math.hypot(head.x - s.trail[cur], head.y - s.trail[cur + 1]) > 0.035) slot = (slot + 1) % 10;
        const i = slot * 3, speed = Math.hypot(head.x - px, head.y - py);
        s.trail[i] = head.x; s.trail[i + 1] = head.y;
        s.trail[i + 2] = Math.min(1, Math.max(s.trail[i + 2], 0.8) + speed * 6);
      }
      const nx = s.kx * p.px + off.x, ny = s.ky * p.px + off.y;
      if (s.out < 0.4 && Math.hypot(nx - lx, ny - ly) > 6) { // repainting big letters is slow: only when the light really moved
        lx = nx; ly = ny;
        title.style.setProperty("--lx", `${Math.round(nx)}px`);
        title.style.setProperty("--ly", `${Math.round(ny)}px`);
      }
      gl?.draw(t);
    };
    gsap.ticker.add(tick);
    const watch = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    watch.observe(stage);
    const resize = () => { measure(); gl?.resize(); };
    addEventListener("resize", resize);

    const ctx = gsap.context(() => {
      gsap.timeline()
        .from("h1 b", { opacity: 0, filter: "blur(18px)", y: 34, duration: 1.15, ease: "power3.out", stagger: 0.075, clearProps: "all" }, 0.1)
        .add(() => title.classList.add("lit"))
        .from(".hero-more > *", { autoAlpha: 0, filter: "blur(8px)", y: 20, duration: 0.95, ease: "power3.out", stagger: 0.12, clearProps: "all" }, 0.85);
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 } })
        .to(s, { out: 1, duration: 0.86 }, 0.04)
        .to(".hero-text", { yPercent: -28, opacity: 0, filter: "blur(10px)", duration: 0.5 }, 0.08)
        .to({}, { duration: 0.1 });
    }, el);

    // A new canvas every time this runs. React runs effects twice in development, and a canvas whose graphics were
    // switched off once can't be used again (it turns into a white box).
    const canvas = document.createElement("canvas");
    canvas.style.visibility = "hidden";
    holder.current.append(canvas);
    canvas.addEventListener("webglcontextlost", () => !dead && setPlain(true)); // graphics driver restarted: show the still picture

    createPortrait(canvas, s, box)
      .then((made) => {
        if (dead) return made.destroy();
        gl = made;
        canvas.style.visibility = "";
        gsap.to(s, { in: 1, duration: 2.8, ease: "power1.inOut" });
      })
      .catch((e) => {
        if (dead) return;
        console.warn("Portrait animation is off:", e.message);
        setPlain(true);
      });

    return () => {
      dead = true;
      ctx.revert();
      gsap.ticker.remove(tick);
      gsap.killTweensOf(s);
      watch.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
      removeEventListener("resize", resize);
      gl?.destroy();
      canvas.remove();
    };
  }, []);

  return (
    <header className="hero" ref={root} data-plain={plain}>
      <div className="stage">
        <div className="hero-canvas" ref={holder} aria-hidden="true" hidden={plain} />
        {plain && <img className="hero-still" src="/portrait-code.webp" alt={name} />}
        <div className="hero-text">
          <h1>{headline.trim().split(/\s+/).map((w, i) => <span key={i}><b>{w}</b> </span>)}</h1>
          <div className="hero-more">
            <p>{intro || role}</p>
            <div className="hero-links">
              <a className="btn btn-main" href="#contact">Get in touch</a>
              <a className="btn btn-dim" href={hasWork ? "#work" : "#skills"}>{hasWork ? "See my work" : "See my skills"}</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
