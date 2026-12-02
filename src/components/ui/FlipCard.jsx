import { useState, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Tap once: see the fun fact on the back. Classic 3D flip (front / back faces).
 */
export default function FlipCard({
  front,
  back,
  className = "",
  heightClass = "h-[240px]",
}) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const backId = useId();

  const toggle = () => setFlipped((f) => !f);

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  const shellClass = `relative w-full ${heightClass} rounded-3xl overflow-hidden text-left focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-cathy-aqua ${className}`;

  if (reduce) {
    return (
      <button
        type="button"
        className={`block ${shellClass}`}
        onClick={toggle}
        onKeyDown={onKeyDown}
        aria-pressed={flipped}
        aria-describedby={backId}
      >
        <div className="h-full w-full overflow-y-auto overscroll-contain">
          {flipped ? <div id={backId}>{back}</div> : front}
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      className={shellClass}
      onClick={toggle}
      onKeyDown={onKeyDown}
      aria-pressed={flipped}
      aria-describedby={backId}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        whileHover={{ y: -2 }}
      >
        <div
          className="absolute inset-0 h-full w-full overflow-y-auto overscroll-contain"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {front}
        </div>
        <div
          id={backId}
          className="absolute inset-0 h-full w-full overflow-y-auto overscroll-contain"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {back}
        </div>
      </motion.div>
    </button>
  );
}