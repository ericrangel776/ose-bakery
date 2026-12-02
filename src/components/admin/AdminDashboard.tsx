"use client";

// Admin dashboard: Overview / Products / Box presets / Orders tabs. (prototype `Eg`, stat
// tile `Kr`, orders table `ou`, products tab `Pg`)
// The active tab and the "saved" toasts live in the URL (?tab=&saved=&savedPreset=), so the
// editor can send you back to the right place and Back works between tabs.

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ALLERGEN_LABELS, ORDER_STATUSES, PRODUCT_TYPES } from "@/lib/data";
import { formatShortDate, money } from "@/lib/format";
import { byOccasion, occasionLabel, OCCASIONS, templatePrice, templateSlotCount } from "@/lib/presets";
import { useStore } from "@/lib/store";
import type { Order, OrderStatus } from "@/lib/types";
import { Photo, Sprinkles } from "../decor";
import PresetPreview from "../PresetPreview";
import { CheckIcon, PlusIcon } from "../icons";
import AdminGate from "./AdminGate";
import ConfirmButton from "./ConfirmButton";

type TabKey = "overview" | "products" | "presets" | "orders";

const TABS: { key: TabKey; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "products", label: "Products" },
  { key: "presets", label: "Box presets" },
  { key: "orders", label: "Orders" },
];

const typeLabel = (type: string) => PRODUCT_TYPES.find((t) => t.key === type)?.label ?? type;

export default function AdminDashboardPage() {
  return (
    <AdminGate>
      <Dashboard />
    </AdminGate>
  );
}

function Dashboard() {
  const params = useSearchParams();
  const router = useRouter();
  const tabParam = params.get("tab");
  const tab: TabKey = TABS.some((t) => t.key === tabParam) ? (tabParam as TabKey) : "overview";
  const savedId = params.get("saved");
  const { products, orders, getProduct, getTemplate } = useStore();
  const savedProduct = savedId ? getProduct(savedId) : null;
  const savedPresetId = params.get("savedPreset");
  const savedPreset = savedPresetId ? getTemplate(savedPresetId) : null;

  // scroll: false keeps the page where it is when switching tabs.
  const showTab = (key: TabKey) => router.push(`/admin?tab=${key}`, { scroll: false });

  const counted = orders.filter((o) => o.status !== "Cancelled");
  const revenue = counted.reduce((sum, o) => sum + o.total, 0);
  const openCount = orders.filter((o) => !["Delivered", "Cancelled"].includes(o.status)).length;

  return (
    <div className="admin">
      <section className="page-band">
        <Sprinkles count={10} seed={11} edges />
        <div className="container page-band__inner admin__band">
          <div>
            <p className="breadcrumb">
              <Link href="/">Store</Link> / Admin
            </p>
            <h1>Dashboard</h1>
            <p>Manage the menu and keep an eye on orders.</p>
          </div>
          <Link href="/admin/products/new" className="btn pill pill--primary pill--md">
            <PlusIcon size={18} /> Add product
          </Link>
        </div>
      </section>

      <main className="container admin__main">
        {savedProduct && (
          <p className="admin__toast pop" role="status">
            <CheckIcon size={18} /> Saved “{savedProduct.name}”.{" "}
            <Link href={`/product/${savedProduct.id}`}>View in store →</Link>
          </p>
        )}
        {savedPreset && (
          <p className="admin__toast pop" role="status">
            <CheckIcon size={18} /> Saved “{savedPreset.name}”.{" "}
            <Link href={`/build?template=${savedPreset.id}`}>Open in the builder →</Link>
          </p>
        )}

        <div role="tablist" aria-label="Dashboard sections" className="admin__tabs">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              className={"btn" + (tab === t.key ? " is-on" : "")}
              onClick={() => showTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <>
            <div className="stats">
              <StatCard label="Revenue" value={money(revenue)} note="all non-cancelled orders" color="#F7B9CD" />
              <StatCard label="Orders" value={orders.length} note={`${openCount} still open`} color="#F3D29B" />
              <StatCard
                label="Average order"
                value={money(counted.length ? revenue / counted.length : 0)}
                note="per order"
                color="#CDEBDC"
              />
              <StatCard
                label="Products"
                value={products.length}
                note={`${products.filter((p) => p.available === false).length} hidden`}
                color="#FBE3EB"
              />
            </div>
            <div className="admin__grid">
              <section className="admin-card">
                <div className="admin-card__head">
                  <h2>Recent orders</h2>
                  <button type="button" className="admin-link" onClick={() => showTab("orders")}>
                    See all
                  </button>
                </div>
                <OrdersTable orders={orders.slice(0, 5)} compact />
              </section>
              <section className="admin-card">
                <div className="admin-card__head">
                  <h2>Best sellers</h2>
                  <button type="button" className="admin-link" onClick={() => showTab("products")}>
                    Manage
                  </button>
                </div>
                <ul className="mini-products">
                  {products
                    .filter((p) => p.best)
                    .slice(0, 5)
                    .map((p) => (
                      <li key={p.id}>
                        {p.img && <Photo src={p.img} className="mini-products__photo" />}
                        <span className="mini-products__name">{p.name}</span>
                        <span className="muted">{money(p.price)}</span>
                        <Link href={`/admin/products/${p.id}`} className="admin-link">
                          Edit
                        </Link>
                      </li>
                    ))}
                </ul>
              </section>
            </div>
          </>
        )}

        {tab === "products" && <ProductsPanel />}

        {tab === "presets" && <PresetsPanel />}

        {tab === "orders" && (
          <section className="admin-card">
            <div className="admin-card__head">
              <h2>All orders</h2>
              <span className="muted">{orders.length} total</span>
            </div>
            <OrdersTable orders={orders} />
          </section>
        )}
      </main>
    </div>
  );
}

