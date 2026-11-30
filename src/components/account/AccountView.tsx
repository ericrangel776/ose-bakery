"use client";

// Signed-in customer's page: order history and allergy list. (prototype `Ng`)
// Not signed in → redirect to /login?next=/account.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { ALLERGEN_LABELS, ALLERGENS } from "@/lib/data";
import { formatDate, money, statusClass } from "@/lib/format";
import { useStore } from "@/lib/store";
import { Sprinkles } from "../decor";

export default function AccountView() {
  const { user, signOut, orders, allergies, toggleAllergy, isAdmin, ready } = useStore();
  const router = useRouter();
  // Set while signing out so the "not signed in" redirect below doesn't
  // race the navigation to the home page.
  const signingOut = useRef(false);

  // Wait for localStorage to load before deciding nobody is signed in.
  useEffect(() => {
    if (ready && !user && !signingOut.current) router.replace("/login?next=/account");
  }, [ready, user, router]);

  if (!ready || !user) return <main className="container account" aria-busy="true" style={{ minHeight: "60vh" }} />;

  // Sample orders are admin demo data; match the rest to this user by email.
  const myOrders = orders.filter((o) => !o.sample && o.email === user.email);

  const handleSignOut = () => {
    signingOut.current = true;
    signOut();
    router.push("/");
  };

  return (
    <div>
      <section className="page-band">
        <Sprinkles count={12} seed={8} />
        <div className="container page-band__inner account-band">
          <div>
            <p className="breadcrumb">
              <Link href="/">Home</Link> / Account
            </p>
            <h1>Hi, {user.name}!</h1>
            <p>{user.email}</p>
          </div>
          <div className="account-band__actions">
            {isAdmin && (
              <Link href="/admin" className="btn pill pill--dark pill--md">
                Admin dashboard
              </Link>
            )}
            <button type="button" className="btn pill pill--ghost pill--md" onClick={handleSignOut}>
              Sign out
            </button>
          </div>
        </div>
      </section>

      <main className="container account">
        <section className="account__orders" aria-labelledby="oh">
          <h2 id="oh" className="section-title">
            Order history
          </h2>
          {myOrders.length === 0 ? (
            <div className="account__empty">
              <p className="hand">no orders yet. let&apos;s fix that!</p>
              <Link href="/shop" className="btn pill pill--primary pill--md">
                Start shopping
              </Link>
            </div>
          ) : (
            <ul className="order-list">
              {myOrders.map((order) => (
                <li key={order.id} className="order-card">
                  <div className="order-card__head">
                    <div>
                      <strong>{order.id}</strong>
                      <span className="muted"> · {formatDate(order.date)} · Delivery</span>
                    </div>
                    <span className={statusClass(order.status)}>{order.status}</span>
                  </div>
                  <ul className="order-card__items">
                    {order.items.map((item, i) => (
                      <li key={i}>
                        <span>
                          {item.qty} × {item.name}
                        </span>
                        <span>{money(item.unitPrice * item.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="order-card__total">
                    <span>Total</span>
                    <strong>{money(order.total)}</strong>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="account__side">
          <h2>My allergies</h2>
          <p className="muted">The shop hides anything with these, and product pages warn you.</p>
          <div className="account__allergies">
            {ALLERGENS.map((a) => (
              <label key={a} className="check">
                <input type="checkbox" checked={!!allergies[a]} onChange={() => toggleAllergy(a)} />
                <span>{ALLERGEN_LABELS[a]}</span>
              </label>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}
