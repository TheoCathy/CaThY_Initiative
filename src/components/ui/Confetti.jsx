import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

const COLORS = ["#D03737", "#8B5CF6", "#FACC15", "#22D3EE", "#EC4899"];

export default function Confetti({ active }) {
  const reduce = useReducedMotion();
  const pieces = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        x: (i % 8) * 12 - 40,
        color: COLORS[i % COLORS.length],
        delay: (i % 6) * 0.05,
      })),
    []
  );

  if (!active || reduce) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute left-1/2 top-1/3 w-3 h-3 rounded-sm"
          style={{ background: p.color }}
          initial={{ opacity: 1, x: p.x, y: 0, rotate: 0 }}
          animate={{
            opacity: 0,
            y: 280,
            rotate: 360,
            x: p.x + (p.id % 2 ? 40 : -40),
          }}
          transition={{ duration: 0.8, delay: p.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}