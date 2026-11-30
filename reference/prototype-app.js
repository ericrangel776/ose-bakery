// =============================================================================
// REFERENCE ONLY. Not imported by the app, not built, not linted.
//
// This is the app code from the original OSE Bakery prototype (a Vite + React
// build published as a Claude artifact), de-minified with Prettier. The React
// and react-router library code that came before it in the bundle was removed.
// Variable names are minified (e.g. `ie()` = useStore(), `s.jsx` = JSX,
// `L` = <Link>, `Yo` = <NavLink>, `es()` = useSearchParams(), `Fd()` = useParams(),
// `I()` = money(), `J` = <Photo>, `Ze` = <Sprinkles>).
//
// See CLAUDE.md -> "Porting status" for which function is which screen.
// =============================================================================

const Nr = [
  {
    id: "chocolate-chip-cookies",
    name: "Chocolate Chip Cookies",
    qty: "Box of 6",
    price: 18,
    kind: "cookie",
    type: "cookies",
    flavor: "chocolate",
    dough: "#C98A4B",
    chip: "#3B2216",
    tile: "#F3D29B",
    al: ["dairy", "gluten", "eggs"],
    best: !0,
  },
  {
    id: "snickerdoodles",
    name: "Snickerdoodles",
    qty: "Box of 6",
    price: 17,
    kind: "cookie",
    type: "cookies",
    flavor: "cinnamon",
    dough: "#E8BE84",
    chip: "#B5753A",
    tile: "#FFF4F7",
    al: ["dairy", "gluten", "eggs"],
    best: !0,
  },
  {
    id: "oatmeal-raisin-cookies",
    name: "Oatmeal Raisin Cookies",
    qty: "Box of 6",
    price: 17,
    kind: "cookie",
    type: "cookies",
    flavor: "cinnamon",
    dough: "#C79A62",
    chip: "#5A2E2A",
    tile: "#FFFFFF",
    al: ["gluten", "eggs"],
  },
  {
    id: "vegan-double-chocolate",
    name: "Vegan Double Chocolate",
    qty: "Box of 6",
    price: 19,
    kind: "cookie",
    type: "cookies",
    flavor: "chocolate",
    dough: "#5A2E1C",
    chip: "#2A140C",
    tile: "#F7B9CD",
    al: ["gluten", "soy"],
  },
  {
    id: "red-velvet-cupcakes",
    name: "Red Velvet Cupcakes",
    qty: "Box of 4",
    price: 17,
    kind: "cupcake",
    type: "cupcakes",
    flavor: "redvelvet",
    cake: "#9E2A3A",
    frost: "#FFFFFF",
    tile: "#F7B9CD",
    al: ["dairy", "gluten", "eggs"],
    best: !0,
  },
  {
    id: "vanilla-cupcakes",
    name: "Vanilla Cupcakes",
    qty: "Box of 4",
    price: 16,
    kind: "cupcake",
    type: "cupcakes",
    flavor: "vanilla",
    cake: "#E9C27D",
    frost: "#F7A8C4",
    tile: "#FFFFFF",
    al: ["dairy", "gluten", "eggs"],
  },
  {
    id: "birthday-cupcakes",
    name: "Birthday Cupcakes",
    qty: "Box of 4",
    price: 19,
    kind: "cupcake",
    type: "cupcakes",
    flavor: "vanilla",
    cake: "#E9C27D",
    frost: "#BFE3F5",
    tile: "#F3D29B",
    al: ["dairy", "soy"],
    best: !0,
  },
  {
    id: "strawberry-layer-cake",
    name: "Strawberry Layer Cake",
    qty: '8" · from 6" to 14"',
    price: 42,
    kind: "cake",
    type: "cakes",
    flavor: "strawberry",
    cake: "#F0D9A8",
    frost: "#F7A8C4",
    tile: "#FFF4F7",
    al: ["dairy", "gluten", "eggs"],
    best: !0,
    bestQty: '8" · serves 10–12',
    bestTile: "#FFFFFF",
    desc: "Vanilla sponge layered with fresh strawberry jam and whipped strawberry buttercream, topped with berries.",
  },
  {
    id: "chocolate-fudge-cake",
    name: "Chocolate Fudge Cake",
    qty: '6" · from 6" to 14"',
    price: 34,
    price8: 42,
    kind: "cake",
    type: "cakes",
    flavor: "chocolate",
    cake: "#5A2E1C",
    frost: "#8B4A2E",
    tile: "#F3D29B",
    al: ["dairy", "gluten", "eggs"],
    best: !0,
    bestQty: '6" · serves 6–8',
    bestTile: "#F7B9CD",
    defaultSize: 0,
  },
  {
    id: "gluten-free-vanilla-cake",
    name: "Gluten-Free Vanilla Cake",
    qty: '6" · from 6" to 14"',
    price: 38,
    price8: 47,
    kind: "cake",
    type: "cakes",
    flavor: "vanilla",
    cake: "#F0D9A8",
    frost: "#FFFFFF",
    tile: "#F7B9CD",
    al: ["dairy", "eggs"],
    defaultSize: 0,
  },
  {
    id: "sugar-cookie-kit",
    name: "Sugar Cookie Kit",
    qty: "Makes 18 cookies",
    price: 29,
    kind: "kit",
    type: "kits",
    flavor: "vanilla",
    tile: "#FFF1D6",
    al: ["gluten", "soy"],
  },
  {
    id: "piping-bag-tip-set",
    name: "Piping Bag & Tip Set",
    qty: "12 tips, 20 bags",
    price: 14,
    kind: "supply",
    type: "supplies",
    flavor: "",
    tile: "#FFFFFF",
    al: [],
  },
  {
    id: "rainbow-sprinkle-jar",
    name: "Rainbow Sprinkle Jar",
    qty: "8 oz",
    price: 8,
    kind: "supply",
    type: "supplies",
    flavor: "",
    tile: "#FFF4F7",
    al: ["soy"],
  },
];
Nr.forEach((e) => {
  e.img = `images/${e.id}.jpg`;
});
Nr.find((e) => e.id === "strawberry-layer-cake").gallery = [
  "images/strawberry-layer-cake.jpg",
  "images/strawberry-layer-cake-2.jpg",
  "images/strawberry-layer-cake-3.jpg",
];
const Ad = [
    "chocolate-chip-cookies",
    "red-velvet-cupcakes",
    "strawberry-layer-cake",
    "snickerdoodles",
    "birthday-cupcakes",
    "chocolate-fudge-cake",
  ],
  ns = [
    {
      id: "cc",
      img: "images/chocolate-chip-cookies.jpg",
      name: "Chocolate Chip",
      short: "Choc Chip",
      price: 3.5,
      kind: "cookie",
      dough: "#C98A4B",
      chip: "#3B2216",
      circle: "#F3D29B",
      al: "Dairy · Gluten",
    },
    {
      id: "sn",
      img: "images/snickerdoodles.jpg",
      name: "Snickerdoodle",
      short: "Snickerdoodle",
      price: 3.25,
      kind: "cookie",
      dough: "#E8BE84",
      chip: "#B5753A",
      circle: "#FDE4EC",
      al: "Dairy · Gluten",
    },
    {
      id: "or",
      img: "images/oatmeal-raisin-cookies.jpg",
      name: "Oatmeal Raisin",
      short: "Oatmeal",
      price: 3.25,
      kind: "cookie",
      dough: "#C79A62",
      chip: "#5A2E2A",
      circle: "#FFF1D6",
      al: "Gluten · Eggs",
    },
    {
      id: "rv",
      img: "images/red-velvet-cupcakes.jpg",
      name: "Red Velvet Cupcake",
      short: "Red Velvet",
      price: 4.5,
      kind: "cupcake",
      cake: "#9E2A3A",
      frost: "#FFFFFF",
      circle: "#F7B9CD",
      al: "Dairy · Eggs",
    },
    {
      id: "va",
      img: "images/vanilla-cupcakes.jpg",
      name: "Vanilla Cupcake",
      short: "Vanilla",
      price: 4,
      kind: "cupcake",
      cake: "#E9C27D",
      frost: "#F7A8C4",
      circle: "#FDE4EC",
      al: "Dairy · Eggs",
    },
    {
      id: "bd",
      img: "images/birthday-cupcakes.jpg",
      name: "Birthday Cupcake",
      short: "Birthday",
      price: 4.75,
      kind: "cupcake",
      cake: "#E9C27D",
      frost: "#BFE3F5",
      circle: "#E3F0FA",
      al: "Dairy · Soy",
    },
  ],
  Qt = (e) => ns.find((t) => t.id === e) ?? null,
  Bd = [4, 6, 8, 12],
  Pm = [
    {
      name: "Cookies",
      desc: "Soft, chewy, baked daily",
      bg: "#F3D29B",
      icon: "cookie",
      type: "cookies",
      img: "images/cat-cookies.jpg",
    },
    {
      name: "Cakes",
      desc: 'Layer cakes from 6" to 14"',
      bg: "#F7B9CD",
      icon: "cake",
      type: "cakes",
      img: "images/cat-cakes.jpg",
    },
    {
      name: "At-Home Baking & Recipes",
      desc: "Kits, recipes and supplies",
      bg: "#CDEBDC",
      icon: "kit",
      type: "kits",
      img: "images/cat-baking.jpg",
    },
  ],
  Jo = [
    {
      id: "valentines",
      img: "images/catering-valentines.jpg",
      name: "Valentine's Heart",
      desc: "A heart-shaped spread of cookies and mini cupcakes in pinks and reds.",
      bg: "#FDE4EC",
      icon: "heart",
    },
    {
      id: "christmas",
      img: "images/catering-christmas.jpg",
      name: "Christmas Tree",
      desc: "Cookies and cupcakes arranged into a festive tree for holiday parties.",
      bg: "#E3F4EA",
      icon: "tree",
    },
    {
      id: "party",
      img: "images/catering-party.jpg",
      name: "Custom Party Box",
      desc: "Pick your colors, flavors and count for birthdays, showers and offices.",
      bg: "#FFF1D6",
      icon: "party",
    },
  ],
  bm = [
    {
      id: "recipe-choc-chip",
      img: "images/recipe-choc-chip.jpg",
      name: "Classic Chocolate Chip Cookies",
      desc: "Our house recipe, step by step with photos.",
      badge: "Free recipe",
      badgeBg: "#E3F4EA",
      badgeFg: "#1F5C3A",
      price: 0,
      cta: "Download",
      circle: "#F3D29B",
      kind: "recipe",
    },
    {
      id: "recipe-red-velvet",
      img: "images/recipe-red-velvet.jpg",
      name: "Red Velvet Cupcakes",
      desc: "Cream cheese frosting and piping tips included.",
      badge: "Premium recipe",
      badgeBg: "#FDE4EC",
      badgeFg: "#A8204F",
      price: 4.99,
      cta: "Buy",
      circle: "#F7B9CD",
      kind: "recipe",
    },
    {
      id: "kit-sugar-cookie",
      img: "images/kit-sugar-cookie.jpg",
      name: "Sugar Cookie Decorating Kit",
      desc: "Pre-measured dough mix, icing, sprinkles and cutters.",
      badge: "DIY kit",
      badgeBg: "#FFF1D6",
      badgeFg: "#6B4300",
      price: 29,
      cta: "Add",
      circle: "#FDE4EC",
      kind: "kit",
    },
    {
      id: "kit-funfetti",
      img: "images/kit-funfetti.jpg",
      name: "Funfetti Cake Kit",
      desc: 'Everything for a 6" two-layer cake, plus candles.',
      badge: "DIY kit",
      badgeBg: "#FFF1D6",
      badgeFg: "#6B4300",
      price: 34,
      cta: "Add",
      circle: "#F3D29B",
      kind: "kit",
    },
  ],
  I = (e) => "$" + e.toFixed(2),
  ba = (e) => (!e || e === "#FFFFFF" ? "#FDE4EC" : e),
  Zo = [
    {
      id: "OSE-100214",
      sample: !0,
      date: "2026-11-28T15:20:00Z",
      status: "Out for delivery",
      customer: "Sample customer A",
      email: "customer-a@example.com",
      method: "delivery",
      items: [
        {
          name: "Strawberry Layer Cake",
          sub: '8" · serves 10–12',
          qty: 1,
          unitPrice: 42,
        },
      ],
      subtotal: 42,
      ship: 6.99,
      tax: 3.47,
      total: 52.46,
    },
    {
      id: "OSE-100209",
      sample: !0,
      date: "2026-11-27T18:05:00Z",
      status: "Baking",
      customer: "Sample customer B",
      email: "customer-b@example.com",
      method: "delivery",
      items: [
        {
          name: "Build-a-Box of 12",
          sub: "4 Choc Chip · 4 Red Velvet · 4 Vanilla",
          qty: 1,
          unitPrice: 48,
        },
        { name: "Rainbow Sprinkle Jar", sub: "8 oz", qty: 2, unitPrice: 8 },
      ],
      subtotal: 64,
      ship: 6.99,
      tax: 5.28,
      total: 76.27,
    },
    {
      id: "OSE-100197",
      sample: !0,
      date: "2026-11-25T12:40:00Z",
      status: "Delivered",
      customer: "Sample customer C",
      email: "customer-c@example.com",
      method: "delivery",
      items: [
        {
          name: "Chocolate Chip Cookies",
          sub: "Box of 6",
          qty: 3,
          unitPrice: 18,
        },
      ],
      subtotal: 54,
      ship: 6.99,
      tax: 4.46,
      total: 65.45,
    },
  ],
  Tm = ["Received", "Baking", "Out for delivery", "Delivered", "Cancelled"],
  eu = ["#D6336C", "#D9A045", "#6CC3A0", "#7AA7E8", "#F2A6BF", "#3B2216"];
let $t = null;
typeof window < "u" &&
  window.addEventListener(
    "pointerdown",
    (e) => {
      $t = { x: e.clientX, y: e.clientY };
    },
    { capture: !0, passive: !0 },
  );
