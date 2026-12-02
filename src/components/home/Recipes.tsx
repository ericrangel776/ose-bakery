"use client";

// Recipes (emailed) and DIY baking kits. (prototype `ig`)
// variant="home" is the home-page section (with a link to /recipes);
// variant="page" is the grid on /recipes, under that page's own heading.

import Link from "next/link";
import { RECIPES_AND_KITS } from "@/lib/data";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { Photo } from "../decor";

export default function Recipes({ variant = "home" }: { variant?: "home" | "page" }) {
  const onPage = variant === "page";
  const { addToCart } = useStore();
  return (
    <section id="recipes" className={"container " + (onPage ? "recipes-page__grid" : "home-section")}>
      {!onPage && (
        <div className="section-head">
          <div>
            <h2 className="section-title">Recipes &amp; baking kits</h2>
            <p className="recipes__note">Recipes you buy arrive by email straight away.</p>
          </div>
          <Link href="/recipes">Browse all</Link>
        </div>
      )}
      <div className="grid-4">
        {RECIPES_AND_KITS.map((r) => (
          <article key={r.id} className="recipe card lift">
            <Photo src={r.img} alt="" className="recipe__photo" />
            <span className="recipe__type" style={{ background: r.badgeBg, color: r.badgeFg }}>
              {r.badge}
            </span>
            <h3>{r.name}</h3>
            <p>{r.desc}</p>
            <div className="recipe__foot">
              <strong>{r.price ? money(r.price) : "Free"}</strong>
              <button
                type="button"
                className="btn pill pill--ghost pill--sm"
                onClick={() =>
                  r.price &&
                  addToCart({ key: r.id, name: r.name, sub: r.badge, unitPrice: r.price, tile: r.circle, img: r.img })
                }
              >
                {r.cta}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
