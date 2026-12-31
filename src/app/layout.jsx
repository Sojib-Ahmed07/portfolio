// src/app/layout.jsx
import "@fontsource-variable/mona-sans/wdth.css";
import { getProfile } from "@/lib/queries";

export async function generateMetadata() {
  const p = await getProfile();
  const title = p.role ? `${p.name}, ${p.role.toLowerCase()}` : p.name;
  const base = process.env.BETTER_AUTH_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(base),
    title: { default: title, template: `%s | ${p.name}` },
    description: p.intro || p.headline,
    openGraph: { title, description: p.headline, type: "website", ...(p.photoUrl && { images: [p.photoUrl] }) },
  };
}
export const viewport = { themeColor: "#0a0a0b" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
