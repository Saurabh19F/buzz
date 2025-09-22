import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { inr } from "../utils/currency";

export default function CartDrawer({ open, onClose }) {
  const { items, remove, inc, dec, subtotal, clear } = useCart();
  const cgst = Math.round(subtotal * 0.025);
  const sgst = Math.round(subtotal * 0.025);
  const total = subtotal + cgst + sgst;

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
      <div className={`absolute inset-0 bg-black/60 transition ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose}/>
      <aside className={`absolute right-0 top-0 h-full w-[90%] sm:w-[420px] bg-[#0f1320] border-l border-white/10 p-5 transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">Your Cart</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">Close</button>
        </div>

        <div className="space-y-3 max-h-[60vh] overflow-auto pr-1">
          {items.length === 0 && <p className="text-gray-400">Your cart is empty.</p>}
          {items.map(it => (
            <div key={it.id} className="border border-white/10 rounded-lg p-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{it.name}</p>
                  {it.meta && <p className="text-xs text-gray-400">{it.meta}</p>}
                  <div className="mt-1 inline-block text-xs px-2 py-0.5 border border-white/20 rounded-full">{inr(it.price)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => dec(it.id)} className="px-2 border border-white/20 rounded">−</button>
                  <span className="w-6 text-center">{it.qty}</span>
                  <button onClick={() => inc(it.id)} className="px-2 border border-white/20 rounded">+</button>
                  <button onClick={() => remove(it.id)} className="ml-2 text-red-400 hover:text-red-300">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 border-t border-white/10 pt-4 space-y-1 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{inr(subtotal)}</span></div>
          <div className="flex justify-between"><span>CGST (2.5%)</span><span>{inr(cgst)}</span></div>
          <div className="flex justify-between"><span>SGST (2.5%)</span><span>{inr(sgst)}</span></div>
          <div className="flex justify-between font-semibold text-lg mt-1"><span>Total</span><span>{inr(total)}</span></div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={clear} className="px-4 py-2 border border-white/20 rounded-lg">Clear</button>
          <Link to="/bill" className="px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700 text-white" onClick={onClose}>
            Checkout & Print
          </Link>
        </div>
      </aside>
    </div>
  );
}
