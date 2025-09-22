import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartCtx = createContext(null);
export const useCart = () => useContext(CartCtx);
const LS_KEY = "bb_cart_v1";

export default function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; } catch { return []; }
  });

  useEffect(() => localStorage.setItem(LS_KEY, JSON.stringify(items)), [items]);

  const add = (entry) => {
    setItems(prev => {
      const i = prev.findIndex(p => p.id === entry.id);
      if (i > -1) {
        const copy = [...prev];
        copy[i] = { ...copy[i], qty: copy[i].qty + (entry.qty || 1) };
        return copy;
      }
      return [...prev, { ...entry, qty: entry.qty || 1 }];
    });
  };
  const remove = (id) => setItems(prev => prev.filter(p => p.id !== id));
  const dec = (id) => setItems(prev => prev.map(p => p.id===id ? { ...p, qty: Math.max(1, p.qty-1) } : p));
  const inc = (id) => setItems(prev => prev.map(p => p.id===id ? { ...p, qty: p.qty+1 } : p));
  const clear = () => setItems([]);

  const subtotal = useMemo(() => items.reduce((s, it) => s + it.price * it.qty, 0), [items]);

  const value = { items, add, remove, inc, dec, clear, subtotal };
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
