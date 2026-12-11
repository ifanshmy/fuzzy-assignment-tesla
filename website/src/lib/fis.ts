// Mamdani FIS, a line-for-line port of report/fis_steering.py.
// AND = min, implication = clip, aggregation = max, COG defuzzification.

export type Shape = { kind: "tri"; p: [number, number, number] } | { kind: "trap"; p: [number, number, number, number] };
export type FuzzySet = { name: string; shape: Shape };
export type Variable = { key: "distance" | "speed" | "steering"; label: string; unit: string; min: number; max: number; sets: FuzzySet[] };

const tri = (a: number, b: number, c: number): Shape => ({ kind: "tri", p: [a, b, c] });
const trap = (a: number, b: number, c: number, d: number): Shape => ({ kind: "trap", p: [a, b, c, d] });

export const DIST: Variable = {
  key: "distance", label: "Distance to obstacle", unit: "m", min: 0, max: 50,
  sets: [
    { name: "Near", shape: trap(0, 0, 0, 20) },
    { name: "Medium", shape: tri(10, 25, 40) },
    { name: "Far", shape: trap(30, 40, 50, 50) },
  ],
};

export const SPEED: Variable = {
  key: "speed", label: "Vehicle speed", unit: "km/h", min: 0, max: 120,
  sets: [
    { name: "Slow", shape: trap(0, 0, 30, 50) },
    { name: "Medium", shape: tri(40, 60, 80) },
    { name: "Fast", shape: trap(60, 100, 120, 120) },
  ],
};

export const STEER: Variable = {
  key: "steering", label: "Steering angle", unit: "°", min: 0, max: 45,
  sets: [
    { name: "Small", shape: tri(0, 10, 20) },
    { name: "Moderate", shape: tri(15, 25, 35) },
    { name: "Sharp", shape: trap(30, 40, 45, 45) },
  ],
};

/** [distance, speed, steering] */
export const RULES: [string, string, string][] = [
  ["Near", "Slow", "Moderate"],
  ["Near", "Medium", "Moderate"],
  ["Near", "Fast", "Sharp"],
  ["Medium", "Slow", "Small"],
  ["Medium", "Medium", "Small"],
  ["Medium", "Fast", "Moderate"],
  ["Far", "Slow", "Small"],
  ["Far", "Medium", "Small"],
  ["Far", "Fast", "Small"],
];

export const STEER_CENTRE: Record<string, number> = { Small: 10, Moderate: 25, Sharp: 42.5 };

export function mu(shape: Shape, x: number): number {
  if (shape.kind === "tri") {
    const [a, b, c] = shape.p;
    if (x === b) return 1;
    if (b > a && x > a && x < b) return (x - a) / (b - a);
    if (c > b && x > b && x < c) return (c - x) / (c - b);
    return 0;
  }
  const [a, b, c, d] = shape.p;
  if (x >= b && x <= c) return 1;
  if (b > a && x > a && x < b) return (x - a) / (b - a);
  if (d > c && x > c && x < d) return (d - x) / (d - c);
  return 0;
}

export function fuzzify(v: Variable, x: number): Record<string, number> {
  return Object.fromEntries(v.sets.map((s) => [s.name, mu(s.shape, x)]));
}

const shapeOf = (name: string) => STEER.sets.find((s) => s.name === name)!.shape;

export type Result = {
  muD: Record<string, number>;
  muV: Record<string, number>;
  alphas: number[];
  strengths: Record<string, number>; // per output set, after max aggregation
  xs: Float64Array;
  agg: Float64Array;
  cog: number;
  wa: number;
  fom: number;
  mom: number;
  lom: number;
  area: number;
  moment: number;
};

export function infer(d: number, v: number, step = 0.01): Result {
  const muD = fuzzify(DIST, d);
  const muV = fuzzify(SPEED, v);
  const alphas = RULES.map(([dn, vn]) => Math.min(muD[dn], muV[vn]));
  const strengths: Record<string, number> = { Small: 0, Moderate: 0, Sharp: 0 };
  RULES.forEach(([, , sn], i) => (strengths[sn] = Math.max(strengths[sn], alphas[i])));

  const n = Math.round((STEER.max - STEER.min) / step) + 1;
  const xs = new Float64Array(n);
  const agg = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const x = STEER.min + i * step;
    xs[i] = x;
    let m = 0;
    for (const name of ["Small", "Moderate", "Sharp"]) m = Math.max(m, Math.min(strengths[name], mu(shapeOf(name), x)));
    agg[i] = m;
  }

  // COG with the trapezoid rule (numpy.trapezoid)
  let area = 0, moment = 0;
  for (let i = 1; i < n; i++) {
    const h = xs[i] - xs[i - 1];
    area += (h * (agg[i] + agg[i - 1])) / 2;
    moment += (h * (agg[i] * xs[i] + agg[i - 1] * xs[i - 1])) / 2;
  }
  const cog = area > 0 ? moment / area : 0;

  // Maxima
  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, agg[i]);
  let fom = Infinity, lom = -Infinity, sum = 0, count = 0;
  for (let i = 0; i < n; i++) {
    if (Math.abs(agg[i] - peak) <= 1e-9) {
      fom = Math.min(fom, xs[i]);
      lom = Math.max(lom, xs[i]);
      sum += xs[i];
      count++;
    }
  }
  const mom = count ? sum / count : 0;

  // Weighted average over each output set's representative value
  let num = 0, den = 0;
  for (const name of Object.keys(strengths)) {
    if (strengths[name] > 0) {
      num += strengths[name] * STEER_CENTRE[name];
      den += strengths[name];
    }
  }
  const wa = den > 0 ? num / den : 0;

  return { muD, muV, alphas, strengths, xs, agg, cog, wa, fom, mom, lom, area, moment };
}

/** Control surface: steering (COG) on a grid of distance x speed. */
export function surface(dSteps = 51, vSteps = 61): { d: number[]; v: number[]; z: number[][] } {
  const d = Array.from({ length: dSteps }, (_, i) => (i * DIST.max) / (dSteps - 1));
  const v = Array.from({ length: vSteps }, (_, i) => (i * SPEED.max) / (vSteps - 1));
  const z = v.map((vv) => d.map((dd) => infer(dd, vv, 0.05).cog));
  return { d, v, z };
}

/** Points for drawing a membership function over its universe. */
export function shapePoints(shape: Shape, min: number, max: number): [number, number][] {
  const p = shape.p as number[];
  const xs = Array.from(new Set([min, ...p.map((x) => Math.min(max, Math.max(min, x))), max])).sort((a, b) => a - b);
  return xs.map((x) => [x, shape.kind === "trap" && x === p[0] && p[0] === p[1] ? 1 : mu(shape, x)]);
}
