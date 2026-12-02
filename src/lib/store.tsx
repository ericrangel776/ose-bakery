"use client";

// Global client-side state for the prototype: cart, allergy filters,
// the product list and box presets (so admin edits show up in the shop,
// builder and catering page), orders and the signed-in user. Everything is saved to localStorage.
//
// This stands in for the real backend. When the MySQL API exists, the
// products/orders/user pieces move to server data and only the cart
// (and maybe allergy prefs) stay here.

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { PRODUCTS, SAMPLE_ORDERS } from "./data";
import { DEFAULT_TEMPLATES } from "./presets";
import { sprinkleBurst } from "./confetti";
import { slugify } from "./format";
import type { Allergen, AllergyPrefs, BoxTemplate, CartLine, Order, OrderStatus, Product, User } from "./types";

const STORAGE_KEY = "ose-store-v3";

const NO_ALLERGIES: AllergyPrefs = {
  peanuts: false,
  treenuts: false,
  dairy: false,
  eggs: false,
  gluten: false,
  soy: false,
};

type NewOrder = Omit<Order, "id" | "date" | "status" | "customer" | "email"> &
  Partial<Pick<Order, "customer" | "email">>;

interface StoreValue {
  /** false until saved state has been read from localStorage (first client render) */
  ready: boolean;
  // cart
  cart: CartLine[];
  cartCount: number;
  subtotal: number;
  addToCart: (line: Omit<CartLine, "qty">, qty?: number) => void;
  changeQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  // allergy filters
  allergies: AllergyPrefs;
  toggleAllergy: (a: Allergen) => void;
  clearAllergies: () => void;
  replaceAllergies: (prefs: Partial<AllergyPrefs>) => void;
  // catalog (admin can edit)
  products: Product[];
  getProduct: (id: string) => Product | null;
  saveProduct: (p: Partial<Product> & { name: string }) => Product;
  deleteProduct: (id: string) => void;
  resetProducts: () => void;
  // box presets (admin can edit)
  templates: BoxTemplate[];
  getTemplate: (id: string | null | undefined) => BoxTemplate | null;
  saveTemplate: (t: Omit<BoxTemplate, "id"> & { id?: string }) => BoxTemplate;
  deleteTemplate: (id: string) => void;
  resetTemplates: () => void;
  // orders
  orders: Order[];
  placeOrder: (o: NewOrder) => Order;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  // auth (demo only)
  user: User | null;
  isAdmin: boolean;
  signIn: (u: User) => void;
  signOut: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [allergies, setAllergies] = useState<AllergyPrefs>(NO_ALLERGIES);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [templates, setTemplates] = useState<BoxTemplate[]>(DEFAULT_TEMPLATES);
  const [orders, setOrders] = useState<Order[]>(SAMPLE_ORDERS);
  const [user, setUser] = useState<User | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  // The server can't see localStorage, so the first render always uses the
  // defaults above. After mounting we load the saved state, and only then
  // start writing it back (otherwise we'd overwrite it with the defaults).
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        /* eslint-disable react-hooks/set-state-in-effect -- one-time restore from localStorage after hydration */
        if (Array.isArray(s.cart)) setCart(s.cart);
        setAllergies({ ...NO_ALLERGIES, ...(s.allergies || {}) });
        if (Array.isArray(s.products) && s.products.length) setProducts(s.products);
        if (Array.isArray(s.templates)) setTemplates(s.templates);
        if (Array.isArray(s.orders)) setOrders(s.orders);
        setUser(s.user ?? null);
      }
    } catch {
      // corrupted storage: keep defaults
    }
    setLoaded(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, allergies, products, templates, orders, user }));
    } catch {
      // storage full or blocked: ignore
    }
  }, [loaded, cart, allergies, products, templates, orders, user]);

  const addToCart = useCallback((line: Omit<CartLine, "qty">, qty = 1) => {
    sprinkleBurst();
    setCart((c) =>
      c.some((l) => l.key === line.key)
        ? c.map((l) => (l.key === line.key ? { ...l, qty: l.qty + qty } : l))
        : [...c, { ...line, qty }],
    );
  }, []);

  const changeQty = useCallback((key: string, delta: number) => {
    setCart((c) => c.map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0));
  }, []);

  const removeFromCart = useCallback((key: string) => setCart((c) => c.filter((l) => l.key !== key)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleAllergy = useCallback((a: Allergen) => setAllergies((p) => ({ ...p, [a]: !p[a] })), []);
  const clearAllergies = useCallback(() => setAllergies(NO_ALLERGIES), []);
  const replaceAllergies = useCallback(
    (prefs: Partial<AllergyPrefs>) => setAllergies({ ...NO_ALLERGIES, ...prefs }),
    [],
  );

  const getProduct = useCallback((id: string) => products.find((p) => p.id === id) ?? null, [products]);

  const saveProduct = useCallback(
    (p: Partial<Product> & { name: string }): Product => {
      if (p.id && products.some((x) => x.id === p.id)) {
        setProducts((all) => all.map((x) => (x.id === p.id ? { ...x, ...p } : x)));
        return p as Product;
      }
      let id = slugify(p.name);
      while (products.some((x) => x.id === id)) id += "-2";
      const created = { ...p, id } as Product;
      setProducts((all) => [...all, created]);
      return created;
    },
    [products],
  );

  const deleteProduct = useCallback((id: string) => setProducts((all) => all.filter((p) => p.id !== id)), []);
  const resetProducts = useCallback(() => setProducts(PRODUCTS), []);

  const getTemplate = useCallback(
    (id: string | null | undefined) => (id && templates.find((t) => t.id === id)) || null,
    [templates],
  );

  const saveTemplate = useCallback(
    (t: Omit<BoxTemplate, "id"> & { id?: string }): BoxTemplate => {
      if (t.id && templates.some((x) => x.id === t.id)) {
        const updated = t as BoxTemplate;
        setTemplates((all) => all.map((x) => (x.id === updated.id ? updated : x)));
        return updated;
      }
      let id = slugify(t.name) || "preset";
      while (templates.some((x) => x.id === id)) id += "-2";
      const created = { ...t, id };
      setTemplates((all) => [...all, created]);
      return created;
    },
    [templates],
  );

  const deleteTemplate = useCallback((id: string) => setTemplates((all) => all.filter((t) => t.id !== id)), []);
  const resetTemplates = useCallback(() => setTemplates(DEFAULT_TEMPLATES), []);

  const placeOrder = useCallback(
    (o: NewOrder): Order => {
      const order: Order = {
        id: "OSE-" + String(Date.now()).slice(-6),
        date: new Date().toISOString(),
        status: "Received",
        ...o,
        customer: o.customer || user?.name || "Guest",
        email: o.email || user?.email || "",
      };
      setOrders((all) => [order, ...all]);
      return order;
    },
    [user],
  );

  const setOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders((all) => all.map((o) => (o.id === id ? { ...o, status } : o)));
  }, []);

  const value = useMemo<StoreValue>(() => {
    const cartCount = cart.reduce((n, l) => n + l.qty, 0);
    const subtotal = cart.reduce((n, l) => n + l.unitPrice * l.qty, 0);
    return {
      ready: loaded,
      cart,
      cartCount,
      subtotal,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      allergies,
      toggleAllergy,
      clearAllergies,
      replaceAllergies,
      products,
      getProduct,
      saveProduct,
      deleteProduct,
      resetProducts,
      templates,
      getTemplate,
      saveTemplate,
      deleteTemplate,
      resetTemplates,
      orders,
      placeOrder,
      setOrderStatus,
      user,
      isAdmin: user?.role === "admin",
      signIn: setUser,
      signOut: () => setUser(null),
    };
  }, [
    loaded,
    cart,
    cartOpen,
    allergies,
    products,
    templates,
    orders,
    user,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
    toggleAllergy,
    clearAllergies,
    replaceAllergies,
    getProduct,
    saveProduct,
    deleteProduct,
    resetProducts,
    getTemplate,
    saveTemplate,
    deleteTemplate,
    resetTemplates,
    placeOrder,
    setOrderStatus,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
