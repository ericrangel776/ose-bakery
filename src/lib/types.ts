// Front-end types for the OSE Bakery prototype data.
// Comments point at the matching table/column in db/schema.sql so the
// mock data can be swapped for real queries later.

/** product_allergen / allergen.allergen_name */
export type Allergen = "peanuts" | "treenuts" | "dairy" | "eggs" | "gluten" | "soy";

/** product.product_type (the DB also has "recipe") */
export type ProductKind = "cookie" | "cupcake" | "cake" | "kit" | "supply";

/** Shop filter buckets (plural form used in /shop?type=...) */
export type ProductType = "cookies" | "cupcakes" | "cakes" | "kits" | "supplies";

export interface Product {
  id: string; // slug; product.product_id in the DB
  name: string;
  qty: string; // display label, e.g. "Box of 6" (product_variant.variant_label)
  price: number; // product_variant.price of the default variant
  price8?: number; // cakes: price of the 8" size
  defaultSize?: number; // cakes: index of the default size option
  kind: ProductKind;
  type: ProductType;
  flavor: string; // tag (category "flavor")
  tile: string; // background color behind the photo
  al: Allergen[]; // product_allergen
  img?: string;
  gallery?: string[];
  desc?: string;
  available?: boolean; // false = hidden from the shop (product.is_active)
  best?: boolean; // shows in Bestsellers
  bestQty?: string;
  bestTile?: string;
  // Illustration colors used by the prototype's drawn treats
  dough?: string;
  chip?: string;
  cake?: string;
  frost?: string;
}

/** A treat that can go in a Build-a-Box (box_item -> product_variant) */
export interface BoxFlavor {
  id: string;
  img: string;
  name: string;
  short: string;
  price: number;
  kind: "cookie" | "cupcake";
  circle: string;
  al: string;
  dough?: string;
  chip?: string;
  cake?: string;
  frost?: string;
}

export interface Category {
  name: string;
  desc: string;
  bg: string;
  icon: string;
  type: ProductType;
  img: string;
}

export interface CateringIdea {
  id: string;
  img: string;
  name: string;
  desc: string;
  bg: string;
  icon: string;
}

export interface RecipeOrKit {
  id: string;
  img: string;
  name: string;
  desc: string;
  badge: string;
  badgeBg: string;
  badgeFg: string;
  price: number;
  cta: string;
  circle: string;
  kind: "recipe" | "kit";
}

/** One line in the browser cart. Prices are re-checked server-side later. */
export interface CartLine {
  key: string;
  name: string;
  sub?: string;
  unitPrice: number;
  qty: number;
  img?: string;
  tile?: string;
}

/** UI labels; maps onto customer_order.order_status in the DB */
export type OrderStatus = "Received" | "Baking" | "Out for delivery" | "Delivered" | "Cancelled";

export interface OrderItem {
  name: string;
  sub?: string;
  qty: number;
  unitPrice: number;
  img?: string;
}

export interface Order {
  id: string;
  sample?: boolean;
  date: string;
  status: OrderStatus;
  customer: string;
  email: string;
  method: "delivery" | "pickup";
  items: OrderItem[];
  subtotal: number;
  ship: number;
  tax: number;
  total: number;
  /** Note for the card / cake top. Not in db/schema.sql yet: needs a customer_order column. */
  giftMessage?: string;
}

export interface User {
  name: string;
  email: string;
  role: "customer" | "admin";
}

export type AllergyPrefs = Record<Allergen, boolean>;

/** A preset box shape (e.g. a heart) used by catering and /build?template= */
export interface BoxTemplate {
  id: string;
  name: string;
  blurb: string;
  accent: string;
  /** Grid rows: "X" = treat slot, "S" = star topper, "T" = trunk, "." = empty */
  rows: string[];
  /** Flavor ids cycled through the slots, in order */
  fill: string[];
}
