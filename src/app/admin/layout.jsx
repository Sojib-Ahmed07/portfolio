// src/app/admin/layout.jsx
import "@/styles/admin.css";
export const metadata = { title: { absolute: "Portfolio admin" }, robots: { index: false, follow: false } };
export default function AdminRoot({ children }) {
  return <div className="admin">{children}</div>;
}
