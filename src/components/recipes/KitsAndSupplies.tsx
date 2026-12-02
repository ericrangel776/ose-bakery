"use client";

// Kits and supplies from the catalog, shown under the recipes on /recipes.
// Reads the store's product list so products added in the admin show up too.

import Link from "next/link";
import { productCartLine } from "@/lib/products";
import { useStore } from "@/lib/store";
import ProductCard from "../ProductCard";

export default function KitsAndSupplies() {
  const { products, addToCart, openCart } = useStore();
  const items = products.filter((p) => p.type === "kits" || p.type === "supplies");
  if (items.length === 0) return null;

  return (
    <section className="container home-section recipes-page__shop">
      <div className="section-head">
        <div>
          <h2 className="section-title">Kits &amp; supplies</h2>
          <p className="recipes__note">Everything you need to bake and decorate at home.</p>
        </div>
        <Link href="/shop?type=kits">Shop all</Link>
      </div>
      <div className="shop__grid">
        {items.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAdd={() => {
              addToCart(productCartLine(p));
              openCart();
            }}
          />
        ))}
      </div>
    </section>
  );
}
