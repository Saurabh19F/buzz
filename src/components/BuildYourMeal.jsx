import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import StepCard from "./StepCard";

const steps = [
  {
    title: "Choose Your Base",
    desc: "Cilantro rice, lime rice, greens, or chips."
  },
  {
    title: "Add a Protein",
    desc: "Chicken, steak, shrimp, paneer, veggies."
  },
  {
    title: "Top It Off",
    desc: "Pico, corn salsa, guac, queso, crema."
  },
  {
    title: "Make It Yours",
    desc: "Heat level and extras, your way."
  }
];

const headerVariants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function BuildYourMeal() {
  return (
    <section className="relative py-20 sm:py-24 bg-[#0b0f1a] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Build Your Meal</h2>
          <p className="mt-3 text-lg text-white/70">Four easy steps to delicious.</p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <StepCard
              key={i}
              index={i + 1}
              title={s.title}
              desc={s.desc}
              delay={0.06 * i}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/builder"
            className="inline-flex items-center justify-center rounded-xl bg-red-500 px-6 py-3 text-lg font-semibold shadow hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0f1a] transition"
          >
            Start Building
          </Link>
        </div>
      </div>
    </section>
  );
}
