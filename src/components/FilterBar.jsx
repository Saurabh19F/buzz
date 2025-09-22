import { useEffect, useState } from "react";

export default function FilterBar({ onChange, maxPrice = 2500 }) {
  const [q, setQ] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [nonSpicyOnly, setNonSpicyOnly] = useState(false);
  const [price, setPrice] = useState(maxPrice);

  // sync slider ceiling if parent changes
  useEffect(() => setPrice((p) => Math.min(p, maxPrice)), [maxPrice]);

  useEffect(() => {
    onChange({ q, vegOnly, nonVegOnly, spicyOnly, nonSpicyOnly, price });
  }, [q, vegOnly, nonVegOnly, spicyOnly, nonSpicyOnly, price]); // eslint-disable-line

  const reset = () => {
    setQ(""); setVegOnly(false); setNonVegOnly(false);
    setSpicyOnly(false); setNonSpicyOnly(false); setPrice(maxPrice);
  };

  // segmented toggle helpers (tap to toggle; pair is exclusive; tap the active again to clear)
  const togglePair = (side, setterA, setterB, isA, isB) => {
    if (side === "A") { setterA(!isA); if (!isA) setterB(false); }
    else { setterB(!isB); if (!isB) setterA(false); }
  };

  return (
    <div className="bg-gray-900/60 border border-white/10 rounded-xl p-4 mb-6">
      <div className="grid md:grid-cols-4 gap-4 items-end">

        {/* Search */}
        <div>
          <label className="bb-field">Search</label>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="dish, ingredient..."
            className="bb-input"
          />
        </div>

        {/* Segmented toggles */}
        <div className="flex flex-col gap-3">
          <div>
            <div className="bb-field">Vegetarian</div>
            <div className="bb-seg" role="group" aria-label="Vegetarian filter">
              <button
                type="button"
                className="bb-seg-btn"
                data-active={vegOnly}
                onClick={() => togglePair("A", setVegOnly, setNonVegOnly, vegOnly, nonVegOnly)}
              >
                Veg
              </button>
              <button
                type="button"
                className="bb-seg-btn"
                data-active={nonVegOnly}
                onClick={() => togglePair("B", setVegOnly, setNonVegOnly, vegOnly, nonVegOnly)}
              >
                Non-Veg
              </button>
            </div>
          </div>

          <div>
            <div className="bb-field">Spice Level</div>
            <div className="bb-seg" role="group" aria-label="Spicy filter">
              <button
                type="button"
                className="bb-seg-btn"
                data-active={spicyOnly}
                onClick={() => togglePair("A", setSpicyOnly, setNonSpicyOnly, spicyOnly, nonSpicyOnly)}
              >
                Spicy
              </button>
              <button
                type="button"
                className="bb-seg-btn"
                data-active={nonSpicyOnly}
                onClick={() => togglePair("B", setSpicyOnly, setNonSpicyOnly, spicyOnly, nonSpicyOnly)}
              >
                Non-Spicy
              </button>
            </div>
          </div>
        </div>

        {/* Price */}
        <div>
          <label className="bb-field">Max Price: ₹{price}</label>
          <input
            type="range"
            min="100"
            max={maxPrice}
            value={price}
            onChange={(e) => setPrice(+e.target.value)}
            className="w-full"
          />
        </div>

        {/* Reset */}
        <div className="text-right">
          <button onClick={reset} className="bb-reset">Reset</button>
        </div>
      </div>
    </div>
  );
}
