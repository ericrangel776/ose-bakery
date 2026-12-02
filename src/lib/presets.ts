// Box presets (templates): the shapes library, the holidays they belong to,
// the starting set of presets, and helpers shared by the builder, the
// catering page and the admin preset editor. Admin edits live in the store.

import { getBoxFlavor } from "./data";
import type { BoxTemplate, Occasion } from "./types";

/** A box slot holds a flavor id, or null when empty. */
export type Slot = string | null;

/** In the order they appear in menus and on the catering page. */
export const OCCASIONS: { key: Occasion; label: string }[] = [
  { key: "general", label: "Any occasion" },
  { key: "birthday", label: "Birthday" },
  { key: "valentines", label: "Valentine's Day" },
  { key: "easter", label: "Easter" },
  { key: "mothers-day", label: "Mother's Day" },
  { key: "fourth-of-july", label: "Fourth of July" },
  { key: "halloween", label: "Halloween" },
  { key: "thanksgiving", label: "Thanksgiving" },
  { key: "christmas", label: "Christmas" },
];

export const occasionLabel = (key: Occasion) => OCCASIONS.find((o) => o.key === key)?.label ?? key;

/** Sort order for presets: by holiday, in calendar order. */
export const byOccasion = (a: { occasion: Occasion }, b: { occasion: Occasion }) =>
  OCCASIONS.findIndex((o) => o.key === a.occasion) - OCCASIONS.findIndex((o) => o.key === b.occasion);

