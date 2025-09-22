import MiniAddButton from "./MiniAddButton";

export default function DrinkCard({ name, type, img, price = 360 }) {
  return (
    <div className="bb-card overflow-hidden">
      <img src={img} alt={name} className="w-full h-44 object-cover" />
      <div className="p-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-xs text-[color:var(--muted)]">{type}</p>
          <div className="mt-2 bb-chip">₹{price}</div>
        </div>
        <MiniAddButton item={{ id:`drink:${name}`, name, price, meta:type }}/>
      </div>
    </div>
  );
}

