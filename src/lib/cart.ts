"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

export type CartItem = {
  productId: string;
  quantity: number;
};

const STORAGE_KEY = "gv_cart_v1";

function safeParse(value: string | null): CartItem[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((i) => {
        if (!i || typeof i !== "object") return null;
        const item = i as { productId?: unknown; quantity?: unknown };
        if (typeof item.productId !== "string") return null;
        const q = typeof item.quantity === "number" ? item.quantity : 1;
        return { productId: item.productId, quantity: Math.max(1, q) };
      })
      .filter(Boolean) as CartItem[];
  } catch {
    return [];
  }
}

export function useLocalCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const initial = safeParse(localStorage.getItem(STORAGE_KEY));
    setItems(initial);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const totalItems = useMemo(
    () => items.reduce((acc, it) => acc + it.quantity, 0),
    [items]
  );

  const addItem = useCallback((productId: string, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((p) => p.productId === productId);
      if (idx === -1) return [...prev, { productId, quantity: Math.max(1, quantity) }];
      const next = [...prev];
      next[idx] = {
        productId,
        quantity: Math.max(1, next[idx].quantity + Math.max(1, quantity)),
      };
      return next;
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setItems((prev) => {
      const q = Math.max(1, quantity);
      return prev.map((it) => (it.productId === productId ? { ...it, quantity: q } : it));
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((it) => it.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  return { items, hydrated, totalItems, addItem, setQuantity, removeItem, clear };
}
