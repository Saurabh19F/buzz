import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import AnnouncementBar from "../components/AnnouncementBar";
// If you want to use the separate component version later, uncomment this:
// import BuildYourMeal from "../components/BuildYourMeal";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [.22,.8,.22,1] } }
};
const fadeStagger = { show: { transition: { staggerChildren: 0.08 } } };

export default function Home() {
  // parallax on hero text as user scrolls
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 400], [0, -60]);

  return (
    <main className="relative">
      {/* Sticky announcement */}
      <AnnouncementBar />

      {/* HERO */}
      <section className="relative min-h-[78vh] grid place-items-center overflow-hidden pt-16">
        {/* bg image */}
        <motion.img
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1604467715878-83e57e8bc1b2?q=80&w=1600&auto=format&fit=crop"
          alt="Fresh grill"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* content */}
        <motion.div
          style={{ y: yHero }}
          className="relative z-10 bb-wrap text-center"
          initial="hidden"
          animate="show"
          variants={fadeStagger}
        >
          <motion.h1 className="text-5xl md:text-6xl font-extrabold leading-tight" variants={fadeUp}>
            Fresh. Fired.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              Made Right Now.
            </span>
          </motion.h1>
          <motion.p className="mt-3 max-w-2xl mx-auto text-lg text-gray-200" variants={fadeUp}>
            Build your perfect bowl, burrito, or salad with bold flavors and real ingredients.
          </motion.p>
          <motion.div className="mt-6 flex items-center justify-center gap-3" variants={fadeUp}>
            <Link to="/menu" className="bb-btn px-6 py-3 text-base">Order Now</Link>
            <Link to="/contact" className="bb-soft px-6 py-3 text-base">Find a Location</Link>
          </motion.div>
        </motion.div>

        {/* wave divider */}
        <svg className="absolute -bottom-px w-[140%] h-24 text-[color:var(--bg)]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.76,22.16,103.77,29.46,158,17.39,70.36-15.71,136.74-57.17,207.1-73,73.54-16.48,147.5,1.33,218.9,23.2,69.57,21.35,138.13,47.27,209.88,49.88,36.52,1.34,72.17-5.52,107.24-15.3,47.84-13.29,95.29-31.24,143.78-35.27V0Z" fill="currentColor"/>
        </svg>
      </section>

      {/* SIGNATURE ITEMS */}
      <section className="bb-wrap py-14">
        <div className="flex items-end justify-between">
          <h2 className="bb-h1">Signature Favorites</h2>
          <Link to="/menu" className="bb-soft">View Full Menu</Link>
        </div>

        <motion.div
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}
          variants={fadeStagger}
        >
          {[
            {
              name: "Fire-Grilled Chicken Bowl",
              img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
              desc: "Cilantro-lime rice, black beans, pico, crema."
            },
            {
              name: "Baja Shrimp Tacos",
              img: "https://images.unsplash.com/photo-1617191518005-0c2f7ae3e3b2?q=80&w=1200&auto=format&fit=crop",
              desc: "Hand-pressed tortillas, slaw, chipotle aioli."
            },
            {
              name: "Carne Asada Burrito",
              img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
              desc: "Grilled steak, rice, beans, queso, guac."
            }
          ].map((card, i) => (
            <motion.article key={i} className="bb-card overflow-hidden" variants={fadeUp}>
              <img src={card.img} alt={card.name} className="w-full h-56 object-cover"/>
              <div className="p-5">
                <h3 className="text-xl font-semibold">{card.name}</h3>
                <p className="text-[color:var(--muted)] mt-1">{card.desc}</p>
                <div className="mt-4">
                  <Link to="/menu" className="bb-btn">Customize</Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* BUILD YOUR MEAL (steps) */}
      <section className="py-14 bg-[color:var(--panel)]/40 border-y border-white/10">
        <div className="bb-wrap">
          <h2 className="bb-h1 text-center">Build Your Meal</h2>
          <p className="text-center text-[color:var(--muted)] mt-2">Four easy steps to delicious.</p>

          <motion.div
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}
            variants={fadeStagger}
          >
            {[
              { n: "1", t: "Choose Your Base", d: "Cilantro rice, lime rice, greens, or chips." },
              { n: "2", t: "Add a Protein", d: "Chicken, steak, shrimp, paneer, veggies." },
              { n: "3", t: "Top It Off", d: "Pico, corn salsa, guac, queso, crema." },
              { n: "4", t: "Make It Yours", d: "Heat level and extras, your way." },
            ].map((s, i) => (
              <motion.div key={i} className="bb-card p-6 text-center" variants={fadeUp}>
                <div className="mx-auto w-12 h-12 grid place-items-center rounded-full bg-red-600 text-white text-xl font-bold">{s.n}</div>
                <h3 className="text-lg font-semibold mt-3">{s.t}</h3>
                <p className="text-[color:var(--muted)] mt-1">{s.d}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-8">
            <Link to="/menu" className="bb-btn px-6 py-3 text-base">Start Building</Link>
          </div>
        </div>
      </section>

      {/* REWARDS / APP BANNER */}
      <section className="bb-wrap py-14">
        <motion.div
          className="bb-card p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center overflow-hidden"
          initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={fadeUp}
        >
          <img
            src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1200&auto=format&fit=crop"
            alt="Rewards"
            className="w-full h-64 object-cover rounded-xl"
          />
          <div>
            <h3 className="text-3xl font-extrabold">Rewards That Taste Better</h3>
            <p className="mt-2 text-[color:var(--muted)]">
              Earn points every time you order. Free meals, birthday treats, and exclusive drops.
            </p>
            <form className="mt-5 flex gap-3">
              <input type="email" required placeholder="Email for early access" className="bb-input flex-1" />
              <button className="bb-btn px-5">Join</button>
            </form>
            <p className="text-xs text-[color:var(--muted)] mt-2">By joining you agree to receive updates. Unsubscribe any time.</p>
          </div>
        </motion.div>
      </section>

      {/* LOCATIONS */}
      <section className="py-14 bg-[color:var(--panel)]/40 border-y border-white/10">
        <div className="bb-wrap">
          <div className="flex items-end justify-between">
            <h2 className="bb-h1">Locations</h2>
            <Link to="/contact" className="bb-soft">See All</Link>
          </div>

          <motion.div
            className="mt-8 grid gap-6 lg:grid-cols-2"
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}
            variants={fadeStagger}
          >
            <motion.div className="bb-card p-6" variants={fadeUp}>
              <h3 className="text-xl font-semibold">Nearest Store</h3>
              <p className="text-[color:var(--muted)] mt-1">MG Road, Gurugram • Open until 11:00 PM</p>
              <div className="mt-4 flex gap-3">
                <Link to="/contact" className="bb-btn">Directions</Link>
                <Link to="/menu" className="bb-soft">Order Pickup</Link>
              </div>
            </motion.div>

            <motion.div className="bb-card overflow-hidden" variants={fadeUp}>
              <img
                src="https://images.unsplash.com/photo-1502920917128-1aa500764ce7?q=80&w=1400&auto=format&fit=crop"
                alt="Map"
                className="w-full h-72 object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CATERING / GROUPS */}
      <section className="bb-wrap py-14">
        <motion.div
          className="relative overflow-hidden bb-card p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center"
          initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={fadeUp}
        >
          <img
            src="https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1200&auto=format&fit=crop"
            alt="Catering spread"
            className="w-full h-64 object-cover rounded-xl"
          />
          <div>
            <h3 className="text-3xl font-extrabold">Events & Catering</h3>
            <p className="mt-2 text-[color:var(--muted)]">
              From office lunches to big celebrations — we bring the fiesta. Set menus or build-your-own bars.
            </p>
            <div className="mt-5 flex gap-3">
              <Link to="/contact" className="bb-btn">Get a Quote</Link>
              <Link to="/menu" className="bb-soft">Catering Menu</Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SOCIAL STRIP */}
      <section className="py-10 bg-[color:var(--panel)]/40 border-y border-white/10">
        <div className="bb-wrap">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold">@buzzandbarrel</h3>
            <a href="#" className="bb-soft">Follow</a>
          </div>
          <motion.div
            className="mt-6 grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-6"
            initial="hidden" whileInView="show" viewport={{ once: true }}
            variants={fadeStagger}
          >
            {[
              "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85",
              "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
              "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
              "https://images.unsplash.com/photo-1543353071-087092ec393b",
              "https://images.unsplash.com/photo-1544025162-7876a58e0a4b",
              "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
            ].map((u, i) => (
              <motion.img
                key={i}
                src={`${u}?q=80&w=600&auto=format&fit=crop`}
                alt=""
                className="h-32 w-full object-cover rounded-lg"
                variants={fadeUp}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bb-wrap py-14">
        <motion.div
          className="bb-card p-8 md:p-10 text-center"
          initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={fadeUp}
        >
          <h3 className="text-3xl font-extrabold">Stay in the Flavor Loop</h3>
          <p className="mt-2 text-[color:var(--muted)]">New sauces, seasonal specials, and member perks.</p>
          <form className="mt-5 max-w-xl mx-auto flex gap-3">
            <input type="email" placeholder="Your email address" required className="bb-input flex-1"/>
            <button className="bb-btn px-6">Subscribe</button>
          </form>
        </motion.div>
      </section>
    </main>
  );
}
