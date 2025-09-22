import { useEffect, useMemo, useRef, useState } from "react";
import MiniAddButton from "./MiniAddButton";
import FilterBar from "./FilterBar";

const ORDER = ["appetizer", "soup", "salad", "main", "side", "dessert", "beverage"];
const LABELS = {
  appetizer: "Appetizers",
  soup: "Soups",
  salad: "Salads",
  main: "Mains",
  side: "Sides",
  dessert: "Desserts",
  beverage: "Beverages",
};

/* ---------- Sliding Segmented Tabs (local component) ---------- */
function SlidingTabs({ options = [], value, onChange }) {
  const wrapRef = useRef(null);
  const btnRefs = useRef({}); // map label -> ref
  const thumbRef = useRef(null);

  const updateThumb = () => {
    const wrap = wrapRef.current;
    const btn = btnRefs.current[value];
    const thumb = thumbRef.current;
    if (!wrap || !btn || !thumb) return;
    const wRect = wrap.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    const left = bRect.left - wRect.left;
    const width = bRect.width;
    thumb.style.left = `${left}px`;
    thumb.style.width = `${width}px`;
  };

  useEffect(() => {
    updateThumb();
    const onResized = () => updateThumb();
    window.addEventListener("resize", onResized);
    return () => window.removeEventListener("resize", onResized);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, options.join("|")]);

  return (
    <div className="bb-slide overflow-auto" ref={wrapRef}>
      {/* sliding pill */}
      <div className="bb-slide-thumb" ref={thumbRef} />
      {/* buttons */}
      {options.map((opt) => (
        <button
          key={opt}
          className="bb-slide-btn"
          data-active={value === opt}
          ref={(el) => (btnRefs.current[opt] = el)}
          onClick={() => onChange(opt)}
          type="button"
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
/* ---------------------------------------------------------------- */

export default function MenuCourseViewer({ cuisines = [] }) {
  const cuisineNames = useMemo(() => cuisines.map((c) => c.name), [cuisines]);
  const [selected, setSelected] = useState(cuisineNames[0] || "");

  const cuisine = useMemo(
    () => cuisines.find((c) => c.name === selected) || cuisines[0],
    [cuisines, selected]
  );

  // ---- derive max price for slider ----
  const derivedMaxPrice = useMemo(() => {
    if (!cuisine?.courses) return 2500;
    let max = 0;
    for (const k of ORDER) {
      (cuisine.courses[k] || []).forEach((d) => {
        if (typeof d.price === "number") max = Math.max(max, d.price);
      });
    }
    return Math.max(300, max || 2500);
  }, [cuisine]);

  // ---- filters ----
  const [filters, setFilters] = useState({
    q: "",
    vegOnly: false,
    nonVegOnly: false,
    spicyOnly: false,
    nonSpicyOnly: false,
    price: derivedMaxPrice,
  });

  // keep slider ceiling in sync when cuisine changes
  const maxPriceForBar = useMemo(
    () => Math.max(derivedMaxPrice, filters.price || 0),
    [derivedMaxPrice, filters.price]
  );

  // match logic
  const match = (d) => {
    const text = (d.name + " " + (d.desc || "")).toLowerCase();
    if (filters.q && !text.includes(filters.q.toLowerCase())) return false;

    if (filters.vegOnly && !d.veg) return false;
    if (filters.nonVegOnly && d.veg) return false;

    if (filters.spicyOnly && !d.spicy) return false;
    if (filters.nonSpicyOnly && d.spicy) return false;

    if (typeof d.price === "number" && d.price > (filters.price || derivedMaxPrice)) return false;
    return true;
  };

  if (!cuisine) return null;

  return (
    <div className="mb-10">
      {/* Header: gradient title + centered tabs */}
<div className="bb-meal-head flex-col items-center">
  <h3 className="bb-meal-title mb-3">Course Meal</h3>
  <div className="w-full flex justify-center">
    <SlidingTabs
      options={cuisineNames}
      value={selected}
      onChange={(val) => {
        setSelected(val);
        setFilters({
          q: "",
          vegOnly: false,
          nonVegOnly: false,
          spicyOnly: false,
          nonSpicyOnly: false,
          price: derivedMaxPrice,
        });
      }}
    />
  </div>
</div>


      {/* Filter bar */}
      <FilterBar onChange={setFilters} maxPrice={maxPriceForBar} />

      {/* Course cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {ORDER.map((key) => (
          <div key={key} className="bb-card p-5">
            <h4 className="bb-h2 mb-3">{LABELS[key]}</h4>

            <ul>
              {(cuisine.courses[key] || []).filter(match).map((d, i) => (
                <li key={i} className="bb-row py-3 flex items-start justify-between gap-6">
                  <div className="min-w-0">
                    <p className="font-semibold text-lg leading-6">{d.name}</p>
                    {d.desc && <p className="text-sm text-[color:var(--muted)]">{d.desc}</p>}
                    <div className="mt-2 flex items-center gap-2">
                      {typeof d.price === "number" && <span className="bb-chip">₹{d.price}</span>}
                      {d.veg && <span className="bb-badge green">Veg</span>}
                      {d.spicy && <span className="bb-badge red">Spicy</span>}
                    </div>
                  </div>

                  <MiniAddButton
                    item={{
                      id: `${cuisine.name}:${key}:${d.name}`,
                      name: `${d.name} — ${cuisine.name}`,
                      price: d.price || 0,
                      meta: key,
                    }}
                  />
                </li>
              ))}

              {(!cuisine.courses[key] || cuisine.courses[key].filter(match).length === 0) && (
                <li className="py-6 text-sm text-[color:var(--muted)]">No items match your filters.</li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
