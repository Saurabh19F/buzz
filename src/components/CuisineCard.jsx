import MiniAddButton from "./MiniAddButton";

export default function CuisineCard({ name, desc, img, samplePrice = 420 }) {
  return (
    <div className="bb-card overflow-hidden">
      <img src={img} alt={name} className="w-full h-44 object-cover" />
      <div className="p-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm text-[color:var(--muted)]">{desc}</p>
          <div className="mt-2 bb-chip">From ₹{samplePrice}</div>
        </div>
        <MiniAddButton item={{ id:`cuisine:${name}`, name:`Chef's Pick — ${name}`, price: samplePrice, meta: "Cuisine" }}/>
      </div>
    </div>
  );
}
