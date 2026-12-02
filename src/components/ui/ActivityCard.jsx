import { motion, useReducedMotion } from "framer-motion";
import { cardPop } from "../../animations/variants";

export default function ActivityCard({ icon: Icon, title, children, color = "cathy-violet" }) {
  const reduce = useReducedMotion();
  const colorMap = {
    "cathy-violet": "bg-cathy-violet/20 border-cathy-violet/50",
    "cathy-pink": "bg-cathy-pink/20 border-cathy-pink/50",
    "cathy-aqua": "bg-cathy-aqua/20 border-cathy-aqua/50",
    "cathy-yellow": "bg-cathy-yellow/20 border-cathy-yellow/50",
  };

  return (
    <motion.article
      className={`rounded-3xl border-3 border-2 p-6 shadow-card sticker ${colorMap[color] ?? colorMap["cathy-violet"]} bg-cathy-panel/90`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-30px" }}
      variants={cardPop(reduce)}
      whileHover={reduce ? undefined : { y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 360, damping: 22 }}
    >
      {Icon && (
        <div className="w-14 h-14 rounded-2xl bg-cathy-secondary flex items-center justify-center mb-4 border-2 border-white/10">
          <Icon className="w-7 h-7 text-white" aria-hidden />
        </div>
      )}
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-lg text-white/85 leading-relaxed text-left">{children}</p>
    </motion.article>
  );
}