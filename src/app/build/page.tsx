import type { Metadata } from "next";
import { Suspense } from "react";
import BoxBuilderPage from "@/components/build/BoxBuilder";

export const metadata: Metadata = { title: "Build a Box" };

// The unique feature: drag-and-drop dessert box builder.
// It reads ?template= with useSearchParams(), so it renders inside <Suspense>.
export default function BuildPage() {
  return (
    <Suspense fallback={<div className="build" aria-busy="true" style={{ minHeight: "80vh" }} />}>
      <BoxBuilderPage />
    </Suspense>
  );
}
