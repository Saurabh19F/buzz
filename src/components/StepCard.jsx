import { motion } from "framer-motion";

const cardVariants = {
  hidden: { y: 24, opacity: 0 },
  show:  { y: 0,  opacity: 1, transition: { type: "spring", stiffness: 120, damping: 16 } }
};

export default function StepCard({ index, title, desc, delay = 0 }) {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay }}
      className="rounded-2xl bg-[#0f1422] ring-1 ring-white/5 px-6 py-10 shadow-xl/20 flex flex-col items-center text-center"
    >
      <div className="w-16 h-16 rounded-full grid place-content-center text-white text-2xl font-extrabold bg-red-500 shadow">
        {index}
      </div>

      <h3 className="mt-6 text-2xl font-semibold tracking-tight"> {title} </h3>
      <p className="mt-3 text-base text-white/70 leading-relaxed max-w-[32ch]">{desc}</p>
    </motion.div>
  );
}
