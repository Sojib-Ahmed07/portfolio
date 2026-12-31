// src/components/site/smooth.jsx
// Softer wheel scrolling, headings that come into focus, and lines that draw themselves.
// All off when the visitor asked for less motion.
"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Smooth() {
  const path = usePathname();

  useEffect(() => {
    if (calm()) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.11, anchors: true });
    const tick = (t) => lenis.raf(t * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  useEffect(() => {
    if (calm()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const at = (trigger, start = "top 84%") => ({ trigger, start, once: true });
      gsap.utils.toArray(".section > h2, .contact h2").forEach((h) =>
        gsap.from(h, { opacity: 0, filter: "blur(16px)", y: 30, duration: 1.1, ease: "power3.out", clearProps: "all", scrollTrigger: at(h) }));
      gsap.utils.toArray(".skill-row").forEach((r) => {
        gsap.fromTo(r, { "--draw": 0 }, { "--draw": 1, duration: 1.3, ease: "expo.out", scrollTrigger: at(r, "top 90%") });
        gsap.from(r.querySelectorAll("h3, li"), { opacity: 0, y: 14, duration: 0.6, ease: "power2.out", stagger: 0.022, clearProps: "all", scrollTrigger: at(r, "top 86%") });
      });
    });
    return () => ctx.revert();
  }, [path]);
  return null;
}
