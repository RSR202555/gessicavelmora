"use client";

import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { useLocalCart, type CartItem } from "@/lib/cart";

type CartContextValue = {
  items: CartItem[];
  hydrated: boolean;
  totalItems: number;
  addItem: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useLocalCart();

  const value = useMemo<CartContextValue>(
    () => ({
      items: cart.items,
      hydrated: cart.hydrated,
      totalItems: cart.totalItems,
      addItem: cart.addItem,
      setQuantity: cart.setQuantity,
      removeItem: cart.removeItem,
      clear: cart.clear,
    }),
    [
      cart.addItem,
      cart.clear,
      cart.hydrated,
      cart.items,
      cart.removeItem,
      cart.setQuantity,
      cart.totalItems,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
