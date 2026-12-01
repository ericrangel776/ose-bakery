// Mock catalog data ported from the OSE Bakery prototype.
// Shapes match the prototype UI for now. When the MySQL backend arrives
// (db/schema.sql), these become rows from product / product_variant / etc.
import type {
  Allergen,
  ProductType,
  BoxFlavor,
  CateringIdea,
  Category,
  Order,
  OrderStatus,
  Product,
  RecipeOrKit,
} from "./types";

export const PRODUCTS: Product[] = [
  {
    "id": "chocolate-chip-cookies",
    "name": "Chocolate Chip Cookies",
    "qty": "Box of 6",
    "price": 18,
    "kind": "cookie",
    "type": "cookies",
    "flavor": "chocolate",
    "dough": "#C98A4B",
    "chip": "#3B2216",
    "tile": "#F3D29B",
    "al": [
      "dairy",
      "gluten",
      "eggs"
    ],
    "best": true,
    "img": "/images/chocolate-chip-cookies.jpg"
  },
  {
    "id": "snickerdoodles",
    "name": "Snickerdoodles",
    "qty": "Box of 6",
    "price": 17,
    "kind": "cookie",
    "type": "cookies",
    "flavor": "cinnamon",
    "dough": "#E8BE84",
    "chip": "#B5753A",
    "tile": "#FFF4F7",
    "al": [
      "dairy",
      "gluten",
      "eggs"
    ],
    "best": true,
    "img": "/images/snickerdoodles.jpg"
  },
  {
    "id": "oatmeal-raisin-cookies",
    "name": "Oatmeal Raisin Cookies",
    "qty": "Box of 6",
    "price": 17,
    "kind": "cookie",
    "type": "cookies",
    "flavor": "cinnamon",
    "dough": "#C79A62",
    "chip": "#5A2E2A",
    "tile": "#FFFFFF",
    "al": [
      "gluten",
      "eggs"
    ],
    "img": "/images/oatmeal-raisin-cookies.jpg"
  },
  {
    "id": "vegan-double-chocolate",
    "name": "Vegan Double Chocolate",
    "qty": "Box of 6",
    "price": 19,
    "kind": "cookie",
    "type": "cookies",
    "flavor": "chocolate",
    "dough": "#5A2E1C",
    "chip": "#2A140C",
    "tile": "#F7B9CD",
    "al": [
      "gluten",
      "soy"
    ],
    "img": "/images/vegan-double-chocolate.jpg"
  },
  {
    "id": "red-velvet-cupcakes",
    "name": "Red Velvet Cupcakes",
    "qty": "Box of 4",
    "price": 17,
    "kind": "cupcake",
    "type": "cupcakes",
    "flavor": "redvelvet",
    "cake": "#9E2A3A",
    "frost": "#FFFFFF",
    "tile": "#F7B9CD",
    "al": [
      "dairy",
      "gluten",
      "eggs"
    ],
    "best": true,
    "img": "/images/red-velvet-cupcakes.jpg"
  },
  {
    "id": "vanilla-cupcakes",
    "name": "Vanilla Cupcakes",
    "qty": "Box of 4",
    "price": 16,
    "kind": "cupcake",
    "type": "cupcakes",
    "flavor": "vanilla",
    "cake": "#E9C27D",
    "frost": "#F7A8C4",
    "tile": "#FFFFFF",
    "al": [
      "dairy",
      "gluten",
      "eggs"
    ],
    "img": "/images/vanilla-cupcakes.jpg"
  },
  {
    "id": "birthday-cupcakes",
    "name": "Birthday Cupcakes",
    "qty": "Box of 4",
    "price": 19,
    "kind": "cupcake",
    "type": "cupcakes",
    "flavor": "vanilla",
    "cake": "#E9C27D",
    "frost": "#BFE3F5",
    "tile": "#F3D29B",
    "al": [
      "dairy",
      "soy"
    ],
    "best": true,
    "img": "/images/birthday-cupcakes.jpg"
  },
  {
    "id": "strawberry-layer-cake",
    "name": "Strawberry Layer Cake",
    "qty": "8\" · from 6\" to 14\"",
    "price": 42,
    "kind": "cake",
    "type": "cakes",
    "flavor": "strawberry",
    "cake": "#F0D9A8",
    "frost": "#F7A8C4",
    "tile": "#FFF4F7",
    "al": [
      "dairy",
      "gluten",
      "eggs"
    ],
    "best": true,
    "bestQty": "8\" · serves 10–12",
    "bestTile": "#FFFFFF",
    "desc": "Vanilla sponge layered with fresh strawberry jam and whipped strawberry buttercream, topped with berries.",
    "img": "/images/strawberry-layer-cake.jpg",
    "gallery": [
      "/images/strawberry-layer-cake.jpg",
      "/images/strawberry-layer-cake-2.jpg",
      "/images/strawberry-layer-cake-3.jpg"
    ]
  },
  {
    "id": "chocolate-fudge-cake",
    "name": "Chocolate Fudge Cake",
    "qty": "6\" · from 6\" to 14\"",
    "price": 34,
    "price8": 42,
    "kind": "cake",
    "type": "cakes",
    "flavor": "chocolate",
    "cake": "#5A2E1C",
    "frost": "#8B4A2E",
    "tile": "#F3D29B",
    "al": [
      "dairy",
      "gluten",
      "eggs"
    ],
    "best": true,
    "bestQty": "6\" · serves 6–8",
    "bestTile": "#F7B9CD",
    "defaultSize": 0,
    "img": "/images/chocolate-fudge-cake.jpg"
  },
  {
    "id": "gluten-free-vanilla-cake",
    "name": "Gluten-Free Vanilla Cake",
    "qty": "6\" · from 6\" to 14\"",
    "price": 38,
    "price8": 47,
    "kind": "cake",
    "type": "cakes",
    "flavor": "vanilla",
    "cake": "#F0D9A8",
    "frost": "#FFFFFF",
    "tile": "#F7B9CD",
    "al": [
      "dairy",
      "eggs"
    ],
    "defaultSize": 0,
    "img": "/images/gluten-free-vanilla-cake.jpg"
  },
  {
    "id": "sugar-cookie-kit",
    "name": "Sugar Cookie Kit",
    "qty": "Makes 18 cookies",
    "price": 29,
    "kind": "kit",
    "type": "kits",
    "flavor": "vanilla",
    "tile": "#FFF1D6",
    "al": [
      "gluten",
      "soy"
    ],
    "img": "/images/sugar-cookie-kit.jpg"
  },
  {
    "id": "piping-bag-tip-set",
    "name": "Piping Bag & Tip Set",
    "qty": "12 tips, 20 bags",
    "price": 14,
    "kind": "supply",
    "type": "supplies",
    "flavor": "",
    "tile": "#FFFFFF",
    "al": [],
    "img": "/images/piping-bag-tip-set.jpg"
  },
  {
    "id": "rainbow-sprinkle-jar",
    "name": "Rainbow Sprinkle Jar",
    "qty": "8 oz",
    "price": 8,
    "kind": "supply",
    "type": "supplies",
    "flavor": "",
    "tile": "#FFF4F7",
    "al": [
      "soy"
    ],
    "img": "/images/rainbow-sprinkle-jar.jpg"
  }
];

