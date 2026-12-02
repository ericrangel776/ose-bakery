"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { BagIcon, SearchIcon, UserIcon } from "./icons";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/build", label: "Build a Box" },
  { href: "/#catering", label: "Catering", hash: true },
  { href: "/#recipes", label: "Recipes", hash: true },
];

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="OSE Bakery home">
      <span className="logo__word">OSE</span>
      <span className="logo__sub">bakery</span>
    </Link>
  );
}

export default function SiteHeader() {
  const { cartCount, openCart, user, isAdmin } = useStore();
  const pathname = usePathname();
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <div className="announce">
        Order anytime, 24/7 · Local delivery · <Link href="/build">Build your own box</Link>
      </div>
      <header className="site-header">
        <nav aria-label="Main" className="container site-nav">
          <Logo />
          <div className="navlinks">
            {NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={"navlink" + (!l.hash && active(l.href) ? " is-active" : "")}
              >
                {l.label}
              </Link>
            ))}
            {isAdmin && (
              <Link href="/admin" className={"navlink navlink--admin" + (active("/admin") ? " is-active" : "")}>
                Admin
              </Link>
            )}
          </div>
          <div className="site-nav__actions">
            <Link href="/shop?search=1" className="btn icon-btn" aria-label="Search the shop">
              <SearchIcon />
            </Link>
            <Link
              href={user ? "/account" : "/login"}
              className="btn icon-btn account-btn"
              aria-label={user ? `Your account (${user.name})` : "Sign in"}
            >
              <UserIcon />
              {user && <span className="account-btn__dot" aria-hidden="true" />}
            </Link>
            {/* key changes with the count so the wiggle animation replays */}
            <button
              key={`cart-${cartCount}`}
              type="button"
              className={"btn icon-btn cart-btn" + (cartCount ? " cart-btn--wiggle" : "")}
              onClick={openCart}
              aria-label={`Open cart, ${cartCount} items`}
            >
              <BagIcon />
              {cartCount > 0 && <span className="cart-btn__count">{cartCount}</span>}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
