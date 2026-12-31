// src/app/robots.js
export default function robots() {
  return { rules: { userAgent: "*", allow: "/", disallow: "/admin" }, sitemap: `${process.env.BETTER_AUTH_URL}/sitemap.xml` };
}
