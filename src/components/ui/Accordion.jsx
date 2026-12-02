import { useState, useId } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Accordion({ items, heading = "For grown-ups" }) {
  const [open, setOpen] = useState(null);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <section className="rounded-3xl border-2 border-cathy-border bg-cathy-panel/60 p-6" aria-labelledby={`${baseId}-title`}>
      <h2 id={`${baseId}-title`} className="text-xl font-bold text-white/90 mb-4">
        {heading}
      </h2>
      <div className="space-y-2">
        {items.map((item, i) => {
          const isOpen = open === i;
          const panelId = `${baseId}-panel-${i}`;
          const btnId = `${baseId}-btn-${i}`;
          return (
            <div key={item.title} className="rounded-2xl border border-white/10 overflow-hidden">
              <button
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full flex items-center justify-between gap-3 min-h-[44px] px-4 py-3 text-left text-white/90 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-cathy-aqua"
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {item.title}
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0.12 : 0.35 }}
                    className="px-4 pb-4 text-white/75 leading-relaxed text-left text-base"
                  >
                    {item.body}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}