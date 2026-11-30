"use client";

// Product details. (prototype `ug` lookup + `cg` details, pairings `og`)
// Looks the product up in the client store so products created or edited
// in the admin (saved in localStorage) work too.

import Link from "next/link";
import { useState } from "react";
import { ALLERGEN_LABELS, CAKE_SIZES, FEATURED_IDS, PAIRINGS, PRODUCT_TYPES } from "@/lib/data";
import { money } from "@/lib/format";
import { cakePrice, tileColor } from "@/lib/products";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import { Photo } from "../decor";
import { CheckIcon, PencilIcon, TruckIcon, WarnIcon } from "../icons";

export default function ProductView({ id }: { id: string }) {
  const { getProduct, ready } = useStore();
  const product = getProduct(id);

  if (!product) {
    // Admin-created products only exist after localStorage loads, so wait
    // for that before saying the product doesn't exist.
    if (!ready) return <main className="container product" aria-busy="true" style={{ minHeight: "60vh" }} />;
    return (
      <main className="container product" style={{ textAlign: "center" }}>
        <h1 className="section-title" style={{ margin: "40px 0 12px" }}>
          We couldn&apos;t find that treat
        </h1>
        <p className="lead">It may have sold out or been removed.</p>
        <p>
          <Link href="/shop" className="btn pill pill--primary pill--lg" style={{ marginTop: 20 }}>
            Back to the shop
          </Link>
        </p>
      </main>
    );
  }

  // key: a different product gets fresh size/quantity/photo state.
  return <ProductDetails key={product.id} product={product} />;
}

function ProductDetails({ product: p }: { product: Product }) {
  const { addToCart, allergies, getProduct } = useStore();
  const isCake = p.kind === "cake";
  const photos = p.gallery ?? (p.img ? [p.img] : []);

  const [sizeIndex, setSizeIndex] = useState(p.defaultSize ?? 1); // 8" unless the data says otherwise
  const [qty, setQty] = useState(1);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [addedMessage, setAddedMessage] = useState<string | null>(null);

  const size = CAKE_SIZES[sizeIndex];
  const unitPrice = isCake ? cakePrice(p, sizeIndex) : p.price;
  const subLabel = isCake ? `${size.label} · ${size.serves.toLowerCase()}` : p.qty;
  const typeLabel = PRODUCT_TYPES.find((t) => t.key === p.type)?.label ?? "Shop";
  const conflicts = p.al.filter((a) => allergies[a]).map((a) => ALLERGEN_LABELS[a]);
  const pairs = (PAIRINGS[p.id] ?? FEATURED_IDS.filter((id) => id !== p.id).slice(0, 3))
    .map(getProduct)
    .filter((x): x is Product => !!x);

  const add = () => {
    addToCart(
      {
        // Each cake size is its own cart line.
        key: isCake ? `${p.id}-${size.label}` : p.id,
        name: p.name,
        sub: subLabel,
        unitPrice,
        tile: tileColor(p.tile),
        img: p.img,
      },
      qty,
    );
    setAddedMessage(isCake ? `${qty} × ${size.label} cake` : `${qty} × ${p.name}`);
  };

  return (
    <main className="container product">
      <p className="breadcrumb product__crumb">
        <Link href="/">Home</Link> / <Link href={`/shop?type=${p.type}`}>{typeLabel}</Link> / {p.name}
      </p>

      <div className="product__layout">
        <div className="gallery">
          <div className="gallery__main">
            {photos[photoIndex] && <Photo src={photos[photoIndex]} alt={p.name} className="gallery__photo" eager />}
            {p.best && <span className="gallery__badge">Best seller</span>}
          </div>
          {photos.length > 1 && (
            <div className="gallery__thumbs">
              {photos.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={"btn" + (i === photoIndex ? " is-on" : "")}
                  aria-label={`View photo ${i + 1}`}
                  aria-pressed={i === photoIndex}
                  onClick={() => setPhotoIndex(i)}
                >
                  <Photo src={src} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product__details">
          <div className="product__intro">
            <h1>{p.name}</h1>
            {p.desc && <p className="lead">{p.desc}</p>}
          </div>

          <div className="product__price">
            <span aria-live="polite">{money(unitPrice)}</span>
            <span>{isCake ? size.serves : p.qty}</span>
          </div>

          {isCake && (
            <div>
              <div className="product__label-row">
                <span id="szl">Cake size</span>
                <a href="#details">Size guide</a>
              </div>
              <div role="radiogroup" aria-labelledby="szl" className="size-grid">
                {CAKE_SIZES.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    role="radio"
                    aria-checked={i === sizeIndex}
                    className={"btn size-option" + (i === sizeIndex ? " is-on" : "")}
                    onClick={() => {
                      setSizeIndex(i);
                      setAddedMessage(null);
                    }}
                  >
                    <span className="size-option__label">{s.label}</span>
                    <span className="size-option__price">{money(cakePrice(p, i))}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="product__buy">
            <div className="stepper stepper--lg">
              <button
                type="button"
                className="btn"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span aria-live="polite" aria-label={`Quantity ${qty}`}>
                {qty}
              </span>
              <button
                type="button"
                className="btn"
                onClick={() => setQty((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button type="button" className="btn pill pill--primary product__add" onClick={add}>
              Add to cart · {money(unitPrice * qty)}
            </button>
          </div>

          {addedMessage && (
            <div className="pop product__added" role="status">
              <span>
                <CheckIcon size={18} /> Added {addedMessage} to your cart.
              </span>
              <Link href="/checkout">Go to checkout →</Link>
            </div>
          )}

          <div className="product__allergens">
            <span className="product__label">Allergens</span>
            <div className="contains">
              {p.al.map((a) => (
                <span key={a} className={"tag" + (allergies[a] ? " tag--hit" : "")}>
                  Contains {ALLERGEN_LABELS[a].toLowerCase()}
                </span>
              ))}
              <span className="tag tag--free">Nut-free kitchen</span>
            </div>
            {conflicts.length > 0 && (
              <p role="alert" className="product__conflict">
                <WarnIcon />
                <span>
                  Contains {conflicts.join(", ").toLowerCase()}, which {conflicts.length === 1 ? "is" : "are"} on your
                  allergy list.
                </span>
              </p>
            )}
          </div>

          <div className="perks">
            <div className="perk">
              <TruckIcon />
              <span>
                <strong>Local delivery</strong>
                Choose a date and time window at checkout
              </span>
            </div>
            {isCake && (
              <div className="perk">
                <PencilIcon />
                <span>
                  <strong>Free message on top</strong>
                  Add it in the gift message at checkout
                </span>
              </div>
            )}
          </div>

          <div className="accordion" id="details">
            <details>
              <summary>
                Ingredients<span aria-hidden="true">+</span>
              </summary>
              <p>[Full ingredient list]</p>
            </details>
            <details>
              <summary>
                Storage &amp; serving<span aria-hidden="true">+</span>
              </summary>
              <p>[Storage and serving instructions]</p>
            </details>
          </div>
        </div>
      </div>

      <section className="pairs">
        <h2 className="section-title">Make it a party</h2>
        <div className="pairs__grid">
          {pairs.map((x) => (
            <Link key={x.id} href={`/product/${x.id}`} className="pair card lift">
              {x.img && <Photo src={x.img} className="pair__photo" />}
              <span className="pair__text">
                <span className="pair__name">{x.name}</span>
                <span className="pair__price">{money(x.price)}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
