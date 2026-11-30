import { ALLERGEN_LABELS, CAKE_SIZES } from "./data";
import type { AllergyPrefs, CartLine, Product, ProductKind, ProductType } from "./types";

/** Tile color behind a product photo; white tiles get the default pink. (prototype `ba`) */
export const tileColor = (tile?: string) => (!tile || tile === "#FFFFFF" ? "#FDE4EC" : tile);

/** Cart line for adding a product at its default price. (prototype `Hd`) */
export const productCartLine = (p: Product): Omit<CartLine, "qty"> => ({
  key: p.id,
  name: p.name,
  sub: p.qty,
  unitPrice: p.price,
  tile: tileColor(p.tile),
  img: p.img,
});

/** Price of a cake at CAKE_SIZES[sizeIndex], in whole dollars. price8 (or price) is the 8" price. */
export const cakePrice = (p: Product, sizeIndex: number) =>
  Math.round((p.price8 ?? p.price) * CAKE_SIZES[sizeIndex].factor);

/**
 * Allergen labels in a cart line that are on the shopper's allergy list.
 * Lines are keyed by product id (cakes add "-<size>"); boxes match nothing.
 */
export function cartLineConflicts(line: CartLine, products: Product[], allergies: AllergyPrefs): string[] {
  const product = products.find((p) => line.key === p.id || line.key.startsWith(p.id + "-"));
  return product ? product.al.filter((a) => allergies[a]).map((a) => ALLERGEN_LABELS[a]) : [];
}

/** Shop type bucket -> product kind (singular), e.g. "cakes" -> "cake". */
export const KIND_FOR_TYPE: Record<ProductType, ProductKind> = {
  cookies: "cookie",
  cupcakes: "cupcake",
  cakes: "cake",
  kits: "kit",
  supplies: "supply",
};