/** Product ids shown in the "Bestsellers" row on the home page. */
export const FEATURED_IDS: string[] = [
  "chocolate-chip-cookies",
  "red-velvet-cupcakes",
  "strawberry-layer-cake",
  "snickerdoodles",
  "birthday-cupcakes",
  "chocolate-fudge-cake"
];

/** Flavors that can go into a Build-a-Box (cookies and cupcakes only). */
export const BOX_FLAVORS: BoxFlavor[] = [
  {
    "id": "cc",
    "img": "/images/chocolate-chip-cookies.jpg",
    "name": "Chocolate Chip",
    "short": "Choc Chip",
    "price": 3.5,
    "kind": "cookie",
    "dough": "#C98A4B",
    "chip": "#3B2216",
    "circle": "#F3D29B",
    "al": "Dairy · Gluten"
  },
  {
    "id": "sn",
    "img": "/images/snickerdoodles.jpg",
    "name": "Snickerdoodle",
    "short": "Snickerdoodle",
    "price": 3.25,
    "kind": "cookie",
    "dough": "#E8BE84",
    "chip": "#B5753A",
    "circle": "#FDE4EC",
    "al": "Dairy · Gluten"
  },
  {
    "id": "or",
    "img": "/images/oatmeal-raisin-cookies.jpg",
    "name": "Oatmeal Raisin",
    "short": "Oatmeal",
    "price": 3.25,
    "kind": "cookie",
    "dough": "#C79A62",
    "chip": "#5A2E2A",
    "circle": "#FFF1D6",
    "al": "Gluten · Eggs"
  },
  {
    "id": "rv",
    "img": "/images/red-velvet-cupcakes.jpg",
    "name": "Red Velvet Cupcake",
    "short": "Red Velvet",
    "price": 4.5,
    "kind": "cupcake",
    "cake": "#9E2A3A",
    "frost": "#FFFFFF",
    "circle": "#F7B9CD",
    "al": "Dairy · Eggs"
  },
  {
    "id": "va",
    "img": "/images/vanilla-cupcakes.jpg",
    "name": "Vanilla Cupcake",
    "short": "Vanilla",
    "price": 4,
    "kind": "cupcake",
    "cake": "#E9C27D",
    "frost": "#F7A8C4",
    "circle": "#FDE4EC",
    "al": "Dairy · Eggs"
  },
  {
    "id": "bd",
    "img": "/images/birthday-cupcakes.jpg",
    "name": "Birthday Cupcake",
    "short": "Birthday",
    "price": 4.75,
    "kind": "cupcake",
    "cake": "#E9C27D",
    "frost": "#BFE3F5",
    "circle": "#E3F0FA",
    "al": "Dairy · Soy"
  }
];

