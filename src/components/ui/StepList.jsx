import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, fadeUp } from "../../animations/variants";

export default function StepList({ steps }) {
  const reduce = useReducedMotion();

  return (
    <motion.ol
      className="space-y-4"
      initial="hidden"
      animate="visible"
      variants={staggerContainer(reduce)}
      aria-label="How to play steps"
    >
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <motion.li
            key={step.text}
            variants={fadeUp(reduce)}
            className="flex items-start gap-4 rounded-2xl border-2 border-cathy-border bg-cathy-panel p-4"
          >
            <span className="flex items-center justify-center w-12 h-12 min-w-[48px] rounded-full bg-cathy-primary text-white font-black text-lg">
              {i + 1}
            </span>
            {Icon && (
              <Icon className="w-8 h-8 text-cathy-aqua shrink-0 mt-2" aria-hidden />
            )}
            <p className="text-lg text-white/90 pt-2 text-left">{step.text}</p>
          </motion.li>
        );
      })}
    </motion.ol>
  );
}