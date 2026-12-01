"use client";

// Add / edit a product. (prototype `cu` → `Tg`)
// Saves into the client store (localStorage). The live preview on the right
// is the real ProductCard, so admins see exactly what shoppers will.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { ALLERGEN_LABELS, ALLERGENS, CAKE_SIZES, FLAVORS, PRODUCT_TYPES } from "@/lib/data";
import { ALL_PHOTOS, photoSrc } from "@/lib/photos";
import { KIND_FOR_TYPE, tileColor } from "@/lib/products";
import { useStore } from "@/lib/store";
import type { Allergen, Product, ProductType } from "@/lib/types";
import { Photo } from "../decor";
import ProductCard from "../ProductCard";
import AdminGate from "./AdminGate";
import ConfirmButton from "./ConfirmButton";

/**
 * Form state: the product's fields, but price is the raw text from the
 * input (so "" and "4." can be typed) and the editable fields are required.
 */
type ProductForm = Omit<Partial<Product>, "price"> & {
  name: string;
  type: ProductType;
  flavor: string;
  price: string;
  qty: string;
  desc: string;
  al: Allergen[];
  img: string;
  best: boolean;
  available: boolean;
  tile: string;
};

type FormErrors = Partial<Record<"name" | "price" | "qty", string>>;

const EMPTY_FORM: ProductForm = {
  name: "",
  type: "cookies",
  flavor: "chocolate",
  price: "",
  qty: "Box of 6",
  desc: "",
  al: [],
  img: ALL_PHOTOS[1],
  best: false,
  available: true,
  tile: "#FDE4EC",
};

/** Uploaded photos are shrunk to fit in 800×800 so they fit in localStorage. */
const MAX_PHOTO_SIZE = 800;

/** `id` = product to edit; omit it to add a new product. */
export default function ProductEditorPage({ id }: { id?: string }) {
  return (
    <AdminGate>
      <EditorLoader id={id} />
    </AdminGate>
  );
}

function EditorLoader({ id }: { id?: string }) {
  const { getProduct } = useStore();
  const product = id ? getProduct(id) : null;

  if (id && !product)
    return (
      <main className="container admin-gate">
        <h1 className="section-title">Product not found</h1>
        <Link href="/admin?tab=products" className="btn pill pill--primary pill--lg">
          Back to products
        </Link>
      </main>
    );

  // key: the form's starting state comes from the product, so mount a fresh form per product.
  return <Editor key={product?.id ?? "new"} product={product} />;
}

