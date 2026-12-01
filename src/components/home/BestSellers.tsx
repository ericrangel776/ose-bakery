"use client";

// Horizontal scroller of featured products. (prototype `tg`)
// Looks products up through the store so admin edits/hiding apply here too.

import Link from "next/link";
import { useState } from "react";
import { FEATURED_IDS } from "@/lib/data";
import { productCartLine } from "@/lib/products";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import ProductCard from "../ProductCard";

export default function BestSellers() {
  const { addToCart, getProduct } = useStore();
  // Which cards show "Added" (keyed by product id).
  const [added, setAdded] = useState<Record<string, boolean>>({});

  const products = FEATURED_IDS.map(getProduct).filter((p): p is Product => !!p && p.available !== false);

  return (
    <section className="container home-section">
      <div className="section-head">
        <div className="heading-row">
          <h2 className="section-title">Best sellers</h2>
          <span className="hand heading-row__note">the ones that sell out first</span>
        </div>
        <Link href="/shop">Shop all</Link>
      </div>
      <div className="scroller">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            variant="best"
            added={!!added[p.id]}
            onAdd={() => {
              addToCart(productCartLine(p));
              setAdded((a) => ({ ...a, [p.id]: true }));
            }}
          />
        ))}
      </div>
    </section>
  );
}
