/** Format a number as US dollars, e.g. 4.5 -> "$4.50" */
export const money = (n: number) => "$" + n.toFixed(2);

/** Turn a product name into a URL-safe id, e.g. "Red Velvet!" -> "red-velvet" */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "product";

/** Short date in the visitor's locale, e.g. "Nov 28, 2026". (prototype `_g`) */
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });

/** CSS class for an order status pill, e.g. "Out for delivery" -> "status status--out-for-delivery". */
export const statusClass = (status: string) => "status status--" + status.toLowerCase().replace(/\s+/g, "-");

/**
 * Only allow same-site redirect targets ("/account", not "https://evil.com"
 * or "//evil.com"), so a crafted ?next= link can't send people off-site.
 */
export const safeNextPath = (next: string | null, fallback: string) =>
  next && next.startsWith("/") && !next.startsWith("//") ? next : fallback;

/** Month and day only, e.g. "Nov 28", for compact admin tables. (prototype `wg`) */
export const formatShortDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
