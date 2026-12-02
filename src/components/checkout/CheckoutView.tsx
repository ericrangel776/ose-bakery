"use client";

// Checkout: one form for contact, delivery and (demo) payment, then an
// "Order placed" confirmation. (prototype `vg`, steps `su`)
// The site header/footer are hidden here (see SiteChrome); this page has
// its own slim header.

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { DELIVERY_FEE, TAX_RATE } from "@/lib/data";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { Order } from "@/lib/types";
import { Photo } from "../decor";
import { CheckIcon, LockIcon } from "../icons";
import { Logo } from "../SiteHeader";

const STEPS = ["Cart", "Details", "Payment", "Done"];

export default function CheckoutView() {
  const { cart, subtotal, clearCart, placeOrder, user, signOut, ready } = useStore();
  const [asGuest, setAsGuest] = useState(true);
  const [placed, setPlaced] = useState<Order | null>(null);
  const [contact, setContact] = useState({ name: "", email: "" });
  const [wantsGiftMessage, setWantsGiftMessage] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [promoNote, setPromoNote] = useState("");

  // No promotions exist yet, so every code is rejected with a clear message
  // (instead of the Apply button silently doing nothing).
  const applyPromo = () => {
    const code = promoCode.trim();
    setPromoNote(code ? `“${code}” isn't a valid promo code.` : "Enter a promo code first.");
  };

  // The signed-in user loads from localStorage after the first render, so
  // prefill the contact fields once it's available (state adjusted during
  // render rather than in an effect).
  const [prefilled, setPrefilled] = useState(false);
  if (ready && !prefilled) {
    setPrefilled(true);
    if (user) setContact({ name: user.name, email: user.email });
  }

  const delivery = cart.length ? DELIVERY_FEE : 0;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + delivery + tax;
  const currentStep = placed ? 3 : 1; // the form covers Details; Done after placing

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!cart.length) return;
    const order = placeOrder({
      customer: contact.name.trim(),
      email: contact.email.trim(),
      method: "delivery",
      items: cart.map(({ name, sub, qty, unitPrice, img }) => ({ name, sub, qty, unitPrice, img })),
      subtotal,
      ship: delivery,
      tax,
      total,
      giftMessage: wantsGiftMessage && giftMessage.trim() ? giftMessage.trim() : undefined,
    });
    clearCart();
    setPlaced(order);
    window.scrollTo(0, 0);
  };

  return (
    <div className="checkout">
      <header className="checkout-header">
        <div className="checkout-container checkout-header__inner">
          <Logo />
          <span className="checkout-header__secure">
            <LockIcon />
            Secure checkout
          </span>
          <Link href="/shop" className="checkout-header__back">
            Keep shopping
          </Link>
        </div>
      </header>

      <main className="checkout-container checkout__main">
        {/* Page heading for screen readers; the confirmation has its own visible h1. */}
        {!placed && <h1 className="sr-only">Checkout</h1>}
        <ol aria-label="Checkout progress" className="steps">
          {STEPS.map((label, i) => {
            const done = i < currentStep;
            const now = i === currentStep;
            return (
              <li
                key={label}
                aria-current={now ? "step" : undefined}
                className={"step" + (done ? " is-done" : "") + (now ? " is-now" : "")}
              >
                <span className="step__dot">{done ? <CheckIcon size={16} width={3} /> : i + 1}</span>
                <span className="step__label">{label}</span>
                {i < STEPS.length - 1 && <span aria-hidden="true" className="step__line" />}
              </li>
            );
          })}
        </ol>

        {placed ? (
          <OrderPlaced order={placed} signedIn={!!user} />
        ) : (
          <form className="checkout__layout" onSubmit={submit}>
            <div className="checkout__form">
              {user ? (
                <section className="co-card co-signed-in">
                  <p>
                    Signed in as <strong>{user.name}</strong> ({user.email})
                  </p>
                  <button type="button" className="btn admin-link" onClick={signOut}>
                    Not you? Sign out
                  </button>
                </section>
              ) : (
                <section className="co-card">
                  <div role="radiogroup" aria-label="Checkout as" className="co-toggle">
                    {(
                      [
                        [true, "Guest checkout"],
                        [false, "Sign in"],
                      ] as const
                    ).map(([guest, label]) => (
                      <button
                        key={label}
                        type="button"
                        role="radio"
                        aria-checked={asGuest === guest}
                        className={"btn" + (asGuest === guest ? " is-on" : "")}
                        onClick={() => setAsGuest(guest)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {asGuest ? (
                    <p className="co-note">
                      No account needed. You can save your details after ordering to set allergy filters.
                    </p>
                  ) : (
                    <div className="co-signin">
                      <p className="co-note">Sign in to use your saved details and see this order in your history.</p>
                      <Link href="/login?next=/checkout" className="btn pill pill--dark pill--md">
                        Sign in or register
                      </Link>
                    </div>
                  )}
                </section>
              )}

              <section className="co-card">
                <h2 className="co-title">
                  <span>1</span>Contact
                </h2>
                <div className="co-grid co-grid--220">
                  <label className="field">
                    Full name
                    <input
                      type="text"
                      autoComplete="name"
                      value={contact.name}
                      onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
                    />
                  </label>
                  <label className="field">
                    Email (for receipt &amp; recipes)
                    <input
                      type="email"
                      autoComplete="email"
                      value={contact.email}
                      onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                    />
                  </label>
                  <label className="field">
                    Phone
                    <input type="tel" autoComplete="tel" />
                  </label>
                </div>
              </section>

              <section className="co-card">
                <h2 className="co-title">
                  <span>2</span>Delivery
                </h2>
                <div className="method is-on">
                  <span className="method__text">
                    <strong>Local delivery</strong>
                    <span>Pick a date and time window below</span>
                  </span>
                  <strong>{money(DELIVERY_FEE)}</strong>
                </div>
                <div className="co-grid co-grid--200">
                  <label className="field" style={{ gridColumn: "1 / -1" }}>
                    Street address
                    <input type="text" autoComplete="street-address" />
                  </label>
                  <label className="field">
                    City
                    <input type="text" autoComplete="address-level2" />
                  </label>
                  <label className="field">
                    ZIP
                    <input type="text" inputMode="numeric" autoComplete="postal-code" />
                  </label>
                </div>
                <div className="co-grid co-grid--200">
                  <label className="field">
                    Date
                    <input type="date" />
                  </label>
                  <label className="field">
                    Time window
                    <select>
                      <option>Morning (9–12)</option>
                      <option>Afternoon (12–4)</option>
                      <option>Evening (4–8)</option>
                    </select>
                  </label>
                </div>
              </section>

              <section className="co-card">
                <h2 className="co-title">
                  <span>3</span>Payment
                </h2>
                {/* Demo only: these fields aren't read or stored. Real payments will use Stripe test mode. */}
                <div className="co-grid co-grid--160">
                  <label className="field" style={{ gridColumn: "1 / -1" }}>
                    Card number
                    <input type="text" inputMode="numeric" autoComplete="cc-number" placeholder="1234 1234 1234 1234" />
                  </label>
                  <label className="field">
                    Expiry
                    <input type="text" autoComplete="cc-exp" placeholder="MM / YY" />
                  </label>
                  <label className="field">
                    CVC
                    <input type="text" inputMode="numeric" autoComplete="cc-csc" />
                  </label>
                </div>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={wantsGiftMessage}
                    onChange={(e) => setWantsGiftMessage(e.target.checked)}
                  />
                  <span>Add a gift message</span>
                </label>
                {wantsGiftMessage && (
                  <label className="field">
                    Gift message (card or cake top)
                    <textarea
                      rows={2}
                      maxLength={150}
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      placeholder="Happy birthday, Sam!"
                    />
                    <span className="field__hint">{150 - giftMessage.length} characters left</span>
                  </label>
                )}
                <p className="co-note">Prototype: no payment is taken and card details aren&apos;t saved.</p>
              </section>
            </div>

            <aside aria-labelledby="sumh" className="co-card summary">
              <h2 id="sumh" className="co-title">
                Order summary
              </h2>
              {cart.map((line) => (
                <div key={line.key} className="summary__line">
                  <span className="summary__tile" style={{ background: line.tile }}>
                    {line.img && <Photo src={line.img} className="summary__photo" />}
                    <span className="summary__qty">{line.qty}</span>
                  </span>
                  <span className="summary__text">
                    <strong>{line.name}</strong>
                    <span>{line.sub}</span>
                  </span>
                  <strong>{money(line.unitPrice * line.qty)}</strong>
                </div>
              ))}
              {ready && cart.length === 0 && (
                <p className="summary__empty">
                  Your cart is empty. <Link href="/shop">Find something sweet →</Link>
                </p>
              )}
              <div className="summary__promo">
                <label htmlFor="promo" className="sr-only">
                  Promo code
                </label>
                <input
                  id="promo"
                  type="text"
                  placeholder="Promo code"
                  value={promoCode}
                  onChange={(e) => {
                    setPromoCode(e.target.value);
                    setPromoNote("");
                  }}
                  onKeyDown={(e) => {
                    // Enter applies the code instead of submitting (placing) the whole order.
                    if (e.key === "Enter") {
                      e.preventDefault();
                      applyPromo();
                    }
                  }}
                  aria-describedby={promoNote ? "promo-note" : undefined}
                />
                <button type="button" className="btn" onClick={applyPromo}>
                  Apply
                </button>
              </div>
              {promoNote && (
                <p id="promo-note" role="status" className="field__error" style={{ margin: 0 }}>
                  {promoNote}
                </p>
              )}
              <div className="summary__totals">
                <div>
                  <span>Subtotal</span>
                  <span>{money(subtotal)}</span>
                </div>
                <div>
                  <span>Delivery</span>
                  <span>{money(delivery)}</span>
                </div>
                <div>
                  <span>Estimated tax</span>
                  <span>{money(tax)}</span>
                </div>
                <div className="summary__total">
                  <span>Total</span>
                  <span>{money(total)}</span>
                </div>
              </div>
              <button type="submit" className="btn pill pill--primary summary__place" disabled={!cart.length}>
                Place order · {money(total)}
              </button>
              <p className="summary__foot">Order anytime, 24/7.</p>
            </aside>
          </form>
        )}
      </main>
    </div>
  );
}

function OrderPlaced({ order, signedIn }: { order: Order; signedIn: boolean }) {
  return (
    <section className="pop placed">
      <div className="placed__icon">
        <CheckIcon size={44} width={2.6} />
      </div>
      <h1>Order placed!</h1>
      <p>
        Thanks{order.customer && order.customer !== "Guest" ? `, ${order.customer}` : ""}! A confirmation is on its way to
        your email. Any recipes you bought are in there too.
      </p>
      <div className="placed__order">
        <div className="placed__meta">
          <span>
            Order <strong>{order.id}</strong>
          </span>
          <span>Local delivery</span>
        </div>
        {order.giftMessage && (
          <p className="muted" style={{ margin: "0 0 12px" }}>
            Gift message: “{order.giftMessage}”
          </p>
        )}
        <ul>
          {order.items.map((item, i) => (
            <li key={i}>
              <span>
                {item.qty} × {item.name}
              </span>
              <span>{money(item.unitPrice * item.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="placed__total">
          <span>Total paid</span>
          <strong>{money(order.total)}</strong>
        </div>
      </div>
      <div className="placed__ctas">
        {signedIn ? (
          <Link href="/account" className="btn pill pill--ghost pill--lg">
            View order history
          </Link>
        ) : (
          <Link href="/login?tab=register" className="btn pill pill--ghost pill--lg">
            Create an account
          </Link>
        )}
        <Link href="/" className="btn pill pill--primary pill--lg">
          Back to home
        </Link>
      </div>
    </section>
  );
}
