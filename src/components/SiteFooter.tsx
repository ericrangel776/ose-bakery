import Link from "next/link";
import { Sprinkles } from "./decor";

const COLUMNS: { title: string; links: [string, string][] }[] = [
  {
    title: "Shop",
    links: [
      ["Cookies", "/shop?type=cookies"],
      ["Cakes", "/shop?type=cakes"],
      ["Build a Box", "/build"],
      ["Catering", "/#catering"],
    ],
  },
  {
    title: "Bake",
    links: [
      ["Recipes", "/#recipes"],
      ["Baking kits", "/shop?type=kits"],
      ["Supplies", "/shop?type=supplies"],
    ],
  },
  {
    title: "Help",
    links: [
      ["My account", "/account"],
      ["Allergen info", "/#allergies"],
      ["Photo credits", "/credits"],
    ],
  },
  {
    title: "Staff",
    links: [
      ["Admin dashboard", "/admin"],
      ["Add a product", "/admin/products/new"],
    ],
  },
];

// Server component: no state, so it ships zero JavaScript.
export default function SiteFooter() {
  return (
    <footer className="site-footer scallop-top">
      <Sprinkles count={12} seed={2} />
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <span className="site-footer__logo">
              OSE <small>bakery</small>
            </span>
            <p className="site-footer__tagline">Cookies, cupcakes and cakes, baked to order. Order anytime, 24/7.</p>
            {/* Newsletter isn't wired up yet (no backend) */}
            <form className="newsletter" action="#">
              <label htmlFor="nl">Get new flavors in your inbox</label>
              <div className="newsletter__row">
                <input id="nl" type="email" placeholder="you@example.com" autoComplete="email" />
                <button type="submit" className="btn">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
          <div className="site-footer__cols">
            {COLUMNS.map((col) => (
              <div key={col.title} className="site-footer__col">
                <h4>{col.title}</h4>
                {col.links.map(([label, href]) => (
                  <Link key={label} href={href}>
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="site-footer__legal">
          <span>© 2026 OSE Bakery</span>
          <span>Privacy · Terms · Accessibility</span>
        </div>
      </div>
    </footer>
  );
}
