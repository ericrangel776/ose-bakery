import Link from "next/link";

// Temporary placeholder for screens that haven't been ported yet.
// See CLAUDE.md -> "Porting status" for where each screen's code lives
// in reference/prototype-app.js.
export default function ScreenStub({ title, source, notes }: { title: string; source: string; notes?: string }) {
  return (
    <main className="container" style={{ padding: "64px 20px 96px", minHeight: "50vh" }}>
      <p className="hand" style={{ fontSize: 26, margin: 0 }}>coming soon</p>
      <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)", margin: "8px 0 16px" }}>{title}</h1>
      <p style={{ maxWidth: 620, lineHeight: 1.6 }}>
        This screen still needs to be ported from the prototype. Source: <code>{source}</code> in{" "}
        <code>reference/prototype-app.js</code>.
      </p>
      {notes && <p style={{ maxWidth: 620, lineHeight: 1.6 }}>{notes}</p>}
      <Link href="/" className="btn pill pill--primary" style={{ marginTop: 16, display: "inline-flex", padding: "12px 22px" }}>
        Back home
      </Link>
    </main>
  );
}
