"use client";

// Mini Build-a-Box on the home page: pick a size, tap or drag treats in. (prototype `ng`)

import { BOX_FLAVORS, BOX_SIZES, getBoxFlavor } from "@/lib/data";
import { useBoxBuilder } from "@/lib/box";
import { money } from "@/lib/format";
import { Photo, Sprinkles, Squiggle } from "../decor";
import { PlusIcon } from "../icons";

// The preview starts as a box of 6 with one empty slot left to fill.
const STARTER_SLOTS = ["cc", "rv", "sn", "va", "cc", null];

export default function BoxBand() {
  const box = useBoxBuilder(6, STARTER_SLOTS);
  const addLabel = box.added ? "Added to cart" : box.full ? "Add box to cart" : `Fill ${box.size - box.filled} more to add`;
  const addState = box.added ? "is-added" : box.full ? "is-ready" : "";

  return (
    <section className="box-band scallop-top">
      <Sprinkles count={12} seed={3} edges />
      <div className="container box-preview">
        <div className="box-preview__copy">
          <h2 className="section-title">
            Build your <Squiggle>own</Squiggle> box
          </h2>
          <p className="lead">Pick a size, then tap or drag treats in. Swap anything out before you check out.</p>
          <div>
            <p className="box-preview__label" id="sizeLabel">
              Box size
            </p>
            <div role="group" aria-labelledby="sizeLabel" className="seg">
              {BOX_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={"btn" + (size === box.size ? " is-on" : "")}
                  aria-pressed={size === box.size}
                  onClick={() => box.pickSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="box-preview__label">Add a treat</p>
            <ul className="treat-list">
              {BOX_FLAVORS.map((f) => (
                <li key={f.id}>
                  <button
                    type="button"
                    className="btn treat-row"
                    draggable
                    onDragStart={box.dragStart(f.id)}
                    onClick={() => box.place(null, f.id)}
                    aria-label={`Add ${f.name}, ${money(f.price)}`}
                  >
                    <Photo src={f.img} className="treat-row__photo" />
                    <span className="treat-row__name">{f.name}</span>
                    <span className="treat-row__price">{money(f.price)}</span>
                    <span className="treat-row__add" aria-hidden="true">
                      +
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="box-preview__right">
          <div className="mini-box__head">
            <span>Box of {box.size}</span>
            <span className="muted">
              {box.filled} of {box.size} filled
            </span>
          </div>
          <div className="mini-box__grid" style={{ gridTemplateColumns: `repeat(${box.cols}, minmax(0, 1fr))` }}>
            {box.slots.map((id, i) => {
              const flavor = id ? getBoxFlavor(id) : null;
              return (
                // Slots are positional, so the index is the right key.
                <div key={i} className="mini-box__slot" onDragOver={box.allowDrop} onDrop={box.drop(i)}>
                  {flavor ? (
                    <button
                      type="button"
                      className="btn mini-box__filled"
                      onClick={() => box.remove(i)}
                      aria-label={`Remove ${flavor.name} from box`}
                      title="Tap to remove"
                    >
                      <Photo src={flavor.img} className="mini-box__photo" />
                    </button>
                  ) : (
                    <div className="mini-box__empty">
                      <PlusIcon size={18} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mini-box__hint muted">Tap a treat in the box to take it out.</p>
          <div className="mini-box__foot">
            <span className="mini-box__total">{box.totalLabel}</span>
            <button
              type="button"
              className={"btn pill pill--md mini-box__add " + addState}
              onClick={box.addBox}
              disabled={!box.full}
            >
              {addLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