function Editor({ product }: { product: Product | null }) {
  const { saveProduct, deleteProduct } = useStore();
  const router = useRouter();
  const [form, setForm] = useState<ProductForm>(() =>
    product
      ? {
          ...EMPTY_FORM,
          ...product,
          // Cakes are edited by their 8" price; other sizes are derived from it.
          price: String(product.kind === "cake" ? (product.price8 ?? product.price) : product.price),
          desc: product.desc ?? "",
          img: product.img ?? EMPTY_FORM.img,
          available: product.available ?? true,
          best: product.best ?? false,
        }
      : EMPTY_FORM,
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [photoError, setPhotoError] = useState("");

  const isCake = form.type === "cakes";
  const priceNumber = parseFloat(form.price);
  const hasUploadedPhoto = form.img.startsWith("data:");

  /** onChange for any text/select/checkbox field of the form. */
  const update =
    (field: "name" | "type" | "flavor" | "price" | "qty" | "desc" | "available" | "best") =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const target = e.target;
      const value = target instanceof HTMLInputElement && target.type === "checkbox" ? target.checked : target.value;
      setForm((f) => ({ ...f, [field]: value }));
    };

  const toggleAllergen = (a: Allergen) =>
    setForm((f) => ({ ...f, al: f.al.includes(a) ? f.al.filter((x) => x !== a) : [...f.al, a] }));

  /** The product as it would be saved (also drives the preview card). */
  const toProduct = (): Partial<Product> & { name: string } => {
    const kind = KIND_FOR_TYPE[form.type];
    const base = {
      ...form,
      kind,
      name: form.name.trim(),
      desc: form.desc.trim() || undefined,
      tile: tileColor(form.tile),
    };
    if (kind === "cake") {
      const sizeIndex = product?.defaultSize ?? 1;
      return {
        ...base,
        price8: priceNumber,
        defaultSize: sizeIndex,
        price: Math.round(priceNumber * CAKE_SIZES[sizeIndex].factor),
      };
    }
    return { ...base, price: priceNumber };
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found: FormErrors = {};
    if (!form.name.trim()) found.name = "Give the product a name.";
    if (!(priceNumber > 0)) found.price = "Enter a price above $0.";
    if (!form.qty.trim()) found.qty = 'Add a size or quantity, like "Box of 6".';
    setErrors(found);
    if (Object.keys(found).length) {
      // After React renders the errors, scroll to and focus the first bad field.
      requestAnimationFrame(() => {
        const first = document.querySelector<HTMLElement>('.editor [aria-invalid="true"]');
        first?.scrollIntoView({ behavior: "smooth", block: "center" });
        first?.focus({ preventScroll: true });
      });
      return;
    }
    const saved = saveProduct(toProduct());
    router.push(`/admin?tab=products&saved=${saved.id}`);
  };

  /** Read an image file, shrink it on a canvas, and store it as a JPEG data URL. */
  const uploadPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the same file be picked again
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError("That file isn’t an image. Try a JPG or PNG.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, MAX_PHOTO_SIZE / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
        setForm((f) => ({ ...f, img: canvas.toDataURL("image/jpeg", 0.82) }));
        setPhotoError("");
      };
      img.onerror = () => setPhotoError("We couldn’t read that image. Try another file.");
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const remove = () => {
    if (!product) return;
    deleteProduct(product.id);
    router.push("/admin?tab=products");
  };

  const preview: Product = {
    ...(toProduct() as Product),
    id: product?.id ?? "preview",
    name: form.name || "New product",
    price: priceNumber > 0 ? (toProduct().price as number) : 0,
  };
  const errorCount = Object.keys(errors).length;

  return (
    <div className="admin">
      <section className="page-band">
        <div className="container page-band__inner">
          <p className="breadcrumb">
            <Link href="/admin">Admin</Link> / <Link href="/admin?tab=products">Products</Link> /{" "}
            {product ? "Edit" : "New"}
          </p>
          <h1>{product ? `Edit ${product.name}` : "Add a product"}</h1>
        </div>
      </section>

      <main className="container editor">
        <form className="editor__form" onSubmit={submit} noValidate>
          <section className="admin-card editor__section">
            <h2>Details</h2>
            <label className="field">
              Name
              <input type="text" value={form.name} onChange={update("name")} aria-invalid={!!errors.name} />
              {errors.name && <span className="field__error">{errors.name}</span>}
            </label>
            <div className="editor__row">
              <label className="field">
                Type
                <select value={form.type} onChange={update("type")}>
                  {PRODUCT_TYPES.map((t) => (
                    <option key={t.key} value={t.key}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                Flavor
                <select value={form.flavor} onChange={update("flavor")}>
                  <option value="">None</option>
                  {FLAVORS.map((f) => (
                    <option key={f.key} value={f.key}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="editor__row">
              <label className="field">
                {isCake ? 'Price for an 8" cake' : "Price"}
                <span className="money-input">
                  <span>$</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    value={form.price}
                    onChange={update("price")}
                    aria-invalid={!!errors.price}
                  />
                </span>
                {errors.price && <span className="field__error">{errors.price}</span>}
                {isCake && <span className="field__hint">Other sizes (6&quot;–14&quot;) are priced from this.</span>}
              </label>
              <label className="field">
                Size or quantity
                <input
                  type="text"
                  value={form.qty}
                  onChange={update("qty")}
                  placeholder="Box of 6"
                  aria-invalid={!!errors.qty}
                />
                {errors.qty && <span className="field__error">{errors.qty}</span>}
              </label>
            </div>
            <label className="field">
              Description <span className="muted">(optional)</span>
              <textarea rows={3} value={form.desc} onChange={update("desc")} placeholder="What makes it special?" />
            </label>
          </section>

          <section className="admin-card editor__section">
            <h2>Allergens</h2>
            <p className="muted">
              Shoppers who list these allergies won&apos;t see this product, and get a warning on its page.
            </p>
            <div className="editor__checks">
              {ALLERGENS.map((a) => (
                <label key={a} className="check">
                  <input type="checkbox" checked={form.al.includes(a)} onChange={() => toggleAllergen(a)} />
                  <span>Contains {ALLERGEN_LABELS[a].toLowerCase()}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="admin-card editor__section">
            <h2>Photo</h2>
            <div className="photo-upload">
              {hasUploadedPhoto && <Photo src={form.img} className="photo-upload__preview" />}
              <div className="photo-upload__text">
                <strong>{hasUploadedPhoto ? "Your photo is on the product" : "Upload your own photo"}</strong>
                <span className="muted">JPG or PNG. We shrink it to fit the shop.</span>
                {photoError && (
                  <span className="field__error" role="alert">
                    {photoError}
                  </span>
                )}
              </div>
              <label className="btn pill pill--ghost pill--sm photo-upload__btn">
                {hasUploadedPhoto ? "Change photo" : "Choose file"}
                <input type="file" accept="image/*" onChange={uploadPhoto} className="sr-only" />
              </label>
            </div>
            <p className="muted photo-picker__label">Or pick one of ours:</p>
            <div className="photo-picker" role="radiogroup" aria-label="Product photo">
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
              <input type="checkbox" checked={form.available} onChange={update("available")} />
              <span>Show in the store</span>
            </label>
            <label className="check">
              <input type="checkbox" checked={form.best} onChange={update("best")} />
              <span>Mark as a best seller</span>
            </label>
          </section>

          {errorCount > 0 && (
            <p className="editor__errors" role="alert">
              Almost there! Fix {errorCount === 1 ? "this" : "these"} first: {Object.values(errors).join(" ")}
            </p>
          )}

          <div className="editor__actions">
            <button type="submit" className="btn pill pill--primary pill--lg">
              {product ? "Save changes" : "Add product"}
            </button>
            <Link href="/admin?tab=products" className="btn pill pill--ghost pill--lg">
              Cancel
            </Link>
            {product && (
              <span className="editor__delete">
                <ConfirmButton
                  label="Delete product"
                  question={`Delete ${product.name}?`}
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
            <ProductCard product={preview} onAdd={() => {}} />
          </div>
        </aside>
      </main>
    </div>
  );
}
