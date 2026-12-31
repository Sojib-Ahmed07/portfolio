// src/app/not-found.jsx
import Link from "next/link";
import "@/styles/site.css";
export default function NotFound() {
  return (
    <main className="site lost">
      <h1>There’s nothing at this address.</h1>
      <Link className="btn btn-main" href="/">Go to the home page</Link>
    </main>
  );
}
