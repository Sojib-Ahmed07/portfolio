// src/app/(site)/layout.jsx
import { Cursor } from "@/components/site/cursor";
import { Smooth } from "@/components/site/smooth";
import "@/styles/site.css";

export const revalidate = 3600; // saving anything in the admin panel refreshes the pages at once

export default function SiteLayout({ children }) {
  return <div className="site"><Smooth />{children}<Cursor /></div>;
}
