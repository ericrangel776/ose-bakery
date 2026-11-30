import type { Metadata } from "next";
import { Suspense } from "react";
import AuthPanel from "@/components/login/AuthPanel";

export const metadata: Metadata = { title: "Sign in" };

// AuthPanel reads ?tab= and ?next= with useSearchParams(), so it renders inside <Suspense>.
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="auth" aria-busy="true" />}>
      <AuthPanel />
    </Suspense>
  );
}
