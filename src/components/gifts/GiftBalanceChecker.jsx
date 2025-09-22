import { useState } from "react";

export default function GiftBalanceChecker() {
  const [card, setCard] = useState("");
  const [pin, setPin] = useState("");
  const [result, setResult] = useState(null);

  // mock lookup – replace with your API later
  const check = () => {
    if (card.trim().length < 8) return setResult({ error: "Enter a valid card number." });
    // pseudo-balance for demo:
    const ending = parseInt(card.slice(-2), 10) || 37;
    const balance = 500 + ((ending * 37) % 2500);
    setResult({ balance });
  };

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-3 mt-3">
        <input className="bb-input" placeholder="Card Number" value={card} onChange={e=>setCard(e.target.value)} />
        <input className="bb-input" placeholder="PIN (if any)" value={pin} onChange={e=>setPin(e.target.value)} />
      </div>
      <button className="bb-btn mt-3" onClick={check}>Check Balance</button>

      {result && (
        <div className="mt-4 rounded-xl bg-white/5 p-4">
          {"error" in result ? (
            <div className="text-red-400 text-sm">{result.error}</div>
          ) : (
            <div className="text-lg"><span className="text-white/70">Balance:</span> ₹{result.balance}</div>
          )}
        </div>
      )}
    </div>
  );
}
