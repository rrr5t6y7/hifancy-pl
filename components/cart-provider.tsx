"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductBySlug } from "@/data/products";

export type CartItem = {
  slug: string;
  flavor: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  hydrated: boolean;
  count: number;
  subtotalMinor: number;
  addItem: (slug: string, flavor: string, quantity: number) => void;
  removeItem: (slug: string, flavor: string) => void;
  updateQuantity: (slug: string, flavor: string, quantity: number) => void;
  clearCart: () => void;
};

const STORAGE_KEY = "hifancy-pl-cart-v1";
const CartContext = createContext<CartContextValue | null>(null);

function sameLine(a: CartItem, slug: string, flavor: string) {
  return a.slug === slug && a.flavor === flavor;
}

function sanitize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const result: CartItem[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Partial<CartItem>;
    if (typeof item.slug !== "string" || typeof item.flavor !== "string") continue;
    const product = getProductBySlug(item.slug);
    if (!product || !product.flavors.includes(item.flavor)) continue;
    const quantity = Math.min(10, Math.max(1, Math.trunc(Number(item.quantity)) || 1));
    const existing = result.find((line) => sameLine(line, item.slug!, item.flavor!));
    if (existing) {
      existing.quantity = Math.min(10, existing.quantity + quantity);
    } else {
      result.push({ slug: item.slug, flavor: item.flavor, quantity });
    }
  }
  return result;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate persisted cart after mount
      if (stored) setItems(sanitize(JSON.parse(stored)));
    } catch {
      // Ignore malformed local storage.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be unavailable in private mode.
    }
  }, [items, hydrated]);

  const addItem = useCallback((slug: string, flavor: string, quantity: number) => {
    const product = getProductBySlug(slug);
    if (!product || !product.flavors.includes(flavor)) return;
    const qty = Math.min(10, Math.max(1, Math.trunc(quantity) || 1));
    setItems((current) => {
      const existing = current.find((line) => sameLine(line, slug, flavor));
      if (existing) {
        return current.map((line) =>
          sameLine(line, slug, flavor)
            ? { ...line, quantity: Math.min(10, line.quantity + qty) }
            : line,
        );
      }
      return [...current, { slug, flavor, quantity: qty }];
    });
  }, []);

  const removeItem = useCallback((slug: string, flavor: string) => {
    setItems((current) => current.filter((line) => !sameLine(line, slug, flavor)));
  }, []);

  const updateQuantity = useCallback((slug: string, flavor: string, quantity: number) => {
    const qty = Math.min(10, Math.max(1, Math.trunc(quantity) || 1));
    setItems((current) =>
      current.map((line) => (sameLine(line, slug, flavor) ? { ...line, quantity: qty } : line)),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalMinor = items.reduce((sum, item) => {
      const product = getProductBySlug(item.slug);
      return sum + (product ? product.priceMinor * item.quantity : 0);
    }, 0);
    return { items, hydrated, count, subtotalMinor, addItem, removeItem, updateQuantity, clearCart };
  }, [items, hydrated, addItem, removeItem, updateQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
