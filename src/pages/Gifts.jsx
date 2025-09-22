import { useState } from "react";
import { motion } from "framer-motion";
import GiftAmountPicker from "../components/gifts/GiftAmountPicker";
import GiftDesignPicker from "../components/gifts/GiftDesignPicker";
import GiftBalanceChecker from "../components/gifts/GiftBalanceChecker";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: .4 } }
};

export default function Gifts() {
  const [tab, setTab] = useState("egift"); // egift | physical | balance | bulk
  const [design, setDesign] = useState("classic-red");
  const [amount, setAmount] = useState(1000);
  const [qty, setQty] = useState(1);

  // simple cart mock – replace with your cart state later
  const addToCart = (payload) => {
    const cart = JSON.parse(localStorage.getItem("bb_cart") || "[]");
    cart.push({ type: "giftcard", ...payload, id: Date.now() });
    localStorage.setItem("bb_cart", JSON.stringify(cart));
    alert("Gift card added to cart!");
  };

  return (
    <main className="bb-wrap py-12 text-white">
      <motion.div initial="hidden" animate="show" variants={fadeUp} className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">Gifts & Gift Cards</h1>
        <p className="mt-2 text-white/70">Share the Buzz & Barrel flavor — perfect for friends, family, and teams.</p>
      </motion.div>

      {/* Tabs */}
      <div className="mt-8 flex justify-center">
        <div className="bb-tabs">
          {[
            {id:"egift", label:"E-Gift Card"},
            {id:"physical", label:"Physical Gift Card"},
            {id:"balance", label:"Check Balance"},
            {id:"bulk", label:"Corporate / Bulk"},
          ].map(t => (
            <button key={t.id} className="bb-tab" data-active={tab===t.id} onClick={()=>setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Panels */}
      {tab==="egift" && (
        <section className="mt-10 grid md:grid-cols-2 gap-8">
          {/* preview + choose design */}
          <div className="bb-card p-6">
            <h3 className="text-xl font-semibold">Choose a Design</h3>
            <p className="text-white/70 text-sm mt-1">Your recipient will get this artwork in their email.</p>
            <GiftDesignPicker value={design} onChange={setDesign} />
          </div>

          {/* details */}
          <div className="bb-card p-6">
            <h3 className="text-xl font-semibold">Card Details</h3>
            <GiftAmountPicker amount={amount} onChange={setAmount} />
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              <label className="text-sm">
                Quantity
                <input type="number" min="1" value={qty} onChange={e=>setQty(+e.target.value)} className="bb-input mt-1 w-full"/>
              </label>
              <label className="text-sm">
                Schedule (optional)
                <input type="date" className="bb-input mt-1 w-full"/>
              </label>
            </div>

            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              <label className="text-sm">
                Recipient Email
                <input type="email" placeholder="friend@email.com" className="bb-input mt-1 w-full" required/>
              </label>
              <label className="text-sm">
                Your Name
                <input type="text" placeholder="From" className="bb-input mt-1 w-full" />
              </label>
            </div>
            <label className="text-sm block mt-3">
              Message (optional)
              <textarea rows="3" className="bb-input mt-1 w-full" placeholder="Add a note…" />
            </label>

            <div className="mt-6 flex items-center justify-between">
              <div className="text-2xl font-extrabold">₹{amount * qty}</div>
              <button
                className="bb-btn px-6"
                onClick={()=>addToCart({ mode:"egift", design, amount, qty })}
              >
                Add E-Gift to Cart
              </button>
            </div>
          </div>
        </section>
      )}

      {tab==="physical" && (
        <section className="mt-10 grid md:grid-cols-2 gap-8">
          <div className="bb-card p-6">
            <h3 className="text-xl font-semibold">Design</h3>
            <GiftDesignPicker value={design} onChange={setDesign} showEmailBadge={false}/>
          </div>

          <div className="bb-card p-6">
            <h3 className="text-xl font-semibold">Shipping & Amount</h3>
            <GiftAmountPicker amount={amount} onChange={setAmount} />
            <div className="grid sm:grid-cols-2 gap-3 mt-4">
              <label className="text-sm">
                Quantity
                <input type="number" min="1" value={qty} onChange={e=>setQty(+e.target.value)} className="bb-input mt-1 w-full"/>
              </label>
              <label className="text-sm">
                Recipient Name
                <input className="bb-input mt-1 w-full" placeholder="Full name"/>
              </label>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 mt-3">
              <label className="text-sm">
                Address Line 1
                <input className="bb-input mt-1 w-full"/>
              </label>
              <label className="text-sm">
                Address Line 2
                <input className="bb-input mt-1 w-full"/>
              </label>
            </div>
            <div className="grid sm:grid-cols-3 gap-3 mt-3">
              <label className="text-sm">
                City
                <input className="bb-input mt-1 w-full"/>
              </label>
              <label className="text-sm">
                State
                <input className="bb-input mt-1 w-full"/>
              </label>
              <label className="text-sm">
                PIN
                <input className="bb-input mt-1 w-full"/>
              </label>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="text-2xl font-extrabold">₹{amount * qty}</div>
              <button
                className="bb-btn px-6"
                onClick={()=>addToCart({ mode:"physical", design, amount, qty })}
              >
                Add Physical Card
              </button>
            </div>
          </div>
        </section>
      )}

      {tab==="balance" && (
        <section className="mt-10 grid md:grid-cols-2 gap-8">
          <div className="bb-card p-6">
            <h3 className="text-xl font-semibold">Check your Gift Card Balance</h3>
            <p className="text-white/70 text-sm mt-1">Enter your card number and PIN (if applicable).</p>
            <GiftBalanceChecker />
          </div>
          <div className="bb-card p-6">
            <h3 className="text-xl font-semibold">Need Help?</h3>
            <ul className="list-disc pl-5 text-white/80 space-y-2 mt-3 text-sm">
              <li>For lost or stolen cards, contact support.</li>
              <li>Cards are redeemable at participating Buzz & Barrel locations and online.</li>
              <li>Balances are non-refundable and do not expire.</li>
            </ul>
          </div>
        </section>
      )}

      {tab==="bulk" && (
        <section className="mt-10 grid md:grid-cols-2 gap-8">
          <div className="bb-card p-6">
            <h3 className="text-xl font-semibold">Corporate / Bulk Orders</h3>
            <p className="text-white/70 text-sm mt-1">Reward teams and clients with Buzz & Barrel gift cards.</p>
            <form className="mt-4 grid gap-3">
              <input className="bb-input" placeholder="Company Name" />
              <input className="bb-input" placeholder="Contact Person" />
              <input className="bb-input" placeholder="Email" type="email" />
              <input className="bb-input" placeholder="Phone" />
              <div className="grid sm:grid-cols-2 gap-3">
                <input className="bb-input" placeholder="Approx. Quantity" type="number" />
                <input className="bb-input" placeholder="Approx. Budget (₹)" type="number" />
              </div>
              <textarea className="bb-input" rows="4" placeholder="Notes / Requirements" />
              <button className="bb-btn w-full sm:w-auto px-6">Request Quote</button>
            </form>
          </div>
          <div className="bb-card p-6">
            <h3 className="text-xl font-semibold">Why choose gift cards?</h3>
            <ul className="list-disc pl-5 text-white/80 space-y-2 mt-3 text-sm">
              <li>Flexible denominations and designs.</li>
              <li>Volume discounts for large orders.</li>
              <li>Digital delivery or physical fulfillment.</li>
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