function Fm(
  e = $t == null ? void 0 : $t.x,
  t = $t == null ? void 0 : $t.y,
  n = 18,
) {
  var r;
  if (
    !(e == null || t == null) &&
    !(
      (r = window.matchMedia) != null &&
      r.call(window, "(prefers-reduced-motion: reduce)").matches
    )
  )
    for (let l = 0; l < n; l++) {
      const i = document.createElement("span"),
        a = l % 5 === 0;
      (Object.assign(i.style, {
        position: "fixed",
        left: `${e}px`,
        top: `${t}px`,
        width: a ? "7px" : "14px",
        height: a ? "7px" : "5px",
        borderRadius: a ? "50%" : "3px",
        background: eu[l % eu.length],
        pointerEvents: "none",
        zIndex: 9999,
      }),
        document.body.appendChild(i));
      const o = (Math.PI * 2 * l) / n + Math.random() * 0.5,
        u = 50 + Math.random() * 60,
        c = Math.cos(o) * u,
        f = Math.sin(o) * u - 30,
        m = (Math.random() - 0.5) * 720;
      i.animate(
        [
          { transform: "translate(-50%, -50%) rotate(0deg)", opacity: 1 },
          {
            transform: `translate(calc(-50% + ${c}px), calc(-50% + ${f}px)) rotate(${m / 2}deg)`,
            opacity: 1,
            offset: 0.6,
          },
          {
            transform: `translate(calc(-50% + ${c * 1.1}px), calc(-50% + ${f + 60}px)) rotate(${m}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 800 + Math.random() * 300,
          easing: "cubic-bezier(.2,.7,.3,1)",
        },
      ).onfinish = () => i.remove();
    }
}
const Md = v.createContext(null),
  Id = "ose-store-v3",
  Rl = { peanuts: !1, treenuts: !1, dairy: !1, eggs: !1, gluten: !1, soy: !1 };
function Lm() {
  const e = { cart: [], allergies: Rl, products: Nr, orders: Zo, user: null };
  try {
    const t = localStorage.getItem(Id);
    if (!t) return e;
    const n = JSON.parse(t);
    return {
      cart: Array.isArray(n.cart) ? n.cart : [],
      allergies: { ...Rl, ...(n.allergies || {}) },
      products:
        Array.isArray(n.products) && n.products.length ? n.products : Nr,
      orders: Array.isArray(n.orders) ? n.orders : Zo,
      user: n.user ?? null,
    };
  } catch {
    return e;
  }
}
const Rm = (e) =>
  e
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "product";
function zm({ children: e }) {
  const [t] = v.useState(Lm),
    [n, r] = v.useState(t.cart),
    [l, i] = v.useState(t.allergies),
    [a, o] = v.useState(t.products),
    [u, c] = v.useState(t.orders),
    [f, m] = v.useState(t.user),
    [g, x] = v.useState(!1);
  v.useEffect(() => {
    try {
      localStorage.setItem(
        Id,
        JSON.stringify({
          cart: n,
          allergies: l,
          products: a,
          orders: u,
          user: f,
        }),
      );
    } catch {}
  }, [n, l, a, u, f]);
  const j = v.useCallback((T, O = 1) => {
      (Fm(),
        r((M) =>
          M.find((P) => P.key === T.key)
            ? M.map((P) => (P.key === T.key ? { ...P, qty: P.qty + O } : P))
            : [...M, { ...T, qty: O }],
        ));
    }, []),
    k = v.useCallback((T, O) => {
      r((M) =>
        M.map(($) => ($.key === T ? { ...$, qty: $.qty + O } : $)).filter(
          ($) => $.qty > 0,
        ),
      );
    }, []),
    w = v.useCallback((T) => r((O) => O.filter((M) => M.key !== T)), []),
    p = v.useCallback(() => r([]), []),
    d = v.useCallback((T) => i((O) => ({ ...O, [T]: !O[T] })), []),
    h = v.useCallback(() => i(Rl), []),
    y = v.useCallback((T) => i({ ...Rl, ...T }), []),
    _ = v.useCallback((T) => a.find((O) => O.id === T) ?? null, [a]),
    E = v.useCallback(
      (T) => {
        if (T.id && a.some(($) => $.id === T.id))
          return (
            o(($) => $.map((P) => (P.id === T.id ? { ...P, ...T } : P))),
            T
          );
        let O = Rm(T.name);
        for (; a.some(($) => $.id === O);) O += "-2";
        const M = { ...T, id: O };
        return (o(($) => [...$, M]), M);
      },
      [a],
    ),
    N = v.useCallback((T) => o((O) => O.filter((M) => M.id !== T)), []),
    C = v.useCallback(() => o(Nr), []),
    R = v.useCallback(
      (T) => {
        const O = {
          id: "OSE-" + String(Date.now()).slice(-6),
          date: new Date().toISOString(),
          status: "Received",
          ...T,
          customer: T.customer || (f == null ? void 0 : f.name) || "Guest",
          email: T.email || (f == null ? void 0 : f.email) || "",
        };
        return (c((M) => [O, ...M]), O);
      },
      [f],
    ),
    F = v.useCallback((T, O) => {
      c((M) => M.map(($) => ($.id === T ? { ...$, status: O } : $)));
    }, []),
    W = v.useCallback((T) => m(T), []),
    Ee = v.useCallback(() => m(null), []),
    z = v.useMemo(() => {
      const T = n.reduce((M, $) => M + $.qty, 0),
        O = n.reduce((M, $) => M + $.unitPrice * $.qty, 0);
      return {
        cart: n,
        cartCount: T,
        subtotal: O,
        addToCart: j,
        changeQty: k,
        removeFromCart: w,
        clearCart: p,
        allergies: l,
        toggleAllergy: d,
        clearAllergies: h,
        replaceAllergies: y,
        products: a,
        getProduct: _,
        saveProduct: E,
        deleteProduct: N,
        resetProducts: C,
        orders: u,
        placeOrder: R,
        setOrderStatus: F,
        user: f,
        isAdmin: (f == null ? void 0 : f.role) === "admin",
        signIn: W,
        signOut: Ee,
        cartOpen: g,
        openCart: () => x(!0),
        closeCart: () => x(!1),
      };
    }, [n, l, a, u, f, g, j, k, w, p, d, h, y, _, E, N, C, R, F, W, Ee]);
  return s.jsx(Md.Provider, { value: z, children: e });
}
function ie() {
  const e = v.useContext(Md);
  if (!e) throw new Error("useStore must be used inside <StoreProvider>");
  return e;
}
const Je = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  Dm = () =>
    s.jsxs("svg", {
      "aria-hidden": "true",
      width: "21",
      height: "21",
      viewBox: "0 0 24 24",
      ...Je,
      strokeWidth: "1.8",
      children: [
        s.jsx("circle", { cx: "11", cy: "11", r: "7" }),
        s.jsx("path", { d: "M20 20l-3.5-3.5" }),
      ],
    }),
  Om = () =>
    s.jsxs("svg", {
      "aria-hidden": "true",
      width: "21",
      height: "21",
      viewBox: "0 0 24 24",
      ...Je,
      strokeWidth: "1.8",
      children: [
        s.jsx("circle", { cx: "12", cy: "8", r: "4" }),
        s.jsx("path", { d: "M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" }),
      ],
    }),
  Am = () =>
    s.jsxs("svg", {
      "aria-hidden": "true",
      width: "21",
      height: "21",
      viewBox: "0 0 24 24",
      ...Je,
      strokeWidth: "1.8",
      children: [
        s.jsx("path", {
          d: "M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z",
        }),
        s.jsx("path", { d: "M9 8V6a3 3 0 0 1 6 0v2" }),
      ],
    }),
  Tn = ({ size: e = 20, width: t = 2 }) =>
    s.jsx("svg", {
      "aria-hidden": "true",
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      ...Je,
      strokeWidth: t,
      children: s.jsx("path", { d: "M12 5v14M5 12h14" }),
    }),
  Ta = ({ size: e = 20, width: t = 2 }) =>
    s.jsx("svg", {
      "aria-hidden": "true",
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      ...Je,
      strokeWidth: t,
      children: s.jsx("path", { d: "M6 6l12 12M18 6L6 18" }),
    }),
  zl = ({ size: e = 20, width: t = 2.2 }) =>
    s.jsx("svg", {
      "aria-hidden": "true",
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      ...Je,
      strokeWidth: t,
      children: s.jsx("path", { d: "M5 12l5 5 9-10" }),
    }),
  $d = () =>
    s.jsxs("svg", {
      "aria-hidden": "true",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      ...Je,
      strokeWidth: "2",
      style: { flex: "none", marginTop: 1 },
      children: [
        s.jsx("path", { d: "M12 3l10 18H2z" }),
        s.jsx("path", { d: "M12 10v5M12 18h.01" }),
      ],
    }),
  Bm = () =>
    s.jsxs("svg", {
      "aria-hidden": "true",
      width: "18",
      height: "18",
      viewBox: "0 0 24 24",
      ...Je,
      strokeWidth: "2",
      children: [
        s.jsx("rect", { x: "5", y: "11", width: "14", height: "10", rx: "2" }),
        s.jsx("path", { d: "M8 11V8a4 4 0 0 1 8 0v3" }),
      ],
    }),
  Mm = ({ size: e = 22 }) =>
    s.jsxs("svg", {
      "aria-hidden": "true",
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      ...Je,
      strokeWidth: "1.8",
      children: [
        s.jsx("path", { d: "M3 7h11v9H3zM14 10h4l3 3v3h-7" }),
        s.jsx("circle", { cx: "7", cy: "17", r: "2" }),
        s.jsx("circle", { cx: "17", cy: "17", r: "2" }),
      ],
    }),
  Im = ({ size: e = 22 }) =>
    s.jsx("svg", {
      "aria-hidden": "true",
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      ...Je,
      strokeWidth: "1.8",
      children: s.jsx("path", { d: "M4 20l4-1 11-11-3-3L5 16z" }),
    }),
  tu = ["#D6336C", "#D9A045", "#6CC3A0", "#7AA7E8", "#F2A6BF", "#3B2216"],
  $m = [
    [6, 14],
    [14, 72],
    [24, 30],
    [33, 88],
    [41, 8],
    [49, 56],
    [58, 22],
    [66, 80],
    [74, 44],
    [82, 12],
    [90, 66],
    [96, 34],
    [3, 50],
    [20, 94],
    [37, 40],
    [53, 92],
    [70, 4],
    [86, 90],
    [45, 74],
    [62, 60],
  ],
  Um = [
    [0.6, 10],
    [98.4, 18],
    [1.2, 34],
    [97.8, 42],
    [0.4, 58],
    [98.8, 66],
    [1.4, 82],
    [98, 90],
    [0.8, 96],
    [98.6, 4],
    [1, 22],
    [97.6, 30],
    [0.5, 70],
    [98.2, 78],
  ];
function Ze({ count: e = 12, seed: t = 0, edges: n = !1 }) {
  const r = n ? Um : $m;
  return s.jsx("div", {
    className: "sprinkles",
    "aria-hidden": "true",
    children: r.slice(0, e).map(([l, i], a) => {
      const o = a + t;
      return s.jsx(
        "span",
        {
          className: "spr" + (o % 5 === 4 ? " spr--dot" : ""),
          style: {
            left: `${l}%`,
            top: `${i}%`,
            background: tu[o % tu.length],
            "--r": `${(o * 47) % 180}deg`,
            animationDelay: `${-((o * 1.3) % 7)}s`,
            animationDuration: `${6 + (o % 4)}s`,
          },
        },
        a,
      );
    }),
  });
}
function Ud({ children: e, color: t = "#D6336C" }) {
  return s.jsxs("span", {
    className: "squiggle",
    children: [
      e,
      s.jsx("svg", {
        viewBox: "0 0 200 20",
        preserveAspectRatio: "none",
        "aria-hidden": "true",
        children: s.jsx("path", {
          d: "M2 12 C 22 2, 38 20, 58 10 S 98 2, 118 11 S 158 20, 178 9 S 196 6, 198 10",
          fill: "none",
          stroke: t,
          strokeWidth: "5",
          strokeLinecap: "round",
        }),
      }),
    ],
  });
}
function Vm({ text: e, size: t = 120 }) {
  return s.jsxs("svg", {
    className: "round-badge",
    width: t,
    height: t,
    viewBox: "0 0 120 120",
    "aria-hidden": "true",
    children: [
      s.jsx("defs", {
        children: s.jsx("path", {
          id: "badge-circle",
          d: "M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0",
        }),
      }),
      s.jsx("circle", {
        cx: "60",
        cy: "60",
        r: "58",
        fill: "#FFF",
        stroke: "#3B2216",
        strokeWidth: "2",
      }),
      s.jsx("text", {
        fontFamily: "DM Sans, sans-serif",
        fontSize: "11.5",
        fontWeight: "700",
        letterSpacing: "2.4",
        fill: "#3B2216",
        children: s.jsx("textPath", { href: "#badge-circle", children: e }),
      }),
      s.jsx("circle", { cx: "60", cy: "60", r: "20", fill: "#D6336C" }),
      s.jsx("path", {
        d: "M52 61l5 5 11-12",
        fill: "none",
        stroke: "#FFF",
        strokeWidth: "3.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
}
function J({
  src: e,
  alt: t = "",
  className: n = "",
  style: r,
  eager: l = !1,
}) {
  return s.jsx("div", {
    className: "photo " + n,
    style: r,
    children: s.jsx("img", {
      src: e,
      alt: t,
      loading: l ? "eager" : "lazy",
      decoding: "async",
    }),
  });
}
const Wm = [
  { to: "/shop", label: "Shop" },
  { to: "/build", label: "Build a Box" },
  { to: "/#catering", label: "Catering", hash: !0 },
  { to: "/#recipes", label: "Recipes", hash: !0 },
];
function Vd() {
  return s.jsxs(L, {
    to: "/",
    className: "logo",
    "aria-label": "OSE Bakery home",
    children: [
      s.jsx("span", { className: "logo__word", children: "OSE" }),
      s.jsx("span", { className: "logo__sub", children: "bakery" }),
    ],
  });
}
function Hm() {
  const { cartCount: e, openCart: t, user: n, isAdmin: r } = ie();
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("div", {
        className: "announce",
        children: [
          "Order anytime, 24/7 · Local delivery · ",
          s.jsx(L, { to: "/build", children: "Build your own box" }),
        ],
      }),
      s.jsx("header", {
        className: "site-header",
        children: s.jsxs("nav", {
          "aria-label": "Main",
          className: "container site-nav",
          children: [
            s.jsx(Vd, {}),
            s.jsxs("div", {
              className: "navlinks",
              children: [
                Wm.map((l) =>
                  l.hash
                    ? s.jsx(
                        L,
                        { to: l.to, className: "navlink", children: l.label },
                        l.to,
                      )
                    : s.jsx(
                        Yo,
                        {
                          to: l.to,
                          className: ({ isActive: i }) =>
                            "navlink" + (i ? " is-active" : ""),
                          children: l.label,
                        },
                        l.to,
                      ),
                ),
                r &&
                  s.jsx(Yo, {
                    to: "/admin",
                    className: ({ isActive: l }) =>
                      "navlink navlink--admin" + (l ? " is-active" : ""),
                    children: "Admin",
                  }),
              ],
            }),
            s.jsxs("div", {
              className: "site-nav__actions",
              children: [
                s.jsx(L, {
                  to: "/shop",
                  className: "btn icon-btn",
                  "aria-label": "Search the shop",
                  children: s.jsx(Dm, {}),
                }),
                s.jsxs(L, {
                  to: n ? "/account" : "/login",
                  className: "btn icon-btn account-btn",
                  "aria-label": n ? `Your account (${n.name})` : "Sign in",
                  children: [
                    s.jsx(Om, {}),
                    n &&
                      s.jsx("span", {
                        className: "account-btn__dot",
                        "aria-hidden": "true",
                      }),
                  ],
                }),
                s.jsxs(
                  "button",
                  {
                    type: "button",
                    className:
                      "btn icon-btn cart-btn" + (e ? " cart-btn--wiggle" : ""),
                    onClick: t,
                    "aria-label": `Open cart, ${e} items`,
                    children: [
                      s.jsx(Am, {}),
                      e > 0 &&
                        s.jsx(
                          "span",
                          { className: "cart-btn__count", children: e },
                          e,
                        ),
                    ],
                  },
                  `cart-${e}`,
                ),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
const Xm = [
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
function Qm() {
  return s.jsxs("footer", {
    className: "site-footer scallop-top",
    children: [
      s.jsx(Ze, { count: 12, seed: 2 }),
      s.jsxs("div", {
        className: "container site-footer__inner",
        children: [
          s.jsxs("div", {
            className: "site-footer__top",
            children: [
              s.jsxs("div", {
                className: "site-footer__brand",
                children: [
                  s.jsxs("span", {
                    className: "site-footer__logo",
                    children: ["OSE ", s.jsx("small", { children: "bakery" })],
                  }),
                  s.jsx("p", {
                    className: "site-footer__tagline",
                    children:
                      "Cookies, cupcakes and cakes, baked to order. Order anytime, 24/7.",
                  }),
                  s.jsxs("form", {
                    className: "newsletter",
                    onSubmit: (e) => e.preventDefault(),
                    children: [
                      s.jsx("label", {
                        htmlFor: "nl",
                        children: "Get new flavors in your inbox",
                      }),
                      s.jsxs("div", {
                        className: "newsletter__row",
                        children: [
                          s.jsx("input", {
                            id: "nl",
                            type: "email",
                            placeholder: "you@example.com",
                            autoComplete: "email",
                          }),
                          s.jsx("button", {
                            type: "submit",
                            className: "btn",
                            children: "Subscribe",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              s.jsx("div", {
                className: "site-footer__cols",
                children: Xm.map((e) =>
                  s.jsxs(
                    "div",
                    {
                      className: "site-footer__col",
                      children: [
                        s.jsx("h4", { children: e.title }),
                        e.links.map(([t, n]) =>
                          s.jsx(L, { to: n, children: t }, t),
                        ),
                      ],
                    },
                    e.title,
                  ),
                ),
              }),
            ],
          }),
          s.jsxs("div", {
            className: "site-footer__legal",
            children: [
              s.jsx("span", { children: "© 2026 OSE Bakery" }),
              s.jsx("span", { children: "Privacy · Terms · Accessibility" }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Km() {
  const {
      cart: e,
      cartCount: t,
      subtotal: n,
      changeQty: r,
      removeFromCart: l,
      cartOpen: i,
      closeCart: a,
    } = ie(),
    o = v.useRef(null);
  return (
    v.useEffect(() => {
      var c;
      if (!i) return;
      (c = o.current) == null || c.focus();
      const u = (f) => f.key === "Escape" && a();
      return (
        document.addEventListener("keydown", u),
        () => document.removeEventListener("keydown", u)
      );
    }, [i, a]),
    s.jsxs(s.Fragment, {
      children: [
        i &&
          s.jsx("div", {
            className: "drawer-scrim",
            onClick: a,
            "aria-hidden": "true",
          }),
        s.jsxs("aside", {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "Your cart",
          className: "drawer" + (i ? " is-open" : ""),
          children: [
            s.jsxs("div", {
              className: "drawer__head",
              children: [
                s.jsxs("h2", {
                  children: [
                    "Your cart ",
                    s.jsxs("span", {
                      className: "drawer__count",
                      children: ["(", t, ")"],
                    }),
                  ],
                }),
                s.jsx("button", {
                  ref: o,
                  type: "button",
                  className: "btn icon-btn drawer__close",
                  onClick: a,
                  "aria-label": "Close cart",
                  children: s.jsx(Ta, {}),
                }),
              ],
            }),
            s.jsxs("div", {
              className: "drawer__body",
              children: [
                e.map((u) =>
                  s.jsxs(
                    "div",
                    {
                      className: "drawer-line",
                      children: [
                        u.img
                          ? s.jsx(J, {
                              src: u.img,
                              className: "drawer-line__tile",
                            })
                          : s.jsx("div", {
                              className: "drawer-line__tile",
                              style: { background: u.tile },
                            }),
                        s.jsxs("div", {
                          className: "drawer-line__main",
                          children: [
                            s.jsxs("div", {
                              className: "drawer-line__top",
                              children: [
                                s.jsx("span", { children: u.name }),
                                s.jsx("span", {
                                  children: I(u.unitPrice * u.qty),
                                }),
                              ],
                            }),
                            u.sub &&
                              s.jsx("span", {
                                className: "drawer-line__sub",
                                children: u.sub,
                              }),
                            s.jsxs("div", {
                              className: "drawer-line__bottom",
                              children: [
                                s.jsxs("div", {
                                  className: "stepper",
                                  children: [
                                    s.jsx("button", {
                                      type: "button",
                                      className: "btn",
                                      onClick: () => r(u.key, -1),
                                      "aria-label": `Decrease ${u.name}`,
                                      children: "−",
                                    }),
                                    s.jsx("span", { children: u.qty }),
                                    s.jsx("button", {
                                      type: "button",
                                      className: "btn",
                                      onClick: () => r(u.key, 1),
                                      "aria-label": `Increase ${u.name}`,
                                      children: "+",
                                    }),
                                  ],
                                }),
                                s.jsx("button", {
                                  type: "button",
                                  className: "btn drawer-line__remove",
                                  onClick: () => l(u.key),
                                  children: "Remove",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    },
                    u.key,
                  ),
                ),
                e.length === 0 &&
                  s.jsx("p", {
                    className: "drawer__empty",
                    children: "Your cart is empty.",
                  }),
              ],
            }),
            s.jsxs("div", {
              className: "drawer__foot",
              children: [
                s.jsxs("div", {
                  className: "drawer__subtotal",
                  children: [
                    s.jsx("span", { children: "Subtotal" }),
                    s.jsx("span", { children: I(n) }),
                  ],
                }),
                s.jsx("p", {
                  className: "drawer__note",
                  children: "Delivery and tax calculated at checkout.",
                }),
                s.jsx(L, {
                  to: "/checkout",
                  onClick: a,
                  className: "btn pill pill--primary drawer__cta",
                  children: "Checkout",
                }),
                s.jsx(L, {
                  to: "/cart",
                  onClick: a,
                  className:
                    "btn pill pill--ghost drawer__cta drawer__cta--ghost",
                  children: "View full cart",
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
const bi = {
    valentines: {
      id: "valentines",
      name: "Valentine's Heart",
      blurb:
        "A heart-shaped spread of cookies and mini cupcakes. We start you off in pinks and reds; swap any treat you like.",
      accent: "#D6336C",
      rows: [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."],
      fill: ["rv", "va", "bd", "cc", "va", "rv"],
    },
    christmas: {
      id: "christmas",
      name: "Christmas Tree",
      blurb:
        "Cookies and cupcakes stacked into a festive tree. Swap any treat to make it yours.",
      accent: "#2F7A57",
      rows: [
        "...S...",
        "...X...",
        "..XXX..",
        ".XXXXX.",
        "..XXX..",
        ".XXXXX.",
        "XXXXXXX",
        "...T...",
      ],
      fill: ["sn", "cc", "bd", "or", "va", "sn", "cc"],
    },
  },
  Ym = (e) =>
    e.rows
      .join("")
      .split("")
      .filter((t) => t === "X").length;
function Ti(e) {
  return Array.from({ length: Ym(e) }, (t, n) => e.fill[n % e.fill.length]);
}
function Gm(e) {
  return e.reduce((t, n) => {
    var r;
    return t + (((r = Qt(n)) == null ? void 0 : r.price) ?? 0);
  }, 0);
}
function Wd(e, t, { name: n, fill: r } = {}) {
  const { addToCart: l } = ie(),
    [i, a] = v.useState(e),
    [o, u] = v.useState(t),
    [c, f] = v.useState(!1),
    [m, g] = v.useState(null),
    x = (z) => {
      (u(z), f(!1));
    },
    j = (z, T) => {
      if (!T) return;
      const O = o.slice();
      let M = z;
      (M == null && ((M = O.indexOf(null)), M < 0)) || ((O[M] = T), x(O));
    },
    k = (z) => {
      const T = o.slice();
      ((T[z] = null), x(T));
    },
    w = (z) => {
      const T = o.slice(0, z);
      for (; T.length < z;) T.push(null);
      (a(z), x(T));
    },
    p = r ?? ns.map((z) => z.id),
    d = () => x(o.map((z, T) => z || p[T % p.length])),
    h = () => x(t.slice()),
    y = () => x(Array(i).fill(null)),
    _ = o.filter(Boolean).length,
    E = o.reduce((z, T) => {
      var O;
      return z + (((O = Qt(T)) == null ? void 0 : O.price) ?? 0);
    }, 0),
    N = _ === i,
    C = i === 4 ? 2 : i === 6 ? 3 : 4,
    R = () => {
      var O;
      if (!N || c) return;
      const z = {};
      o.forEach((M) => {
        const $ = Qt(M);
        z[$.short] = (z[$.short] || 0) + 1;
      });
      const T = Object.entries(z)
        .map(([M, $]) => `${$} ${M}`)
        .join(" · ");
      (l({
        key: `box-${Date.now()}`,
        name: n ?? `Build-a-Box of ${i}`,
        sub: T,
        unitPrice: Math.round(E * 100) / 100,
        tile: "#F7B9CD",
        img: (O = Qt(o[0])) == null ? void 0 : O.img,
      }),
        f(!0));
    },
    F = (z) => (T) => {
      (T.dataTransfer &&
        (T.dataTransfer.setData("text/plain", z),
        (T.dataTransfer.effectAllowed = "copy")),
        g(z));
    },
    W = (z) => z.preventDefault(),
    Ee = (z) => (T) => {
      var M;
      T.preventDefault();
      const O =
        ((M = T.dataTransfer) == null ? void 0 : M.getData("text/plain")) || m;
      j(z, O);
    };
  return {
    size: i,
    slots: o,
    filled: _,
    total: E,
    totalLabel: I(E),
    full: N,
    cols: C,
    added: c,
    pct: Math.round((_ / i) * 100),
    place: j,
    remove: k,
    pickSize: w,
    fillForMe: d,
    clear: y,
    reset: h,
    addBox: R,
    dragStart: F,
    allowDrop: W,
    drop: Ee,
  };
}
function Hd(e) {
  return {
    key: e.id,
    name: e.name,
    sub: e.qty,
    unitPrice: e.price,
    tile: ba(e.tile),
    img: e.img,
  };
}
function Fa({ product: e, variant: t = "shop", added: n = !1, onAdd: r }) {
  const l = t === "best",
    i = l ? (e.bestQty ?? e.qty) : e.qty,
    a = e.al.map(_r),
    o = `/product/${e.id}`,
    u = !l && e.kind === "cake";
  return s.jsxs("article", {
    className: "product-card card lift product-card--" + t,
    children: [
      s.jsxs(L, {
        to: o,
        "aria-label": `${e.name} details`,
        className: "product-card__media",
        children: [
          s.jsx(J, { src: e.img, alt: "", className: "product-card__photo" }),
          e.best &&
            !l &&
            s.jsx("span", {
              className: "product-card__badge",
              children: "Best seller",
            }),
        ],
      }),
      l &&
        s.jsxs("span", {
          className: "sticker product-card__sticker",
          "aria-hidden": "true",
          children: ["$", e.price],
        }),
      s.jsxs("div", {
        className: "product-card__body",
        children: [
          s.jsx("h3", { children: s.jsx(L, { to: o, children: e.name }) }),
          s.jsx("span", { className: "product-card__qty", children: i }),
          s.jsx("div", {
            className: "product-card__tags",
            children: a.length
              ? s.jsxs("span", {
                  className: "product-card__contains",
                  children: ["Contains ", a.join(", ").toLowerCase()],
                })
              : s.jsx("span", {
                  className: "tag tag--free",
                  children: "Top-8 allergen free",
                }),
          }),
        ],
      }),
      s.jsxs("div", {
        className: "product-card__foot",
        children: [
          s.jsxs("span", {
            className: "product-card__price",
            children: [u && s.jsx("small", { children: "From" }), I(e.price)],
          }),
          s.jsx("button", {
            type: "button",
            className:
              "btn pill pill--sm product-card__add" + (n ? " is-added" : ""),
            onClick: r,
            "aria-label": `Add ${e.name} to cart`,
            children: n ? "Added" : "Add to cart",
          }),
        ],
      }),
    ],
  });
}
function nu() {
  return s.jsxs("main", {
    className: "home",
    children: [
      s.jsx(qm, {}),
      s.jsx(Jm, {}),
      s.jsx(eg, {}),
      s.jsx(tg, {}),
      s.jsx(ng, {}),
      s.jsx(lg, {}),
      s.jsx(sg, {}),
      s.jsx(ig, {}),
    ],
  });
}
function qm() {
  return s.jsxs("section", {
    className: "hero",
    children: [
      s.jsx(Ze, { count: 18 }),
      s.jsxs("div", {
        className: "container hero__inner",
        children: [
          s.jsxs("div", {
            className: "hero__copy",
            children: [
              s.jsxs("h1", {
                children: [
                  "Treats made ",
                  s.jsx(Ud, { children: "your way" }),
                  ".",
                ],
              }),
              s.jsx("p", {
                className: "lead",
                children:
                  "Fill a custom dessert box with cookies and cupcakes, order a cake for the big day, or bake along at home with our kits and recipes.",
              }),
              s.jsxs("div", {
                className: "hero__ctas",
                children: [
                  s.jsx(L, {
                    to: "/build",
                    className: "btn pill pill--primary pill--lg",
                    children: "Build a box",
                  }),
                  s.jsx(L, {
                    to: "/shop",
                    className: "hero__link",
                    children: "or browse the shop →",
                  }),
                ],
              }),
              s.jsxs("ul", {
                className: "hero__facts",
                children: [
                  s.jsx("li", { children: "Baked to order" }),
                  s.jsx("li", { children: "Local delivery" }),
                  s.jsx("li", { children: "Allergy filters on every page" }),
                ],
              }),
            ],
          }),
          s.jsxs("div", {
            className: "hero__media",
            children: [
              s.jsxs("div", {
                className: "snap snap--main",
                children: [
                  s.jsx("span", { className: "tape", "aria-hidden": "true" }),
                  s.jsx(J, {
                    src: "images/hero.jpg",
                    alt: "Cookies, cupcakes and a tiered cake set out on a dessert table",
                    className: "snap__photo",
                    eager: !0,
                  }),
                ],
              }),
              s.jsxs(L, {
                to: "/product/strawberry-layer-cake",
                className: "snap snap--cake",
                "aria-label": "Strawberry Layer Cake",
                children: [
                  s.jsx("span", {
                    className: "tape tape--pink",
                    "aria-hidden": "true",
                  }),
                  s.jsx(J, {
                    src: "images/strawberry-layer-cake.jpg",
                    alt: "",
                    className: "snap__photo",
                    eager: !0,
                  }),
                  s.jsx("span", {
                    className: "snap__caption hand",
                    children: "strawberry layer cake!",
                  }),
                ],
              }),
              s.jsxs(L, {
                to: "/product/birthday-cupcakes",
                className: "snap snap--cupcake",
                "aria-label": "Birthday Cupcakes",
                children: [
                  s.jsx("span", {
                    className: "tape tape--mint",
                    "aria-hidden": "true",
                  }),
                  s.jsx(J, {
                    src: "images/birthday-cupcakes.jpg",
                    alt: "",
                    className: "snap__photo",
                    eager: !0,
                  }),
                ],
              }),
              s.jsx("div", {
                className: "hero__badge",
                children: s.jsx(Vm, {
                  text: "BAKED TO ORDER • ORDER ANYTIME • ",
                }),
              }),
              s.jsxs("p", {
                className: "hero__note hand",
                "aria-hidden": "true",
                children: [
                  "psst… it's all",
                  s.jsx("br", {}),
                  "baked to order",
                  s.jsxs("svg", {
                    viewBox: "0 0 80 50",
                    className: "hero__arrow",
                    children: [
                      s.jsx("path", {
                        d: "M4 6 C 30 4, 52 14, 62 38",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "3",
                        strokeLinecap: "round",
                      }),
                      s.jsx("path", {
                        d: "M52 34 L 63 41 L 67 28",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "3",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const ru = [
  "Cookies",
  "Cupcakes",
  "Layer cakes",
  "Build a box",
  "Baking kits",
  "Catering",
  "Order anytime",
];
function Jm() {
  const e = (t) =>
    s.jsx("div", {
      className: "ticker__run",
      "aria-hidden": t || void 0,
      children: ru.map((n) =>
        s.jsxs(
          "span",
          {
            className: "ticker__item",
            children: [
              n,
              s.jsx("svg", {
                viewBox: "0 0 24 24",
                className: "ticker__star",
                "aria-hidden": "true",
                children: s.jsx("path", {
                  d: "M12 2l2.4 7.6H22l-6.2 4.6 2.4 7.6-6.2-4.7-6.2 4.7 2.4-7.6L2 9.6h7.6z",
                  fill: "currentColor",
                }),
              }),
            ],
          },
          n,
        ),
      ),
    });
  return s.jsx("div", {
    className: "ticker",
    role: "marquee",
    "aria-label": ru.join(", "),
    children: s.jsxs("div", {
      className: "ticker__track",
      children: [e(!1), e(!0)],
    }),
  });
}
const Zm = {
  cookies: "Shop cookies",
  cakes: "Shop cakes",
  kits: "Shop kits & supplies",
};
function eg() {
  return s.jsxs("section", {
    className: "container home-section",
    children: [
      s.jsxs("div", {
        className: "heading-row",
        children: [
          s.jsx("h2", { className: "section-title", children: "What we bake" }),
          s.jsx("span", {
            className: "hand heading-row__note",
            children: "(and eat… for quality control)",
          }),
        ],
      }),
      s.jsx("div", {
        className: "grid-3",
        children: Pm.map((e) =>
          s.jsxs(
            L,
            {
              to: `/shop?type=${e.type}`,
              className: "category",
              style: { background: e.bg },
              children: [
                s.jsx(J, { src: e.img, alt: "", className: "category__photo" }),
                s.jsx("h3", { children: e.name }),
                s.jsx("p", { children: e.desc }),
                s.jsxs("span", {
                  className: "category__link",
                  children: [Zm[e.type], " →"],
                }),
              ],
            },
            e.name,
          ),
        ),
      }),
    ],
  });
}
function tg() {
  const { addToCart: e, getProduct: t } = ie(),
    [n, r] = v.useState({});
  return s.jsxs("section", {
    className: "container home-section",
    children: [
      s.jsxs("div", {
        className: "section-head",
        children: [
          s.jsxs("div", {
            className: "heading-row",
            children: [
              s.jsx("h2", {
                className: "section-title",
                children: "Best sellers",
              }),
              s.jsx("span", {
                className: "hand heading-row__note",
                children: "the ones that sell out first",
              }),
            ],
          }),
          s.jsx(L, { to: "/shop", children: "Shop all" }),
        ],
      }),
      s.jsx("div", {
        className: "scroller",
        children: Ad.map(t)
          .filter((l) => l && l.available !== !1)
          .map((l) =>
            s.jsx(
              Fa,
              {
                product: l,
                variant: "best",
                added: !!n[l.id],
                onAdd: () => {
                  (e(Hd(l)), r((i) => ({ ...i, [l.id]: !0 })));
                },
              },
              l.id,
            ),
          ),
      }),
    ],
  });
}
function ng() {
  const e = Wd(6, ["cc", "rv", "sn", "va", "cc", null]),
    t = e.added
      ? "Added to cart"
      : e.full
        ? "Add box to cart"
        : `Fill ${e.size - e.filled} more to add`,
    n = e.added ? "is-added" : e.full ? "is-ready" : "";
  return s.jsxs("section", {
    className: "box-band scallop-top",
    children: [
      s.jsx(Ze, { count: 12, seed: 3, edges: !0 }),
      s.jsxs("div", {
        className: "container box-preview",
        children: [
          s.jsxs("div", {
            className: "box-preview__copy",
            children: [
              s.jsxs("h2", {
                className: "section-title",
                children: [
                  "Build your ",
                  s.jsx(Ud, { children: "own" }),
                  " box",
                ],
              }),
              s.jsx("p", {
                className: "lead",
                children:
                  "Pick a size, then tap or drag treats in. Swap anything out before you check out.",
              }),
              s.jsxs("div", {
                children: [
                  s.jsx("p", {
                    className: "box-preview__label",
                    id: "sizeLabel",
                    children: "Box size",
                  }),
                  s.jsx("div", {
                    role: "group",
                    "aria-labelledby": "sizeLabel",
                    className: "seg",
                    children: Bd.map((r) =>
                      s.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn" + (r === e.size ? " is-on" : ""),
                          "aria-pressed": r === e.size,
                          onClick: () => e.pickSize(r),
                          children: r,
                        },
                        r,
                      ),
                    ),
                  }),
                ],
              }),
              s.jsxs("div", {
                children: [
                  s.jsx("p", {
                    className: "box-preview__label",
                    children: "Add a treat",
                  }),
                  s.jsx("ul", {
                    className: "treat-list",
                    children: ns.map((r) =>
                      s.jsx(
                        "li",
                        {
                          children: s.jsxs("button", {
                            type: "button",
                            className: "btn treat-row",
                            draggable: !0,
                            onDragStart: e.dragStart(r.id),
                            onClick: () => e.place(null, r.id),
                            "aria-label": `Add ${r.name}, ${I(r.price)}`,
                            children: [
                              s.jsx(J, {
                                src: r.img,
                                className: "treat-row__photo",
                              }),
                              s.jsx("span", {
                                className: "treat-row__name",
                                children: r.name,
                              }),
                              s.jsx("span", {
                                className: "treat-row__price",
                                children: I(r.price),
                              }),
                              s.jsx("span", {
                                className: "treat-row__add",
                                "aria-hidden": "true",
                                children: "+",
                              }),
                            ],
                          }),
                        },
                        r.id,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
          s.jsxs("div", {
            className: "box-preview__right",
            children: [
              s.jsxs("div", {
                className: "mini-box__head",
                children: [
                  s.jsxs("span", { children: ["Box of ", e.size] }),
                  s.jsxs("span", {
                    className: "muted",
                    children: [e.filled, " of ", e.size, " filled"],
                  }),
                ],
              }),
              s.jsx("div", {
                className: "mini-box__grid",
                style: {
                  gridTemplateColumns: `repeat(${e.cols}, minmax(0, 1fr))`,
                },
                children: e.slots.map((r, l) => {
                  const i = Qt(r);
                  return s.jsx(
                    "div",
                    {
                      className: "mini-box__slot",
                      onDragOver: e.allowDrop,
                      onDrop: e.drop(l),
                      children: i
                        ? s.jsx("button", {
                            type: "button",
                            className: "btn mini-box__filled",
                            onClick: () => e.remove(l),
                            "aria-label": `Remove ${i.name} from box`,
                            title: "Tap to remove",
                            children: s.jsx(J, {
                              src: i.img,
                              className: "mini-box__photo",
                            }),
                          })
                        : s.jsx("div", {
                            className: "mini-box__empty",
                            children: s.jsx(Tn, { size: 18 }),
                          }),
                    },
                    l,
                  );
                }),
              }),
              s.jsx("p", {
                className: "mini-box__hint muted",
                children: "Tap a treat in the box to take it out.",
              }),
              s.jsxs("div", {
                className: "mini-box__foot",
                children: [
                  s.jsx("span", {
                    className: "mini-box__total",
                    children: e.totalLabel,
                  }),
                  s.jsx("button", {
                    type: "button",
                    className: "btn pill pill--md mini-box__add " + n,
                    onClick: e.addBox,
                    disabled: !e.full,
                    children: t,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const rg = [
  ["dairy", "Dairy"],
  ["eggs", "Eggs"],
  ["gluten", "Gluten"],
];
function lg() {
  const { allergies: e, toggleAllergy: t } = ie(),
    n = rg.filter(([l]) => e[l]).map(([, l]) => l),
    r =
      n.length === 0
        ? ""
        : n.length === 1
          ? `Contains ${n[0].toLowerCase()}, which is on your allergy list.`
          : `Contains ${n.slice(0, -1).join(", ").toLowerCase()} and ${n[n.length - 1].toLowerCase()}, which are on your allergy list.`;
  return s.jsx("section", {
    id: "allergies",
    className: "container home-section",
    children: s.jsxs("div", {
      className: "allergy",
      children: [
        s.jsxs("div", {
          className: "allergy__copy",
          children: [
            s.jsx("h2", {
              className: "section-title",
              children: "Allergy-friendly shopping, built in",
            }),
            s.jsx("p", {
              className: "lead",
              children:
                "Tick your allergies once. The shop hides anything that doesn't fit, and product pages warn you before something reaches your cart.",
            }),
            s.jsxs("fieldset", {
              className: "allergy__fieldset",
              children: [
                s.jsx("legend", { children: "My allergies" }),
                s.jsx("div", {
                  className: "allergy__grid",
                  children: Dn.map((l) =>
                    s.jsxs(
                      "label",
                      {
                        className: "check",
                        children: [
                          s.jsx("input", {
                            type: "checkbox",
                            checked: !!e[l.key],
                            onChange: () => t(l.key),
                          }),
                          s.jsx("span", { children: l.label }),
                        ],
                      },
                      l.key,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        s.jsxs("article", {
          className: "allergy-demo",
          children: [
            s.jsx(J, {
              src: "images/allergy-demo.jpg",
              alt: "",
              className: "allergy-demo__photo",
            }),
            s.jsxs("div", {
              className: "allergy-demo__body",
              children: [
                s.jsxs("div", {
                  className: "allergy-demo__row",
                  children: [
                    s.jsx("h3", { children: "Celebration Layer Cake" }),
                    s.jsx("strong", { children: "$42.00" }),
                  ],
                }),
                s.jsx("span", {
                  className: "muted",
                  children: '8" · serves 10–12 · contains dairy, eggs, gluten',
                }),
                n.length > 0
                  ? s.jsx("p", {
                      role: "alert",
                      className: "allergy-demo__note allergy-demo__note--warn",
                      children: r,
                    })
                  : s.jsx("p", {
                      className: "allergy-demo__note",
                      children: "No conflicts with your allergy list.",
                    }),
              ],
            }),
            s.jsx("span", {
              className: "allergy-demo__caption",
              children: "Example: try ticking Dairy.",
            }),
          ],
        }),
      ],
    }),
  });
}
function sg() {
  const { addToCart: e, openCart: t } = ie(),
    [n, r] = v.useState({}),
    l = Ot(),
    i = (a) => {
      var c;
      const o = bi[a];
      if (!o) {
        l("/build");
        return;
      }
      const u = Ti(o);
      (e({
        key: `template-${a}`,
        name: o.name,
        sub: `${u.length} treats · our pick`,
        unitPrice: Math.round(Gm(u) * 100) / 100,
        tile: "#F7B9CD",
        img: (c = Jo.find((f) => f.id === a)) == null ? void 0 : c.img,
      }),
        r((f) => ({ ...f, [a]: !0 })),
        t());
    };
  return s.jsxs("section", {
    id: "catering",
    className: "catering scallop-top",
    children: [
      s.jsx(Ze, { count: 10, seed: 7, edges: !0 }),
      s.jsxs("div", {
        className: "container catering__inner",
        children: [
          s.jsxs("div", {
            className: "catering__intro",
            children: [
              s.jsx("h2", { className: "section-title", children: "Catering" }),
              s.jsx("p", {
                className: "lead",
                children:
                  "Big event? Start from one of these and change the flavors, colors and count to suit.",
              }),
            ],
          }),
          s.jsx("div", {
            className: "grid-3",
            children: Jo.map((a) =>
              s.jsxs(
                "article",
                {
                  className: "catering-item card lift",
                  children: [
                    s.jsx(J, {
                      src: a.img,
                      alt: "",
                      className: "catering-item__photo",
                    }),
                    s.jsx("h3", { children: a.name }),
                    s.jsx("p", { children: a.desc }),
                    s.jsxs("div", {
                      className: "catering-item__ctas",
                      children: [
                        s.jsx("button", {
                          type: "button",
                          className: "btn pill pill--dark pill--sm",
                          onClick: () => i(a.id),
                          children: n[a.id] ? "Added" : "Select",
                        }),
                        s.jsx(L, {
                          to: bi[a.id] ? `/build?template=${a.id}` : "/build",
                          className: "btn pill pill--ghost pill--sm",
                          children: "Customize",
                        }),
                      ],
                    }),
                  ],
                },
                a.id,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function ig() {
  const { addToCart: e } = ie();
  return s.jsxs("section", {
    id: "recipes",
    className: "container home-section",
    children: [
      s.jsxs("div", {
        className: "section-head",
        children: [
          s.jsxs("div", {
            children: [
              s.jsx("h2", {
                className: "section-title",
                children: "Recipes & baking kits",
              }),
              s.jsx("p", {
                className: "recipes__note",
                children: "Recipes you buy arrive by email straight away.",
              }),
            ],
          }),
          s.jsx(L, { to: "/shop?type=kits", children: "Browse all" }),
        ],
      }),
      s.jsx("div", {
        className: "grid-4",
        children: bm.map((t) =>
          s.jsxs(
            "article",
            {
              className: "recipe card lift",
              children: [
                s.jsx(J, { src: t.img, alt: "", className: "recipe__photo" }),
                s.jsx("span", {
                  className: "recipe__type",
                  style: { background: t.badgeBg, color: t.badgeFg },
                  children: t.badge,
                }),
                s.jsx("h3", { children: t.name }),
                s.jsx("p", { children: t.desc }),
                s.jsxs("div", {
                  className: "recipe__foot",
                  children: [
                    s.jsx("strong", {
                      children: t.price ? I(t.price) : "Free",
                    }),
                    s.jsx("button", {
                      type: "button",
                      className: "btn pill pill--ghost pill--sm",
                      onClick: () =>
                        t.price &&
                        e({
                          key: t.id,
                          name: t.name,
                          sub: t.badge,
                          unitPrice: t.price,
                          tile: t.circle,
                          img: t.img,
                        }),
                      children: t.cta,
                    }),
                  ],
                }),
              ],
            },
            t.id,
          ),
        ),
      }),
    ],
  });
}
const lu = {
  best: { label: "Best sellers", fn: (e, t) => +!!t.best - +!!e.best },
  low: { label: "Price: low to high", fn: (e, t) => e.price - t.price },
  high: { label: "Price: high to low", fn: (e, t) => t.price - e.price },
  newest: { label: "Newest", fn: (e, t, n) => n.indexOf(t) - n.indexOf(e) },
};
function ag() {
  const {
      addToCart: e,
      openCart: t,
      allergies: n,
      toggleAllergy: r,
      clearAllergies: l,
      products: i,
    } = ie(),
    [a] = es(),
    o = a.get("type"),
    [u, c] = v.useState(o ? { [o]: !0 } : {}),
    [f, m] = v.useState({}),
    [g, x] = v.useState("best");
  v.useEffect(() => {
    c(o ? { [o]: !0 } : {});
  }, [o]);
  const j = (p, d) => p((h) => ({ ...h, [d]: !h[d] })),
    k = () => {
      (c({}), m({}), l());
    },
    w = v.useMemo(() => {
      const p = Object.values(u).some(Boolean),
        d = Object.values(f).some(Boolean);
      return i
        .filter((h) =>
          h.available === !1 || (p && !u[h.type]) || (d && !f[h.flavor])
            ? !1
            : !h.al.some((y) => n[y]),
        )
        .sort((h, y) => lu[g].fn(h, y, i));
    }, [u, f, n, g, i]);
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("section", {
        className: "shop-hero",
        children: [
          s.jsx(Ze, { count: 14, seed: 5 }),
          s.jsx("div", {
            className: "container shop-hero__inner",
            children: s.jsxs("div", {
              children: [
                s.jsxs("p", {
                  className: "breadcrumb",
                  children: [
                    s.jsx(L, { to: "/", children: "Home" }),
                    " / Shop",
                  ],
                }),
                s.jsx("h1", { children: "Shop all treats" }),
                s.jsx("p", {
                  children:
                    "Cookies, cupcakes and cakes baked to order, plus kits and supplies for baking at home.",
                }),
              ],
            }),
          }),
        ],
      }),
      s.jsx("main", {
        className: "container shop",
        children: s.jsxs("div", {
          className: "shop__layout",
          children: [
            s.jsxs("aside", {
              "aria-label": "Filters",
              className: "filters",
              children: [
                s.jsxs("div", {
                  className: "filters__head",
                  children: [
                    s.jsx("h2", { children: "Filters" }),
                    s.jsx("button", {
                      type: "button",
                      className: "btn filters__clear",
                      onClick: k,
                      children: "Clear all",
                    }),
                  ],
                }),
                s.jsxs("fieldset", {
                  className: "filters__group",
                  children: [
                    s.jsx("legend", { children: "Dessert type" }),
                    ts.map((p) =>
                      s.jsxs(
                        "label",
                        {
                          className: "check",
                          children: [
                            s.jsx("input", {
                              type: "checkbox",
                              checked: !!u[p.key],
                              onChange: () => j(c, p.key),
                            }),
                            s.jsx("span", {
                              style: { flex: 1 },
                              children: p.label,
                            }),
                            s.jsx("span", {
                              className: "filters__count",
                              children: i.filter((d) => d.type === p.key)
                                .length,
                            }),
                          ],
                        },
                        p.key,
                      ),
                    ),
                  ],
                }),
                s.jsxs("fieldset", {
                  className: "filters__group",
                  children: [
                    s.jsx("legend", { children: "Flavor" }),
                    s.jsx("div", {
                      className: "filters__chips",
                      children: Od.map((p) =>
                        s.jsx(
                          "button",
                          {
                            type: "button",
                            className:
                              "btn flavor-chip" + (f[p.key] ? " is-on" : ""),
                            "aria-pressed": !!f[p.key],
                            onClick: () => j(m, p.key),
                            children: p.label,
                          },
                          p.key,
                        ),
                      ),
                    }),
                  ],
                }),
                s.jsxs("fieldset", {
                  className: "filters__group",
                  children: [
                    s.jsx("legend", { children: "Allergen-free" }),
                    s.jsx("p", {
                      className: "filters__hint",
                      children: "Hide anything that contains:",
                    }),
                    Dn.map((p) =>
                      s.jsxs(
                        "label",
                        {
                          className: "check",
                          children: [
                            s.jsx("input", {
                              type: "checkbox",
                              checked: !!n[p.key],
                              onChange: () => r(p.key),
                            }),
                            s.jsx("span", { children: p.label }),
                          ],
                        },
                        p.key,
                      ),
                    ),
                  ],
                }),
              ],
            }),
            s.jsxs("section", {
              "aria-label": "Products",
              className: "shop__results",
              children: [
                s.jsxs("div", {
                  className: "shop__bar",
                  children: [
                    s.jsxs("p", {
                      "aria-live": "polite",
                      className: "shop__count",
                      children: [
                        w.length,
                        " ",
                        w.length === 1 ? "treat" : "treats",
                      ],
                    }),
                    s.jsxs("label", {
                      className: "shop__sort",
                      children: [
                        "Sort by",
                        s.jsx("select", {
                          value: g,
                          onChange: (p) => x(p.target.value),
                          children: Object.entries(lu).map(([p, d]) =>
                            s.jsx("option", { value: p, children: d.label }, p),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsx("div", {
                  className: "shop__grid",
                  children: w.map((p) =>
                    s.jsx(
                      Fa,
                      {
                        product: p,
                        onAdd: () => {
                          (e(Hd(p)), t());
                        },
                      },
                      p.id,
                    ),
                  ),
                }),
                w.length === 0 &&
                  s.jsxs("div", {
                    className: "shop__empty",
                    children: [
                      s.jsx("p", {
                        children: "No treats match those filters.",
                      }),
                      s.jsx("button", {
                        type: "button",
                        className: "btn pill pill--ghost pill--md",
                        onClick: k,
                        children: "Clear filters",
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
const og = {
  "strawberry-layer-cake": [
    "birthday-cupcakes",
    "rainbow-sprinkle-jar",
    "chocolate-chip-cookies",
  ],
};
function ug() {
  const { id: e } = Fd(),
    { getProduct: t } = ie(),
    n = t(e);
  return n
    ? s.jsx(cg, { p: n }, n.id)
    : s.jsxs("main", {
        className: "container product",
        style: { textAlign: "center" },
        children: [
          s.jsx("h1", {
            className: "section-title",
            style: { margin: "40px 0 12px" },
            children: "We couldn't find that treat",
          }),
          s.jsx("p", {
            className: "lead",
            children: "It may have sold out or been removed.",
          }),
          s.jsx("p", {
            children: s.jsx(L, {
              to: "/shop",
              className: "btn pill pill--primary pill--lg",
              style: { marginTop: 20 },
              children: "Back to the shop",
            }),
          }),
        ],
      });
}
function cg({ p: e }) {
  var y;
  const { addToCart: t, allergies: n, getProduct: r } = ie(),
    l = e.kind === "cake",
    i = e.gallery ?? [e.img],
    [a, o] = v.useState(e.defaultSize ?? 1),
    [u, c] = v.useState(1),
    [f, m] = v.useState(0),
    [g, x] = v.useState(null);
  v.useEffect(() => {
    document.title = `OSE — ${e.name}`;
  }, [e.name]);
  const j = l ? qo(e, a) : e.price,
    k = l ? `${gt[a].label} · ${gt[a].serves.toLowerCase()}` : e.qty,
    w =
      ((y = ts.find((_) => _.key === e.type)) == null ? void 0 : y.label) ??
      "Shop",
    p = e.al.filter((_) => n[_]).map(_r),
    d = (og[e.id] ?? Ad.filter((_) => _ !== e.id).slice(0, 3))
      .map(r)
      .filter(Boolean),
    h = () => {
      (t(
        {
          key: l ? `${e.id}-${gt[a].label}` : e.id,
          name: e.name,
          sub: k,
          unitPrice: j,
          tile: ba(e.tile),
          img: e.img,
        },
        u,
      ),
        x(l ? `${u} × ${gt[a].label} cake` : `${u} × ${e.name}`));
    };
  return s.jsxs("main", {
    className: "container product",
    children: [
      s.jsxs("p", {
        className: "breadcrumb product__crumb",
        children: [
          s.jsx(L, { to: "/", children: "Home" }),
          " / ",
          s.jsx(L, { to: `/shop?type=${e.type}`, children: w }),
          " / ",
          e.name,
        ],
      }),
      s.jsxs("div", {
        className: "product__layout",
        children: [
          s.jsxs("div", {
            className: "gallery",
            children: [
              s.jsxs("div", {
                className: "gallery__main",
                children: [
                  s.jsx(J, {
                    src: i[f],
                    alt: e.name,
                    className: "gallery__photo",
                    eager: !0,
                  }),
                  e.best &&
                    s.jsx("span", {
                      className: "gallery__badge",
                      children: "Best seller",
                    }),
                ],
              }),
              i.length > 1 &&
                s.jsx("div", {
                  className: "gallery__thumbs",
                  children: i.map((_, E) =>
                    s.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn" + (E === f ? " is-on" : ""),
                        "aria-label": `View photo ${E + 1}`,
                        "aria-pressed": E === f,
                        onClick: () => m(E),
                        children: s.jsx(J, { src: _ }),
                      },
                      _,
                    ),
                  ),
                }),
            ],
          }),
          s.jsxs("div", {
            className: "product__details",
            children: [
              s.jsxs("div", {
                className: "product__intro",
                children: [
                  s.jsx("h1", { children: e.name }),
                  e.desc && s.jsx("p", { className: "lead", children: e.desc }),
                ],
              }),
              s.jsxs("div", {
                className: "product__price",
                children: [
                  s.jsx("span", { "aria-live": "polite", children: I(j) }),
                  s.jsx("span", { children: l ? gt[a].serves : e.qty }),
                ],
              }),
              l &&
                s.jsxs("div", {
                  children: [
                    s.jsxs("div", {
                      className: "product__label-row",
                      children: [
                        s.jsx("span", { id: "szl", children: "Cake size" }),
                        s.jsx("a", {
                          href: "#details",
                          children: "Size guide",
                        }),
                      ],
                    }),
                    s.jsx("div", {
                      role: "radiogroup",
                      "aria-labelledby": "szl",
                      className: "size-grid",
                      children: gt.map((_, E) =>
                        s.jsxs(
                          "button",
                          {
                            type: "button",
                            role: "radio",
                            "aria-checked": E === a,
                            className:
                              "btn size-option" + (E === a ? " is-on" : ""),
                            onClick: () => {
                              (o(E), x(null));
                            },
                            children: [
                              s.jsx("span", {
                                className: "size-option__label",
                                children: _.label,
                              }),
                              s.jsx("span", {
                                className: "size-option__price",
                                children: I(qo(e, E)),
                              }),
                            ],
                          },
                          _.label,
                        ),
                      ),
                    }),
                  ],
                }),
              s.jsxs("div", {
                className: "product__buy",
                children: [
                  s.jsxs("div", {
                    className: "stepper stepper--lg",
                    children: [
                      s.jsx("button", {
                        type: "button",
                        className: "btn",
                        onClick: () => c((_) => Math.max(1, _ - 1)),
                        "aria-label": "Decrease quantity",
                        children: "−",
                      }),
                      s.jsx("span", {
                        "aria-live": "polite",
                        "aria-label": `Quantity ${u}`,
                        children: u,
                      }),
                      s.jsx("button", {
                        type: "button",
                        className: "btn",
                        onClick: () => c((_) => Math.min(20, _ + 1)),
                        "aria-label": "Increase quantity",
                        children: "+",
                      }),
                    ],
                  }),
                  s.jsxs("button", {
                    type: "button",
                    className: "btn pill pill--primary product__add",
                    onClick: h,
                    children: ["Add to cart · ", I(j * u)],
                  }),
                ],
              }),
              g &&
                s.jsxs("div", {
                  className: "pop product__added",
                  role: "status",
                  children: [
                    s.jsxs("span", {
                      children: [
                        s.jsx(zl, { size: 18 }),
                        " Added ",
                        g,
                        " to your cart.",
                      ],
                    }),
                    s.jsx(L, { to: "/checkout", children: "Go to checkout →" }),
                  ],
                }),
              s.jsxs("div", {
                className: "product__allergens",
                children: [
                  s.jsx("span", {
                    className: "product__label",
                    children: "Allergens",
                  }),
                  s.jsxs("div", {
                    className: "contains",
                    children: [
                      e.al.map((_) =>
                        s.jsxs(
                          "span",
                          {
                            className: "tag" + (n[_] ? " tag--hit" : ""),
                            children: ["Contains ", _r(_).toLowerCase()],
                          },
                          _,
                        ),
                      ),
                      s.jsx("span", {
                        className: "tag tag--free",
                        children: "Nut-free kitchen",
                      }),
                    ],
                  }),
                  p.length > 0 &&
                    s.jsxs("p", {
                      role: "alert",
                      className: "product__conflict",
                      children: [
                        s.jsx($d, {}),
                        s.jsxs("span", {
                          children: [
                            "Contains ",
                            p.join(", ").toLowerCase(),
                            ", which ",
                            p.length === 1 ? "is" : "are",
                            " on your allergy list.",
                          ],
                        }),
                      ],
                    }),
                ],
              }),
              s.jsxs("div", {
                className: "perks",
                children: [
                  s.jsxs("div", {
                    className: "perk",
                    children: [
                      s.jsx(Mm, {}),
                      s.jsxs("span", {
                        children: [
                          s.jsx("strong", { children: "Local delivery" }),
                          "Choose a date and time window at checkout",
                        ],
                      }),
                    ],
                  }),
                  l &&
                    s.jsxs("div", {
                      className: "perk",
                      children: [
                        s.jsx(Im, {}),
                        s.jsxs("span", {
                          children: [
                            s.jsx("strong", {
                              children: "Free message on top",
                            }),
                            "Add it in the gift message at checkout",
                          ],
                        }),
                      ],
                    }),
                ],
              }),
              s.jsxs("div", {
                className: "accordion",
                id: "details",
                children: [
                  s.jsxs("details", {
                    children: [
                      s.jsxs("summary", {
                        children: [
                          "Ingredients",
                          s.jsx("span", {
                            "aria-hidden": "true",
                            children: "+",
                          }),
                        ],
                      }),
                      s.jsx("p", { children: "[Full ingredient list]" }),
                    ],
                  }),
                  s.jsxs("details", {
                    children: [
                      s.jsxs("summary", {
                        children: [
                          "Storage & serving",
                          s.jsx("span", {
                            "aria-hidden": "true",
                            children: "+",
                          }),
                        ],
                      }),
                      s.jsx("p", {
                        children: "[Storage and serving instructions]",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      s.jsxs("section", {
        className: "pairs",
        children: [
          s.jsx("h2", {
            className: "section-title",
            children: "Make it a party",
          }),
          s.jsx("div", {
            className: "pairs__grid",
            children: d.map((_) =>
              s.jsxs(
                L,
                {
                  to: `/product/${_.id}`,
                  className: "pair card lift",
                  children: [
                    s.jsx(J, { src: _.img, className: "pair__photo" }),
                    s.jsxs("span", {
                      className: "pair__text",
                      children: [
                        s.jsx("span", {
                          className: "pair__name",
                          children: _.name,
                        }),
                        s.jsx("span", {
                          className: "pair__price",
                          children: I(_.price),
                        }),
                      ],
                    }),
                  ],
                },
                _.id,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
const dg = [
    { key: "drag", label: "Drag & drop" },
    { key: "tap", label: "Tap to add" },
  ],
  fg = [
    { id: null, label: "Regular box" },
    { id: "valentines", label: "Valentine's Heart" },
    { id: "christmas", label: "Christmas Tree" },
  ];
function pg() {
  const [e] = es(),
    t = bi[e.get("template")] ?? null;
  return s.jsx(hg, { template: t }, (t == null ? void 0 : t.id) ?? "regular");
}
function hg({ template: e }) {
  const [t] = v.useState(() =>
      e
        ? { size: Ti(e).length, slots: Ti(e) }
        : { size: 6, slots: ["cc", "rv", null, "va", null, null] },
    ),
    n = Wd(t.size, t.slots, e ? { name: e.name, fill: e.fill } : {}),
    [r, l] = v.useState("drag"),
    i = r === "drag",
    a = n.slots.indexOf(null),
    o = n.added ? "is-added" : n.full ? "is-ready" : "",
    u = e
      ? "We filled it with our pick. Tap a treat in the box to take it out, then add whatever you like."
      : i
        ? "Drag treats into the box, or tap one to drop it in the next open slot."
        : "Tap a treat to add it to the next open slot. Tap × to swap one out.";
  return s.jsxs("div", {
    className: "build",
    children: [
      s.jsxs("section", {
        className: "build-hero",
        children: [
          s.jsx(Ze, { count: 14, seed: 9 }),
          s.jsxs("div", {
            className: "container build-hero__inner",
            children: [
              s.jsxs("div", {
                children: [
                  s.jsx("h1", { children: e ? e.name : "Build a Box" }),
                  s.jsx("p", { children: e ? e.blurb : u }),
                  s.jsx("nav", {
                    "aria-label": "Box type",
                    className: "box-types",
                    children: fg.map((c) => {
                      const f = ((e == null ? void 0 : e.id) ?? null) === c.id;
                      return s.jsx(
                        L,
                        {
                          to: c.id ? `/build?template=${c.id}` : "/build",
                          className: "box-type" + (f ? " is-on" : ""),
                          "aria-current": f ? "page" : void 0,
                          children: c.label,
                        },
                        c.label,
                      );
                    }),
                  }),
                ],
              }),
              s.jsx("div", {
                role: "radiogroup",
                "aria-label": "How to add treats",
                className: "seg",
                children: dg.map((c) =>
                  s.jsx(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": c.key === r,
                      className: "btn" + (c.key === r ? " is-on" : ""),
                      onClick: () => l(c.key),
                      children: c.label,
                    },
                    c.key,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
      s.jsxs("main", {
        className: "container build__main",
        children: [
          s.jsxs("section", {
            "aria-labelledby": "tl",
            className: "build__treats",
            children: [
              s.jsx("h2", {
                id: "tl",
                className: "build__h2",
                children: "Choose treats",
              }),
              s.jsx("div", {
                className: "treat-grid",
                children: ns.map((c) =>
                  s.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn lift treat-card",
                      draggable: i,
                      onDragStart: n.dragStart(c.id),
                      onClick: () => n.place(null, c.id),
                      "aria-label": `Add ${c.name}, ${I(c.price)}`,
                      style: { cursor: i ? "grab" : "pointer" },
                      children: [
                        s.jsx(J, {
                          src: c.img,
                          className: "treat-card__photo",
                        }),
                        s.jsxs("span", {
                          className: "treat-card__body",
                          children: [
                            s.jsx("span", {
                              className: "treat-card__name",
                              children: c.name,
                            }),
                            s.jsxs("span", {
                              className: "treat-card__meta",
                              children: [
                                s.jsx("strong", { children: I(c.price) }),
                                s.jsx("span", { children: c.al }),
                              ],
                            }),
                          ],
                        }),
                        s.jsx("span", {
                          "aria-hidden": "true",
                          className: "treat-card__plus",
                          children: s.jsx(Tn, { size: 16, width: 2.4 }),
                        }),
                      ],
                    },
                    c.id,
                  ),
                ),
              }),
            ],
          }),
          s.jsxs("section", {
            "aria-labelledby": "bl",
            className: "build__box",
            children: [
              s.jsxs("div", {
                className: "build__box-head",
                children: [
                  s.jsx("h2", {
                    id: "bl",
                    className: "build__h2",
                    children: "Your box",
                  }),
                  !e &&
                    s.jsx("div", {
                      role: "radiogroup",
                      "aria-label": "Box size",
                      className: "seg seg--sm",
                      children: Bd.map((c) =>
                        s.jsx(
                          "button",
                          {
                            type: "button",
                            role: "radio",
                            "aria-checked": c === n.size,
                            className: "btn" + (c === n.size ? " is-on" : ""),
                            onClick: () => n.pickSize(c),
                            children: c,
                          },
                          c,
                        ),
                      ),
                    }),
                ],
              }),
              s.jsxs("div", {
                className: "big-box" + (e ? " big-box--" + e.id : ""),
                children: [
                  s.jsxs("div", {
                    className: "big-box__head",
                    children: [
                      s.jsx("span", {
                        children: e
                          ? `${e.name} · ${n.size} treats`
                          : `Box of ${n.size}`,
                      }),
                      s.jsxs("div", {
                        className: "big-box__tools",
                        children: [
                          e &&
                            s.jsx("button", {
                              type: "button",
                              className: "btn pill pill--ghost pill--sm",
                              onClick: n.reset,
                              children: "Our pick",
                            }),
                          s.jsx("button", {
                            type: "button",
                            className: "btn pill pill--ghost pill--sm",
                            onClick: n.fillForMe,
                            children: "Fill for me",
                          }),
                          s.jsx("button", {
                            type: "button",
                            className: "btn pill pill--ghost pill--sm",
                            onClick: n.clear,
                            children: "Clear",
                          }),
                        ],
                      }),
                    ],
                  }),
                  e
                    ? s.jsx(mg, { template: e, box: n, firstEmpty: a })
                    : s.jsx("div", {
                        className: "big-box__grid",
                        style: {
                          gridTemplateColumns: `repeat(${n.cols}, minmax(0, 1fr))`,
                        },
                        children: n.slots.map((c, f) => {
                          const m = Qt(c),
                            g = f === a;
                          return s.jsx(
                            "div",
                            {
                              className: "big-box__slot",
                              onDragOver: n.allowDrop,
                              onDrop: n.drop(f),
                              children: m
                                ? s.jsxs(s.Fragment, {
                                    children: [
                                      s.jsxs(
                                        "div",
                                        {
                                          className: "pop big-box__filled",
                                          children: [
                                            s.jsx(J, {
                                              src: m.img,
                                              className: "big-box__photo",
                                            }),
                                            s.jsx("span", {
                                              className: "big-box__name",
                                              children: m.short,
                                            }),
                                          ],
                                        },
                                        c,
                                      ),
                                      s.jsx("button", {
                                        type: "button",
                                        className: "btn big-box__remove",
                                        onClick: () => n.remove(f),
                                        "aria-label": `Remove ${m.name}`,
                                        children: s.jsx(Ta, {
                                          size: 14,
                                          width: 2.6,
                                        }),
                                      }),
                                    ],
                                  })
                                : s.jsxs("div", {
                                    className:
                                      "big-box__empty" + (g ? " is-next" : ""),
                                    children: [
                                      s.jsx(Tn, {}),
                                      s.jsx("span", {
                                        children: g
                                          ? i
                                            ? "Drop here"
                                            : "Next up"
                                          : "",
                                      }),
                                    ],
                                  }),
                            },
                            f,
                          );
                        }),
                      }),
                ],
              }),
            ],
          }),
        ],
      }),
      s.jsx("div", {
        className: "build-bar",
        children: s.jsxs("div", {
          className: "container build-bar__inner",
          children: [
            s.jsxs("div", {
              className: "build-bar__meter",
              children: [
                s.jsxs("div", {
                  className: "build-bar__row",
                  children: [
                    s.jsxs("span", {
                      "aria-live": "polite",
                      children: [n.filled, " of ", n.size, " slots filled"],
                    }),
                    s.jsx("span", {
                      className: "build-bar__left",
                      children: n.full
                        ? "Box is full"
                        : `${n.size - n.filled} to go`,
                    }),
                  ],
                }),
                s.jsx("div", {
                  role: "progressbar",
                  "aria-label": "Box progress",
                  "aria-valuemin": 0,
                  "aria-valuemax": n.size,
                  "aria-valuenow": n.filled,
                  className: "progress build-bar__progress",
                  children: s.jsx("div", { style: { width: `${n.pct}%` } }),
                }),
              ],
            }),
            s.jsxs("div", {
              className: "build-bar__right",
              children: [
                s.jsxs("div", {
                  className: "build-bar__total",
                  children: [
                    s.jsx("span", { children: "Total" }),
                    s.jsx("span", {
                      "aria-live": "polite",
                      children: n.totalLabel,
                    }),
                  ],
                }),
                s.jsx("button", {
                  type: "button",
                  className: "btn pill pill--lg build-bar__add " + o,
                  onClick: n.addBox,
                  disabled: !n.full,
                  children: n.added ? "Added to cart" : "Add to cart",
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function mg({ template: e, box: t, firstEmpty: n }) {
  const r = e.rows[0].length;
  let l = 0;
  return s.jsx("div", {
    className: "shape-box",
    style: { "--accent": e.accent },
    children: s.jsx("div", {
      className: "shape-box__grid",
      style: { gridTemplateColumns: `repeat(${r}, minmax(0, 1fr))` },
      children: e.rows.flatMap((i, a) =>
        i.split("").map((o, u) => {
          const c = `${a}-${u}`;
          if (o === "S")
            return s.jsx(
              "svg",
              {
                className: "shape-box__star",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: s.jsx("path", {
                  d: "M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z",
                  fill: "#D9A045",
                  stroke: "#3B2216",
                  strokeWidth: "1.2",
                  strokeLinejoin: "round",
                }),
              },
              c,
            );
          if (o === "T")
            return s.jsx(
              "span",
              { className: "shape-box__trunk", "aria-hidden": "true" },
              c,
            );
          if (o !== "X") return s.jsx("span", { "aria-hidden": "true" }, c);
          const f = l++,
            m = Qt(t.slots[f]);
          return s.jsx(
            "div",
            {
              className: "shape-box__slot",
              onDragOver: t.allowDrop,
              onDrop: t.drop(f),
              children: m
                ? s.jsx("button", {
                    type: "button",
                    className: "btn shape-box__filled pop",
                    onClick: () => t.remove(f),
                    "aria-label": `Remove ${m.name}`,
                    title: `${m.name} (tap to remove)`,
                    style: { backgroundImage: `url(${m.img})` },
                    children: s.jsx("span", {
                      className: "shape-box__x",
                      "aria-hidden": "true",
                      children: s.jsx(Ta, { size: 12, width: 3 }),
                    }),
                  })
                : s.jsx("div", {
                    className: "shape-box__empty" + (f === n ? " is-next" : ""),
                    children: s.jsx(Tn, { size: 14 }),
                  }),
            },
            c,
          );
        }),
      ),
    }),
  });
}
const su = ["Cart", "Details", "Payment", "Done"],
  iu = 6.99,
  gg = 0.0825;
function vg() {
  const {
      cart: e,
      subtotal: t,
      clearCart: n,
      placeOrder: r,
      user: l,
      signOut: i,
    } = ie(),
    [a, o] = v.useState(!0),
    u = "delivery",
    [c, f] = v.useState(null),
    [m, g] = v.useState({
      name: (l == null ? void 0 : l.name) ?? "",
      email: (l == null ? void 0 : l.email) ?? "",
    }),
    x = e.length ? iu : 0,
    j = t * gg,
    k = t + x + j,
    w = c ? 3 : 1,
    p = (d) => {
      if ((d.preventDefault(), !e.length)) return;
      const h = r({
        customer: m.name.trim(),
        email: m.email.trim(),
        method: u,
        items: e.map(({ name: y, sub: _, qty: E, unitPrice: N, img: C }) => ({
          name: y,
          sub: _,
          qty: E,
          unitPrice: N,
          img: C,
        })),
        subtotal: t,
        ship: x,
        tax: j,
        total: k,
      });
      (n(), f(h), window.scrollTo(0, 0));
    };
  return s.jsxs("div", {
    className: "checkout",
    children: [
      s.jsx("header", {
        className: "checkout-header",
        children: s.jsxs("div", {
          className: "checkout-container checkout-header__inner",
          children: [
            s.jsx(Vd, {}),
            s.jsxs("span", {
              className: "checkout-header__secure",
              children: [s.jsx(Bm, {}), "Secure checkout"],
            }),
            s.jsx(L, {
              to: "/shop",
              className: "checkout-header__back",
              children: "Keep shopping",
            }),
          ],
        }),
      }),
      s.jsxs("main", {
        className: "checkout-container checkout__main",
        children: [
          s.jsx("ol", {
            "aria-label": "Checkout progress",
            className: "steps",
            children: su.map((d, h) => {
              const y = h < w,
                _ = h === w;
              return s.jsxs(
                "li",
                {
                  "aria-current": _ ? "step" : void 0,
                  className:
                    "step" + (y ? " is-done" : "") + (_ ? " is-now" : ""),
                  children: [
                    s.jsx("span", {
                      className: "step__dot",
                      children: y ? s.jsx(zl, { size: 16, width: 3 }) : h + 1,
                    }),
                    s.jsx("span", { className: "step__label", children: d }),
                    h < su.length - 1 &&
                      s.jsx("span", {
                        "aria-hidden": "true",
                        className: "step__line",
                      }),
                  ],
                },
                d,
              );
            }),
          }),
          c
            ? s.jsxs("section", {
                className: "pop placed",
                children: [
                  s.jsx("div", {
                    className: "placed__icon",
                    children: s.jsx(zl, { size: 44, width: 2.6 }),
                  }),
                  s.jsx("h1", { children: "Order placed!" }),
                  s.jsxs("p", {
                    children: [
                      "Thanks",
                      c.customer && c.customer !== "Guest"
                        ? `, ${c.customer}`
                        : "",
                      "! A confirmation is on its way to your email. Any recipes you bought are in there too.",
                    ],
                  }),
                  s.jsxs("div", {
                    className: "placed__order",
                    children: [
                      s.jsxs("div", {
                        className: "placed__meta",
                        children: [
                          s.jsxs("span", {
                            children: [
                              "Order ",
                              s.jsx("strong", { children: c.id }),
                            ],
                          }),
                          s.jsx("span", { children: "Local delivery" }),
                        ],
                      }),
                      s.jsx("ul", {
                        children: c.items.map((d, h) =>
                          s.jsxs(
                            "li",
                            {
                              children: [
                                s.jsxs("span", {
                                  children: [d.qty, " × ", d.name],
                                }),
                                s.jsx("span", {
                                  children: I(d.unitPrice * d.qty),
                                }),
                              ],
                            },
                            h,
                          ),
                        ),
                      }),
                      s.jsxs("div", {
                        className: "placed__total",
                        children: [
                          s.jsx("span", { children: "Total paid" }),
                          s.jsx("strong", { children: I(c.total) }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className: "placed__ctas",
                    children: [
                      l
                        ? s.jsx(L, {
                            to: "/account",
                            className: "btn pill pill--ghost pill--lg",
                            children: "View order history",
                          })
                        : s.jsx(L, {
                            to: "/login?tab=register",
                            className: "btn pill pill--ghost pill--lg",
                            children: "Create an account",
                          }),
                      s.jsx(L, {
                        to: "/",
                        className: "btn pill pill--primary pill--lg",
                        children: "Back to home",
                      }),
                    ],
                  }),
                ],
              })
            : s.jsxs("form", {
                className: "checkout__layout",
                onSubmit: p,
                children: [
                  s.jsxs("div", {
                    className: "checkout__form",
                    children: [
                      l
                        ? s.jsxs("section", {
                            className: "co-card co-signed-in",
                            children: [
                              s.jsxs("p", {
                                children: [
                                  "Signed in as ",
                                  s.jsx("strong", { children: l.name }),
                                  " (",
                                  l.email,
                                  ")",
                                ],
                              }),
                              s.jsx("button", {
                                type: "button",
                                className: "btn admin-link",
                                onClick: i,
                                children: "Not you? Sign out",
                              }),
                            ],
                          })
                        : s.jsxs("section", {
                            className: "co-card",
                            children: [
                              s.jsx("div", {
                                role: "radiogroup",
                                "aria-label": "Checkout as",
                                className: "co-toggle",
                                children: [
                                  [!0, "Guest checkout"],
                                  [!1, "Sign in"],
                                ].map(([d, h]) =>
                                  s.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      role: "radio",
                                      "aria-checked": a === d,
                                      className:
                                        "btn" + (a === d ? " is-on" : ""),
                                      onClick: () => o(d),
                                      children: h,
                                    },
                                    h,
                                  ),
                                ),
                              }),
                              a
                                ? s.jsx("p", {
                                    className: "co-note",
                                    children:
                                      "No account needed. You can save your details after ordering to set allergy filters.",
                                  })
                                : s.jsxs("div", {
                                    className: "co-signin",
                                    children: [
                                      s.jsx("p", {
                                        className: "co-note",
                                        children:
                                          "Sign in to use your saved details and see this order in your history.",
                                      }),
                                      s.jsx(L, {
                                        to: "/login?next=/checkout",
                                        className:
                                          "btn pill pill--dark pill--md",
                                        children: "Sign in or register",
                                      }),
                                    ],
                                  }),
                            ],
                          }),
                      s.jsxs("section", {
                        className: "co-card",
                        children: [
                          s.jsxs("h2", {
                            className: "co-title",
                            children: [
                              s.jsx("span", { children: "1" }),
                              "Contact",
                            ],
                          }),
                          s.jsxs("div", {
                            className: "co-grid co-grid--220",
                            children: [
                              s.jsxs("label", {
                                className: "field",
                                children: [
                                  "Full name",
                                  s.jsx("input", {
                                    type: "text",
                                    autoComplete: "name",
                                    value: m.name,
                                    onChange: (d) =>
                                      g((h) => ({
                                        ...h,
                                        name: d.target.value,
                                      })),
                                  }),
                                ],
                              }),
                              s.jsxs("label", {
                                className: "field",
                                children: [
                                  "Email (for receipt & recipes)",
                                  s.jsx("input", {
                                    type: "email",
                                    autoComplete: "email",
                                    value: m.email,
                                    onChange: (d) =>
                                      g((h) => ({
                                        ...h,
                                        email: d.target.value,
                                      })),
                                  }),
                                ],
                              }),
                              s.jsxs("label", {
                                className: "field",
                                children: [
                                  "Phone",
                                  s.jsx("input", {
                                    type: "tel",
                                    autoComplete: "tel",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      s.jsxs("section", {
                        className: "co-card",
                        children: [
                          s.jsxs("h2", {
                            className: "co-title",
                            children: [
                              s.jsx("span", { children: "2" }),
                              "Delivery",
                            ],
                          }),
                          s.jsxs("div", {
                            className: "method is-on",
                            children: [
                              s.jsxs("span", {
                                className: "method__text",
                                children: [
                                  s.jsx("strong", {
                                    children: "Local delivery",
                                  }),
                                  s.jsx("span", {
                                    children:
                                      "Pick a date and time window below",
                                  }),
                                ],
                              }),
                              s.jsx("strong", { children: I(iu) }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "co-grid co-grid--200",
                            children: [
                              s.jsxs("label", {
                                className: "field",
                                style: { gridColumn: "1 / -1" },
                                children: [
                                  "Street address",
                                  s.jsx("input", {
                                    type: "text",
                                    autoComplete: "street-address",
                                  }),
                                ],
                              }),
                              s.jsxs("label", {
                                className: "field",
                                children: [
                                  "City",
                                  s.jsx("input", {
                                    type: "text",
                                    autoComplete: "address-level2",
                                  }),
                                ],
                              }),
                              s.jsxs("label", {
                                className: "field",
                                children: [
                                  "ZIP",
                                  s.jsx("input", {
                                    type: "text",
                                    inputMode: "numeric",
                                    autoComplete: "postal-code",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "co-grid co-grid--200",
                            children: [
                              s.jsxs("label", {
                                className: "field",
                                children: [
                                  "Date",
                                  s.jsx("input", { type: "date" }),
                                ],
                              }),
                              s.jsxs("label", {
                                className: "field",
                                children: [
                                  "Time window",
                                  s.jsxs("select", {
                                    children: [
                                      s.jsx("option", {
                                        children: "Morning (9–12)",
                                      }),
                                      s.jsx("option", {
                                        children: "Afternoon (12–4)",
                                      }),
                                      s.jsx("option", {
                                        children: "Evening (4–8)",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      s.jsxs("section", {
                        className: "co-card",
                        children: [
                          s.jsxs("h2", {
                            className: "co-title",
                            children: [
                              s.jsx("span", { children: "3" }),
                              "Payment",
                            ],
                          }),
                          s.jsxs("div", {
                            className: "co-grid co-grid--160",
                            children: [
                              s.jsxs("label", {
                                className: "field",
                                style: { gridColumn: "1 / -1" },
                                children: [
                                  "Card number",
                                  s.jsx("input", {
                                    type: "text",
                                    inputMode: "numeric",
                                    autoComplete: "cc-number",
                                    placeholder: "1234 1234 1234 1234",
                                  }),
                                ],
                              }),
                              s.jsxs("label", {
                                className: "field",
                                children: [
                                  "Expiry",
                                  s.jsx("input", {
                                    type: "text",
                                    autoComplete: "cc-exp",
                                    placeholder: "MM / YY",
                                  }),
                                ],
                              }),
                              s.jsxs("label", {
                                className: "field",
                                children: [
                                  "CVC",
                                  s.jsx("input", {
                                    type: "text",
                                    inputMode: "numeric",
                                    autoComplete: "cc-csc",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          s.jsxs("label", {
                            className: "check",
                            children: [
                              s.jsx("input", { type: "checkbox" }),
                              s.jsx("span", { children: "Add a gift message" }),
                            ],
                          }),
                          s.jsx("p", {
                            className: "co-note",
                            children:
                              "Prototype: no payment is taken and card details aren't saved.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("aside", {
                    "aria-labelledby": "sumh",
                    className: "co-card summary",
                    children: [
                      s.jsx("h2", {
                        id: "sumh",
                        className: "co-title",
                        children: "Order summary",
                      }),
                      e.map((d) =>
                        s.jsxs(
                          "div",
                          {
                            className: "summary__line",
                            children: [
                              s.jsxs("span", {
                                className: "summary__tile",
                                style: { background: d.tile },
                                children: [
                                  d.img &&
                                    s.jsx(J, {
                                      src: d.img,
                                      className: "summary__photo",
                                    }),
                                  s.jsx("span", {
                                    className: "summary__qty",
                                    children: d.qty,
                                  }),
                                ],
                              }),
                              s.jsxs("span", {
                                className: "summary__text",
                                children: [
                                  s.jsx("strong", { children: d.name }),
                                  s.jsx("span", { children: d.sub }),
                                ],
                              }),
                              s.jsx("strong", {
                                children: I(d.unitPrice * d.qty),
                              }),
                            ],
                          },
                          d.key,
                        ),
                      ),
                      e.length === 0 &&
                        s.jsxs("p", {
                          className: "summary__empty",
                          children: [
                            "Your cart is empty. ",
                            s.jsx(L, {
                              to: "/shop",
                              children: "Find something sweet →",
                            }),
                          ],
                        }),
                      s.jsxs("div", {
                        className: "summary__promo",
                        children: [
                          s.jsx("label", {
                            htmlFor: "promo",
                            className: "sr-only",
                            children: "Promo code",
                          }),
                          s.jsx("input", {
                            id: "promo",
                            type: "text",
                            placeholder: "Promo code",
                          }),
                          s.jsx("button", {
                            type: "button",
                            className: "btn",
                            children: "Apply",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "summary__totals",
                        children: [
                          s.jsxs("div", {
                            children: [
                              s.jsx("span", { children: "Subtotal" }),
                              s.jsx("span", { children: I(t) }),
                            ],
                          }),
                          s.jsxs("div", {
                            children: [
                              s.jsx("span", { children: "Delivery" }),
                              s.jsx("span", { children: I(x) }),
                            ],
                          }),
                          s.jsxs("div", {
                            children: [
                              s.jsx("span", { children: "Estimated tax" }),
                              s.jsx("span", { children: I(j) }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "summary__total",
                            children: [
                              s.jsx("span", { children: "Total" }),
                              s.jsx("span", { children: I(k) }),
                            ],
                          }),
                        ],
                      }),
                      s.jsxs("button", {
                        type: "submit",
                        className: "btn pill pill--primary summary__place",
                        disabled: !e.length,
                        children: ["Place order · ", I(k)],
                      }),
                      s.jsx("p", {
                        className: "summary__foot",
                        children: "Order anytime, 24/7.",
                      }),
                    ],
                  }),
                ],
              }),
        ],
      }),
    ],
  });
}
const Xd = [
  {
    file: "hero.jpg",
    by: "Samia Liamani",
    user: "mialiamani",
    id: "1561940329-7382e6704231",
  },
  {
    file: "chocolate-chip-cookies.jpg",
    by: "Shakti Rajpurohit",
    page: "brown-cookies-on-white-ceramic-plate-qczubsyHofQ",
    id: "1625876981820-be17a6807189",
  },
  {
    file: "snickerdoodles.jpg",
    by: "Jessica Johnston",
    user: "jdjohnston",
    id: "1703187839559-3ae0b51bd4f1",
  },
  {
    file: "oatmeal-raisin-cookies.jpg",
    by: "Delaney Van",
    user: "delaneyvan",
    id: "1588345274200-42aa29063b78",
  },
  {
    file: "vegan-double-chocolate.jpg",
    by: "charlesdeluvio",
    user: "charlesdeluvio",
    id: "1519682214708-973477a2529a",
  },
  {
    file: "red-velvet-cupcakes.jpg",
    by: "luisana zerpa",
    user: "luisanazl",
    id: "1614707267537-b85aaf00c4b7",
  },
  {
    file: "vanilla-cupcakes.jpg",
    by: "Sara Cervera",
    user: "saracervera",
    id: "1599785209707-a456fc1337bb",
  },
  {
    file: "birthday-cupcakes.jpg",
    by: "Kier in Sight Archives",
    user: "kierinsightarchives",
    id: "1680580735621-4371027734eb",
  },
  {
    file: "strawberry-layer-cake.jpg",
    by: "Heather Barnes",
    user: "heatherbarnes",
    id: "1558234469-50fc184d1cc9",
  },
  {
    file: "strawberry-layer-cake-2.jpg",
    by: "Vicky Ng",
    user: "vickyng",
    id: "1627308595171-d1b5d67129c4",
  },
  {
    file: "strawberry-layer-cake-3.jpg",
    by: "Takuya Nagaoka",
    user: "takuya_n",
    id: "1602663491496-73f07481dbea",
  },
  {
    file: "chocolate-fudge-cake.jpg",
    by: "kaouther djouada",
    user: "__kaouther_",
    id: "1602351447937-745cb720612f",
  },
  {
    file: "gluten-free-vanilla-cake.jpg",
    by: "Giorgio Trovato",
    user: "giorgiotrovato",
    id: "1654546518361-eef83e447521",
  },
  {
    file: "sugar-cookie-kit.jpg",
    by: "Thomas Bormans",
    user: "thomasbormans",
    id: "1734180206659-ad037b2024fe",
  },
  {
    file: "piping-bag-tip-set.jpg",
    by: "American Heritage Chocolate",
    user: "americanheritagechocolate",
    id: "1586195833823-bf90376c614d",
  },
  {
    file: "rainbow-sprinkle-jar.jpg",
    by: "James Trenda",
    user: "trendagraphy",
    id: "1657641908545-592c2a8e3b79",
  },
  {
    file: "cat-cookies.jpg",
    by: "Jennifer Pallian",
    page: "close-up-photo-of-baked-cookies-OfdDiqx8Cz8",
    id: "1499636136210-6f4ee915583e",
  },
  {
    file: "cat-cakes.jpg",
    by: "Deva Williamson",
    user: "biglaughkitchen",
    id: "1558301211-0d8c8ddee6ec",
  },
  {
    file: "cat-baking.jpg",
    by: "Monika Grabkowska",
    user: "moniqa",
    id: "1540660290370-8aa90e451e8a",
  },
  {
    file: "catering-valentines.jpg",
    by: "Melissa Walker Horn",
    user: "sugercoatit",
    id: "1644545405525-8a97c0c73846",
  },
  {
    file: "catering-christmas.jpg",
    by: "Isabela Kronemberger",
    user: "kronemberger",
    id: "1639610806386-661d00972b55",
  },
  {
    file: "catering-party.jpg",
    by: "Fotógrafo Samuel Cruz",
    user: "fotografosamuelcruz",
    id: "1764380746818-18c01e96df12",
  },
  {
    file: "recipe-choc-chip.jpg",
    by: "Fernanda Martinez",
    page: "a-table-topped-with-chocolate-chip-cookies-and-a-wooden-spoon-P4EtUOqkKfc",
    id: "1639678111962-88fffeb071cb",
  },
  {
    file: "recipe-red-velvet.jpg",
    by: "luisana zerpa",
    user: "luisanazl",
    id: "1614707269211-474b2510b3ad",
  },
  {
    file: "kit-sugar-cookie.jpg",
    by: "Luna Hu",
    user: "hyue",
    id: "1638434451331-1a2e3d630514",
  },
  {
    file: "kit-funfetti.jpg",
    by: "Annie Spratt",
    user: "anniespratt",
    id: "1464349095431-e9a21285b5f3",
  },
  {
    file: "allergy-demo.jpg",
    by: "David Holifield",
    user: "davidholifield",
    id: "1604413191066-4dd20bedf486",
  },
  {
    file: "baking-flatlay.jpg",
    by: "Lauren Gray",
    user: "laurenagray",
    id: "1588467850695-a898367ce465",
  },
];
function yg() {
  return s.jsxs("main", {
    className: "container",
    style: { paddingTop: 48, paddingBottom: 96 },
    children: [
      s.jsx("h1", {
        className: "section-title",
        style: { margin: "8px 0 12px" },
        children: "Photo credits",
      }),
      s.jsxs("p", {
        className: "lead",
        style: { maxWidth: 640, marginBottom: 32 },
        children: [
          "Product photos on this site are from ",
          s.jsx("a", { href: "https://unsplash.com", children: "Unsplash" }),
          " and used under the",
          " ",
          s.jsx("a", {
            href: "https://unsplash.com/license",
            children: "Unsplash License",
          }),
          ". Thank you to these photographers.",
        ],
      }),
      s.jsx("div", {
        style: {
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(min(100%, 220px), 1fr))",
          gap: 16,
        },
        children: Xd.map((e) =>
          s.jsxs(
            "div",
            {
              className: "card",
              style: {
                display: "flex",
                gap: 12,
                alignItems: "center",
                padding: 10,
              },
              children: [
                s.jsx(J, {
                  src: `images/${e.file}`,
                  style: {
                    width: 56,
                    height: 56,
                    borderRadius: 10,
                    flex: "none",
                  },
                }),
                s.jsxs("span", {
                  style: { fontSize: 14 },
                  children: [
                    s.jsx("a", {
                      href: e.user
                        ? `https://unsplash.com/@${e.user}`
                        : `https://unsplash.com/photos/${e.page}`,
                      children: e.by,
                    }),
                    s.jsx("br", {}),
                    s.jsx("span", {
                      className: "muted",
                      style: { fontSize: 12 },
                      children: e.file.replace(".jpg", "").replace(/-/g, " "),
                    }),
                  ],
                }),
              ],
            },
            e.file,
          ),
        ),
      }),
    ],
  });
}
const xg = 0.0825;
function jg() {
  const {
      cart: e,
      cartCount: t,
      subtotal: n,
      changeQty: r,
      removeFromCart: l,
      products: i,
      allergies: a,
      user: o,
    } = ie(),
    u = n * xg,
    c = (f) => {
      const m = i.find((g) => f.key === g.id || f.key.startsWith(g.id + "-"));
      return m ? m.al.filter((g) => a[g]).map(_r) : [];
    };
  return s.jsxs("div", {
    className: "cart-page",
    children: [
      s.jsxs("section", {
        className: "page-band",
        children: [
          s.jsx(Ze, { count: 12, seed: 4 }),
          s.jsxs("div", {
            className: "container page-band__inner",
            children: [
              s.jsxs("p", {
                className: "breadcrumb",
                children: [s.jsx(L, { to: "/", children: "Home" }), " / Cart"],
              }),
              s.jsx("h1", { children: "Your cart" }),
              s.jsx("p", {
                children: t
                  ? `${t} ${t === 1 ? "treat" : "treats"} ready to go.`
                  : "Nothing in here yet.",
              }),
            ],
          }),
        ],
      }),
      s.jsx("main", {
        className: "container cart-page__main",
        children:
          e.length === 0
            ? s.jsxs("div", {
                className: "cart-empty",
                children: [
                  s.jsx("p", {
                    className: "hand",
                    children: "your cart is feeling a little empty…",
                  }),
                  s.jsxs("div", {
                    className: "cart-empty__ctas",
                    children: [
                      s.jsx(L, {
                        to: "/shop",
                        className: "btn pill pill--primary pill--lg",
                        children: "Shop treats",
                      }),
                      s.jsx(L, {
                        to: "/build",
                        className: "btn pill pill--ghost pill--lg",
                        children: "Build a box",
                      }),
                    ],
                  }),
                ],
              })
            : s.jsxs("div", {
                className: "cart-layout",
                children: [
                  s.jsx("ul", {
                    className: "cart-lines",
                    children: e.map((f) => {
                      const m = c(f);
                      return s.jsxs(
                        "li",
                        {
                          className: "cart-line",
                          children: [
                            f.img
                              ? s.jsx(J, {
                                  src: f.img,
                                  className: "cart-line__photo",
                                })
                              : s.jsx("div", {
                                  className: "cart-line__photo",
                                  style: { background: f.tile },
                                }),
                            s.jsxs("div", {
                              className: "cart-line__main",
                              children: [
                                s.jsxs("div", {
                                  className: "cart-line__top",
                                  children: [
                                    s.jsxs("div", {
                                      children: [
                                        s.jsx("h2", { children: f.name }),
                                        f.sub &&
                                          s.jsx("p", {
                                            className: "muted",
                                            children: f.sub,
                                          }),
                                      ],
                                    }),
                                    s.jsx("strong", {
                                      children: I(f.unitPrice * f.qty),
                                    }),
                                  ],
                                }),
                                m.length > 0 &&
                                  s.jsxs("p", {
                                    className: "cart-line__warn",
                                    role: "alert",
                                    children: [
                                      s.jsx($d, {}),
                                      " Contains ",
                                      m.join(", ").toLowerCase(),
                                      ", which ",
                                      m.length === 1 ? "is" : "are",
                                      " on your allergy list.",
                                    ],
                                  }),
                                s.jsxs("div", {
                                  className: "cart-line__bottom",
                                  children: [
                                    s.jsxs("div", {
                                      className: "stepper",
                                      children: [
                                        s.jsx("button", {
                                          type: "button",
                                          className: "btn",
                                          onClick: () => r(f.key, -1),
                                          "aria-label": `Decrease ${f.name}`,
                                          children: "−",
                                        }),
                                        s.jsx("span", { children: f.qty }),
                                        s.jsx("button", {
                                          type: "button",
                                          className: "btn",
                                          onClick: () => r(f.key, 1),
                                          "aria-label": `Increase ${f.name}`,
                                          children: "+",
                                        }),
                                      ],
                                    }),
                                    s.jsxs("span", {
                                      className: "muted",
                                      children: [I(f.unitPrice), " each"],
                                    }),
                                    s.jsx("button", {
                                      type: "button",
                                      className: "btn cart-line__remove",
                                      onClick: () => l(f.key),
                                      children: "Remove",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        },
                        f.key,
                      );
                    }),
                  }),
                  s.jsxs("aside", {
                    className: "cart-summary",
                    "aria-labelledby": "cart-sum",
                    children: [
                      s.jsx("h2", {
                        id: "cart-sum",
                        children: "Order summary",
                      }),
                      s.jsxs("div", {
                        className: "cart-summary__row",
                        children: [
                          s.jsx("span", { children: "Subtotal" }),
                          s.jsx("span", { children: I(n) }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "cart-summary__row",
                        children: [
                          s.jsx("span", { children: "Estimated tax" }),
                          s.jsx("span", { children: I(u) }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "cart-summary__row muted",
                        children: [
                          s.jsx("span", { children: "Delivery" }),
                          s.jsx("span", { children: "Chosen at checkout" }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "cart-summary__total",
                        children: [
                          s.jsx("span", { children: "Estimated total" }),
                          s.jsx("span", { children: I(n + u) }),
                        ],
                      }),
                      s.jsx(L, {
                        to: "/checkout",
                        className:
                          "btn pill pill--primary pill--lg cart-summary__cta",
                        children: "Checkout",
                      }),
                      !o &&
                        s.jsxs("p", {
                          className: "cart-summary__note",
                          children: [
                            s.jsx(L, {
                              to: "/login?next=/checkout",
                              children: "Sign in",
                            }),
                            " for faster checkout, or check out as a guest.",
                          ],
                        }),
                      s.jsx(L, {
                        to: "/shop",
                        className: "cart-summary__back",
                        children: "← Keep shopping",
                      }),
                    ],
                  }),
                ],
              }),
      }),
    ],
  });
}
function kg() {
  const [e] = es(),
    t = e.get("next") || "/account",
    [n, r] = v.useState(e.get("tab") === "register" ? "register" : "signin"),
    { signIn: l, replaceAllergies: i, allergies: a } = ie(),
    o = Ot(),
    [u, c] = v.useState({ name: "", email: "", password: "" }),
    [f, m] = v.useState(a),
    [g, x] = v.useState(""),
    j = (p) => (d) => c((h) => ({ ...h, [p]: d.target.value })),
    k = (p) => {
      if ((p.preventDefault(), !/^\S+@\S+\.\S+$/.test(u.email)))
        return x("Please enter a valid email address.");
      if (n === "register" && !u.name.trim())
        return x("Please tell us your name.");
      if (u.password.length < 6)
        return x("Passwords need at least 6 characters.");
      const d = n === "register" ? u.name.trim() : u.email.split("@")[0];
      (l({ name: d, email: u.email, role: "customer" }),
        n === "register" && i(f),
        o(t));
    },
    w = () => {
      (l({ name: "OSE Admin", email: "admin@ose-bakery.test", role: "admin" }),
        o("/admin"));
    };
  return s.jsxs("div", {
    className: "auth",
    children: [
      s.jsxs("div", {
        className: "auth__art",
        children: [
          s.jsx(J, {
            src: "images/hero.jpg",
            alt: "",
            className: "auth__photo",
            eager: !0,
          }),
          s.jsxs("p", {
            className: "auth__quote hand",
            children: [
              "good things come",
              s.jsx("br", {}),
              "to those who bake",
            ],
          }),
        ],
      }),
      s.jsxs("main", {
        className: "auth__panel",
        children: [
          s.jsx(Ze, { count: 10, seed: 6, edges: !0 }),
          s.jsxs("div", {
            className: "auth__inner",
            children: [
              s.jsx("h1", {
                children:
                  n === "signin" ? "Welcome back" : "Create your account",
              }),
              s.jsx("p", {
                className: "lead",
                children:
                  n === "signin"
                    ? "Sign in to check out faster and see your past orders."
                    : "Save your details and allergy list so every page filters for you.",
              }),
              s.jsxs("div", {
                role: "tablist",
                "aria-label": "Account",
                className: "auth__tabs",
                children: [
                  s.jsx("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": n === "signin",
                    className: "btn" + (n === "signin" ? " is-on" : ""),
                    onClick: () => {
                      (r("signin"), x(""));
                    },
                    children: "Sign in",
                  }),
                  s.jsx("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": n === "register",
                    className: "btn" + (n === "register" ? " is-on" : ""),
                    onClick: () => {
                      (r("register"), x(""));
                    },
                    children: "Register",
                  }),
                ],
              }),
              s.jsxs("form", {
                className: "auth__form",
                onSubmit: k,
                noValidate: !0,
                children: [
                  n === "register" &&
                    s.jsxs("label", {
                      className: "field",
                      children: [
                        "Full name",
                        s.jsx("input", {
                          type: "text",
                          autoComplete: "name",
                          value: u.name,
                          onChange: j("name"),
                        }),
                      ],
                    }),
                  s.jsxs("label", {
                    className: "field",
                    children: [
                      "Email",
                      s.jsx("input", {
                        type: "email",
                        autoComplete: "email",
                        value: u.email,
                        onChange: j("email"),
                        placeholder: "you@example.com",
                      }),
                    ],
                  }),
                  s.jsxs("label", {
                    className: "field",
                    children: [
                      "Password",
                      s.jsx("input", {
                        type: "password",
                        autoComplete:
                          n === "signin" ? "current-password" : "new-password",
                        value: u.password,
                        onChange: j("password"),
                      }),
                    ],
                  }),
                  n === "register" &&
                    s.jsxs("fieldset", {
                      className: "auth__allergies",
                      children: [
                        s.jsxs("legend", {
                          children: [
                            "Any allergies? ",
                            s.jsx("span", {
                              className: "muted",
                              children: "(optional)",
                            }),
                          ],
                        }),
                        s.jsx("div", {
                          className: "auth__allergy-grid",
                          children: Dn.map((p) =>
                            s.jsxs(
                              "label",
                              {
                                className: "check",
                                children: [
                                  s.jsx("input", {
                                    type: "checkbox",
                                    checked: !!f[p.key],
                                    onChange: () =>
                                      m((d) => ({ ...d, [p.key]: !d[p.key] })),
                                  }),
                                  s.jsx("span", { children: p.label }),
                                ],
                              },
                              p.key,
                            ),
                          ),
                        }),
                      ],
                    }),
                  g &&
                    s.jsx("p", {
                      className: "auth__error",
                      role: "alert",
                      children: g,
                    }),
                  s.jsx("button", {
                    type: "submit",
                    className: "btn pill pill--primary pill--lg",
                    children: n === "signin" ? "Sign in" : "Create account",
                  }),
                  n === "signin" &&
                    s.jsx("a", {
                      href: "#forgot",
                      className: "auth__forgot",
                      onClick: (p) => p.preventDefault(),
                      children: "Forgot password?",
                    }),
                ],
              }),
              s.jsx("div", {
                className: "auth__divider",
                children: s.jsx("span", { children: "or" }),
              }),
              s.jsx(L, {
                to: "/checkout",
                className: "btn pill pill--ghost pill--md auth__alt",
                children: "Continue as guest",
              }),
              s.jsxs("div", {
                className: "auth__demo",
                children: [
                  s.jsx("p", {
                    className: "muted",
                    children:
                      "Prototype: there are no real accounts, so any email and a 6+ character password will sign you in.",
                  }),
                  s.jsx("button", {
                    type: "button",
                    className: "btn auth__demo-btn",
                    onClick: w,
                    children: "Sign in as demo admin →",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const _g = (e) =>
  new Date(e).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
function Ng() {
  const {
      user: e,
      signOut: t,
      orders: n,
      allergies: r,
      toggleAllergy: l,
      isAdmin: i,
    } = ie(),
    a = Ot();
  if (!e) return s.jsx(dm, { to: "/login?next=/account", replace: !0 });
  const o = n.filter((u) => !u.sample && u.email === e.email);
  return s.jsxs("div", {
    children: [
      s.jsxs("section", {
        className: "page-band",
        children: [
          s.jsx(Ze, { count: 12, seed: 8 }),
          s.jsxs("div", {
            className: "container page-band__inner account-band",
            children: [
              s.jsxs("div", {
                children: [
                  s.jsxs("p", {
                    className: "breadcrumb",
                    children: [
                      s.jsx(L, { to: "/", children: "Home" }),
                      " / Account",
                    ],
                  }),
                  s.jsxs("h1", { children: ["Hi, ", e.name, "!"] }),
                  s.jsx("p", { children: e.email }),
                ],
              }),
              s.jsxs("div", {
                className: "account-band__actions",
                children: [
                  i &&
                    s.jsx(L, {
                      to: "/admin",
                      className: "btn pill pill--dark pill--md",
                      children: "Admin dashboard",
                    }),
                  s.jsx("button", {
                    type: "button",
                    className: "btn pill pill--ghost pill--md",
                    onClick: () => {
                      (t(), a("/"));
                    },
                    children: "Sign out",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      s.jsxs("main", {
        className: "container account",
        children: [
          s.jsxs("section", {
            className: "account__orders",
            "aria-labelledby": "oh",
            children: [
              s.jsx("h2", {
                id: "oh",
                className: "section-title",
                children: "Order history",
              }),
              o.length === 0
                ? s.jsxs("div", {
                    className: "account__empty",
                    children: [
                      s.jsx("p", {
                        className: "hand",
                        children: "no orders yet. let's fix that!",
                      }),
                      s.jsx(L, {
                        to: "/shop",
                        className: "btn pill pill--primary pill--md",
                        children: "Start shopping",
                      }),
                    ],
                  })
                : s.jsx("ul", {
                    className: "order-list",
                    children: o.map((u) =>
                      s.jsxs(
                        "li",
                        {
                          className: "order-card",
                          children: [
                            s.jsxs("div", {
                              className: "order-card__head",
                              children: [
                                s.jsxs("div", {
                                  children: [
                                    s.jsx("strong", { children: u.id }),
                                    s.jsxs("span", {
                                      className: "muted",
                                      children: [
                                        " · ",
                                        _g(u.date),
                                        " · Delivery",
                                      ],
                                    }),
                                  ],
                                }),
                                s.jsx("span", {
                                  className:
                                    "status status--" +
                                    u.status.toLowerCase().replace(/\s+/g, "-"),
                                  children: u.status,
                                }),
                              ],
                            }),
                            s.jsx("ul", {
                              className: "order-card__items",
                              children: u.items.map((c, f) =>
                                s.jsxs(
                                  "li",
                                  {
                                    children: [
                                      s.jsxs("span", {
                                        children: [c.qty, " × ", c.name],
                                      }),
                                      s.jsx("span", {
                                        children: I(c.unitPrice * c.qty),
                                      }),
                                    ],
                                  },
                                  f,
                                ),
                              ),
                            }),
                            s.jsxs("div", {
                              className: "order-card__total",
                              children: [
                                s.jsx("span", { children: "Total" }),
                                s.jsx("strong", { children: I(u.total) }),
                              ],
                            }),
                          ],
                        },
                        u.id,
                      ),
                    ),
                  }),
            ],
          }),
          s.jsxs("aside", {
            className: "account__side",
            children: [
              s.jsx("h2", { children: "My allergies" }),
              s.jsx("p", {
                className: "muted",
                children:
                  "The shop hides anything with these, and product pages warn you.",
              }),
              s.jsx("div", {
                className: "account__allergies",
                children: Dn.map((u) =>
                  s.jsxs(
                    "label",
                    {
                      className: "check",
                      children: [
                        s.jsx("input", {
                          type: "checkbox",
                          checked: !!r[u.key],
                          onChange: () => l(u.key),
                        }),
                        s.jsx("span", { children: u.label }),
                      ],
                    },
                    u.key,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Fi({
  label: e,
  question: t = "Are you sure?",
  yes: n = "Yes",
  onConfirm: r,
  className: l = "",
}) {
  const [i, a] = v.useState(!1);
  return i
    ? s.jsxs("span", {
        className: "confirm",
        role: "group",
        "aria-label": t,
        children: [
          s.jsx("span", { className: "confirm__q", children: t }),
          s.jsx("button", {
            type: "button",
            className: "confirm__yes",
            onClick: () => {
              (a(!1), r());
            },
            autoFocus: !0,
            children: n,
          }),
          s.jsx("button", {
            type: "button",
            className: "confirm__no",
            onClick: () => a(!1),
            children: "Cancel",
          }),
        ],
      })
    : s.jsx("button", {
        type: "button",
        className: l,
        onClick: () => a(!0),
        children: e,
      });
}
const au = [
    { key: "overview", label: "Overview" },
    { key: "products", label: "Products" },
    { key: "orders", label: "Orders" },
  ],
  wg = (e) =>
    new Date(e).toLocaleDateString(void 0, { month: "short", day: "numeric" }),
  Sg = (e) => {
    var t;
    return ((t = ts.find((n) => n.key === e)) == null ? void 0 : t.label) ?? e;
  };
function Qd({ children: e }) {
  const { isAdmin: t, signIn: n } = ie();
  return t
    ? e
    : s.jsxs("main", {
        className: "container admin-gate",
        children: [
          s.jsx("h1", { className: "section-title", children: "Staff only" }),
          s.jsx("p", {
            className: "lead",
            children:
              "The admin dashboard is for OSE staff. This is a prototype, so you can try it as a demo admin.",
          }),
          s.jsxs("div", {
            className: "admin-gate__ctas",
            children: [
              s.jsx("button", {
                type: "button",
                className: "btn pill pill--primary pill--lg",
                onClick: () =>
                  n({
                    name: "OSE Admin",
                    email: "admin@ose-bakery.test",
                    role: "admin",
                  }),
                children: "Sign in as demo admin",
              }),
              s.jsx(L, {
                to: "/",
                className: "btn pill pill--ghost pill--lg",
                children: "Back to the store",
              }),
            ],
          }),
        ],
      });
}
function Cg() {
  return s.jsx(Qd, { children: s.jsx(Eg, {}) });
}
function Eg() {
  const [e, t] = es(),
    n = au.some((f) => f.key === e.get("tab")) ? e.get("tab") : "overview",
    r = e.get("saved"),
    { products: l, orders: i, getProduct: a } = ie(),
    o = i.filter((f) => f.status !== "Cancelled"),
    u = o.reduce((f, m) => f + m.total, 0),
    c = i.filter((f) => !["Delivered", "Cancelled"].includes(f.status)).length;
  return s.jsxs("div", {
    className: "admin",
    children: [
      s.jsxs("section", {
        className: "page-band",
        children: [
          s.jsx(Ze, { count: 10, seed: 11, edges: !0 }),
          s.jsxs("div", {
            className: "container page-band__inner admin__band",
            children: [
              s.jsxs("div", {
                children: [
                  s.jsxs("p", {
                    className: "breadcrumb",
                    children: [
                      s.jsx(L, { to: "/", children: "Store" }),
                      " / Admin",
                    ],
                  }),
                  s.jsx("h1", { children: "Dashboard" }),
                  s.jsx("p", {
                    children: "Manage the menu and keep an eye on orders.",
                  }),
                ],
              }),
              s.jsxs(L, {
                to: "/admin/products/new",
                className: "btn pill pill--primary pill--md",
                children: [s.jsx(Tn, { size: 18 }), " Add product"],
              }),
            ],
          }),
        ],
      }),
      s.jsxs("main", {
        className: "container admin__main",
        children: [
          r &&
            a(r) &&
            s.jsxs("p", {
              className: "admin__toast pop",
              role: "status",
              children: [
                s.jsx(zl, { size: 18 }),
                " Saved “",
                a(r).name,
                "”.",
                " ",
                s.jsx(L, { to: `/product/${r}`, children: "View in store →" }),
              ],
            }),
          s.jsx("div", {
            role: "tablist",
            "aria-label": "Dashboard sections",
            className: "admin__tabs",
            children: au.map((f) =>
              s.jsx(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": n === f.key,
                  className: "btn" + (n === f.key ? " is-on" : ""),
                  onClick: () => t({ tab: f.key }),
                  children: f.label,
                },
                f.key,
              ),
            ),
          }),
          n === "overview" &&
            s.jsxs(s.Fragment, {
              children: [
                s.jsxs("div", {
                  className: "stats",
                  children: [
                    s.jsx(Kr, {
                      label: "Revenue",
                      value: I(u),
                      note: "all non-cancelled orders",
                      color: "#F7B9CD",
                    }),
                    s.jsx(Kr, {
                      label: "Orders",
                      value: i.length,
                      note: `${c} still open`,
                      color: "#F3D29B",
                    }),
                    s.jsx(Kr, {
                      label: "Average order",
                      value: I(o.length ? u / o.length : 0),
                      note: "per order",
                      color: "#CDEBDC",
                    }),
                    s.jsx(Kr, {
                      label: "Products",
                      value: l.length,
                      note: `${l.filter((f) => f.available === !1).length} hidden`,
                      color: "#FBE3EB",
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "admin__grid",
                  children: [
                    s.jsxs("section", {
                      className: "admin-card",
                      children: [
                        s.jsxs("div", {
                          className: "admin-card__head",
                          children: [
                            s.jsx("h2", { children: "Recent orders" }),
                            s.jsx("button", {
                              type: "button",
                              className: "admin-link",
                              onClick: () => t({ tab: "orders" }),
                              children: "See all",
                            }),
                          ],
                        }),
                        s.jsx(ou, { orders: i.slice(0, 5), compact: !0 }),
                      ],
                    }),
                    s.jsxs("section", {
                      className: "admin-card",
                      children: [
                        s.jsxs("div", {
                          className: "admin-card__head",
                          children: [
                            s.jsx("h2", { children: "Best sellers" }),
                            s.jsx("button", {
                              type: "button",
                              className: "admin-link",
                              onClick: () => t({ tab: "products" }),
                              children: "Manage",
                            }),
                          ],
                        }),
                        s.jsx("ul", {
                          className: "mini-products",
                          children: l
                            .filter((f) => f.best)
                            .slice(0, 5)
                            .map((f) =>
                              s.jsxs(
                                "li",
                                {
                                  children: [
                                    s.jsx(J, {
                                      src: f.img,
                                      className: "mini-products__photo",
                                    }),
                                    s.jsx("span", {
                                      className: "mini-products__name",
                                      children: f.name,
                                    }),
                                    s.jsx("span", {
                                      className: "muted",
                                      children: I(f.price),
                                    }),
                                    s.jsx(L, {
                                      to: `/admin/products/${f.id}`,
                                      className: "admin-link",
                                      children: "Edit",
                                    }),
                                  ],
                                },
                                f.id,
                              ),
                            ),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          n === "products" && s.jsx(Pg, {}),
          n === "orders" &&
            s.jsxs("section", {
              className: "admin-card",
              children: [
                s.jsxs("div", {
                  className: "admin-card__head",
                  children: [
                    s.jsx("h2", { children: "All orders" }),
                    s.jsxs("span", {
                      className: "muted",
                      children: [i.length, " total"],
                    }),
                  ],
                }),
                s.jsx(ou, { orders: i }),
              ],
            }),
        ],
      }),
    ],
  });
}
function Kr({ label: e, value: t, note: n, color: r }) {
  return s.jsxs("div", {
    className: "stat",
    style: { background: r },
    children: [
      s.jsx("span", { className: "stat__label", children: e }),
      s.jsx("strong", { className: "stat__value", children: t }),
      s.jsx("span", { className: "stat__note", children: n }),
    ],
  });
}
function ou({ orders: e, compact: t = !1 }) {
  const { setOrderStatus: n } = ie();
  return s.jsx("div", {
    className: "table-wrap",
    children: s.jsxs("table", {
      className: "admin-table",
      children: [
        s.jsx("thead", {
          children: s.jsxs("tr", {
            children: [
              s.jsx("th", { children: "Order" }),
              s.jsx("th", { children: "Customer" }),
              !t && s.jsx("th", { children: "Items" }),
              s.jsx("th", { children: "Date" }),
              s.jsx("th", { className: "num", children: "Total" }),
              s.jsx("th", { children: "Status" }),
            ],
          }),
        }),
        s.jsx("tbody", {
          children: e.map((r) =>
            s.jsxs(
              "tr",
              {
                children: [
                  s.jsxs("td", {
                    children: [
                      s.jsx("strong", { children: r.id }),
                      r.sample &&
                        s.jsx("span", {
                          className: "sample-tag",
                          children: "Sample",
                        }),
                    ],
                  }),
                  s.jsx("td", { children: r.customer }),
                  !t &&
                    s.jsx("td", {
                      className: "muted",
                      children: r.items
                        .map((l) => `${l.qty}× ${l.name}`)
                        .join(", "),
                    }),
                  s.jsx("td", { className: "muted", children: wg(r.date) }),
                  s.jsx("td", { className: "num", children: I(r.total) }),
                  s.jsxs("td", {
                    children: [
                      s.jsxs("label", {
                        className: "sr-only",
                        htmlFor: `st-${r.id}`,
                        children: ["Status for ", r.id],
                      }),
                      s.jsx("select", {
                        id: `st-${r.id}`,
                        className: "status-select",
                        value: r.status,
                        onChange: (l) => n(r.id, l.target.value),
                        children: Tm.map((l) =>
                          s.jsx("option", { children: l }, l),
                        ),
                      }),
                    ],
                  }),
                ],
              },
              r.id,
            ),
          ),
        }),
      ],
    }),
  });
}
function Pg() {
  const { products: e, deleteProduct: t, resetProducts: n } = ie(),
    r = Ot(),
    [l, i] = v.useState(""),
    a = e.filter((o) => o.name.toLowerCase().includes(l.toLowerCase()));
  return s.jsxs("section", {
    className: "admin-card",
    children: [
      s.jsxs("div", {
        className: "admin-card__head",
        children: [
          s.jsx("h2", { children: "Products" }),
          s.jsxs("div", {
            className: "admin-card__tools",
            children: [
              s.jsx("label", {
                className: "sr-only",
                htmlFor: "psearch",
                children: "Search products",
              }),
              s.jsx("input", {
                id: "psearch",
                className: "admin-search",
                type: "search",
                placeholder: "Search products",
                value: l,
                onChange: (o) => i(o.target.value),
              }),
              s.jsxs(L, {
                to: "/admin/products/new",
                className: "btn pill pill--primary pill--sm",
                children: [s.jsx(Tn, { size: 16 }), " Add"],
              }),
            ],
          }),
        ],
      }),
      s.jsx("div", {
        className: "table-wrap",
        children: s.jsxs("table", {
          className: "admin-table",
          children: [
            s.jsx("thead", {
              children: s.jsxs("tr", {
                children: [
                  s.jsx("th", { children: "Product" }),
                  s.jsx("th", { children: "Type" }),
                  s.jsx("th", { className: "num", children: "Price" }),
                  s.jsx("th", { children: "Allergens" }),
                  s.jsx("th", { children: "Status" }),
                  s.jsx("th", {
                    children: s.jsx("span", {
                      className: "sr-only",
                      children: "Actions",
                    }),
                  }),
                ],
              }),
            }),
            s.jsx("tbody", {
              children: a.map((o) =>
                s.jsxs(
                  "tr",
                  {
                    children: [
                      s.jsx("td", {
                        children: s.jsxs("div", {
                          className: "product-cell",
                          children: [
                            s.jsx(J, {
                              src: o.img,
                              className: "product-cell__photo",
                            }),
                            s.jsxs("div", {
                              children: [
                                s.jsx("strong", { children: o.name }),
                                s.jsx("div", {
                                  className: "muted",
                                  children: o.qty,
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      s.jsx("td", { children: Sg(o.type) }),
                      s.jsx("td", { className: "num", children: I(o.price) }),
                      s.jsx("td", {
                        className: "muted",
                        children: o.al.length
                          ? o.al.map(_r).join(", ")
                          : "None",
                      }),
                      s.jsx("td", {
                        children: s.jsx("span", {
                          className:
                            "status " +
                            (o.available === !1
                              ? "status--cancelled"
                              : "status--delivered"),
                          children: o.available === !1 ? "Hidden" : "Live",
                        }),
                      }),
                      s.jsxs("td", {
                        className: "row-actions",
                        children: [
                          s.jsx("button", {
                            type: "button",
                            className: "admin-link",
                            onClick: () => r(`/admin/products/${o.id}`),
                            children: "Edit",
                          }),
                          s.jsx(Fi, {
                            label: "Delete",
                            question: "Delete?",
                            yes: "Delete",
                            className: "admin-link admin-link--danger",
                            onConfirm: () => t(o.id),
                          }),
                        ],
                      }),
                    ],
                  },
                  o.id,
                ),
              ),
            }),
          ],
        }),
      }),
      s.jsxs("p", {
        className: "admin-foot muted",
        children: [
          "Changes are saved in this browser only (prototype).",
          " ",
          s.jsx(Fi, {
            label: "Reset menu",
            question: "Put the menu back to the original products?",
            yes: "Reset",
            className: "admin-link",
            onConfirm: n,
          }),
        ],
      }),
    ],
  });
}
const bg = {
    cookies: "cookie",
    cupcakes: "cupcake",
    cakes: "cake",
    kits: "kit",
    supplies: "supply",
  },
  Kd = Xd.map((e) => "images/" + e.file),
  uu = {
    name: "",
    type: "cookies",
    flavor: "chocolate",
    price: "",
    qty: "Box of 6",
    desc: "",
    al: [],
    img: Kd[1],
    best: !1,
    available: !0,
    tile: "#FDE4EC",
  };
function cu() {
  return s.jsx(Qd, { children: s.jsx(Tg, {}) });
}
function Tg() {
  var E;
  const { id: e } = Fd(),
    { getProduct: t, saveProduct: n, deleteProduct: r } = ie(),
    l = e ? t(e) : null,
    i = Ot(),
    [a, o] = v.useState(() =>
      l
        ? {
            ...uu,
            ...l,
            price: String(l.kind === "cake" ? (l.price8 ?? l.price) : l.price),
            desc: l.desc ?? "",
          }
        : uu,
    ),
    [u, c] = v.useState({}),
    [f, m] = v.useState(""),
    g = (E = a.img) == null ? void 0 : E.startsWith("data:"),
    x = (N) => (C) =>
      o((R) => ({
        ...R,
        [N]: C.target.type === "checkbox" ? C.target.checked : C.target.value,
      })),
    j = (N) =>
      o((C) => ({
        ...C,
        al: C.al.includes(N) ? C.al.filter((R) => R !== N) : [...C.al, N],
      }));
  if (e && !l)
    return s.jsxs("main", {
      className: "container admin-gate",
      children: [
        s.jsx("h1", {
          className: "section-title",
          children: "Product not found",
        }),
        s.jsx(L, {
          to: "/admin?tab=products",
          className: "btn pill pill--primary pill--lg",
          children: "Back to products",
        }),
      ],
    });
  const k = a.type === "cakes",
    w = parseFloat(a.price),
    p = () => {
      const N = bg[a.type],
        C = {
          ...a,
          kind: N,
          name: a.name.trim(),
          desc: a.desc.trim() || void 0,
          tile: ba(a.tile),
        };
      if (N === "cake") {
        const R = (l == null ? void 0 : l.defaultSize) ?? 1;
        return {
          ...C,
          price8: w,
          defaultSize: R,
          price: Math.round(w * gt[R].mult),
        };
      }
      return { ...C, price: w };
    },
    d = (N) => {
      N.preventDefault();
      const C = {};
      if (
        (a.name.trim() || (C.name = "Give the product a name."),
        w > 0 || (C.price = "Enter a price above $0."),
        a.qty.trim() || (C.qty = 'Add a size or quantity, like "Box of 6".'),
        c(C),
        Object.keys(C).length)
      ) {
        requestAnimationFrame(() => {
          const F = document.querySelector('.editor [aria-invalid="true"]');
          (F == null ||
            F.scrollIntoView({ behavior: "smooth", block: "center" }),
            F == null || F.focus({ preventScroll: !0 }));
        });
        return;
      }
      const R = n(p());
      i(`/admin?tab=products&saved=${R.id}`);
    },
    h = (N) => {
      var F;
      const C = (F = N.target.files) == null ? void 0 : F[0];
      if (((N.target.value = ""), !C)) return;
      if (!C.type.startsWith("image/")) {
        m("That file isn’t an image. Try a JPG or PNG.");
        return;
      }
      const R = new FileReader();
      ((R.onload = () => {
        const W = new Image();
        ((W.onload = () => {
          const Ee = Math.min(1, 800 / Math.max(W.width, W.height)),
            z = document.createElement("canvas");
          ((z.width = Math.round(W.width * Ee)),
            (z.height = Math.round(W.height * Ee)),
            z.getContext("2d").drawImage(W, 0, 0, z.width, z.height),
            o((T) => ({ ...T, img: z.toDataURL("image/jpeg", 0.82) })),
            m(""));
        }),
          (W.onerror = () =>
            m("We couldn’t read that image. Try another file.")),
          (W.src = R.result));
      }),
        R.readAsDataURL(C));
    },
    y = () => {
      (r(l.id), i("/admin?tab=products"));
    },
    _ = {
      ...p(),
      id: (l == null ? void 0 : l.id) ?? "preview",
      name: a.name || "New product",
      price: w > 0 ? p().price : 0,
    };
  return s.jsxs("div", {
    className: "admin",
    children: [
      s.jsx("section", {
        className: "page-band",
        children: s.jsxs("div", {
          className: "container page-band__inner",
          children: [
            s.jsxs("p", {
              className: "breadcrumb",
              children: [
                s.jsx(L, { to: "/admin", children: "Admin" }),
                " / ",
                s.jsx(L, { to: "/admin?tab=products", children: "Products" }),
                " / ",
                l ? "Edit" : "New",
              ],
            }),
            s.jsx("h1", { children: l ? `Edit ${l.name}` : "Add a product" }),
          ],
        }),
      }),
      s.jsxs("main", {
        className: "container editor",
        children: [
          s.jsxs("form", {
            className: "editor__form",
            onSubmit: d,
            noValidate: !0,
            children: [
              s.jsxs("section", {
                className: "admin-card editor__section",
                children: [
                  s.jsx("h2", { children: "Details" }),
                  s.jsxs("label", {
                    className: "field",
                    children: [
                      "Name",
                      s.jsx("input", {
                        type: "text",
                        value: a.name,
                        onChange: x("name"),
                        "aria-invalid": !!u.name,
                      }),
                      u.name &&
                        s.jsx("span", {
                          className: "field__error",
                          children: u.name,
                        }),
                    ],
                  }),
                  s.jsxs("div", {
                    className: "editor__row",
                    children: [
                      s.jsxs("label", {
                        className: "field",
                        children: [
                          "Type",
                          s.jsx("select", {
                            value: a.type,
                            onChange: x("type"),
                            children: ts.map((N) =>
                              s.jsx(
                                "option",
                                { value: N.key, children: N.label },
                                N.key,
                              ),
                            ),
                          }),
                        ],
                      }),
                      s.jsxs("label", {
                        className: "field",
                        children: [
                          "Flavor",
                          s.jsxs("select", {
                            value: a.flavor,
                            onChange: x("flavor"),
                            children: [
                              s.jsx("option", { value: "", children: "None" }),
                              Od.map((N) =>
                                s.jsx(
                                  "option",
                                  { value: N.key, children: N.label },
                                  N.key,
                                ),
                              ),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className: "editor__row",
                    children: [
                      s.jsxs("label", {
                        className: "field",
                        children: [
                          k ? 'Price for an 8" cake' : "Price",
                          s.jsxs("span", {
                            className: "money-input",
                            children: [
                              s.jsx("span", { children: "$" }),
                              s.jsx("input", {
                                type: "number",
                                min: "0",
                                step: "0.01",
                                inputMode: "decimal",
                                value: a.price,
                                onChange: x("price"),
                                "aria-invalid": !!u.price,
                              }),
                            ],
                          }),
                          u.price &&
                            s.jsx("span", {
                              className: "field__error",
                              children: u.price,
                            }),
                          k &&
                            s.jsx("span", {
                              className: "field__hint",
                              children:
                                'Other sizes (6"–14") are priced from this.',
                            }),
                        ],
                      }),
                      s.jsxs("label", {
                        className: "field",
                        children: [
                          "Size or quantity",
                          s.jsx("input", {
                            type: "text",
                            value: a.qty,
                            onChange: x("qty"),
                            placeholder: "Box of 6",
                            "aria-invalid": !!u.qty,
                          }),
                          u.qty &&
                            s.jsx("span", {
                              className: "field__error",
                              children: u.qty,
                            }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("label", {
                    className: "field",
                    children: [
                      "Description ",
                      s.jsx("span", {
                        className: "muted",
                        children: "(optional)",
                      }),
                      s.jsx("textarea", {
                        rows: 3,
                        value: a.desc,
                        onChange: x("desc"),
                        placeholder: "What makes it special?",
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs("section", {
                className: "admin-card editor__section",
                children: [
                  s.jsx("h2", { children: "Allergens" }),
                  s.jsx("p", {
                    className: "muted",
                    children:
                      "Shoppers who list these allergies won't see this product, and get a warning on its page.",
                  }),
                  s.jsx("div", {
                    className: "editor__checks",
                    children: Dn.map((N) =>
                      s.jsxs(
                        "label",
                        {
                          className: "check",
                          children: [
                            s.jsx("input", {
                              type: "checkbox",
                              checked: a.al.includes(N.key),
                              onChange: () => j(N.key),
                            }),
                            s.jsxs("span", {
                              children: ["Contains ", N.label.toLowerCase()],
                            }),
                          ],
                        },
                        N.key,
                      ),
                    ),
                  }),
                ],
              }),
              s.jsxs("section", {
                className: "admin-card editor__section",
                children: [
                  s.jsx("h2", { children: "Photo" }),
                  s.jsxs("div", {
                    className: "photo-upload",
                    children: [
                      g &&
                        s.jsx(J, {
                          src: a.img,
                          className: "photo-upload__preview",
                        }),
                      s.jsxs("div", {
                        className: "photo-upload__text",
                        children: [
                          s.jsx("strong", {
                            children: g
                              ? "Your photo is on the product"
                              : "Upload your own photo",
                          }),
                          s.jsx("span", {
                            className: "muted",
                            children:
                              "JPG or PNG. We shrink it to fit the shop.",
                          }),
                          f &&
                            s.jsx("span", {
                              className: "field__error",
                              role: "alert",
                              children: f,
                            }),
                        ],
                      }),
                      s.jsxs("label", {
                        className:
                          "btn pill pill--ghost pill--sm photo-upload__btn",
                        children: [
                          g ? "Change photo" : "Choose file",
                          s.jsx("input", {
                            type: "file",
                            accept: "image/*",
                            onChange: h,
                            className: "sr-only",
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsx("p", {
                    className: "muted photo-picker__label",
                    children: "Or pick one of ours:",
                  }),
                  s.jsx("div", {
                    className: "photo-picker",
                    role: "radiogroup",
                    "aria-label": "Product photo",
                    children: Kd.map((N) =>
                      s.jsx(
                        "button",
                        {
                          type: "button",
                          role: "radio",
                          "aria-checked": a.img === N,
                          "aria-label": N.replace("images/", "")
                            .replace(".jpg", "")
                            .replace(/-/g, " "),
                          className:
                            "btn photo-picker__item" +
                            (a.img === N ? " is-on" : ""),
                          style: { backgroundImage: `url(${N})` },
                          onClick: () => o((C) => ({ ...C, img: N })),
                        },
                        N,
                      ),
                    ),
                  }),
                ],
              }),
              s.jsxs("section", {
                className: "admin-card editor__section",
                children: [
                  s.jsx("h2", { children: "Visibility" }),
                  s.jsxs("label", {
                    className: "check",
                    children: [
                      s.jsx("input", {
                        type: "checkbox",
                        checked: a.available,
                        onChange: x("available"),
                      }),
                      s.jsx("span", { children: "Show in the store" }),
                    ],
                  }),
                  s.jsxs("label", {
                    className: "check",
                    children: [
                      s.jsx("input", {
                        type: "checkbox",
                        checked: a.best,
                        onChange: x("best"),
                      }),
                      s.jsx("span", { children: "Mark as a best seller" }),
                    ],
                  }),
                ],
              }),
              Object.keys(u).length > 0 &&
                s.jsxs("p", {
                  className: "editor__errors",
                  role: "alert",
                  children: [
                    "Almost there! Fix ",
                    Object.keys(u).length === 1 ? "this" : "these",
                    " first: ",
                    Object.values(u).join(" "),
                  ],
                }),
              s.jsxs("div", {
                className: "editor__actions",
                children: [
                  s.jsx("button", {
                    type: "submit",
                    className: "btn pill pill--primary pill--lg",
                    children: l ? "Save changes" : "Add product",
                  }),
                  s.jsx(L, {
                    to: "/admin?tab=products",
                    className: "btn pill pill--ghost pill--lg",
                    children: "Cancel",
                  }),
                  l &&
                    s.jsx("span", {
                      className: "editor__delete",
                      children: s.jsx(Fi, {
                        label: "Delete product",
                        question: `Delete ${l.name}?`,
                        yes: "Delete",
                        className: "admin-link admin-link--danger",
                        onConfirm: y,
                      }),
                    }),
                ],
              }),
            ],
          }),
          s.jsxs("aside", {
            className: "editor__preview",
            children: [
              s.jsx("p", { className: "hand", children: "sneak peek!" }),
              s.jsx("div", {
                inert: "",
                "aria-hidden": "true",
                children: s.jsx(Fa, { product: _, onAdd: () => {} }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const Fg = {
  "/": "Home",
  "/shop": "Shop",
  "/build": "Build a Box",
  "/checkout": "Checkout",
  "/credits": "Photo credits",
  "/cart": "Cart",
  "/login": "Sign in",
  "/account": "Account",
  "/admin": "Admin",
  "/admin/products/new": "Add product",
};
function Lg() {
  const { pathname: e, hash: t } = ft();
  return (
    v.useEffect(() => {
      const n =
        Fg[e] ?? (e.startsWith("/admin/products/") ? "Edit product" : "Bakery");
      if (((document.title = `OSE — ${n}`), t)) {
        const r = document.getElementById(t.slice(1));
        if (r) {
          r.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      window.scrollTo(0, 0);
    }, [e, t]),
    null
  );
}
function Rg() {
  const { pathname: e } = ft(),
    t = e === "/checkout",
    n = !t && !["/build", "/login"].includes(e);
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx(Lg, {}),
      !t && s.jsx(Hm, {}),
      s.jsxs(pm, {
        children: [
          s.jsx(ke, { path: "/", element: s.jsx(nu, {}) }),
          s.jsx(ke, { path: "/shop", element: s.jsx(ag, {}) }),
          s.jsx(ke, { path: "/product/:id", element: s.jsx(ug, {}) }),
          s.jsx(ke, { path: "/build", element: s.jsx(pg, {}) }),
          s.jsx(ke, { path: "/checkout", element: s.jsx(vg, {}) }),
          s.jsx(ke, { path: "/credits", element: s.jsx(yg, {}) }),
          s.jsx(ke, { path: "/cart", element: s.jsx(jg, {}) }),
          s.jsx(ke, { path: "/login", element: s.jsx(kg, {}) }),
          s.jsx(ke, { path: "/account", element: s.jsx(Ng, {}) }),
          s.jsx(ke, { path: "/admin", element: s.jsx(Cg, {}) }),
          s.jsx(ke, { path: "/admin/products/new", element: s.jsx(cu, {}) }),
          s.jsx(ke, { path: "/admin/products/:id", element: s.jsx(cu, {}) }),
          s.jsx(ke, { path: "*", element: s.jsx(nu, {}) }),
        ],
      }),
      n && s.jsx(Qm, {}),
      s.jsx(Km, {}),
    ],
  });
}
Fs.createRoot(document.getElementById("root")).render(
  s.jsx(ku.StrictMode, {
    children: s.jsx(_m, { children: s.jsx(zm, { children: s.jsx(Rg, {}) }) }),
  }),
);
