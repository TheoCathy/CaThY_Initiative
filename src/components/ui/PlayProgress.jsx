import { motion, useReducedMotion } from "framer-motion";

export default function PlayProgress({ step, total = 4 }) {
  const reduce = useReducedMotion();
  const pct = (step / total) * 100;

  return (
    <div className="mb-6" aria-label={`Step ${step} of ${total}`}>
      <div className="flex justify-between text-sm font-mono text-white/50 mb-2">
        <span>Mission progress</span>
        <span>
          {step}/{total}
        </span>
      </div>
      <div className="h-3 rounded-full bg-cathy-surface border border-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-cathy-primary via-cathy-pink to-cathy-violet"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={reduce ? { duration: 0.1 } : { type: "spring", stiffness: 200, damping: 25 }}
        />
      </div>
    </div>
  );
}