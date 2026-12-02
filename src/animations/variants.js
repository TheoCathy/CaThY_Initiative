import { duration, easing, spring, stagger } from "./motionTokens";

export const fadeUp = (reduce) => ({
  hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: reduce ? 0.15 : duration.normal, ease: easing.out },
  },
});

export const fadeIn = (reduce) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: reduce ? 0.12 : duration.fast },
  },
});

export const staggerContainer = (reduce) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: reduce ? 0 : stagger.normal,
      delayChildren: reduce ? 0 : 0.05,
    },
  },
});

export const cardPop = (reduce) => ({
  hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: reduce
      ? { duration: duration.fast }
      : { ...spring.pop },
  },
});

export const pageTransition = (reduce) => ({
  initial: reduce ? { opacity: 0 } : { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: reduce ? 0.12 : duration.normal, ease: easing.out },
  },
  exit: reduce
    ? { opacity: 0, transition: { duration: 0.1 } }
    : { opacity: 0, y: -10, transition: { duration: duration.fast } },
});

export const floatLoop = (reduce) =>
  reduce
    ? {}
    : {
        y: [0, -10, 0],
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      };

export const hoverLift = {
  rest: { y: 0, scale: 1 },
  hover: { y: -6, scale: 1.02 },
  tap: { scale: 0.98 },
};