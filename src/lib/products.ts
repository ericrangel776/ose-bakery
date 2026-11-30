import { CAKE_SIZES } from "./data";
import type { CartLine, Product } from "./types";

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
