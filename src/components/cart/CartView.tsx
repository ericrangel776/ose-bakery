"use client";

// Full cart page. (prototype `jg`)

import Link from "next/link";
import { TAX_RATE } from "@/lib/data";
import { money } from "@/lib/format";
import { cartLineConflicts } from "@/lib/products";
import { useStore } from "@/lib/store";
import { Photo, Sprinkles } from "../decor";
import { WarnIcon } from "../icons";

export default function CartView() {
  const { cart, cartCount, subtotal, changeQty, removeFromCart, products, allergies, user, ready } = useStore();
  const tax = subtotal * TAX_RATE;

  return (
    <div className="cart-page">
      <section className="page-band">
        <Sprinkles count={12} seed={4} />
        <div className="container page-band__inner">
          <p className="breadcrumb">
            <Link href="/">Home</Link> / Cart
          </p>
          <h1>Your cart</h1>
          <p>
            {!ready
              ? " " /* keep the line's height until the saved cart loads */
              : cartCount
                ? `${cartCount} ${cartCount === 1 ? "treat" : "treats"} ready to go.`
                : "Nothing in here yet."}
          </p>
        </div>
      </section>

      <main className="container cart-page__main" aria-busy={!ready}>
        {!ready ? null : cart.length === 0 ? (
          <div className="cart-empty">
            <p className="hand">your cart is feeling a little empty…</p>
            <div className="cart-empty__ctas">
              <Link href="/shop" className="btn pill pill--primary pill--lg">
                Shop treats
              </Link>
              <Link href="/build" className="btn pill pill--ghost pill--lg">
                Build a box
              </Link>
            </div>
          </div>
        ) : (
          <div className="cart-layout">
            <ul className="cart-lines">
              {cart.map((line) => {
                const conflicts = cartLineConflicts(line, products, allergies);
                return (
                  <li key={line.key} className="cart-line">
                    {line.img ? (
                      <Photo src={line.img} className="cart-line__photo" />
                    ) : (
                      <div className="cart-line__photo" style={{ background: line.tile }} />
                    )}
                    <div className="cart-line__main">
                      <div className="cart-line__top">
                        <div>
                          <h2>{line.name}</h2>
                          {line.sub && <p className="muted">{line.sub}</p>}
                        </div>
                        <strong>{money(line.unitPrice * line.qty)}</strong>
                      </div>
                      {conflicts.length > 0 && (
                        <p className="cart-line__warn" role="alert">
                          <WarnIcon /> Contains {conflicts.join(", ").toLowerCase()}, which{" "}
                          {conflicts.length === 1 ? "is" : "are"} on your allergy list.
                        </p>
                      )}
                      <div className="cart-line__bottom">
                        <div className="stepper">
                          <button
                            type="button"
                            className="btn"
                            onClick={() => changeQty(line.key, -1)}
                            aria-label={`Decrease ${line.name}`}
                          >
                            −
                          </button>
                          <span>{line.qty}</span>
                          <button
                            type="button"
                            className="btn"
                            onClick={() => changeQty(line.key, 1)}
                            aria-label={`Increase ${line.name}`}
                          >
                            +
                          </button>
                        </div>
                        <span className="muted">{money(line.unitPrice)} each</span>
                        <button type="button" className="btn cart-line__remove" onClick={() => removeFromCart(line.key)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <aside className="cart-summary" aria-labelledby="cart-sum">
              <h2 id="cart-sum">Order summary</h2>
              <div className="cart-summary__row">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Estimated tax</span>
                <span>{money(tax)}</span>
              </div>
              <div className="cart-summary__row muted">
                <span>Delivery</span>
                <span>Chosen at checkout</span>
              </div>
              <div className="cart-summary__total">
                <span>Estimated total</span>
                <span>{money(subtotal + tax)}</span>
              </div>
              <Link href="/checkout" className="btn pill pill--primary pill--lg cart-summary__cta">
                Checkout
              </Link>
              {!user && (
                <p className="cart-summary__note">
                  <Link href="/login?next=/checkout">Sign in</Link> for faster checkout, or check out as a guest.
                </p>
              )}
              <Link href="/shop" className="cart-summary__back">
                ← Keep shopping
              </Link>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
