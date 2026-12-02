@AGENTS.md

# OSE Bakery

Capstone e-commerce site for a bakery (cookies, cupcakes, cakes, baking kits,
recipes, supplies). Team: Madeline Mendoza and Eric Rangel.
Unique feature: **Build-a-Box**, a drag-and-drop dessert box builder.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components on) + React 19 + TypeScript
- Plain global CSS in `src/app/globals.css` (ported 1:1 from the prototype; BEM-ish class names). No Tailwind.
- Fonts: self-hosted via `@fontsource` (Fraunces variable w/ SOFT+WONK axes, DM Sans, Caveat).
- State: client-side React context in `src/lib/store.tsx`, persisted to localStorage (`ose-store-v3`).
- Database (later): MySQL 8, see `db/`. Not wired up yet.

## Current phase: front-end port

The original prototype was a Vite + React SPA published as a Claude artifact.
Only its compiled bundle survived, so `reference/prototype-app.js` holds the
de-minified app code. Screens are being ported into Next.js pages one at a time.

Rules for porting:
- Keep the prototype's class names so `globals.css` keeps working. Don't restyle while porting.
- Rename minified identifiers to real names; give props and state TypeScript types from `src/lib/types.ts`.
- `ie()` → `useStore()`, `L`/`Yo` → `next/link` (`usePathname` for active state), `es()` → `useSearchParams()` (wrap the client component in `<Suspense>`), `Fd()` → `useParams()` or the page's `params` prop, `I()` → `money()`, `J` → `<Photo>`, `Xd` → `PHOTO_CREDITS`, `Ze` → `<Sprinkles>`, `Ud` → `<Squiggle>`, `Vm` → `<RoundBadge>`, `Fm()` → `sprinkleBurst()`.
- Pages stay server components that set `metadata`; put interactive parts in `"use client"` components under `src/components/<screen>/`.
- When a screen is done, tick it off below.
- Run `npm run build` and `npm run lint` before committing.

## Porting status

Line numbers are in `reference/prototype-app.js`.

| Route | Prototype code | Status |
|---|---|---|
| layout: header, footer, cart drawer | `Hm` 956, `Qm` 1088, `Km` 1171, `Rg` 5921 | done |
| store / data | `zm` 550, data from line 14 | done (`src/lib/`) |
| `/` home | `nu` 1557 → `qm` hero 1572, `Jm` ticker 1725, `eg` "What we bake" 1767, `tg` best sellers 1807, `ng` Build-a-Box band 1854, `lg` allergy filter 2039, `sg` catering 2138, `ig` recipes 2222; product card `Fa` 1489 | done (`src/components/home/`, `ProductCard`; builder hook is `useBoxBuilder` in `src/lib/box.ts`) |
| `/shop` | `ag` 2300 (filters `lu` 2294) | done (`src/components/shop/ShopBrowser.tsx`; type/flavor labels `PRODUCT_TYPES`/`FLAVORS` in `data.ts`) |
| `/product/[id]` | `ug` 2539, `cg` 2569 (`og` 2532) | done (`src/components/product/ProductView.tsx`; cake sizes `CAKE_SIZES` + `cakePrice()`, 10"–14" reconstructed) |
| `/build` (unique feature) | `pg` 2940 → `hg` 2945, `mg` 3282; builder hook `Wd` 1387; templates `bi` 1344 | done (`src/components/build/BoxBuilder.tsx`, logic in `src/lib/box.ts`) |
| `/cart` | `jg` 4207 (tax `xg` = 0.0825) | done (`src/components/cart/CartView.tsx`; `TAX_RATE` in `data.ts`) |
| `/checkout` | `vg` 3355 (steps `su` 3352) | done (`src/components/checkout/CheckoutView.tsx`; `DELIVERY_FEE` in `data.ts`) |
| `/login` | `kg` 4439 | done (`src/components/login/AuthPanel.tsx`; `?next=` limited to same-site paths by `safeNextPath`) |
| `/account` | `Ng` 4670 | done (`src/components/account/AccountView.tsx`) |
| `/catering`, `/recipes` | not in prototype (were home sections `sg`, `ig`) | added: page heroes + `variant="page"` on `Catering`/`Recipes`; `/recipes` also lists kits & supplies (`src/components/recipes/KitsAndSupplies.tsx`). Home keeps preview sections linking to them |
| `/admin/presets/new`, `/admin/presets/[id]` + dashboard "Box presets" tab | not in prototype (templates were hard-coded `bi` 1344) | added: presets (holiday + everyday box templates) live in the store (`templates`, defaults `DEFAULT_TEMPLATES` in `src/lib/presets.ts`). Editor `src/components/admin/PresetEditor.tsx` (shape library, paint treats, add/remove slots, holiday, accent, photo, live/featured). Builder, `/catering` (holiday filter) and the home band read from the store. Shape drawing: `src/components/PresetPreview.tsx` |
| `/credits` | `yg` 4127 (list `Xd` 3957 is already `PHOTO_CREDITS` in `src/lib/photos.ts`) | done (server component in `src/app/credits/page.tsx`) |
| `/admin` | `Cg` 4943 → gate `Qd` 4906, `Eg` 4946 (tabs `au` 4895), `Kr` 5154, `ou` 5165, `Pg` 5238, confirm `Fi` 4856 | done (`src/components/admin/`: `AdminGate`, `AdminDashboard`, `ConfirmButton`) |
| `/admin/products/new`, `/admin/products/[id]` | `cu` 5406 → `Tg` 5409 | done (`src/components/admin/ProductEditor.tsx`) |

## Next phase: backend (Capstone II)

- MySQL 8 schema + stored procedures in `db/` (`schema.sql`, `procedures.sql`, 49 tests in `test_schema.py`). Business rules in `db/ERD_NOTES.md`.
- Plan: Next.js Route Handlers / Server Actions call MySQL (e.g. `mysql2`), checkout calls `place_pending_order`, prices always recalculated server-side, real auth (hashed passwords, lockout, email verification), Stripe test mode for payments.
- `src/lib/types.ts` comments map each front-end field to its table/column.

## Images

All 28 photos are from Unsplash. Code keeps the prototype's paths (`images/hero.jpg`);
`<Photo>` runs them through `photoSrc()` in `src/lib/photos.ts`, which returns the
Unsplash CDN URL. `PHOTO_CREDITS` there is also the data for the `/credits` page
(replaces the prototype's `Xd`). Any raw `<img>` you port must also use `photoSrc()`.
