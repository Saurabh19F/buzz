import { useState } from "react";
import { useCart } from "../context/CartContext";
import CartDrawer from "./CartDrawer";

export default function CartButton() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-xl"
      >
        Cart • {count}
      </button>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
