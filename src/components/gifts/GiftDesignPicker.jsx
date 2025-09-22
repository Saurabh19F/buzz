export default function GiftAmountPicker({ amount, onChange }) {
  const presets = [500, 1000, 1500, 2000, 2500, 3000];

  return (
    <div className="mt-3">
      <div className="text-sm font-medium">Amount</div>
      <div className="mt-2 flex flex-wrap gap-2">
        {presets.map(v => (
          <button
            key={v}
            onClick={()=>onChange(v)}
            className={`px-3 py-2 rounded-xl border text-sm ${
              amount===v ? "bg-red-500 text-white border-transparent" : "border-white/10 hover:bg-white/5"
            }`}
          >
            ₹{v}
          </button>
        ))}
      </div>
      <div className="mt-3">
        <input
          type="number"
          min="200"
          step="50"
          value={amount}
          onChange={e=>onChange(+e.target.value)}
          className="bb-input w-full"
          placeholder="Custom amount (₹)"
        />
      </div>
    </div>
  );
}
