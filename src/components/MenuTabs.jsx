import { useState } from "react";
import CuisineCard from "./CuisineCard";
import DrinkCard from "./DrinkCard";
import MenuCourseViewer from "./MenuCourseViewer";
import FilterBar from "./FilterBar";
import CustomMealBuilder from "./CustomMealBuilder"; // ⬅️ NEW

export default function MenuTabs({ cuisines, drinks, specials }) {
  const [tab, setTab] = useState("cuisines");
  const [filters, setFilters] = useState({ q:"", veg:false, spicy:false, price:2500 });

  // Filter helper for drinks/specials items (have name/desc/price and optional veg/spicy)
  const match = (d) => {
    const text = (d.name + " " + (d.desc || "")).toLowerCase();
    if (filters.q && !text.includes(filters.q.toLowerCase())) return false;
    if (filters.veg && !d.veg) return false;
    if (filters.spicy && !d.spicy) return false;
    if (d.price != null && d.price > filters.price) return false;
    return true;
  };

  // pull cuisine names (if your objects have a different key, adjust here)
  const cuisineNames = (cuisines || []).map(c => c.name || c.title || "");

  return (
    <div>
      {/* Tabs */}
      <div className="flex justify-center mb-10">
        <div className="bb-tabs">
          {[
            {id:"cuisines", label:"7-Course Cuisines"},
            {id:"drinks",   label:"Drinks & Cocktails"},
            {id:"specials", label:"Chef Specials"},
            {id:"custom",   label:"Customized Meal"},     // ⬅️ NEW
          ].map(t => (
            <button
              key={t.id}
              data-active={tab===t.id}
              className="bb-tab"
              onClick={()=>setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {tab === "cuisines" && (
        <>
          <MenuCourseViewer cuisines={cuisines} />
          <h3 className="text-2xl font-semibold mb-4">Explore by Cuisine</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {cuisines.map((c, i) => <CuisineCard key={i} {...c} />)}
          </div>
        </>
      )}

      {tab === "drinks" && (
        <>
          <FilterBar onChange={setFilters} maxPrice={1500}/>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {drinks.filter(match).map((d, i) => <DrinkCard key={i} {...d} />)}
          </div>
        </>
      )}

      {tab === "specials" && (
        <>
          <FilterBar onChange={setFilters} maxPrice={3000}/>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {specials.filter(match).map((s, i) => (
              <CuisineCard key={i} name={s.name} desc={s.desc} img={s.img} samplePrice={s.price || 600} />
            ))}
          </div>
        </>
      )}

      {tab === "custom" && (
        <div className="mt-2">
          <CustomMealBuilder
            cuisinesList={cuisineNames.length ? cuisineNames : undefined}
            onAdd={(item) => {
              // plug into your cart state here
              console.log("ADD TO CART:", item);
              alert(`Added: ${item.cuisine} • ${item.protein} • ₹${item.price}`);
            }}
          />
        </div>
      )}
    </div>
  );
}
