import type { Metadata } from "next";
import { Suspense } from "react";
import AdminDashboardPage from "@/components/admin/AdminDashboard";

export const metadata: Metadata = { title: "Admin" };

// The dashboard reads ?tab= and ?saved= with useSearchParams(), so it renders inside <Suspense>.
export default function AdminPage() {
  return (
    <Suspense fallback={<main className="container admin-gate" aria-busy="true" style={{ minHeight: "60vh" }} />}>
      <AdminDashboardPage />
    </Suspense>
  );
}
