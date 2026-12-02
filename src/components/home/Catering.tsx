"use client";

// Catering: preset event boxes. "Select" adds the template box straight to
// the cart; "Customize" opens it in the builder. (prototype `sg`)
// variant="home" is the home-page band (with a link to /catering);
// variant="page" is the grid on /catering, under that page's own heading.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CATERING } from "@/lib/data";
import { getTemplate, slotsTotal, templateSlots } from "@/lib/box";
import { useStore } from "@/lib/store";
import { Photo, Sprinkles } from "../decor";

export default function Catering({ variant = "home" }: { variant?: "home" | "page" }) {
  const onPage = variant === "page";
  const { addToCart, openCart } = useStore();
  const router = useRouter();
  const [added, setAdded] = useState<Record<string, boolean>>({});

  const select = (id: string) => {
    const template = getTemplate(id);
    if (!template) {
      // No preset for this idea (e.g. party platters): start a blank box.
      router.push("/build");
      return;
    }
    const slots = templateSlots(template);
    addToCart({
      key: `template-${id}`,
      name: template.name,
      sub: `${slots.length} treats · our pick`,
      unitPrice: Math.round(slotsTotal(slots) * 100) / 100,
      tile: "#F7B9CD",
      img: CATERING.find((c) => c.id === id)?.img,
    });
    setAdded((a) => ({ ...a, [id]: true }));
    openCart();
  };

  return (
    <section id="catering" className={"catering" + (onPage ? " catering--page" : " scallop-top")}>
      {!onPage && <Sprinkles count={10} seed={7} edges />}
      <div className="container catering__inner">
        {!onPage && (
          <div className="catering__intro">
            <h2 className="section-title">Catering</h2>
            <p className="lead">
              Big event? Start from one of these and change the flavors, colors and count to suit.{" "}
              <Link href="/catering">Plan your event →</Link>
            </p>
          </div>
        )}
        <div className="grid-3">
          {CATERING.map((c) => (
            <article key={c.id} className="catering-item card lift">
              <Photo src={c.img} alt="" className="catering-item__photo" />
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <div className="catering-item__ctas">
                <button type="button" className="btn pill pill--dark pill--sm" onClick={() => select(c.id)}>
                  {added[c.id] ? "Added" : "Select"}
                </button>
                <Link
                  href={getTemplate(c.id) ? `/build?template=${c.id}` : "/build"}
                  className="btn pill pill--ghost pill--sm"
                >
                  Customize
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
