// src/components/site/nav.jsx
// Wide at the top of the page; folds into small floating pills once you scroll.
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Nav({ name, hasWork }) {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const check = () => setSmall(scrollY > 90);
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);
  return (
    <nav className="nav" aria-label="Main" data-small={small}>
      <Link href="/" className="nav-name">{name}</Link>
      <div className="nav-links">
        {hasWork && <Link href="/#work">Work</Link>}
        <Link href="/#skills">Skills</Link>
        <Link href="/#about">About</Link>
      </div>
      <Link href="/#contact" className="nav-contact">Contact</Link>
    </nav>
  );
}
