"use client";

// Catering: preset event boxes. "Select" adds the preset box straight to
// the cart; "Customize" opens it in the builder. (prototype `sg`)
// Presets come from the store, so admin edits show up here.
// variant="home" is the home-page band: featured presets, with a link to /catering.
// variant="page" is /catering: every live preset, filterable by holiday, plus
// a "start from scratch" card.

import Link from "next/link";
import { useState } from "react";
import { CATERING, getBoxFlavor } from "@/lib/data";
import { money } from "@/lib/format";
import {
  MAX_FEATURED_PRESETS,
  OCCASIONS,
  occasionLabel,
  templatePrice,
  templateSlotCount,
  templateSlots,
} from "@/lib/presets";
import { useStore } from "@/lib/store";
import type { BoxTemplate, Occasion } from "@/lib/types";
import { Photo, Sprinkles } from "../decor";
import PresetPreview from "../PresetPreview";

const CUSTOM_CARD = CATERING.find((c) => c.id === "party");

export default function Catering({ variant = "home" }: { variant?: "home" | "page" }) {
  const onPage = variant === "page";
  const { templates, addToCart, openCart } = useStore();
  const [added, setAdded] = useState<Record<string, boolean>>({});
  const [occasion, setOccasion] = useState<Occasion | "all">("all");

  const live = templates.filter((t) => t.active);
  // Only offer filters for holidays that have at least one live preset.
  const occasions = OCCASIONS.filter((o) => live.some((t) => t.occasion === o.key));
  const shown = onPage
    ? live.filter((t) => occasion === "all" || t.occasion === occasion)
    : live.filter((t) => t.featured).slice(0, MAX_FEATURED_PRESETS);

  const select = (t: BoxTemplate) => {
    const slots = templateSlots(t);
    addToCart({
      key: `template-${t.id}`,
      name: t.name,
      sub: `${slots.length} treats · our pick`,
      unitPrice: templatePrice(t),
      tile: "#F7B9CD",
      img: t.img ?? getBoxFlavor(slots[0] ?? "")?.img,
    });
    setAdded((a) => ({ ...a, [t.id]: true }));
    openCart();
  };

  return (
    <section id="catering" className={"catering" + (onPage ? " catering--page" : " scallop-top")}>
      {!onPage && <Sprinkles count={10} seed={7} edges />}
      <div className="container catering__inner">
        {!onPage && (
          <div className="catering__intro">
            <h2 className="section-title">Catering</h2>
            <p className="lead">
              Big event? Start from one of these and change the flavors, colors and count to suit.{" "}
              <Link href="/catering">See every holiday box →</Link>
            </p>
          </div>
        )}

        {onPage && occasions.length > 1 && (
          <div role="radiogroup" aria-label="Filter by holiday" className="box-types catering__filters">
            {[{ key: "all" as const, label: "All" }, ...occasions].map((o) => (
              <button
                key={o.key}
                type="button"
                role="radio"
                aria-checked={occasion === o.key}
                className={"btn box-type" + (occasion === o.key ? " is-on" : "")}
                onClick={() => setOccasion(o.key)}
              >
                {o.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid-3">
          {shown.map((t) => (
            <article key={t.id} className="catering-item card lift">
              {t.img ? (
                <Photo src={t.img} alt="" className="catering-item__photo" />
              ) : (
                <PresetPreview rows={t.rows} fill={t.fill} accent={t.accent} className="catering-item__photo" />
              )}
              <span className="catering-item__tag" style={{ color: t.accent }}>
                {occasionLabel(t.occasion)}
              </span>
              <h3>{t.name}</h3>
              <p>{t.blurb}</p>
              <p className="catering-item__meta">
                {templateSlotCount(t)} treats · <strong>{money(templatePrice(t))}</strong>
              </p>
              <div className="catering-item__ctas">
                <button type="button" className="btn pill pill--dark pill--sm" onClick={() => select(t)}>
                  {added[t.id] ? "Added" : "Select"}
                </button>
                <Link href={`/build?template=${t.id}`} className="btn pill pill--ghost pill--sm">
                  Customize
                </Link>
              </div>
            </article>
          ))}

          {onPage && occasion === "all" && CUSTOM_CARD && (
            <article className="catering-item card lift">
              <Photo src={CUSTOM_CARD.img} alt="" className="catering-item__photo" />
              <span className="catering-item__tag">Your design</span>
              <h3>{CUSTOM_CARD.name}</h3>
              <p>{CUSTOM_CARD.desc}</p>
              <div className="catering-item__ctas">
                <Link href="/build" className="btn pill pill--dark pill--sm">
                  Start from scratch
                </Link>
              </div>
            </article>
          )}
        </div>

        {shown.length === 0 && (
          <p className="lead catering__empty">
            No holiday boxes right now. <Link href="/build">Build your own</Link> instead.
          </p>
        )}
      </div>
    </section>
  );
}
