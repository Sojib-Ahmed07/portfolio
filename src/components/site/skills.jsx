// src/components/site/skills.jsx
"use client";
import Link from "next/link";
import { useState } from "react";
import { brandTint, Logo } from "@/components/logo";

export function Skills({ groups, projectsBySkill }) {
  const [active, setActive] = useState(null);
  return (
    <div className="skills" data-active={active !== null} onPointerLeave={() => setActive(null)}>
      {groups.map((g) => {
        const current = g.skills.find((s) => s.id === active);
        const allLearning = g.skills.every((s) => s.learning); // say it once, next to the group name
        const used = current ? projectsBySkill[current.id] : null;
        return (
          <div className="skill-row" key={g.id}>
            <h3>{g.name}{allLearning && <small>learning now</small>}</h3>
            <div>
              <ul>
                {g.skills.map((s) => {
                  const hasWork = !!projectsBySkill[s.id];
                  const inner = (
                    <>
                      <Logo logo={s.logo} />
                      <span>{s.name}</span>
                      {s.learning && !allLearning && <small>learning</small>}
                    </>
                  );
                  return (
                    <li key={s.id} className={active === s.id ? "on" : ""} style={{ "--tint": brandTint(s.logo) ?? "var(--text)" }}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(s.id)}>
                      {hasWork ? (
                        <button type="button" aria-expanded={active === s.id} onFocus={() => setActive(s.id)} onClick={() => setActive(s.id)}>{inner}</button>
                      ) : inner}
                    </li>
                  );
                })}
              </ul>
              {used && (
                <p className="skill-used">
                  Used in{" "}
                  {used.map((p, i) => <span key={p.slug}>{i > 0 && ", "}<Link href={`/work/${p.slug}`}>{p.title}</Link></span>)}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
