"use client";

// Shop filters sidebar + product grid. (prototype `ag`, sort options `lu`)
// Reads ?type= with useSearchParams, so the page wraps this in <Suspense>.

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ALLERGEN_LABELS, ALLERGENS, FLAVORS, PRODUCT_TYPES } from "@/lib/data";
import { productCartLine } from "@/lib/products";
import { useStore } from "@/lib/store";
import type { Product, ProductType } from "@/lib/types";
import ProductCard from "../ProductCard";

type SortKey = "best" | "low" | "high" | "newest";

const SORTS: Record<SortKey, { label: string; compare: (a: Product, b: Product, all: Product[]) => number }> = {
  best: { label: "Best sellers", compare: (a, b) => Number(!!b.best) - Number(!!a.best) },
  low: { label: "Price: low to high", compare: (a, b) => a.price - b.price },
  high: { label: "Price: high to low", compare: (a, b) => b.price - a.price },
  // Products added later (e.g. from the admin) sit at the end of the list.
  newest: { label: "Newest", compare: (a, b, all) => all.indexOf(b) - all.indexOf(a) },
};

type Toggles<K extends string> = Partial<Record<K, boolean>>;

const isProductType = (v: string | null): v is ProductType => PRODUCT_TYPES.some((t) => t.key === v);

/** Filter state for ?type=cookies -> { cookies: true }; no/unknown type -> nothing checked. */
const typesFromParam = (type: string | null): Toggles<ProductType> => (isProductType(type) ? { [type]: true } : {});

export default function ShopBrowser() {
  const { addToCart, openCart, allergies, toggleAllergy, clearAllergies, products } = useStore();
  const typeParam = useSearchParams().get("type");

  const [types, setTypes] = useState(() => typesFromParam(typeParam));
  const [flavors, setFlavors] = useState<Toggles<string>>({});
  const [sort, setSort] = useState<SortKey>("best");

  // When the URL's ?type= changes (e.g. clicking "Cakes" in the header while
  // already on /shop), reset the type checkboxes to match. Adjusting state
  // during render like this avoids an extra render pass from useEffect.
  const [prevTypeParam, setPrevTypeParam] = useState(typeParam);
  if (typeParam !== prevTypeParam) {
    setPrevTypeParam(typeParam);
    setTypes(typesFromParam(typeParam));
  }

  const clearAll = () => {
    setTypes({});
    setFlavors({});
    clearAllergies();
  };

  const results = useMemo(() => {
    const anyType = Object.values(types).some(Boolean);
    const anyFlavor = Object.values(flavors).some(Boolean);
    return products
      .filter((p) => {
        if (p.available === false) return false;
        if (anyType && !types[p.type]) return false;
        if (anyFlavor && !flavors[p.flavor]) return false;
        return !p.al.some((a) => allergies[a]); // hide anything on the allergy list
      })
      .sort((a, b) => SORTS[sort].compare(a, b, products));
  }, [types, flavors, allergies, sort, products]);

  return (
    <main className="container shop">
      <div className="shop__layout">
        <aside aria-label="Filters" className="filters">
          <div className="filters__head">
            <h2>Filters</h2>
            <button type="button" className="btn filters__clear" onClick={clearAll}>
              Clear all
            </button>
          </div>

          <fieldset className="filters__group">
            <legend>Dessert type</legend>
            {PRODUCT_TYPES.map((t) => (
              <label key={t.key} className="check">
                <input
                  type="checkbox"
                  checked={!!types[t.key]}
                  onChange={() => setTypes((s) => ({ ...s, [t.key]: !s[t.key] }))}
                />
                <span style={{ flex: 1 }}>{t.label}</span>
                <span className="filters__count">{products.filter((p) => p.type === t.key).length}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="filters__group">
            <legend>Flavor</legend>
            <div className="filters__chips">
              {FLAVORS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={"btn flavor-chip" + (flavors[f.key] ? " is-on" : "")}
                  aria-pressed={!!flavors[f.key]}
                  onClick={() => setFlavors((s) => ({ ...s, [f.key]: !s[f.key] }))}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="filters__group">
            <legend>Allergen-free</legend>
            <p className="filters__hint">Hide anything that contains:</p>
            {ALLERGENS.map((a) => (
              <label key={a} className="check">
                <input type="checkbox" checked={!!allergies[a]} onChange={() => toggleAllergy(a)} />
                <span>{ALLERGEN_LABELS[a]}</span>
              </label>
            ))}
          </fieldset>
        </aside>

        <section aria-label="Products" className="shop__results">
          <div className="shop__bar">
            <p aria-live="polite" className="shop__count">
              {results.length} {results.length === 1 ? "treat" : "treats"}
            </p>
            <label className="shop__sort">
              Sort by
              <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                {Object.entries(SORTS).map(([key, s]) => (
                  <option key={key} value={key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="shop__grid">
            {results.map((p) => (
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
          {results.length === 0 && (
            <div className="shop__empty">
              <p>No treats match those filters.</p>
              <button type="button" className="btn pill pill--ghost pill--md" onClick={clearAll}>
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
