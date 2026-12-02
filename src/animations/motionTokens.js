export const duration = {
  fast: 0.25,
  normal: 0.45,
  slow: 0.7,
};

export const easing = {
  smooth: [0.25, 0.1, 0.25, 1],
  out: [0, 0, 0.2, 1],
};

export const spring = {
  pop: { type: "spring", stiffness: 380, damping: 22 },
  gentle: { type: "spring", stiffness: 260, damping: 24 },
  wiggle: { type: "spring", stiffness: 500, damping: 15 },
};

export const stagger = {
  fast: 0.06,
  normal: 0.1,
  slow: 0.14,
};