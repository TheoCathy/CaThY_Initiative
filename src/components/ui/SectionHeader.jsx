import { motion, useReducedMotion } from "framer-motion";
import WaveDivider from "../illustrations/WaveDivider";
import { fadeUp } from "../../animations/variants";

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  wave = false,
  align = "center",
}) {
  const reduce = useReducedMotion();
  const alignClass = align === "left" ? "text-left" : "text-center";

  return (
    <header className={`mb-10 ${alignClass}`}>
      {eyebrow && (
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp(reduce)}
          className="text-cathy-violet-light font-mono text-sm uppercase tracking-widest mb-2"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        variants={fadeUp(reduce)}
        className="text-3xl sm:text-4xl font-black text-white mb-3"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp(reduce)}
          className="text-lg text-white/80 max-w-xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
      {wave && (
        <div className="mt-8 -mb-4">
          <WaveDivider />
        </div>
      )}
    </header>
  );
}