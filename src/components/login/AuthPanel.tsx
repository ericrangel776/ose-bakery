"use client";

// Sign in / Register. (prototype `kg`)
// Demo auth only: any valid email + 6-character password "signs in" and is
// stored in the client store. Real auth (hashed passwords, lockout, email
// verification) comes with the MySQL backend.

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { ALLERGEN_LABELS, ALLERGENS } from "@/lib/data";
import { safeNextPath } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { AllergyPrefs } from "@/lib/types";
import { Photo, Sprinkles } from "../decor";

type Tab = "signin" | "register";
type Field = "name" | "email" | "password";

export default function AuthPanel() {
  const params = useSearchParams();
  const next = safeNextPath(params.get("next"), "/account");
  const router = useRouter();
  const { signIn, replaceAllergies, allergies, ready } = useStore();

  const [tab, setTab] = useState<Tab>(params.get("tab") === "register" ? "register" : "signin");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [showForgot, setShowForgot] = useState(false);

  // Register's allergy checkboxes start from the saved list, which loads
  // from localStorage after the first render.
  const [newAllergies, setNewAllergies] = useState<AllergyPrefs>(allergies);
  const [seeded, setSeeded] = useState(false);
  if (ready && !seeded) {
    setSeeded(true);
    setNewAllergies(allergies);
  }

  const update = (field: Field) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const switchTab = (t: Tab) => {
    setTab(t);
    setError("");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Please enter a valid email address.");
    if (tab === "register" && !form.name.trim()) return setError("Please tell us your name.");
    if (form.password.length < 6) return setError("Passwords need at least 6 characters.");
    // Signing in has no stored name yet, so use the part of the email before "@".
    const name = tab === "register" ? form.name.trim() : form.email.split("@")[0];
    signIn({ name, email: form.email, role: "customer" });
    if (tab === "register") replaceAllergies(newAllergies);
    router.push(next);
  };

  const demoAdmin = () => {
    signIn({ name: "OSE Admin", email: "admin@ose-bakery.test", role: "admin" });
    router.push("/admin");
  };

  return (
    <div className="auth">
      <div className="auth__art">
        <Photo src="images/hero.jpg" alt="" className="auth__photo" eager />
        <p className="auth__quote hand">
          good things come
          <br />
          to those who bake
        </p>
      </div>

      <main className="auth__panel">
        <Sprinkles count={10} seed={6} edges />
        <div className="auth__inner">
          <h1>{tab === "signin" ? "Welcome back" : "Create your account"}</h1>
          <p className="lead">
            {tab === "signin"
              ? "Sign in to check out faster and see your past orders."
              : "Save your details and allergy list so every page filters for you."}
          </p>

          <div role="tablist" aria-label="Account" className="auth__tabs">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "signin"}
              className={"btn" + (tab === "signin" ? " is-on" : "")}
              onClick={() => switchTab("signin")}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "register"}
              className={"btn" + (tab === "register" ? " is-on" : "")}
              onClick={() => switchTab("register")}
            >
              Register
            </button>
          </div>

          {/* noValidate: we show our own friendlier error messages instead of the browser's. */}
          <form className="auth__form" onSubmit={submit} noValidate>
            {tab === "register" && (
              <label className="field">
                Full name
                <input type="text" autoComplete="name" value={form.name} onChange={update("name")} />
              </label>
            )}
            <label className="field">
              Email
              <input
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
              />
            </label>
            <label className="field">
              Password
              <input
                type="password"
                autoComplete={tab === "signin" ? "current-password" : "new-password"}
                value={form.password}
                onChange={update("password")}
              />
            </label>

            {tab === "register" && (
              <fieldset className="auth__allergies">
                <legend>
                  Any allergies? <span className="muted">(optional)</span>
                </legend>
                <div className="auth__allergy-grid">
                  {ALLERGENS.map((a) => (
                    <label key={a} className="check">
                      <input
                        type="checkbox"
                        checked={!!newAllergies[a]}
                        onChange={() => setNewAllergies((p) => ({ ...p, [a]: !p[a] }))}
                      />
                      <span>{ALLERGEN_LABELS[a]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {error && (
              <p className="auth__error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn pill pill--primary pill--lg">
              {tab === "signin" ? "Sign in" : "Create account"}
            </button>
            {tab === "signin" && (
              <button
                type="button"
                className="btn auth__forgot"
                aria-expanded={showForgot}
                aria-controls="forgot-note"
                onClick={() => setShowForgot((v) => !v)}
              >
                Forgot password?
              </button>
            )}
            {tab === "signin" && showForgot && (
              // Demo accounts have no stored password, so there's nothing to reset yet.
              // Real reset emails come with the backend (auth_token, purpose reset_password).
              <p id="forgot-note" className="muted" role="status" style={{ margin: 0, textAlign: "center", fontSize: 14 }}>
                No worries: accounts here are a demo, so there&apos;s no password to reset. Sign in with your email and
                any password of 6 or more characters.
              </p>
            )}
          </form>

          <div className="auth__divider">
            <span>or</span>
          </div>
          <Link href="/checkout" className="btn pill pill--ghost pill--md auth__alt">
            Continue as guest
          </Link>
          <div className="auth__demo">
            <p className="muted">
              Prototype: there are no real accounts, so any email and a 6+ character password will sign you in.
            </p>
            <button type="button" className="btn auth__demo-btn" onClick={demoAdmin}>
              Sign in as demo admin →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
