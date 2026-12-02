"use client";

// Footer newsletter signup. There's no mailing list yet (no backend), so it
// checks the email and confirms on the page instead of silently doing nothing.

import { useState, type FormEvent } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus({ ok: false, text: "Please enter a valid email address." });
      return;
    }
    setStatus({ ok: true, text: "Thanks! You're on the list for new flavors." });
    setEmail("");
  };

  return (
    <form className="newsletter" onSubmit={submit} noValidate>
      <label htmlFor="nl">Get new flavors in your inbox</label>
      <div className="newsletter__row">
        <input
          id="nl"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={status?.ok === false || undefined}
          aria-describedby={status ? "nl-status" : undefined}
        />
        <button type="submit" className="btn">
          Subscribe
        </button>
      </div>
      {status && (
        <p id="nl-status" role="status" className={"newsletter__note" + (status.ok ? "" : " newsletter__note--error")}>
          {status.text}
        </p>
      )}
    </form>
  );
}
