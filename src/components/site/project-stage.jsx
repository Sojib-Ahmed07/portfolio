// src/components/site/project-stage.jsx
// A project's pictures on a small stage: the cover as a wide screen and, when one of the "More pictures" is tall,
// that one as a phone in front of it. The glow behind them is the cover itself, blurred, so every project brings its
// own colours. While scrolling, the screen tilts upright and the phone rises faster than the screen.
"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { img } from "@/lib/images";

export function ProjectStage({ title, coverUrl, gallery = [] }) {
  const root = useRef(null);
  const [phone, setPhone] = useState("");

  // the first tall picture, looked up when the project comes near
  useEffect(() => {
    if (!gallery.length) return;
    let dead = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      for (const g of gallery) {
        const tall = await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i.naturalHeight > i.naturalWidth * 1.4); i.onerror = () => ok(false); i.src = img(g, 700); });
        if (dead) return;
        if (tall) return setPhone(g);
      }
    }, { rootMargin: "60% 0px" });
    io.observe(root.current);
    return () => { dead = true; io.disconnect(); };
  }, [gallery]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(".stage-screen", { yPercent: 16, rotateX: 24, scale: 0.9 }, { yPercent: 0, rotateX: 0, scale: 1, ease: "power1.out", scrollTrigger: { trigger: el, start: "top 98%", end: "top 18%", scrub: 0.5 } });
      gsap.fromTo(".stage-glow", { opacity: 0.25 }, { opacity: 0.8, ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 25%", scrub: 0.5 } });
      if (phone) gsap.fromTo(".stage-phone", { yPercent: 62 }, { yPercent: -7, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "bottom 45%", scrub: 0.7 } });
    }, el);
    return () => ctx.revert();
  }, [phone]);

  return (
    <div className="project-cover" ref={root} data-phone={!!phone}>
      {coverUrl ? (
        <>
          <img className="stage-glow" src={img(coverUrl, 400)} alt="" aria-hidden="true" loading="lazy" />
          <div className="stage-screen"><img src={img(coverUrl, 1800)} alt="" loading="lazy" /></div>
          {phone && <div className="stage-phone"><img src={img(phone, 700)} alt="" /></div>}
        </>
      ) : <span aria-hidden="true">{title}</span>}
    </div>
  );
}
