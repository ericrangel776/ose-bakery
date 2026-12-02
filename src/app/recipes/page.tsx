import type { Metadata } from "next";
import Link from "next/link";
import { Sprinkles } from "@/components/decor";
import Recipes from "@/components/home/Recipes";
import KitsAndSupplies from "@/components/recipes/KitsAndSupplies";

export const metadata: Metadata = { title: "Recipes & baking kits" };

// Recipes get their own page; the home page keeps a preview section that links here.
export default function RecipesPage() {
  return (
    <main>
      <section className="shop-hero">
        <Sprinkles count={14} seed={9} />
        <div className="container shop-hero__inner">
          <div>
            <p className="breadcrumb">
              <Link href="/">Home</Link> / Recipes
            </p>
            <h1>Recipes &amp; baking kits</h1>
            <p>Bake our treats at home. Recipes you buy arrive by email straight away.</p>
          </div>
        </div>
      </section>
      <Recipes variant="page" />
      <KitsAndSupplies />
    </main>
  );
}
