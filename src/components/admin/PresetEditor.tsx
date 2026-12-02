"use client";

// Add / edit a box preset (a holiday or everyday template for Build a Box and
// the Catering page). Saves into the client store (localStorage).
//
// The shape is a grid of cells. In "Treats" mode, clicking a slot paints it
// with the chosen treat. In "Shape" mode, clicking a cell adds or removes a
// slot. Shapes from the library are a starting point; rows and columns can be
// added or removed for anything else.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type CSSProperties, type FormEvent } from "react";
import { BOX_FLAVORS, getBoxFlavor } from "@/lib/data";
import { money } from "@/lib/format";
import { ALL_PHOTOS, photoSrc } from "@/lib/photos";
import {
  accentTint,
  MAX_FEATURED_PRESETS,
  MAX_PRESET_SLOTS,
  OCCASIONS,
  occasionLabel,
  SHAPES,
  slotsTotal,
  templateSlots,
} from "@/lib/presets";
import { useStore } from "@/lib/store";
import type { BoxTemplate, Occasion } from "@/lib/types";
import { Photo } from "../decor";
import PresetPreview from "../PresetPreview";
import AdminGate from "./AdminGate";
import ConfirmButton from "./ConfirmButton";

type Tool = "treats" | "shape";

const TOOLS: { key: Tool; label: string; hint: string }[] = [
  { key: "treats", label: "Paint treats", hint: "Pick a treat, then click slots to fill them with it." },
  { key: "shape", label: "Edit shape", hint: "Click any cell to add or remove a slot." },
];

const ACCENTS = ["#D6336C", "#E56B9A", "#E8730C", "#B5651D", "#C98A4B", "#2F7A57", "#3C8DBC", "#2B59C3", "#8E6CC9"];

const MIN_SIDE = 1;
const MAX_SIDE = 10;

/** Flavor per cell, keyed "row-col". Only treat slots ("X") have one. */
type CellFlavors = Record<string, string>;

interface PresetForm {
  name: string;
  blurb: string;
  occasion: Occasion;
  accent: string;
  rows: string[];
  flavors: CellFlavors;
  img: string; // "" = draw the shape on the card
  active: boolean;
  featured: boolean;
}

type FormErrors = Partial<Record<"name" | "slots", string>>;

/** Treat-slot keys in reading order (left to right, top to bottom), matching box slots. */
const slotKeys = (rows: string[]) =>
  rows.flatMap((row, r) => row.split("").flatMap((cell, c) => (cell === "X" ? [`${r}-${c}`] : [])));

/** Give every slot of `rows` a flavor, cycling through `sequence`. */
const spread = (rows: string[], sequence: string[]): CellFlavors => {
  const seq = sequence.length ? sequence : [BOX_FLAVORS[0].id];
  return Object.fromEntries(slotKeys(rows).map((key, i) => [key, seq[i % seq.length]]));
};

const setCell = (rows: string[], r: number, c: number, value: string) =>
  rows.map((row, i) => (i === r ? row.slice(0, c) + value + row.slice(c + 1) : row));

const formFromTemplate = (t: BoxTemplate): PresetForm => ({
  name: t.name,
  blurb: t.blurb,
  occasion: t.occasion,
  accent: t.accent,
  rows: t.rows,
  flavors: spread(t.rows, templateSlots(t)),
  img: t.img ?? "",
  active: t.active,
  featured: t.featured,
});

const EMPTY_FORM: PresetForm = {
  name: "",
  blurb: "",
  occasion: "general",
  accent: ACCENTS[0],
  rows: SHAPES[0].rows,
  flavors: spread(SHAPES[0].rows, ["cc", "rv", "va"]),
  img: "",
  active: true,
  featured: false,
};

/** `id` = preset to edit; omit it to add a new preset. */
export default function PresetEditorPage({ id }: { id?: string }) {
  return (
    <AdminGate>
      <EditorLoader id={id} />
    </AdminGate>
  );
}

function EditorLoader({ id }: { id?: string }) {
  const { getTemplate } = useStore();
  const preset = id ? getTemplate(id) : null;

  if (id && !preset)
    return (
      <main className="container admin-gate">
        <h1 className="section-title">Preset not found</h1>
        <Link href="/admin?tab=presets" className="btn pill pill--primary pill--lg">
          Back to presets
        </Link>
      </main>
    );

  // key: the form's starting state comes from the preset, so mount a fresh form per preset.
  return <Editor key={preset?.id ?? "new"} preset={preset} />;
}

