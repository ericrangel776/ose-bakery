"use client";

// Shows its children only to admins; everyone else gets a "Staff only"
// screen with a demo-admin button. (prototype `Qd`)
// Client-side only: real access control moves to the server with the backend.

import Link from "next/link";
import type { ReactNode } from "react";
import { useStore } from "@/lib/store";

export default function AdminGate({ children }: { children: ReactNode }) {
  const { isAdmin, signIn, ready } = useStore();

  // The signed-in user loads from localStorage after the first render.
  if (!ready) return <main className="container admin-gate" aria-busy="true" style={{ minHeight: "60vh" }} />;
  if (isAdmin) return children;

  return (
    <main className="container admin-gate">
      <h1 className="section-title">Staff only</h1>
      <p className="lead">
        The admin dashboard is for OSE staff. This is a prototype, so you can try it as a demo admin.
      </p>
      <div className="admin-gate__ctas">
        <button
          type="button"
          className="btn pill pill--primary pill--lg"
          onClick={() => signIn({ name: "OSE Admin", email: "admin@ose-bakery.test", role: "admin" })}
        >
          Sign in as demo admin
        </button>
        <Link href="/" className="btn pill pill--ghost pill--lg">
          Back to the store
        </Link>
      </div>
    </main>
  );
}
