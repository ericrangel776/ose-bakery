/** Format a number as US dollars, e.g. 4.5 -> "$4.50" */
export const money = (n: number) => "$" + n.toFixed(2);

/** Turn a product name into a URL-safe id, e.g. "Red Velvet!" -> "red-velvet" */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "product";
