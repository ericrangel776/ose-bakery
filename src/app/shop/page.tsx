import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Sprinkles } from "@/components/decor";
import ShopBrowser from "@/components/shop/ShopBrowser";

export const metadata: Metadata = { title: "Shop" };

// The hero is static and prerendered. ShopBrowser reads ?type= with
// useSearchParams(), so it sits in a <Suspense> boundary and renders in the
// browser; the fallback keeps the page height steady until it does.
export default function ShopPage() {
  return (
    <>
      <section className="shop-hero">
        <Sprinkles count={14} seed={5} />
        <div className="container shop-hero__inner">
          <div>
            <p className="breadcrumb">
              <Link href="/">Home</Link> / Shop
            </p>
            <h1>Shop all treats</h1>
            <p>Cookies, cupcakes and cakes baked to order, plus kits and supplies for baking at home.</p>
          </div>
        </div>
      </section>
      <Suspense fallback={<main className="container shop" aria-busy="true" style={{ minHeight: "60vh" }} />}>
        <ShopBrowser />
      </Suspense>
    </>
  );
}