export const getBoxFlavor = (id: string): BoxFlavor | null =>
  BOX_FLAVORS.find((f) => f.id === id) ?? null;

/** Box sizes offered in the builder UI. The DB allows 4/6/8/12/24/48. */
export const BOX_SIZES = [4,6,8,12] as const;

export const CATEGORIES: Category[] = [
  {
    "name": "Cookies",
    "desc": "Soft, chewy, baked daily",
    "bg": "#F3D29B",
    "icon": "cookie",
    "type": "cookies",
    "img": "/images/cat-cookies.jpg"
  },
  {
    "name": "Cakes",
    "desc": "Layer cakes from 6\" to 14\"",
    "bg": "#F7B9CD",
    "icon": "cake",
    "type": "cakes",
    "img": "/images/cat-cakes.jpg"
  },
  {
    "name": "At-Home Baking & Recipes",
    "desc": "Kits, recipes and supplies",
    "bg": "#CDEBDC",
    "icon": "kit",
    "type": "kits",
    "img": "/images/cat-baking.jpg"
  }
];

export const CATERING: CateringIdea[] = [
  {
    "id": "valentines",
    "img": "/images/catering-valentines.jpg",
    "name": "Valentine's Heart",
    "desc": "A heart-shaped spread of cookies and mini cupcakes in pinks and reds.",
    "bg": "#FDE4EC",
    "icon": "heart"
  },
  {
    "id": "christmas",
    "img": "/images/catering-christmas.jpg",
    "name": "Christmas Tree",
    "desc": "Cookies and cupcakes arranged into a festive tree for holiday parties.",
    "bg": "#E3F4EA",
    "icon": "tree"
  },
  {
    "id": "party",
    "img": "/images/catering-party.jpg",
    "name": "Custom Party Box",
    "desc": "Pick your colors, flavors and count for birthdays, showers and offices.",
    "bg": "#FFF1D6",
    "icon": "party"
  }
];

export const RECIPES_AND_KITS: RecipeOrKit[] = [
  {
    "id": "recipe-choc-chip",
    "img": "/images/recipe-choc-chip.jpg",
    "name": "Classic Chocolate Chip Cookies",
    "desc": "Our house recipe, step by step with photos.",
    "badge": "Free recipe",
    "badgeBg": "#E3F4EA",
    "badgeFg": "#1F5C3A",
    "price": 0,
    "cta": "Download",
    "circle": "#F3D29B",
    "kind": "recipe"
  },
  {
    "id": "recipe-red-velvet",
    "img": "/images/recipe-red-velvet.jpg",
    "name": "Red Velvet Cupcakes",
    "desc": "Cream cheese frosting and piping tips included.",
    "badge": "Premium recipe",
    "badgeBg": "#FDE4EC",
    "badgeFg": "#A8204F",
    "price": 4.99,
    "cta": "Buy",
    "circle": "#F7B9CD",
    "kind": "recipe"
  },
  {
    "id": "kit-sugar-cookie",
    "img": "/images/kit-sugar-cookie.jpg",
    "name": "Sugar Cookie Decorating Kit",
    "desc": "Pre-measured dough mix, icing, sprinkles and cutters.",
    "badge": "DIY kit",
    "badgeBg": "#FFF1D6",
    "badgeFg": "#6B4300",
    "price": 29,
    "cta": "Add",
    "circle": "#FDE4EC",
    "kind": "kit"
  },
  {
    "id": "kit-funfetti",
    "img": "/images/kit-funfetti.jpg",
    "name": "Funfetti Cake Kit",
    "desc": "Everything for a 6\" two-layer cake, plus candles.",
    "badge": "DIY kit",
    "badgeBg": "#FFF1D6",
    "badgeFg": "#6B4300",
    "price": 34,
    "cta": "Add",
    "circle": "#F3D29B",
    "kind": "kit"
  }
];

