import type { Metadata } from "next";
import Link from "next/link";
import { Sprinkles } from "@/components/decor";
import Catering from "@/components/home/Catering";

export const metadata: Metadata = { title: "Catering" };

const STEPS = [
  { title: "Pick a starting point", text: "Choose a preset spread below, or start from a blank box." },
  { title: "Make it yours", text: "Swap flavors, colors and the number of treats in the builder." },
  { title: "Choose a delivery slot", text: "Pick the date and time window at checkout. We bake it fresh that morning." },
];

// Catering gets its own page; the home page keeps a preview band that links here.
export default function CateringPage() {
  return (
    <main>
      <section className="shop-hero">
        <Sprinkles count={14} seed={7} />
        <div className="container shop-hero__inner">
          <div>
            <p className="breadcrumb">
              <Link href="/">Home</Link> / Catering
            </p>
            <h1>Catering</h1>
            <p>Dessert spreads for birthdays, holidays, showers and the office.</p>
          </div>
          <Link href="/build" className="btn pill pill--primary pill--md">
            Start a blank box
          </Link>
        </div>
      </section>
      <Catering variant="page" />
      <section className="container catering-steps">
        <h2 className="section-title">How catering works</h2>
        <ol className="grid-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card catering-step">
              <span className="catering-step__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
