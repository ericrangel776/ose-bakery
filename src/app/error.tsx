"use client"; // Error boundaries must be client components.

// Shown instead of a page when it throws while rendering. The root layout
// (header, footer, cart) stays on screen, so shoppers keep their way around.
// Styled like not-found.tsx so failures still look like part of the site.

import Link from "next/link";
import { useEffect } from "react";

export default function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Until there's an error-reporting service, at least leave a trace in the console.
    console.error(error);
  }, [error]);

  return (
    <main className="container" style={{ padding: "80px 20px", minHeight: "50vh" }}>
      <h1>Something went wrong</h1>
      <p style={{ margin: "16px 0 24px" }}>
        This page hit a problem while loading. Your cart is safe; try again, or head back to the shop.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button type="button" className="btn pill pill--primary" onClick={() => retry()}>
          Try again
        </button>
        <Link href="/shop" className="btn pill pill--ghost">
          Back to the shop
        </Link>
      </div>
    </main>
  );
}
