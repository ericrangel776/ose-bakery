"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useStore } from "@/lib/store";
import { money } from "@/lib/format";
import { Photo } from "./decor";
import { CloseIcon } from "./icons";

export default function CartDrawer() {
  const { cart, cartCount, subtotal, changeQty, removeFromCart, cartOpen, closeCart } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus the close button when the drawer opens; Escape closes it.
  useEffect(() => {
    if (!cartOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [cartOpen, closeCart]);

  return (
    <>
      {cartOpen && <div className="drawer-scrim" onClick={closeCart} aria-hidden="true" />}
      <aside role="dialog" aria-modal="true" aria-label="Your cart" className={"drawer" + (cartOpen ? " is-open" : "")}>
        <div className="drawer__head">
          <h2>
            Your cart <span className="drawer__count">({cartCount})</span>
          </h2>
          <button ref={closeRef} type="button" className="btn icon-btn drawer__close" onClick={closeCart} aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>

        <div className="drawer__body">
          {cart.map((line) => (
            <div key={line.key} className="drawer-line">
              {line.img ? (
                <Photo src={line.img} className="drawer-line__tile" />
              ) : (
                <div className="drawer-line__tile" style={{ background: line.tile }} />
              )}
              <div className="drawer-line__main">
                <div className="drawer-line__top">
                  <span>{line.name}</span>
                  <span>{money(line.unitPrice * line.qty)}</span>
                </div>
                {line.sub && <span className="drawer-line__sub">{line.sub}</span>}
                <div className="drawer-line__bottom">
                  <div className="stepper">
                    <button type="button" className="btn" onClick={() => changeQty(line.key, -1)} aria-label={`Decrease ${line.name}`}>
                      −
                    </button>
                    <span>{line.qty}</span>
                    <button type="button" className="btn" onClick={() => changeQty(line.key, 1)} aria-label={`Increase ${line.name}`}>
                      +
                    </button>
                  </div>
                  <button type="button" className="btn drawer-line__remove" onClick={() => removeFromCart(line.key)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          {cart.length === 0 && <p className="drawer__empty">Your cart is empty.</p>}
        </div>

        <div className="drawer__foot">
          <div className="drawer__subtotal">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          <p className="drawer__note">Delivery and tax calculated at checkout.</p>
          <Link href="/checkout" onClick={closeCart} className="btn pill pill--primary drawer__cta">
            Checkout
          </Link>
          <Link href="/cart" onClick={closeCart} className="btn pill pill--ghost drawer__cta drawer__cta--ghost">
            View full cart
          </Link>
        </div>
      </aside>
    </>
  );
}
