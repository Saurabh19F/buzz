import { useCart } from "../context/CartContext";

export default function MiniAddButton({ item }) {
  const { add } = useCart();
  return (
    <button
      onClick={() => add(item)}
      className="shrink-0 h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm"
      title="Add to Cart"
    >
      Add
    </button>
  );
}
