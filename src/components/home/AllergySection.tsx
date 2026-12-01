"use client";

// #allergies: the shared allergy checkboxes plus a live demo card. (prototype `lg`)

import { ALLERGEN_LABELS, ALLERGENS } from "@/lib/data";
import { useStore } from "@/lib/store";
import type { Allergen } from "@/lib/types";
import { Photo } from "../decor";

// Allergens in the demo cake.
const DEMO_ALLERGENS: Allergen[] = ["dairy", "eggs", "gluten"];

/** "Contains dairy, which is..." / "Contains dairy, eggs and gluten, which are..." */
function conflictMessage(labels: string[]) {
  if (labels.length === 1) return `Contains ${labels[0].toLowerCase()}, which is on your allergy list.`;
  const list = labels.slice(0, -1).join(", ") + " and " + labels[labels.length - 1];
  return `Contains ${list.toLowerCase()}, which are on your allergy list.`;
}

export default function AllergySection() {
  const { allergies, toggleAllergy } = useStore();
  const conflicts = DEMO_ALLERGENS.filter((a) => allergies[a]).map((a) => ALLERGEN_LABELS[a]);

  return (
    <section id="allergies" className="container home-section">
      <div className="allergy">
        <div className="allergy__copy">
          <h2 className="section-title">Allergy-friendly shopping, built in</h2>
          <p className="lead">
            Tick your allergies once. The shop hides anything that doesn&apos;t fit, and product pages warn you before
            something reaches your cart.
          </p>
          <fieldset className="allergy__fieldset">
            <legend>My allergies</legend>
            <div className="allergy__grid">
              {ALLERGENS.map((a) => (
                <label key={a} className="check">
                  <input type="checkbox" checked={!!allergies[a]} onChange={() => toggleAllergy(a)} />
                  <span>{ALLERGEN_LABELS[a]}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <article className="allergy-demo">
          <Photo src="images/allergy-demo.jpg" alt="" className="allergy-demo__photo" />
          <div className="allergy-demo__body">
            <div className="allergy-demo__row">
              <h3>Celebration Layer Cake</h3>
              <strong>$42.00</strong>
            </div>
            <span className="muted">8&quot; · serves 10–12 · contains dairy, eggs, gluten</span>
            {conflicts.length > 0 ? (
              <p role="alert" className="allergy-demo__note allergy-demo__note--warn">
                {conflictMessage(conflicts)}
              </p>
            ) : (
              <p className="allergy-demo__note">No conflicts with your allergy list.</p>
            )}
          </div>
          <span className="allergy-demo__caption">Example: try ticking Dairy.</span>
        </article>
      </div>
    </section>
  );
}
