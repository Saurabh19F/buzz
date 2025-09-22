// src/components/CustomMealBuilder.jsx
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

/** ----------------------------------------------------------------
 * Per-cuisine config: options + recommended dishes to preview
 * You can keep extending this easily.
 * ---------------------------------------------------------------- */
const CUISINE_CONFIG = {
  Italian: {
    bases: [
      { id: "penne", label: "Penne Pasta" },
      { id: "spaghetti", label: "Spaghetti" },
      { id: "risotto", label: "Parmesan Risotto" },
      { id: "greens", label: "Arugula Greens" },
    ],
    proteins: [
      { id: "chicken", label: "Grilled Chicken", price: 90 },
      { id: "meatballs", label: "Beef Meatballs", price: 120 },
      { id: "shrimp", label: "Garlic Shrimp", price: 130 },
      { id: "paneer", label: "Paneer (veg)", price: 80 },
      { id: "veg", label: "Roasted Veg", price: 0 },
    ],
    toppings: [
      { id: "parmesan", label: "Parmesan", price: 15 },
      { id: "olives", label: "Olives", price: 10 },
      { id: "basil", label: "Fresh Basil", price: 0 },
      { id: "sun-dried", label: "Sun-dried Tomato", price: 20 },
      { id: "cherry", label: "Cherry Tomato", price: 10 },
    ],
    sauces: [
      { id: "marinara", label: "Marinara", price: 0 },
      { id: "alfredo", label: "Alfredo", price: 20 },
      { id: "pesto", label: "Pesto", price: 20 },
      { id: "arrabbiata", label: "Arrabbiata (spicy)", price: 10, spicy: true },
    ],
    dishes: [
      {
        name: "Penne Arrabbiata",
        desc: "Spicy tomato, basil, parmesan.",
        img: "https://images.unsplash.com/photo-1604908554044-0f89c4d94b7e?q=80&w=1200&auto=format&fit=crop",
        price: 340, spicy: true, veg: true
      },
      {
        name: "Shrimp Alfredo",
        desc: "Creamy alfredo, garlic shrimp.",
        img: "https://images.unsplash.com/photo-1605478907651-8b561b50a3e1?q=80&w=1200&auto=format&fit=crop",
        price: 460
      },
      {
        name: "Pesto Chicken Risotto",
        desc: "Parmesan risotto, pesto, chicken.",
        img: "https://images.unsplash.com/photo-1604908176997-5c0b8e0a9c3a?q=80&w=1200&auto=format&fit=crop",
        price: 420
      }
    ]
  },

  Indian: {
    bases: [
      { id: "jeera", label: "Jeera Rice" },
      { id: "basmati", label: "Basmati Rice" },
      { id: "naan", label: "Butter Naan" },
      { id: "salad", label: "Kachumber Salad" },
    ],
    proteins: [
      { id: "chicken-tikka", label: "Chicken Tikka", price: 110 },
      { id: "paneer-tikka", label: "Paneer Tikka", price: 90 },
      { id: "lamb", label: "Lamb Rogan", price: 140 },
      { id: "veg", label: "Mixed Veg", price: 0 },
    ],
    toppings: [
      { id: "onion", label: "Pickled Onion", price: 0 },
      { id: "mint", label: "Mint Leaves", price: 0 },
      { id: "raita", label: "Raita", price: 20 },
      { id: "cashew", label: "Toasted Cashews", price: 20 },
      { id: "green-chilli", label: "Green Chilli", price: 5, spicy: true },
    ],
    sauces: [
      { id: "makhani", label: "Makhani (butter)", price: 20 },
      { id: "korma", label: "Korma (mild)", price: 15 },
      { id: "tikka", label: "Tikka Masala", price: 20 },
      { id: "vindaloo", label: "Vindaloo (hot)", price: 25, spicy: true },
    ],
    dishes: [
      {
        name: "Paneer Tikka Masala Bowl",
        desc: "Basmati, tikka gravy, raita, cashews.",
        img: "https://images.unsplash.com/photo-1625944524506-4609b2560f84?q=80&w=1200&auto=format&fit=crop",
        price: 380, veg: true
      },
      {
        name: "Butter Chicken + Naan",
        desc: "Makhani gravy, jeera rice, mint.",
        img: "https://images.unsplash.com/photo-1596797038530-2c1072297d97?q=80&w=1200&auto=format&fit=crop",
        price: 420
      },
      {
        name: "Lamb Vindaloo",
        desc: "Spicy vindaloo, basmati, onion salad.",
        img: "https://images.unsplash.com/photo-1604908553891-6c2b8d2c5ba1?q=80&w=1200&auto=format&fit=crop",
        price: 520, spicy: true
      }
    ]
  },

  Japanese: {
    bases: [
      { id: "sushi-rice", label: "Sushi Rice" },
      { id: "ramen", label: "Ramen Noodles" },
      { id: "udon", label: "Udon Noodles" },
      { id: "greens", label: "Shredded Greens" },
    ],
    proteins: [
      { id: "salmon", label: "Salmon", price: 140 },
      { id: "tuna", label: "Tuna", price: 150 },
      { id: "chicken-katsu", label: "Chicken Katsu", price: 100 },
      { id: "tofu", label: "Tofu", price: 0 },
      { id: "shrimp-tempura", label: "Shrimp Tempura", price: 130 },
    ],
    toppings: [
      { id: "nori", label: "Nori", price: 0 },
      { id: "sesame", label: "Sesame", price: 0 },
      { id: "edamame", label: "Edamame", price: 20 },
      { id: "avocado", label: "Avocado", price: 30 },
      { id: "mayo", label: "Spicy Mayo", price: 15, spicy: true },
      { id: "wasabi", label: "Wasabi", price: 5, spicy: true },
    ],
    sauces: [
      { id: "soy", label: "Soy Sauce", price: 0 },
      { id: "teriyaki", label: "Teriyaki", price: 10 },
      { id: "ponzu", label: "Ponzu", price: 10 },
    ],
    dishes: [
      {
        name: "Salmon Poke Bowl",
        desc: "Sushi rice, avocado, sesame, ponzu.",
        img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop",
        price: 520
      },
      {
        name: "Katsu Udon",
        desc: "Udon broth, chicken katsu, nori.",
        img: "https://images.unsplash.com/photo-1617191513974-4a4c85aa0d5e?q=80&w=1200&auto=format&fit=crop",
        price: 480
      },
      {
        name: "Tempura Ramen",
        desc: "Ramen noodles, shrimp tempura, soy.",
        img: "https://images.unsplash.com/photo-1548940740-204726a19be3?q=80&w=1200&auto=format&fit=crop",
        price: 510
      }
    ]
  },

  Mexican: {
    bases: [
      { id: "rice", label: "Cilantro Rice" },
      { id: "chips", label: "Tortilla Chips" },
      { id: "greens", label: "Romaine Greens" },
      { id: "tortilla", label: "Flour Tortilla" },
    ],
    proteins: [
      { id: "pollo", label: "Pollo Asado", price: 90 },
      { id: "carne", label: "Carne Asada", price: 130 },
      { id: "carnitas", label: "Carnitas", price: 110 },
      { id: "shrimp", label: "Shrimp", price: 120 },
      { id: "veggies", label: "Fajita Veg", price: 0 },
    ],
    toppings: [
      { id: "pico", label: "Pico de Gallo", price: 0 },
      { id: "corn", label: "Charred Corn", price: 15 },
      { id: "guac", label: "Guacamole", price: 40 },
      { id: "queso", label: "Queso", price: 30 },
      { id: "jalapeno", label: "Jalapeño", price: 10, spicy: true },
      { id: "crema", label: "Crema", price: 10 },
      { id: "cheese", label: "Cheddar", price: 15 },
    ],
    sauces: [
      { id: "salsa-roja", label: "Salsa Roja", price: 0, spicy: true },
      { id: "salsa-verde", label: "Salsa Verde", price: 0 },
      { id: "chipotle", label: "Chipotle Crema", price: 10 },
    ],
    dishes: [
      {
        name: "Carne Asada Burrito",
        desc: "Rice, beans, queso, guac.",
        img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
        price: 450
      },
      {
        name: "Shrimp Tacos",
        desc: "Corn salsa, crema, jalapeño.",
        img: "https://images.unsplash.com/photo-1617191518005-0c2f7ae3e3b2?q=80&w=1200&auto=format&fit=crop",
        price: 420, spicy: true
      },
      {
        name: "Chicken Nacho Bowl",
        desc: "Chips, queso, pico, cheddar.",
        img: "https://images.unsplash.com/photo-1582456891925-0f2b3e7d1bde?q=80&w=1200&auto=format&fit=crop",
        price: 390
      }
    ]
  },

  Thai: {
    bases: [
      { id: "jasmine", label: "Jasmine Rice" },
      { id: "pad-thai", label: "Pad Thai Noodles" },
      { id: "rice-noodles", label: "Rice Noodles" },
      { id: "greens", label: "Fresh Greens" },
    ],
    proteins: [
      { id: "chicken", label: "Chicken", price: 80 },
      { id: "prawn", label: "Prawns", price: 120 },
      { id: "tofu", label: "Tofu", price: 0 },
      { id: "beef", label: "Beef", price: 130 },
    ],
    toppings: [
      { id: "peanuts", label: "Roasted Peanuts", price: 10 },
      { id: "lime", label: "Fresh Lime", price: 0 },
      { id: "basil", label: "Thai Basil", price: 0 },
      { id: "chili-flakes", label: "Chili Flakes", price: 5, spicy: true },
      { id: "sprouts", label: "Bean Sprouts", price: 10 },
    ],
    sauces: [
      { id: "green-curry", label: "Green Curry", price: 25, spicy: true },
      { id: "red-curry", label: "Red Curry", price: 25, spicy: true },
      { id: "sweet-chili", label: "Sweet Chili", price: 10 },
      { id: "peanut-sauce", label: "Peanut Sauce", price: 15 },
    ],
    dishes: [
      {
        name: "Pad Thai",
        desc: "Rice noodles, peanuts, sprouts.",
        img: "https://images.unsplash.com/photo-1625944539161-2a7b77aad8f5?q=80&w=1200&auto=format&fit=crop",
        price: 420
      },
      {
        name: "Green Curry Bowl",
        desc: "Jasmine rice, chicken, basil.",
        img: "https://images.unsplash.com/photo-1604908174108-8a4efe6a4a2b?q=80&w=1200&auto=format&fit=crop",
        price: 440, spicy: true
      },
      {
        name: "Red Curry Prawns",
        desc: "Rice noodles, lime, chili.",
        img: "https://images.unsplash.com/photo-1605478053369-9b8d3e595c5e?q=80&w=1200&auto=format&fit=crop",
        price: 520, spicy: true
      }
    ]
  },
};

