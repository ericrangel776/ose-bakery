"use client";

// Build a Box, the site's unique feature. (prototype `pg` → `hg`, shaped box `mg`)
// A regular box (4/6/8/12 slots) or a preset shape (?template=<preset id>).
// Presets come from the store, so ones the admin adds show up as box types.
// Treats go in by drag-and-drop or by tapping; state lives in useBoxBuilder.

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type CSSProperties } from "react";
import { templateSlots, useBoxBuilder, type BoxBuilder, type Slot } from "@/lib/box";
import { BOX_FLAVORS, BOX_SIZES, getBoxFlavor } from "@/lib/data";
import { money } from "@/lib/format";
import { photoSrc } from "@/lib/photos";
import { accentTint, byOccasion } from "@/lib/presets";
import { useStore } from "@/lib/store";
import type { BoxTemplate } from "@/lib/types";
import { Photo, Sprinkles } from "../decor";
import { CloseIcon, PlusIcon } from "../icons";

type AddMode = "drag" | "tap";

const ADD_MODES: { key: AddMode; label: string }[] = [
  { key: "drag", label: "Drag & drop" },
  { key: "tap", label: "Tap to add" },
];

// A regular box starts half full so it's obvious how it works.
const STARTER_SLOTS: Slot[] = ["cc", "rv", null, "va", null, null];

/** Reads ?template= and mounts a fresh builder per template. */
export default function BoxBuilderPage() {
  const id = useSearchParams().get("template");
  const { getTemplate, ready, isAdmin } = useStore();
  // Admin-made presets load from localStorage after the first render, so wait
  // for them before deciding the preset doesn't exist.
  if (id && !ready) return <div className="build" aria-busy="true" style={{ minHeight: "80vh" }} />;
  const found = getTemplate(id);
  // Hidden presets are only reachable by admins (e.g. "Preview" in the editor).
  const template = found && (found.active || isAdmin) ? found : null;
  // key: switching template (via the Box type links) resets the builder.
  return <Builder key={template?.id ?? "regular"} template={template} />;
}

