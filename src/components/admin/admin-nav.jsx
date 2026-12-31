// src/components/admin/admin-nav.jsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [["/admin/projects", "Projects"], ["/admin/skills", "Skills"], ["/admin/profile", "Profile"], ["/admin/messages", "Messages"]];
export function AdminNav({ unread }) {
  const path = usePathname();
  return (
    <nav aria-label="Admin">
      {items.map(([href, label]) => (
        <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
          {label}{label === "Messages" && unread > 0 && <span className="count">{unread}</span>}
        </Link>
      ))}
    </nav>
  );
}
