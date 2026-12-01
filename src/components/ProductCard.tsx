// Product card used by the home page best sellers and the shop grid. (prototype `Fa`)
// No hooks, so it can be rendered by server or client components; the parent
// owns the "added" state and the onAdd handler.

import Link from "next/link";
import { ALLERGEN_LABELS } from "@/lib/data";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";
import { Photo } from "./decor";

interface ProductCardProps {
  product: Product;
  /** "best" = home page scroller (price sticker, best-seller qty label) */
  variant?: "shop" | "best";
  added?: boolean;
  onAdd?: () => void;
}

export default function ProductCard({ product, variant = "shop", added = false, onAdd }: ProductCardProps) {
  const isBest = variant === "best";
  const qtyLabel = isBest ? (product.bestQty ?? product.qty) : product.qty;
  const allergens = product.al.map((a) => ALLERGEN_LABELS[a]);
  const href = `/product/${product.id}`;
  const showFrom = !isBest && product.kind === "cake"; // cakes come in sizes

  return (
    <article className={"product-card card lift product-card--" + variant}>
      <Link href={href} aria-label={`${product.name} details`} className="product-card__media">
        {product.img && <Photo src={product.img} alt="" className="product-card__photo" />}
        {product.best && !isBest && <span className="product-card__badge">Best seller</span>}
      </Link>
      {isBest && (
        <span className="sticker product-card__sticker" aria-hidden="true">
          ${product.price}
        </span>
      )}
      <div className="product-card__body">
        <h3>
          <Link href={href}>{product.name}</Link>
        </h3>
        <span className="product-card__qty">{qtyLabel}</span>
        <div className="product-card__tags">
          {allergens.length ? (
            <span className="product-card__contains">Contains {allergens.join(", ").toLowerCase()}</span>
          ) : (
            <span className="tag tag--free">Top-8 allergen free</span>
          )}
        </div>
      </div>
      <div className="product-card__foot">
        <span className="product-card__price">
          {showFrom && <small>From</small>}
          {money(product.price)}
        </span>
        <button
          type="button"
          className={"btn pill pill--sm product-card__add" + (added ? " is-added" : "")}
          onClick={onAdd}
          aria-label={`Add ${product.name} to cart`}
        >
          {added ? "Added" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
