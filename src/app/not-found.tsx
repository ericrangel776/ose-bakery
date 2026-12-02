import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="container" style={{ padding: "80px 20px", minHeight: "50vh" }}>
      <h1>We couldn&apos;t find that page</h1>
      <p style={{ margin: "16px 0 24px" }}>It may have sold out, or the link is wrong.</p>
      <Link href="/shop" className="btn pill pill--primary">
        Back to the shop
      </Link>
    </main>
  );
}
