// "What we bake" category tiles linking into the shop filters. (prototype `eg`)

import Link from "next/link";
import { CATEGORIES } from "@/lib/data";
import type { ProductType } from "@/lib/types";
import { Photo } from "../decor";

const LINK_LABELS: Partial<Record<ProductType, string>> = {
  cookies: "Shop cookies",
  cakes: "Shop cakes",
  kits: "Shop kits & supplies",
};

export default function WhatWeBake() {
  return (
    <section className="container home-section">
      <div className="heading-row">
        <h2 className="section-title">What we bake</h2>
        <span className="hand heading-row__note">(and eat… for quality control)</span>
      </div>
      <div className="grid-3">
        {CATEGORIES.map((c) => (
          <Link key={c.name} href={`/shop?type=${c.type}`} className="category" style={{ background: c.bg }}>
            <Photo src={c.img} alt="" className="category__photo" />
            <h3>{c.name}</h3>
            <p>{c.desc}</p>
            <span className="category__link">{LINK_LABELS[c.type]} →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
