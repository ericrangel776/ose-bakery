import type { Metadata } from "next";
import { Photo } from "@/components/decor";
import { creditHref, PHOTO_CREDITS } from "@/lib/photos";

export const metadata: Metadata = { title: "Photo credits" };

// Static list of the Unsplash photographers whose photos the site uses. (prototype `yg`)
// No state or effects, so this stays a server component and ships no JavaScript.
// Inline styles match the prototype, which had no CSS classes for this page.
export default function CreditsPage() {
  return (
    <main className="container" style={{ paddingTop: 48, paddingBottom: 96 }}>
      <h1 className="section-title" style={{ margin: "8px 0 12px" }}>
        Photo credits
      </h1>
      <p className="lead" style={{ maxWidth: 640, marginBottom: 32 }}>
        Product photos on this site are from <a href="https://unsplash.com">Unsplash</a> and used under the{" "}
        <a href="https://unsplash.com/license">Unsplash License</a>. Thank you to these photographers.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 220px), 1fr))",
          gap: 16,
        }}
      >
        {PHOTO_CREDITS.map((credit) => (
          <div key={credit.file} className="card" style={{ display: "flex", gap: 12, alignItems: "center", padding: 10 }}>
            <Photo src={`images/${credit.file}`} style={{ width: 56, height: 56, borderRadius: 10, flex: "none" }} />
            <span style={{ fontSize: 14 }}>
              <a href={creditHref(credit)}>{credit.by}</a>
              <br />
              <span className="muted" style={{ fontSize: 12 }}>
                {credit.file.replace(".jpg", "").replace(/-/g, " ")}
              </span>
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
