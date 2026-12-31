// src/app/sitemap.js
import { getPublishedProjects } from "@/lib/queries";
export const revalidate = 3600;
export default async function sitemap() {
  const base = process.env.BETTER_AUTH_URL;
  const list = await getPublishedProjects();
  return [{ url: base }, ...(list.length ? [{ url: `${base}/work` }] : []), ...list.map((p) => ({ url: `${base}/work/${p.slug}`, lastModified: p.updatedAt }))];
}
