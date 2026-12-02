import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocation, Outlet } from "react-router-dom";
import { pageTransition } from "../../animations/variants";

export default function AnimatedOutlet() {
  const location = useLocation();
  const reduce = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        {...pageTransition(reduce)}
        className="flex-1 flex flex-col"
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
}