/** Shapes the preset editor starts from. Every row of a shape has the same length. */
export const SHAPES: { id: string; label: string; rows: string[] }[] = [
  { id: "heart", label: "Heart", rows: [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."] },
  {
    id: "tree",
    label: "Tree",
    rows: ["...S...", "...X...", "..XXX..", ".XXXXX.", "..XXX..", ".XXXXX.", "XXXXXXX", "...T..."],
  },
  { id: "pumpkin", label: "Pumpkin", rows: ["...T...", ".XXXXX.", "XXXXXXX", "XXXXXXX", "XXXXXXX", ".XXXXX."] },
  { id: "egg", label: "Egg", rows: ["..XXX..", ".XXXXX.", ".XXXXX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX.."] },
  { id: "star", label: "Star", rows: ["...X...", "..XXX..", "XXXXXXX", ".XXXXX.", "..XXX..", ".XX.XX.", "XX...XX"] },
  { id: "wreath", label: "Wreath", rows: ["..XXX..", ".X...X.", "X.....X", "X.....X", "X.....X", ".X...X.", "..XXX.."] },
  { id: "flower", label: "Flower", rows: [".X...X.", "XXX.XXX", ".XXXXX.", "..XXX..", ".XXXXX.", "XXX.XXX", ".X...X."] },
  { id: "dozen", label: "Box of 12", rows: ["XXXX", "XXXX", "XXXX"] },
  { id: "platter", label: "Platter of 24", rows: ["XXXXXX", "XXXXXX", "XXXXXX", "XXXXXX"] },
  { id: "blank", label: "Blank grid", rows: [".......", ".......", ".......", ".......", ".......", "......."] },
];

const shapeRows = (id: string) => SHAPES.find((s) => s.id === id)!.rows;

/** How many featured presets the home page shows (two rows of three). */
export const MAX_FEATURED_PRESETS = 6;

/** The DB allows boxes of up to 48 treats. */
export const MAX_PRESET_SLOTS = 48;

/** The presets the site starts with (and "Reset presets" goes back to). */
export const DEFAULT_TEMPLATES: BoxTemplate[] = [
  {
    id: "valentines",
    name: "Valentine's Heart",
    blurb:
      "A heart-shaped spread of cookies and mini cupcakes. We start you off in pinks and reds; swap any treat you like.",
    accent: "#D6336C",
    occasion: "valentines",
    rows: shapeRows("heart"),
    fill: ["rv", "va", "bd", "cc", "va", "rv"],
    img: "/images/catering-valentines.jpg",
    active: true,
    featured: true,
  },
  {
    id: "pumpkin-patch",
    name: "Pumpkin Patch",
    blurb: "A pumpkin of warm, spiced cookies and cupcakes for Halloween parties and fall get-togethers.",
    accent: "#E8730C",
    occasion: "halloween",
    rows: shapeRows("pumpkin"),
    fill: ["sn", "or", "cc", "rv"],
    active: true,
    featured: true,
  },
  {
    id: "christmas",
    name: "Christmas Tree",
    blurb: "Cookies and cupcakes stacked into a festive tree. Swap any treat to make it yours.",
    accent: "#2F7A57",
    occasion: "christmas",
    rows: shapeRows("tree"),
    fill: ["sn", "cc", "bd", "or", "va", "sn", "cc"],
    img: "/images/catering-christmas.jpg",
    active: true,
    featured: true,
  },
  {
    id: "easter-egg",
    name: "Easter Egg",
    blurb: "A big pastel egg of vanilla and birthday cupcakes with snickerdoodles tucked in.",
    accent: "#8E6CC9",
    occasion: "easter",
    rows: shapeRows("egg"),
    fill: ["va", "bd", "sn", "va"],
    active: true,
    featured: false,
  },
  {
    id: "mothers-day-bouquet",
    name: "Mother's Day Bouquet",
    blurb: "A flower of cupcakes and cookies, ready to hand over with a card.",
    accent: "#E56B9A",
    occasion: "mothers-day",
    rows: shapeRows("flower"),
    fill: ["va", "rv", "bd", "sn"],
    active: true,
    featured: false,
  },
  {
    id: "stars-and-stripes",
    name: "Stars & Stripes",
    blurb: "Red velvet, vanilla and blue-frosted birthday cupcakes in a star for the Fourth.",
    accent: "#2B59C3",
    occasion: "fourth-of-july",
    rows: shapeRows("star"),
    fill: ["rv", "va", "bd"],
    active: true,
    featured: false,
  },
  {
    id: "harvest-wreath",
    name: "Harvest Wreath",
    blurb: "A ring of oatmeal, snickerdoodle and chocolate chip cookies for the Thanksgiving table.",
    accent: "#B5651D",
    occasion: "thanksgiving",
    rows: shapeRows("wreath"),
    fill: ["or", "sn", "cc"],
    active: true,
    featured: false,
  },
  {
    id: "birthday-platter",
    name: "Birthday Party Platter",
    blurb: "Two dozen treats for a crowd: birthday and vanilla cupcakes with our best cookies.",
    accent: "#3C8DBC",
    occasion: "birthday",
    rows: shapeRows("platter"),
    fill: ["bd", "cc", "va", "sn"],
    img: "/images/catering-party.jpg",
    active: true,
    featured: false,
  },
  {
    id: "cookie-dozen",
    name: "Cookie Lover's Dozen",
    blurb: "Twelve of our cookies: chocolate chip, snickerdoodle and oatmeal raisin. Good any day.",
    accent: "#C98A4B",
    occasion: "general",
    rows: shapeRows("dozen"),
    fill: ["cc", "sn", "or"],
    active: true,
    featured: false,
  },
];

/** Number of treat slots ("X") in a template's shape. */
export const templateSlotCount = (t: Pick<BoxTemplate, "rows">) =>
  t.rows.join("").split("").filter((c) => c === "X").length;

/** The template's starting slots: its fill flavors repeated across every slot. */
export const templateSlots = (t: Pick<BoxTemplate, "rows" | "fill">): string[] =>
  t.fill.length ? Array.from({ length: templateSlotCount(t) }, (_, i) => t.fill[i % t.fill.length]) : [];

/** Sum of the flavor prices in a list of slots (empty slots count as 0). */
export const slotsTotal = (slots: Slot[]) => slots.reduce((sum, id) => sum + (getBoxFlavor(id ?? "")?.price ?? 0), 0);

/** Price of a preset as we fill it. */
export const templatePrice = (t: Pick<BoxTemplate, "rows" | "fill">) =>
  Math.round(slotsTotal(templateSlots(t)) * 100) / 100;

/** A light tint of the preset's accent color, for box backgrounds. */
export const accentTint = (accent: string) => (/^#[0-9a-f]{6}$/i.test(accent) ? accent + "1A" : "var(--blush)");
