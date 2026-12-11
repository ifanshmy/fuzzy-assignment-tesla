export const spring = {
  reveal: { type: "spring", stiffness: 90, damping: 26, mass: 1 },
  item: { type: "spring", stiffness: 170, damping: 24, mass: 1 },
  figure: { type: "spring", stiffness: 200, damping: 24, mass: 1 },
  copy: { type: "spring", stiffness: 150, damping: 24, mass: 1 },
  veil: { type: "spring", stiffness: 70, damping: 24, mass: 1 },
} as const;

export const stagger = { word: 0.07, copy: 0.03, letter: 0.024, item: 0.055 };
