// Build-a-Box logic shared by the home page preview band and /build.
// Prototype: templates `bi`, helpers `Ym`/`Ti`/`Gm`, builder hook `Wd`.

"use client";

import { useState, type DragEvent } from "react";
import { BOX_FLAVORS, getBoxFlavor } from "./data";
import { money } from "./format";
import { useStore } from "./store";
import type { BoxTemplate } from "./types";

/** A box slot holds a flavor id, or null when empty. */
export type Slot = string | null;

export const BOX_TEMPLATES: Record<string, BoxTemplate> = {
  valentines: {
    id: "valentines",
    name: "Valentine's Heart",
    blurb:
      "A heart-shaped spread of cookies and mini cupcakes. We start you off in pinks and reds; swap any treat you like.",
    accent: "#D6336C",
    rows: [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."],
    fill: ["rv", "va", "bd", "cc", "va", "rv"],
  },
  christmas: {
    id: "christmas",
    name: "Christmas Tree",
    blurb: "Cookies and cupcakes stacked into a festive tree. Swap any treat to make it yours.",
    accent: "#2F7A57",
    rows: ["...S...", "...X...", "..XXX..", ".XXXXX.", "..XXX..", ".XXXXX.", "XXXXXXX", "...T..."],
    fill: ["sn", "cc", "bd", "or", "va", "sn", "cc"],
  },
};

export const getTemplate = (id: string | null | undefined): BoxTemplate | null =>
  (id && BOX_TEMPLATES[id]) || null;

/** Number of treat slots ("X") in a template's shape. */
export const templateSlotCount = (t: BoxTemplate) => t.rows.join("").split("").filter((c) => c === "X").length;

/** The template's starting slots: its fill flavors repeated across every slot. */
export const templateSlots = (t: BoxTemplate): string[] =>
  Array.from({ length: templateSlotCount(t) }, (_, i) => t.fill[i % t.fill.length]);

/** Sum of the flavor prices in a list of slots (empty slots count as 0). */
export const slotsTotal = (slots: Slot[]) => slots.reduce((sum, id) => sum + (getBoxFlavor(id ?? "")?.price ?? 0), 0);

interface BuilderOptions {
  /** Cart line name; defaults to "Build-a-Box of N" */
  name?: string;
  /** Flavor ids "Fill for me" cycles through; defaults to every flavor */
  fill?: string[];
}

/**
 * State + actions for one dessert box: a fixed number of slots that can be
 * filled by click or drag-and-drop, then added to the cart as one line.
 */
export function useBoxBuilder(initialSize: number, initialSlots: Slot[], { name, fill }: BuilderOptions = {}) {
  const { addToCart } = useStore();
  const [size, setSize] = useState(initialSize);
  const [slots, setSlotsState] = useState<Slot[]>(initialSlots);
  const [added, setAdded] = useState(false);
  // Fallback for browsers whose drop event can't read dataTransfer.
  const [dragging, setDragging] = useState<string | null>(null);

  // Any change to the box un-does the "Added to cart" state.
  const setSlots = (next: Slot[]) => {
    setSlotsState(next);
    setAdded(false);
  };

  /** Put a flavor in slot `index`, or the first empty slot when index is null. */
  const place = (index: number | null, flavorId: string | null) => {
    if (!flavorId) return;
    const next = slots.slice();
    const target = index ?? next.indexOf(null);
    if (target < 0) return; // box is full
    next[target] = flavorId;
    setSlots(next);
  };

  const remove = (index: number) => {
    const next = slots.slice();
    next[index] = null;
    setSlots(next);
  };

  /** Change box size, keeping the treats that still fit. */
  const pickSize = (newSize: number) => {
    const next = slots.slice(0, newSize);
    while (next.length < newSize) next.push(null);
    setSize(newSize);
    setSlots(next);
  };

  const fillIds = fill ?? BOX_FLAVORS.map((f) => f.id);
  const fillForMe = () => setSlots(slots.map((id, i) => id || fillIds[i % fillIds.length]));
  const reset = () => setSlots(initialSlots.slice());
  const clear = () => setSlots(Array(size).fill(null));

  const filled = slots.filter(Boolean).length;
  const total = slotsTotal(slots);
  const full = filled === size;
  const cols = size === 4 ? 2 : size === 6 ? 3 : 4;

  const addBox = () => {
    if (!full || added) return;
    // e.g. "2 Choc chip · 1 Red velvet"
    const counts: Record<string, number> = {};
    slots.forEach((id) => {
      const short = getBoxFlavor(id ?? "")?.short ?? "Treat";
      counts[short] = (counts[short] || 0) + 1;
    });
    const sub = Object.entries(counts)
      .map(([short, n]) => `${n} ${short}`)
      .join(" · ");
    addToCart({
      key: `box-${Date.now()}`,
      name: name ?? `Build-a-Box of ${size}`,
      sub,
      unitPrice: Math.round(total * 100) / 100,
      tile: "#F7B9CD",
      img: getBoxFlavor(slots[0] ?? "")?.img,
    });
    setAdded(true);
  };

  // HTML5 drag-and-drop: treats are drag sources, slots are drop targets.
  const dragStart = (flavorId: string) => (e: DragEvent) => {
    if (e.dataTransfer) {
      e.dataTransfer.setData("text/plain", flavorId);
      e.dataTransfer.effectAllowed = "copy";
    }
    setDragging(flavorId);
  };
  // A drop target must cancel dragover, or the browser won't allow the drop.
  const allowDrop = (e: DragEvent) => e.preventDefault();
  const drop = (index: number) => (e: DragEvent) => {
    e.preventDefault();
    place(index, e.dataTransfer?.getData("text/plain") || dragging);
  };

  return {
    size,
    slots,
    filled,
    total,
    totalLabel: money(total),
    full,
    cols,
    added,
    pct: Math.round((filled / size) * 100),
    place,
    remove,
    pickSize,
    fillForMe,
    clear,
    reset,
    addBox,
    dragStart,
    allowDrop,
    drop,
  };
}

export type BoxBuilder = ReturnType<typeof useBoxBuilder>;
