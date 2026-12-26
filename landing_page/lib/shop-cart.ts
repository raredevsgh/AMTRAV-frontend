"use client";

import { useSyncExternalStore } from "react";
import {
  addToCart,
  clearCart,
  getCartServerSnapshot,
  readCart,
  removeFromCart,
  resolveProduct,
  subscribeCart,
  updateQuantity,
  type CartItems,
} from "./shop";

export function useCart() {
  const cart = useSyncExternalStore<CartItems>(subscribeCart, readCart, getCartServerSnapshot);
  const totalItems = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const subtotalMinor = Object.entries(cart).reduce((total, [sku, quantity]) => {
    const product = resolveProduct(sku);
    return total + (product ? product.price_minor * quantity : 0);
  }, 0);

  return { cart, totalItems, subtotalMinor, addToCart, removeFromCart, updateQuantity, clearCart };
}
