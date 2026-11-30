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
