import { motion, useReducedMotion } from "framer-motion";

export default function Mascot({ className = "w-24 h-24" }) {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="CaThY friendly robot mascot"
      animate={
        reduce
          ? undefined
          : {
              y: [0, -6, 0],
              rotate: [0, 2, -2, 0],
            }
      }
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <rect x="20" y="35" width="80" height="65" rx="20" fill="#D03737" stroke="#F9A8D4" strokeWidth="3" />
      <rect x="35" y="50" width="22" height="18" rx="6" fill="#100A1C" />
      <rect x="63" y="50" width="22" height="18" rx="6" fill="#100A1C" />
      <circle cx="46" cy="58" r="5" fill="#22D3EE" />
      <circle cx="74" cy="58" r="5" fill="#22D3EE" />
      <path d="M45 78 Q60 88 75 78" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
      <motion.g
        animate={reduce ? undefined : { rotate: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        style={{ originX: "20px", originY: "70px" }}
      >
        <rect x="8" y="55" width="14" height="28" rx="6" fill="#8B5CF6" />
      </motion.g>
      <rect x="98" y="55" width="14" height="28" rx="6" fill="#8B5CF6" />
      <circle cx="60" cy="22" r="16" fill="#8B5CF6" />
      <rect x="52" y="28" width="16" height="10" rx="4" fill="#FACC15" />
    </motion.svg>
  );
}