import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth/session";
import LoginForm from "./LoginForm";

export const metadata = { title: "Sign in" };

/** Someone who is already signed in goes straight to the dashboard. */
async function RedirectIfSignedIn() {
  if (await getCurrentAdmin()) redirect("/admin");
  return null;
}

export default function AdminLoginPage() {
  return (
    <main className="admin-auth">
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>

      <div className="admin-card admin-auth-card">
        <p className="admin-brand">APRF Admin</p>
        <h1>Sign in</h1>
        <p className="admin-muted">For APRF staff who manage the website content.</p>
        <LoginForm />
        <Link href="/" className="admin-link">
          ← Back to the website
        </Link>
      </div>
    </main>
  );
}
