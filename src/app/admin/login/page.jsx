// src/app/admin/login/page.jsx
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { getAdmin } from "@/lib/auth";
export default async function Login() {
  if (await getAdmin()) redirect("/admin");
  return <main className="login"><h1>Sign in to your portfolio</h1><LoginForm /></main>;
}
