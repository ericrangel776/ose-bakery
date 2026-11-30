# OSE Bakery

Online bakery storefront built with Next.js: cookies, cupcakes, cakes, baking kits and recipes,
plus a drag-and-drop **Build-a-Box** dessert box builder.

Capstone project by Madeline Mendoza and Eric Rangel.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Project layout

```
src/
  app/            routes (one folder per URL), layout.tsx, globals.css
  components/     header, footer, cart drawer, icons, decorations
  lib/            data.ts (mock catalog), store.tsx (cart/auth state), types.ts
public/images/    product photos
db/               MySQL schema, stored procedures and tests (backend, next phase)
reference/        de-minified code of the original prototype, used while porting
```

Porting status and conventions are in [CLAUDE.md](CLAUDE.md).