function Editor({ preset }: { preset: BoxTemplate | null }) {
  const { saveTemplate, deleteTemplate } = useStore();
  const router = useRouter();
  const [form, setForm] = useState<PresetForm>(() => (preset ? formFromTemplate(preset) : EMPTY_FORM));
  const [tool, setTool] = useState<Tool>("treats");
  const [brush, setBrush] = useState(BOX_FLAVORS[0].id);
  const [errors, setErrors] = useState<FormErrors>({});

  const keys = slotKeys(form.rows);
  const fill = keys.map((k) => form.flavors[k] ?? brush);
  const total = slotsTotal(fill);
  const columns = form.rows[0]?.length ?? 0;

  const update =
    (field: "name" | "blurb" | "occasion" | "accent" | "active" | "featured") =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const target = e.target;
      const value = target instanceof HTMLInputElement && target.type === "checkbox" ? target.checked : target.value;
      setForm((f) => ({ ...f, [field]: value }));
    };

  /** Switch to a library shape, carrying the current mix of treats over. */
  const pickShape = (rows: string[]) => setForm((f) => ({ ...f, rows, flavors: spread(rows, fill) }));

  const clickCell = (r: number, c: number) => {
    const key = `${r}-${c}`;
    const cell = form.rows[r][c];
    if (tool === "treats") {
      if (cell === "X") setForm((f) => ({ ...f, flavors: { ...f.flavors, [key]: brush } }));
      return;
    }
    // Shape mode: empty → slot (with the current treat); slot or decoration → empty.
    const next = cell === "." ? "X" : ".";
    setForm((f) => {
      const flavors = { ...f.flavors };
      if (next === "X") flavors[key] = brush;
      else delete flavors[key];
      return { ...f, rows: setCell(f.rows, r, c, next), flavors };
    });
  };

  const addRow = () => setForm((f) => ({ ...f, rows: [...f.rows, ".".repeat(columns)] }));
  const removeRow = () =>
    setForm((f) => {
      const rows = f.rows.slice(0, -1);
      return { ...f, rows, flavors: pick(f.flavors, slotKeys(rows)) };
    });
  const addColumn = () => setForm((f) => ({ ...f, rows: f.rows.map((row) => row + ".") }));
  const removeColumn = () =>
    setForm((f) => {
      const rows = f.rows.map((row) => row.slice(0, -1));
      return { ...f, rows, flavors: pick(f.flavors, slotKeys(rows)) };
    });

  const fillAll = () => setForm((f) => ({ ...f, flavors: spread(f.rows, [brush]) }));
  /** Alternate the different treats already in the box across every slot. */
  const alternate = () => setForm((f) => ({ ...f, flavors: spread(f.rows, [...new Set(fill)]) }));

  const toTemplate = (): Omit<BoxTemplate, "id"> & { id?: string } => ({
    id: preset?.id,
    name: form.name.trim(),
    blurb: form.blurb.trim(),
    occasion: form.occasion,
    accent: form.accent,
    rows: form.rows,
    fill,
    img: form.img || undefined,
    active: form.active,
    featured: form.active && form.featured,
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found: FormErrors = {};
    if (!form.name.trim()) found.name = "Give the preset a name.";
    if (keys.length === 0) found.slots = "Add at least one treat slot to the shape.";
    else if (keys.length > MAX_PRESET_SLOTS) found.slots = `Boxes hold up to ${MAX_PRESET_SLOTS} treats.`;
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => {
        const first = document.querySelector<HTMLElement>('.editor [aria-invalid="true"]');
        first?.scrollIntoView({ behavior: "smooth", block: "center" });
        first?.focus({ preventScroll: true });
      });
      return;
    }
    const saved = saveTemplate(toTemplate());
    router.push(`/admin?tab=presets&savedPreset=${saved.id}`);
  };

  const remove = () => {
    if (!preset) return;
    deleteTemplate(preset.id);
    router.push("/admin?tab=presets");
  };

  const errorCount = Object.keys(errors).length;
  const brushFlavor = getBoxFlavor(brush);

  return (
    <div className="admin">
      <section className="page-band">
        <div className="container page-band__inner">
          <p className="breadcrumb">
            <Link href="/admin">Admin</Link> / <Link href="/admin?tab=presets">Box presets</Link> /{" "}
            {preset ? "Edit" : "New"}
          </p>
          <h1>{preset ? `Edit ${preset.name}` : "Add a box preset"}</h1>
        </div>
      </section>

      <main className="container editor">
        <form className="editor__form" onSubmit={submit} noValidate>
          <section className="admin-card editor__section">
            <h2>Details</h2>
            <label className="field">
              Name
              <input
                type="text"
                value={form.name}
                onChange={update("name")}
                placeholder="e.g. Spooky Ghost Box"
                aria-invalid={!!errors.name}
              />
              {errors.name && <span className="field__error">{errors.name}</span>}
            </label>
            <label className="field">
              Holiday
              <select value={form.occasion} onChange={update("occasion")}>
                {OCCASIONS.map((o) => (
                  <option key={o.key} value={o.key}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Description <span className="muted">(optional)</span>
              <textarea
                rows={3}
                value={form.blurb}
                onChange={update("blurb")}
                placeholder="What's in it, and what's it for?"
              />
            </label>
          </section>

          <section className="admin-card editor__section">
            <h2>Shape and treats</h2>
            <p className="muted">Start from a shape, then make it yours.</p>
            <div className="shape-picker" role="group" aria-label="Start from a shape">
              {SHAPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="btn shape-picker__item"
                  onClick={() => pickShape(s.rows)}
                  aria-label={`Use the ${s.label.toLowerCase()} shape`}
                >
                  <PresetPreview rows={s.rows} fill={[]} accent={form.accent} shapeOnly className="shape-picker__art" />
                  <span>{s.label}</span>
                </button>
              ))}
            </div>

            <div className="preset-tools">
              <div role="radiogroup" aria-label="Editing tool" className="seg seg--sm">
                {TOOLS.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    role="radio"
                    aria-checked={tool === t.key}
                    className={"btn" + (tool === t.key ? " is-on" : "")}
                    onClick={() => setTool(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <span className="muted">{TOOLS.find((t) => t.key === tool)?.hint}</span>
            </div>

            <div className="brush" role="radiogroup" aria-label="Treat to paint with">
              {BOX_FLAVORS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={brush === f.id}
                  className={"btn brush__item" + (brush === f.id ? " is-on" : "")}
                  aria-label={f.name}
                  onClick={() => {
                    setBrush(f.id);
                    setTool("treats");
                  }}
                >
                  <Photo src={f.img} className="brush__photo" />
                  <span>{f.short}</span>
                </button>
              ))}
            </div>

            <div
              className="preset-grid"
              style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, background: accentTint(form.accent) }}
              aria-invalid={!!errors.slots}
              tabIndex={errors.slots ? -1 : undefined}
            >
              {form.rows.flatMap((row, r) =>
                row.split("").map((cell, c) => {
                  const key = `${r}-${c}`;
                  const flavor = cell === "X" ? getBoxFlavor(form.flavors[key] ?? brush) : null;
                  const label =
                    cell === "X"
                      ? `Row ${r + 1}, column ${c + 1}: ${flavor?.name}`
                      : cell === "S"
                        ? `Row ${r + 1}, column ${c + 1}: star topper`
                        : cell === "T"
                          ? `Row ${r + 1}, column ${c + 1}: stem`
                          : `Row ${r + 1}, column ${c + 1}: empty`;
                  return (
                    <button
                      key={key}
                      type="button"
                      className={
                        "btn preset-grid__cell preset-grid__cell--" +
                        (cell === "X" ? "slot" : cell === "S" ? "star" : cell === "T" ? "trunk" : "empty") +
                        (tool === "shape" ? " is-shape" : "")
                      }
                      style={
                        { "--accent": form.accent, ...(flavor ? { backgroundImage: `url(${photoSrc(flavor.img, 120)})` } : {}) } as CSSProperties
                      }
                      onClick={() => clickCell(r, c)}
                      aria-label={label}
                      title={flavor?.name}
                    />
                  );
                }),
              )}
            </div>
            {errors.slots && <span className="field__error">{errors.slots}</span>}

            <div className="preset-actions">
              <span className="muted">
                {keys.length} treats · {money(total)}
              </span>
              <span className="preset-actions__buttons">
                <button type="button" className="btn pill pill--ghost pill--sm" onClick={fillAll}>
                  Fill all with {brushFlavor?.short}
                </button>
                <button type="button" className="btn pill pill--ghost pill--sm" onClick={alternate}>
                  Alternate treats
                </button>
              </span>
            </div>
            <div className="preset-actions">
              <span className="muted">Grid size</span>
              <span className="preset-actions__buttons">
                <button type="button" className="btn pill pill--ghost pill--sm" onClick={addRow} disabled={form.rows.length >= MAX_SIDE}>
                  + Row
                </button>
                <button type="button" className="btn pill pill--ghost pill--sm" onClick={removeRow} disabled={form.rows.length <= MIN_SIDE}>
                  − Row
                </button>
                <button type="button" className="btn pill pill--ghost pill--sm" onClick={addColumn} disabled={columns >= MAX_SIDE}>
                  + Column
                </button>
                <button type="button" className="btn pill pill--ghost pill--sm" onClick={removeColumn} disabled={columns <= MIN_SIDE}>
                  − Column
                </button>
              </span>
            </div>
          </section>

          <section className="admin-card editor__section">
            <h2>Look</h2>
            <div className="field">
              Accent color
              <div className="accent-picker" role="radiogroup" aria-label="Accent color">
                {ACCENTS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    role="radio"
                    aria-checked={form.accent.toLowerCase() === color.toLowerCase()}
                    aria-label={color}
                    className={"btn accent-picker__swatch" + (form.accent.toLowerCase() === color.toLowerCase() ? " is-on" : "")}
                    style={{ background: color }}
                    onClick={() => setForm((f) => ({ ...f, accent: color }))}
                  />
                ))}
                <label className="accent-picker__custom">
                  <span className="sr-only">Custom color</span>
                  <input type="color" value={form.accent} onChange={update("accent")} />
                </label>
              </div>
            </div>
            <p className="muted photo-picker__label">Card picture on the Catering page:</p>
            <div className="photo-picker" role="radiogroup" aria-label="Card picture">
              <button
                type="button"
                role="radio"
                aria-checked={form.img === ""}
                className={"btn photo-picker__item photo-picker__item--shape" + (form.img === "" ? " is-on" : "")}
                onClick={() => setForm((f) => ({ ...f, img: "" }))}
              >
                Draw the shape
              </button>
              {ALL_PHOTOS.map((src) => (
                <button
                  key={src}
                  type="button"
                  role="radio"
                  aria-checked={form.img === src}
                  aria-label={src.replace("images/", "").replace(".jpg", "").replace(/-/g, " ")}
                  className={"btn photo-picker__item" + (form.img === src ? " is-on" : "")}
                  style={{ backgroundImage: `url(${photoSrc(src, 200)})` }}
                  onClick={() => setForm((f) => ({ ...f, img: src }))}
                />
              ))}
            </div>
          </section>

          <section className="admin-card editor__section">
            <h2>Visibility</h2>
            <label className="check">
              <input type="checkbox" checked={form.active} onChange={update("active")} />
              <span>Show on the site (Catering page and Build a Box)</span>
            </label>
            <label className="check">
              <input type="checkbox" checked={form.featured} onChange={update("featured")} disabled={!form.active} />
              <span>Feature on the home page (the first {MAX_FEATURED_PRESETS} featured presets show there)</span>
            </label>
            <p className="muted">Tip: hide a holiday box when its season is over, and show it again next year.</p>
          </section>

          {errorCount > 0 && (
            <p className="editor__errors" role="alert">
              Almost there! Fix {errorCount === 1 ? "this" : "these"} first: {Object.values(errors).join(" ")}
            </p>
          )}

          <div className="editor__actions">
            <button type="submit" className="btn pill pill--primary pill--lg">
              {preset ? "Save changes" : "Add preset"}
            </button>
            <Link href="/admin?tab=presets" className="btn pill pill--ghost pill--lg">
              Cancel
            </Link>
            {preset && (
              <span className="editor__delete">
                <ConfirmButton
                  label="Delete preset"
                  question={`Delete ${preset.name}?`}
                  yes="Delete"
                  className="admin-link admin-link--danger"
                  onConfirm={remove}
                />
              </span>
            )}
          </div>
        </form>

        <aside className="editor__preview">
          <p className="hand">sneak peek!</p>
          {/* inert: the preview card looks real but can't be clicked or focused. */}
          <div inert aria-hidden="true">
            <article className="catering-item card">
              {form.img ? (
                <Photo src={form.img} alt="" className="catering-item__photo" />
              ) : (
                <PresetPreview rows={form.rows} fill={fill} accent={form.accent} className="catering-item__photo" />
              )}
              <span className="catering-item__tag" style={{ color: form.accent }}>
                {occasionLabel(form.occasion)}
              </span>
              <h3>{form.name || "New preset"}</h3>
              <p>{form.blurb || "Your description shows here."}</p>
              <p className="catering-item__meta">
                {keys.length} treats · <strong>{money(total)}</strong>
              </p>
              <div className="catering-item__ctas">
                <span className="btn pill pill--dark pill--sm">Select</span>
                <span className="btn pill pill--ghost pill--sm">Customize</span>
              </div>
            </article>
          </div>
          {preset && (
            <Link href={`/build?template=${preset.id}`} className="admin-link editor__builder-link">
              Open the saved version in Build a Box →
            </Link>
          )}
        </aside>
      </main>
    </div>
  );
}

/** Keep only the given keys of a flavor map. */
function pick(flavors: CellFlavors, keys: string[]): CellFlavors {
  return Object.fromEntries(keys.filter((k) => k in flavors).map((k) => [k, flavors[k]]));
}