function StatCard({ label, value, note, color }: { label: string; value: string | number; note: string; color: string }) {
  return (
    <div className="stat" style={{ background: color }}>
      <span className="stat__label">{label}</span>
      <strong className="stat__value">{value}</strong>
      <span className="stat__note">{note}</span>
    </div>
  );
}

/** Orders with an editable status. `compact` drops the Items column. */
function OrdersTable({ orders, compact = false }: { orders: Order[]; compact?: boolean }) {
  const { setOrderStatus } = useStore();
  return (
    <div className="table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            {!compact && <th>Items</th>}
            <th>Date</th>
            <th className="num">Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>
                <strong>{o.id}</strong>
                {o.sample && <span className="sample-tag">Sample</span>}
              </td>
              <td>{o.customer}</td>
              {!compact && <td className="muted">{o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</td>}
              <td className="muted">{formatShortDate(o.date)}</td>
              <td className="num">{money(o.total)}</td>
              <td>
                <label className="sr-only" htmlFor={`st-${o.id}`}>
                  Status for {o.id}
                </label>
                <select
                  id={`st-${o.id}`}
                  className="status-select"
                  value={o.status}
                  onChange={(e) => setOrderStatus(o.id, e.target.value as OrderStatus)}
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductsPanel() {
  const { products, deleteProduct, resetProducts } = useStore();
  const [search, setSearch] = useState("");
  const shown = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="admin-card">
      <div className="admin-card__head">
        <h2>Products</h2>
        <div className="admin-card__tools">
          <label className="sr-only" htmlFor="psearch">
            Search products
          </label>
          <input
            id="psearch"
            className="admin-search"
            type="search"
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Link href="/admin/products/new" className="btn pill pill--primary pill--sm">
            <PlusIcon size={16} /> Add
          </Link>
        </div>
      </div>
      <div className="table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Type</th>
              <th className="num">Price</th>
              <th>Allergens</th>
              <th>Status</th>
              <th>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="product-cell">
                    {p.img && <Photo src={p.img} className="product-cell__photo" />}
                    <div>
                      <strong>{p.name}</strong>
                      <div className="muted">{p.qty}</div>
                    </div>
                  </div>
                </td>
                <td>{typeLabel(p.type)}</td>
                <td className="num">{money(p.price)}</td>
                <td className="muted">{p.al.length ? p.al.map((a) => ALLERGEN_LABELS[a]).join(", ") : "None"}</td>
                <td>
                  <span className={"status " + (p.available === false ? "status--cancelled" : "status--delivered")}>
                    {p.available === false ? "Hidden" : "Live"}
                  </span>
                </td>
                <td className="row-actions">
                  <Link href={`/admin/products/${p.id}`} className="admin-link">
                    Edit
                  </Link>
                  <ConfirmButton
                    label="Delete"
                    question="Delete?"
                    yes="Delete"
                    className="admin-link admin-link--danger"
                    onConfirm={() => deleteProduct(p.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="admin-foot muted">
        Changes are saved in this browser only (prototype).{" "}
        <ConfirmButton
          label="Reset menu"
          question="Put the menu back to the original products?"
          yes="Reset"
          className="admin-link"
          onConfirm={resetProducts}
        />
      </p>
    </section>
  );
}

/** Box presets (holiday and everyday templates) with add / edit / delete. */
function PresetsPanel() {
  const { templates, deleteTemplate, resetTemplates } = useStore();
  const [occasion, setOccasion] = useState("all");
  const shown = templates
    .filter((t) => occasion === "all" || t.occasion === occasion)
    // Group by holiday, in calendar order.
    .sort(byOccasion);

  return (
    <section className="admin-card">
      <div className="admin-card__head">
        <div>
          <h2>Box presets</h2>
          <p className="muted admin-card__sub">
            Ready-made boxes for holidays and everyday orders. Live presets show on the Catering page and in Build a
            Box; featured ones also show on the home page.
          </p>
        </div>
        <div className="admin-card__tools">
          <label className="sr-only" htmlFor="pocc">
            Filter by holiday
          </label>
          <select id="pocc" className="admin-search" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
            <option value="all">All holidays</option>
            {OCCASIONS.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
          <Link href="/admin/presets/new" className="btn pill pill--primary pill--sm">
            <PlusIcon size={16} /> Add preset
          </Link>
        </div>
      </div>
      <div className="table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Preset</th>
              <th>Holiday</th>
              <th className="num">Treats</th>
              <th className="num">Price</th>
              <th>Status</th>
              <th>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((t) => (
              <tr key={t.id}>
                <td>
                  <div className="product-cell">
                    <PresetPreview rows={t.rows} fill={t.fill} accent={t.accent} className="product-cell__photo" />
                    <strong>{t.name}</strong>
                  </div>
                </td>
                <td>{occasionLabel(t.occasion)}</td>
                <td className="num">{templateSlotCount(t)}</td>
                <td className="num">{money(templatePrice(t))}</td>
                <td>
                  <span className={"status " + (t.active ? "status--delivered" : "status--cancelled")}>
                    {t.active ? "Live" : "Hidden"}
                  </span>
                  {t.active && t.featured && <span className="sample-tag">Featured</span>}
                </td>
                <td className="row-actions">
                  <Link href={`/admin/presets/${t.id}`} className="admin-link">
                    Edit
                  </Link>
                  <ConfirmButton
                    label="Delete"
                    question="Delete?"
                    yes="Delete"
                    className="admin-link admin-link--danger"
                    onConfirm={() => deleteTemplate(t.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {shown.length === 0 && (
        <p className="admin-foot muted">
          No presets for this holiday yet. <Link href="/admin/presets/new">Add one →</Link>
        </p>
      )}
      <p className="admin-foot muted">
        Changes are saved in this browser only (prototype).{" "}
        <ConfirmButton
          label="Reset presets"
          question="Put the box presets back to the originals?"
          yes="Reset"
          className="admin-link"
          onConfirm={resetTemplates}
        />
      </p>
    </section>
  );
}