/** generic sizes shared across cuisines */
const SIZES = [
  { id: "regular", label: "Regular", base: 240 },
  { id: "large", label: "Large", base: 300 },
];
const SPICE_LEVELS = ["Mild","Medium","Hot","Extra Hot"];

export default function CustomMealBuilder({
  cuisinesList, // optional override from parent
  onAdd = (p)=>console.log("ADD TO CART", p)
}) {
  const cuisineKeys = cuisinesList?.length ? cuisinesList : Object.keys(CUISINE_CONFIG);
  const [cuisine, setCuisine] = useState(cuisineKeys[0]);

  // dynamic option sets driven by cuisine
  const [bases, setBases] = useState(CUISINE_CONFIG[cuisine].bases);
  const [proteins, setProteins] = useState(CUISINE_CONFIG[cuisine].proteins);
  const [toppingsAll, setToppingsAll] = useState(CUISINE_CONFIG[cuisine].toppings);
  const [sauces, setSauces] = useState(CUISINE_CONFIG[cuisine].sauces);

  // user selections
  const [base, setBase] = useState(bases[0].id);
  const [size, setSize] = useState(SIZES[0].id);
  const [protein, setProtein] = useState(proteins[0].id);
  const [spice, setSpice] = useState(SPICE_LEVELS[1]);
  const [toppings, setToppings] = useState([]);
  const [sauce, setSauce] = useState(sauces[0].id);
  const [customTop, setCustomTop] = useState("");

  // when cuisine changes, swap option sets + reset invalid selections
  useEffect(() => {
    const cfg = CUISINE_CONFIG[cuisine];
    setBases(cfg.bases);
    setProteins(cfg.proteins);
    setToppingsAll(cfg.toppings);
    setSauces(cfg.sauces);

    setBase(cfg.bases[0].id);
    setProtein(cfg.proteins[0].id);
    setToppings([]);
    setSauce(cfg.sauces[0].id);
  }, [cuisine]);

  const toggleTop = (id) =>
    setToppings((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));

  const addCustomTop = () => {
    const name = customTop.trim();
    if (!name) return;
    const id = name.toLowerCase().replace(/\s+/g, "-");
    if (toppingsAll.some((t) => t.id === id)) { setCustomTop(""); return; }
    setToppingsAll((prev) => [...prev, { id, label: name, price: 20 }]);
    setToppings((t) => [...t, id]);
    setCustomTop("");
  };

  // price
  const price = useMemo(() => {
    const sizeBase = SIZES.find((s) => s.id === size)?.base ?? 0;
    const proteinAdd = proteins.find((p) => p.id === protein)?.price ?? 0;
    const sauceAdd = sauces.find((s) => s.id === sauce)?.price ?? 0;
    const topAdd = toppings
      .map((id) => toppingsAll.find((t) => t.id === id)?.price ?? 0)
      .reduce((a, b) => a + b, 0);
    return sizeBase + proteinAdd + sauceAdd + topAdd;
  }, [size, protein, sauce, toppings, toppingsAll, proteins, sauces]);

  const summary = useMemo(
    () => ({
      cuisine,
      base: bases.find((b) => b.id === base)?.label,
      size: SIZES.find((s) => s.id === size)?.label,
      protein: proteins.find((p) => p.id === protein)?.label,
      sauce: sauces.find((s) => s.id === sauce)?.label,
      spice,
      toppings: toppings
        .map((id) => toppingsAll.find((t) => t.id === id)?.label)
        .filter(Boolean),
      price,
    }),
    [cuisine, base, size, protein, sauce, spice, toppings, toppingsAll, bases, proteins, sauces, price]
  );

  const dishes = CUISINE_CONFIG[cuisine].dishes;

  return (
    <section className="mt-2">
      {/* Cuisine switcher */}
      <Card title="Cuisine">
        <div className="flex flex-wrap gap-2">
          {cuisineKeys.map((c) => (
            <button
              key={c}
              onClick={() => setCuisine(c)}
              className={`px-3 py-2 rounded-xl border text-sm ${
                c === cuisine
                  ? "bg-red-500 text-white border-transparent"
                  : "border-white/10 hover:bg-white/5"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Card>

      {/* Recommended dishes preview (changes with cuisine) */}
      <div className="grid gap-6 md:grid-cols-3 mt-6">
        {dishes.map((d, i) => (
          <div key={i} className="bb-card overflow-hidden">
            <img src={d.img} alt={d.name} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h4 className="font-semibold">{d.name}</h4>
              <p className="text-white/70 text-sm mt-1">{d.desc}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-white/80 font-medium">₹{d.price}</span>
                <button
                  className="bb-soft text-sm"
                  onClick={() => {
                    // quick-fill builder with a sensible combo
                    setProtein(proteins[0]?.id ?? protein);
                    setBase(bases[0]?.id ?? base);
                  }}
                >
                  Quick Fill
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Builder rows */}
      <div className="grid gap-6 md:grid-cols-2 mt-6">
        <Card title="Choose Your Base">
          <div className="grid sm:grid-cols-2 gap-2">
            {bases.map((b) => (
              <label key={b.id} className="bb-choice">
                <input
                  type="radio"
                  name="base"
                  className="peer sr-only"
                  checked={base === b.id}
                  onChange={() => setBase(b.id)}
                />
                <span className="bb-choice-ui">{b.label}</span>
              </label>
            ))}
          </div>
        </Card>

        <Card title="Size">
          <div className="flex flex-wrap gap-2">
            {SIZES.map((s) => (
              <label key={s.id} className="bb-choice">
                <input
                  type="radio"
                  name="size"
                  className="peer sr-only"
                  checked={size === s.id}
                  onChange={() => setSize(s.id)}
                />
                <span className="bb-choice-ui">
                  {s.label} • ₹{s.base}
                </span>
              </label>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mt-6">
        <Card title="Protein">
          <div className="grid sm:grid-cols-2 gap-2">
            {proteins.map((p) => (
              <label key={p.id} className="bb-choice">
                <input
                  type="radio"
                  name="protein"
                  className="peer sr-only"
                  checked={protein === p.id}
                  onChange={() => setProtein(p.id)}
                />
                <span className="bb-choice-ui">
                  {p.label} {p.price ? `• ₹${p.price}` : "(included)"}
                </span>
              </label>
            ))}
          </div>
        </Card>

        <Card title="Sauce">
          <div className="grid sm:grid-cols-2 gap-2">
            {sauces.map((s) => (
              <label key={s.id} className="bb-choice">
                <input
                  type="radio"
                  name="sauce"
                  className="peer sr-only"
                  checked={sauce === s.id}
                  onChange={() => setSauce(s.id)}
                />
                <span className="bb-choice-ui">
                  {s.label} {s.price ? `• ₹${s.price}` : ""}
                </span>
              </label>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mt-6">
        <Card title="Spice Level">
          <div className="flex flex-wrap gap-2">
            {SPICE_LEVELS.map((s) => (
              <button
                key={s}
                onClick={() => setSpice(s)}
                className={`px-3 py-2 rounded-xl border text-sm ${
                  s === spice
                    ? "bg-red-500 text-white border-transparent"
                    : "border-white/10 hover:bg-white/5"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </Card>

        <Card title="Toppings (add your own)">
          <div className="flex flex-wrap gap-2">
            {toppingsAll.map((t) => (
              <button
                key={t.id}
                onClick={() => toggleTop(t.id)}
                className={`px-3 py-2 rounded-xl border text-sm ${
                  toppings.includes(t.id)
                    ? "bg-red-500 text-white border-transparent"
                    : "border-white/10 hover:bg-white/5"
                }`}
                title={`₹${t.price || 0}`}
              >
                {t.label}
                {t.price ? ` • ₹${t.price}` : ""}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <input
              value={customTop}
              onChange={(e) => setCustomTop(e.target.value)}
              placeholder="Add your own topping (e.g., Sun-dried Tomato)"
              className="bb-input flex-1"
            />
            <button onClick={addCustomTop} className="bb-btn">
              Add
            </button>
          </div>
        </Card>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bb-card mt-6 p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div className="text-sm text-white/80">
          <div><span className="font-semibold">Cuisine:</span> {summary.cuisine}</div>
          <div><span className="font-semibold">Base:</span> {summary.base} • <span className="font-semibold">Size:</span> {summary.size}</div>
          <div><span className="font-semibold">Protein:</span> {summary.protein} • <span className="font-semibold">Sauce:</span> {summary.sauce}</div>
          <div><span className="font-semibold">Spice:</span> {summary.spice}</div>
          <div><span className="font-semibold">Toppings:</span> {summary.toppings.length ? summary.toppings.join(", ") : "None"}</div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-2xl font-extrabold">₹{summary.price}</div>
          <button className="bb-btn px-6" onClick={() => onAdd(summary)}>
            Add to Cart
          </button>
        </div>
      </motion.div>
    </section>
  );
}

function Card({ title, children }) {
  return (
    <div className="bb-card p-5">
      <h4 className="text-lg font-semibold">{title}</h4>
      <div className="mt-3">{children}</div>
    </div>
  );
}