function Builder({ template }: { template: BoxTemplate | null }) {
  const { templates } = useStore();
  const boxTypes: { id: string | null; label: string }[] = [
    { id: null, label: "Regular box" },
    ...templates
      .filter((t) => t.active || t.id === template?.id)
      .sort(byOccasion)
      .map((t) => ({ id: t.id, label: t.name })),
  ];
  // Starting box, computed once per mount (the hook's Reset returns to it).
  const [start] = useState(() =>
    template
      ? { size: templateSlots(template).length, slots: templateSlots(template) as Slot[] }
      : { size: 6, slots: STARTER_SLOTS },
  );
  const box = useBoxBuilder(start.size, start.slots, template ? { name: template.name, fill: template.fill } : {});
  const [mode, setMode] = useState<AddMode>("drag");
  const dragMode = mode === "drag";
  const firstEmpty = box.slots.indexOf(null);
  const addState = box.added ? "is-added" : box.full ? "is-ready" : "";

  const intro = template
    ? "We filled it with our pick. Tap a treat in the box to take it out, then add whatever you like."
    : dragMode
      ? "Drag treats into the box, or tap one to drop it in the next open slot."
      : "Tap a treat to add it to the next open slot. Tap × to swap one out.";

  return (
    <div className="build">
      <section className="build-hero">
        <Sprinkles count={14} seed={9} />
        <div className="container build-hero__inner">
          <div>
            <h1>{template ? template.name : "Build a Box"}</h1>
            <p>{template ? template.blurb : intro}</p>
            <nav aria-label="Box type" className="box-types">
              {boxTypes.map((t) => {
                const current = (template?.id ?? null) === t.id;
                return (
                  <Link
                    key={t.label}
                    href={t.id ? `/build?template=${t.id}` : "/build"}
                    className={"box-type" + (current ? " is-on" : "")}
                    aria-current={current ? "page" : undefined}
                  >
                    {t.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div role="radiogroup" aria-label="How to add treats" className="seg">
            {ADD_MODES.map((m) => (
              <button
                key={m.key}
                type="button"
                role="radio"
                aria-checked={m.key === mode}
                className={"btn" + (m.key === mode ? " is-on" : "")}
                onClick={() => setMode(m.key)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="container build__main">
        <section aria-labelledby="tl" className="build__treats">
          <h2 id="tl" className="build__h2">
            Choose treats
          </h2>
          <div className="treat-grid">
            {BOX_FLAVORS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="btn lift treat-card"
                draggable={dragMode}
                onDragStart={box.dragStart(f.id)}
                onClick={() => box.place(null, f.id)}
                aria-label={`Add ${f.name}, ${money(f.price)}`}
                style={{ cursor: dragMode ? "grab" : "pointer" }}
              >
                <Photo src={f.img} className="treat-card__photo" />
                <span className="treat-card__body">
                  <span className="treat-card__name">{f.name}</span>
                  <span className="treat-card__meta">
                    <strong>{money(f.price)}</strong>
                    <span>{f.al}</span>
                  </span>
                </span>
                <span aria-hidden="true" className="treat-card__plus">
                  <PlusIcon size={16} width={2.4} />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="bl" className="build__box">
          <div className="build__box-head">
            <h2 id="bl" className="build__h2">
              Your box
            </h2>
            {/* Template shapes have a fixed number of slots. */}
            {!template && (
              <div role="radiogroup" aria-label="Box size" className="seg seg--sm">
                {BOX_SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={size === box.size}
                    className={"btn" + (size === box.size ? " is-on" : "")}
                    onClick={() => box.pickSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div
            className={"big-box" + (template ? " big-box--shape" : "")}
            style={template ? { background: accentTint(template.accent) } : undefined}
          >
            <div className="big-box__head">
              <span>{template ? `${template.name} · ${box.size} treats` : `Box of ${box.size}`}</span>
              <div className="big-box__tools">
                {template && (
                  <button type="button" className="btn pill pill--ghost pill--sm" onClick={box.reset}>
                    Our pick
                  </button>
                )}
                <button type="button" className="btn pill pill--ghost pill--sm" onClick={box.fillForMe}>
                  Fill for me
                </button>
                <button type="button" className="btn pill pill--ghost pill--sm" onClick={box.clear}>
                  Clear
                </button>
              </div>
            </div>

            {template ? (
              <ShapeBox template={template} box={box} firstEmpty={firstEmpty} />
            ) : (
              <div className="big-box__grid" style={{ gridTemplateColumns: `repeat(${box.cols}, minmax(0, 1fr))` }}>
                {box.slots.map((id, i) => {
                  const flavor = id ? getBoxFlavor(id) : null;
                  const isNext = i === firstEmpty;
                  return (
                    <div key={i} className="big-box__slot" onDragOver={box.allowDrop} onDrop={box.drop(i)}>
                      {flavor ? (
                        <>
                          {/* key by flavor so the "pop" animation replays when a slot changes */}
                          <div key={id} className="pop big-box__filled">
                            <Photo src={flavor.img} className="big-box__photo" />
                            <span className="big-box__name">{flavor.short}</span>
                          </div>
                          <button
                            type="button"
                            className="btn big-box__remove"
                            onClick={() => box.remove(i)}
                            aria-label={`Remove ${flavor.name}`}
                          >
                            <CloseIcon size={14} width={2.6} />
                          </button>
                        </>
                      ) : (
                        <div className={"big-box__empty" + (isNext ? " is-next" : "")}>
                          <PlusIcon />
                          <span>{isNext ? (dragMode ? "Drop here" : "Next up") : ""}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <div className="build-bar">
        <div className="container build-bar__inner">
          <div className="build-bar__meter">
            <div className="build-bar__row">
              <span aria-live="polite">
                {box.filled} of {box.size} slots filled
              </span>
              <span className="build-bar__left">{box.full ? "Box is full" : `${box.size - box.filled} to go`}</span>
            </div>
            <div
              role="progressbar"
              aria-label="Box progress"
              aria-valuemin={0}
              aria-valuemax={box.size}
              aria-valuenow={box.filled}
              className="progress build-bar__progress"
            >
              <div style={{ width: `${box.pct}%` }} />
            </div>
          </div>
          <div className="build-bar__right">
            <div className="build-bar__total">
              <span>Total</span>
              <span aria-live="polite">{box.totalLabel}</span>
            </div>
            <button
              type="button"
              className={"btn pill pill--lg build-bar__add " + addState}
              onClick={box.addBox}
              disabled={!box.full}
            >
              {box.added ? "Added to cart" : "Add to cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * A template drawn on a grid: each character of template.rows is one cell.
 * "X" cells are treat slots (numbered left-to-right, top-to-bottom to match
 * box.slots), "S" is the tree's star, "T" its trunk, "." is blank.
 */
function ShapeBox({ template, box, firstEmpty }: { template: BoxTemplate; box: BoxBuilder; firstEmpty: number }) {
  const columns = template.rows[0].length;
  let slotIndex = 0;
  return (
    <div className="shape-box" style={{ "--accent": template.accent } as CSSProperties}>
      <div className="shape-box__grid" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {template.rows.flatMap((row, r) =>
          row.split("").map((cell, c) => {
            const key = `${r}-${c}`;
            if (cell === "S")
              return (
                <svg key={key} className="shape-box__star" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"
                    fill="#D9A045"
                    stroke="#3B2216"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
              );
            if (cell === "T") return <span key={key} className="shape-box__trunk" aria-hidden="true" />;
            if (cell !== "X") return <span key={key} aria-hidden="true" />;

            const i = slotIndex++;
            const flavor = getBoxFlavor(box.slots[i] ?? "");
            return (
              <div key={key} className="shape-box__slot" onDragOver={box.allowDrop} onDrop={box.drop(i)}>
                {flavor ? (
                  <button
                    type="button"
                    className="btn shape-box__filled pop"
                    onClick={() => box.remove(i)}
                    aria-label={`Remove ${flavor.name}`}
                    title={`${flavor.name} (tap to remove)`}
                    style={{ backgroundImage: `url(${photoSrc(flavor.img, 300)})` }}
                  >
                    <span className="shape-box__x" aria-hidden="true">
                      <CloseIcon size={12} width={3} />
                    </span>
                  </button>
                ) : (
                  <div className={"shape-box__empty" + (i === firstEmpty ? " is-next" : "")}>
                    <PlusIcon size={14} />
                  </div>
                )}
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}