export const SAMPLE_ORDERS: Order[] = [
  {
    "id": "OSE-100214",
    "sample": true,
    "date": "2026-11-28T15:20:00Z",
    "status": "Out for delivery",
    "customer": "Sample customer A",
    "email": "customer-a@example.com",
    "method": "delivery",
    "items": [
      {
        "name": "Strawberry Layer Cake",
        "sub": "8\" · serves 10–12",
        "qty": 1,
        "unitPrice": 42
      }
    ],
    "subtotal": 42,
    "ship": 6.99,
    "tax": 3.47,
    "total": 52.46
  },
  {
    "id": "OSE-100209",
    "sample": true,
    "date": "2026-11-27T18:05:00Z",
    "status": "Baking",
    "customer": "Sample customer B",
    "email": "customer-b@example.com",
    "method": "delivery",
    "items": [
      {
        "name": "Build-a-Box of 12",
        "sub": "4 Choc Chip · 4 Red Velvet · 4 Vanilla",
        "qty": 1,
        "unitPrice": 48
      },
      {
        "name": "Rainbow Sprinkle Jar",
        "sub": "8 oz",
        "qty": 2,
        "unitPrice": 8
      }
    ],
    "subtotal": 64,
    "ship": 6.99,
    "tax": 5.28,
    "total": 76.27
  },
  {
    "id": "OSE-100197",
    "sample": true,
    "date": "2026-11-25T12:40:00Z",
    "status": "Delivered",
    "customer": "Sample customer C",
    "email": "customer-c@example.com",
    "method": "delivery",
    "items": [
      {
        "name": "Chocolate Chip Cookies",
        "sub": "Box of 6",
        "qty": 3,
        "unitPrice": 18
      }
    ],
    "subtotal": 54,
    "ship": 6.99,
    "tax": 4.46,
    "total": 65.45
  }
];

export const ORDER_STATUSES: OrderStatus[] = ["Received","Baking","Out for delivery","Delivered","Cancelled"];

export const ALLERGENS: Allergen[] = ["peanuts", "treenuts", "dairy", "eggs", "gluten", "soy"];

/** Display names for allergens (checkbox labels, "Contains ..." notes). */
export const ALLERGEN_LABELS: Record<Allergen, string> = {
  peanuts: "Peanuts",
  treenuts: "Tree nuts",
  dairy: "Dairy",
  eggs: "Eggs",
  gluten: "Gluten",
  soy: "Soy",
};

/** Shop "Dessert type" filter options (also the admin Type select). */
export const PRODUCT_TYPES: { key: ProductType; label: string }[] = [
  { key: "cookies", label: "Cookies" },
  { key: "cupcakes", label: "Cupcakes" },
  { key: "cakes", label: "Cakes" },
  { key: "kits", label: "Baking kits" },
  { key: "supplies", label: "Supplies" },
];

/** Shop "Flavor" chips (also the admin Flavor select). Keys match Product.flavor. */
export const FLAVORS: { key: string; label: string }[] = [
  { key: "chocolate", label: "Chocolate" },
  { key: "vanilla", label: "Vanilla" },
  { key: "strawberry", label: "Strawberry" },
  { key: "redvelvet", label: "Red velvet" },
  { key: "cinnamon", label: "Cinnamon" },
];

/**
 * Cake sizes (product_variant rows for cakes). `factor` scales the 8" price.
 * 6"/8" match the prototype data; 10"-14" were reconstructed (the original
 * table was lost from the bundle).
 */
export const CAKE_SIZES: { label: string; serves: string; factor: number }[] = [
  { label: '6"', serves: "Serves 6–8", factor: 0.8 },
  { label: '8"', serves: "Serves 10–12", factor: 1 },
  { label: '10"', serves: "Serves 16–20", factor: 1.4 },
  { label: '12"', serves: "Serves 24–30", factor: 1.9 },
  { label: '14"', serves: "Serves 35–40", factor: 2.5 },
];

/** "Make it a party" suggestions on a product page; others fall back to best sellers. */
export const PAIRINGS: Record<string, string[]> = {
  "strawberry-layer-cake": ["birthday-cupcakes", "rainbow-sprinkle-jar", "chocolate-chip-cookies"],
};

/** Sales tax shown in the cart and checkout (estimate; recalculated server-side later). */
export const TAX_RATE = 0.0825;

/** Flat local-delivery fee charged at checkout. */
export const DELIVERY_FEE = 6.99;
