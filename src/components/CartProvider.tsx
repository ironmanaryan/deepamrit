"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/types";

export type CartLine = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  weight: string;
  quantity: number;
  stock: number;
};

type CartContextValue = {
  items: CartLine[];
  hydrated: boolean;
  isOpen: boolean;
  count: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, quantity?: number, options?: { open?: boolean }) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};

const STORAGE_KEY = "deepamrit-cart-v1";
const MAX_PER_LINE = 10;

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          const clean = parsed
            .filter(
              (l): l is CartLine =>
                Boolean(l) &&
                typeof l.id === "string" &&
                typeof l.name === "string" &&
                typeof l.price === "number" &&
                typeof l.quantity === "number",
            )
            .map((l) => ({ ...l, quantity: Math.max(1, Math.min(MAX_PER_LINE, Math.round(l.quantity))) }));
          setItems(clean);
        }
      }
    } catch {
      // ignore broken storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage can be full or unavailable
    }
  }, [items, hydrated]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (product: Product, quantity = 1, options?: { open?: boolean }) => {
      const max = Math.min(MAX_PER_LINE, Math.max(0, product.stock));
      if (max <= 0 || !product.inStock) return;
      setItems((prev) => {
        const existing = prev.find((line) => line.id === product.id);
        if (existing) {
          return prev.map((line) =>
            line.id === product.id
              ? {
                  ...line,
                  quantity: Math.min(max, line.quantity + quantity),
                  stock: product.stock,
                  price: product.price,
                }
              : line,
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            image: product.image,
            weight: product.weight,
            stock: product.stock,
            quantity: Math.min(max, Math.max(1, quantity)),
          },
        ];
      });
      if (options?.open !== false) setIsOpen(true);
    },
    [],
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((line) =>
        line.id === id
          ? {
              ...line,
              quantity: Math.max(1, Math.min(MAX_PER_LINE, Math.max(1, line.stock), Math.round(quantity))),
            }
          : line,
      ),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = items.reduce((sum, line) => sum + line.price * line.quantity, 0);
    return {
      items,
      hydrated,
      isOpen,
      count,
      subtotal,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items, hydrated, isOpen, openCart, closeCart, addItem, updateQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
