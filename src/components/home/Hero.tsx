// Home hero: headline, CTAs and the taped-photo collage. (prototype `qm`)

import Link from "next/link";
import { Photo, RoundBadge, Sprinkles, Squiggle } from "../decor";

export default function Hero() {
  return (
    <section className="hero">
      <Sprinkles count={18} />
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1>
            Treats made <Squiggle>your way</Squiggle>.
          </h1>
          <p className="lead">
            Fill a custom dessert box with cookies and cupcakes, order a cake for the big day, or bake along at home
            with our kits and recipes.
          </p>
          <div className="hero__ctas">
            <Link href="/build" className="btn pill pill--primary pill--lg">
              Build a box
            </Link>
            <Link href="/shop" className="hero__link">
              or browse the shop →
            </Link>
          </div>
          <ul className="hero__facts">
            <li>Baked to order</li>
            <li>Local delivery</li>
            <li>Allergy filters on every page</li>
          </ul>
        </div>

        <div className="hero__media">
          <div className="snap snap--main">
            <span className="tape" aria-hidden="true" />
            <Photo
              src="images/hero.jpg"
              alt="Cookies, cupcakes and a tiered cake set out on a dessert table"
              className="snap__photo"
              eager
            />
          </div>
          <Link href="/product/strawberry-layer-cake" className="snap snap--cake" aria-label="Strawberry Layer Cake">
            <span className="tape tape--pink" aria-hidden="true" />
            <Photo src="images/strawberry-layer-cake.jpg" alt="" className="snap__photo" eager />
            <span className="snap__caption hand">strawberry layer cake!</span>
          </Link>
          <Link href="/product/birthday-cupcakes" className="snap snap--cupcake" aria-label="Birthday Cupcakes">
            <span className="tape tape--mint" aria-hidden="true" />
            <Photo src="images/birthday-cupcakes.jpg" alt="" className="snap__photo" eager />
          </Link>
          <div className="hero__badge">
            <RoundBadge text="BAKED TO ORDER • ORDER ANYTIME • " />
          </div>
          <p className="hero__note hand" aria-hidden="true">
            psst… it&apos;s all
            <br />
            baked to order
            <svg viewBox="0 0 80 50" className="hero__arrow">
              <path d="M4 6 C 30 4, 52 14, 62 38" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path
                d="M52 34 L 63 41 L 67 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </p>
        </div>
      </div>
    </section>
  );
}
