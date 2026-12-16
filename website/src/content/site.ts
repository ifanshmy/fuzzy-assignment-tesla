// All copy for the site lives here. Components never hard-code text or links.
// Source: report/report.html and report/fis_steering.py.

export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => (/^https?:\/\//.test(path) ? path : `${base}${path}`);

export const site = {
  title: "Fuzzy steering FIS · KKMM4843",
  description:
    "A Mamdani fuzzy inference system that steers an autonomous car around obstacles, explained step by step with a live 3D simulation.",
  course: "KKMM4843 Artificial Intelligence in Manufacturing",
  assignment: "Fuzzy model individual assignment · Input–output set #1",
  matric: "A200958",
  author: "Irfan Syahmi",
  authorFull: "Irfan Syahmi bin Norazman",
  repo: "https://github.com/ifanshmy/fuzzy-assignment-tesla",
  links: {
    sim: "/sim/fuzzy-driving-sim.html",
    pdf: "/report/FIS%20Steering%20Irfan%20Syahmi%20(A200958).pdf",
    docx: "https://1drv.ms/w/c/0c0230dae6c3b334/IQD7U9KnZ0d6SJfg5is-cL5iATXnyvUneOFnduEo8e_jO58?e=6Kqjk6",
    html: "/report/report.html",
    python: "/report/fis_steering.py",
  },
  nav: [
    { id: "problem", label: "Problem" },
    { id: "fuzzifier", label: "Fuzzifier" },
    { id: "rules", label: "Rules" },
    { id: "inference", label: "Inference" },
    { id: "defuzzifier", label: "Defuzzifier" },
    { id: "surface", label: "Surface" },
    { id: "conclusion", label: "Conclusion" },
  ],
};

export const hero = {
  eyebrow: "KKMM4843 Artificial Intelligence in Manufacturing",
  title: "A car that steers by degrees of truth.",
  lead:
    "Two sensor readings, nine linguistic rules, one crisp steering angle. This fuzzy inference system decides how hard to swerve when an obstacle appears, and it is driving the car below in real time.",
  ctaPrimary: "Explore the model",
  ctaSecondary: "Open full screen",
  simShield: "Rotate to drive",
  simShieldHint: "Mouse and wheel control the camera. Move the pointer out to scroll the page.",
  stats: [
    { value: "2", label: "Inputs" },
    { value: "9", label: "Rules" },
    { value: "4", label: "Fire at 12 m, 70 km/h" },
    { value: "25.60°", label: "COG steering output" },
  ],
};

export const problem = {
  index: "01",
  title: "Problem",
  lead:
    "An autonomous vehicle must decide how sharply to steer away from an obstacle ahead. A human driver reasons in words: “if the obstacle is near and I am driving fast, turn sharply”. A fuzzy inference system captures that imprecision and turns crisp sensor readings into a crisp steering command.",
  variables: [
    { role: "Input", name: "Distance to obstacle", symbol: "d", range: "0 – 50 m", sets: "Near · Medium · Far" },
    { role: "Input", name: "Vehicle speed", symbol: "v", range: "0 – 120 km/h", sets: "Slow · Medium · Fast" },
    { role: "Output", name: "Steering angle", symbol: "z", range: "0 – 45°", sets: "Small · Moderate · Sharp" },
  ],
  pipeline: [
    { step: "Fuzzifier", text: "Crisp inputs become membership degrees µ." },
    { step: "Knowledge base", text: "Nine IF–THEN rules cover every case." },
    { step: "Inference engine", text: "Mamdani: min for AND, clip, max to aggregate." },
    { step: "Defuzzifier", text: "Centre of gravity gives one steering angle." },
  ],
  note:
    "Implemented in Python with NumPy and Matplotlib, with the COG cross-checked against scikit-fuzzy. A worked example of d = 12 m and v = 70 km/h is carried through every stage.",
};

export const fuzzifier = {
  index: "02",
  title: "Fuzzifier",
  lead:
    "Each crisp input is given a degree of membership in every fuzzy set. Straight-line membership functions keep the maths simple: triangles in the middle, trapezoid shoulders at the edges.",
  tryIt: "Drag the inputs in the control dock below. Every chart on this page updates with them.",
  table: [
    { variable: "Distance (m)", sets: ["Near: trap(0, 0, 0, 20)", "Medium: tri(10, 25, 40)", "Far: trap(30, 40, 50, 50)"] },
    { variable: "Speed (km/h)", sets: ["Slow: trap(0, 0, 30, 50)", "Medium: tri(40, 60, 80)", "Fast: trap(60, 100, 120, 120)"] },
    { variable: "Steering (°)", sets: ["Small: tri(0, 10, 20)", "Moderate: tri(15, 25, 35)", "Sharp: trap(30, 40, 45, 45)"] },
  ],
  equations: [
    "µNear(d) = (20 − d) / 20,  0 ≤ d ≤ 20",
    "µMedium(d) = (d − 10) / 15 for 10–25,  (40 − d) / 15 for 25–40",
    "µFar(d) = (d − 30) / 10 for 30–40,  1 for 40–50",
    "µSlow(v) = 1 for 0–30,  (50 − v) / 20 for 30–50",
    "µMedium(v) = (v − 40) / 20 for 40–60,  (80 − v) / 20 for 60–80",
    "µFast(v) = (v − 60) / 40 for 60–100,  1 for 100–120",
  ],
  handCalc: {
    title: "Hand calculation at 12 m, 70 km/h",
    lines: [
      "µNear(12) = (20 − 12) / 20 = 0.40",
      "µMedium(12) = (12 − 10) / 15 = 0.13",
      "µMedium(70) = (80 − 70) / 20 = 0.50",
      "µFast(70) = (70 − 60) / 40 = 0.25",
    ],
    note: "µFar(12) = 0 and µSlow(70) = 0, so only four sets are active.",
  },
};

export const rules = {
  index: "03",
  title: "Knowledge base",
  lead:
    "Nine production rules cover every combination of the input sets. The closer the obstacle and the faster the car, the less time there is, so the turn must be larger. A far obstacle only needs a small correction.",
  legend: "Cell brightness = firing strength α for the current inputs.",
};

export const inference = {
  index: "04",
  title: "Inference engine",
  lead:
    "Antecedents are joined by AND, so each rule fires with the minimum of its two memberships, α = min(µdistance, µspeed). The rule's output set is then clipped at height α.",
  aggregation:
    "The clipped outputs are merged with max. Where two rules share an output set, the stronger one wins.",
  idle: "This rule does not fire: one of its inputs has zero membership.",
};

export const defuzzifier = {
  index: "05",
  title: "Defuzzifier",
  lead:
    "The aggregated shape is turned back into one number with the centre of gravity: the angle that balances the area in two equal halves.",
  formula: "COG = ∫ µagg(z)·z dz / ∫ µagg(z) dz",
  why:
    "The weighted average overshoots because the Sharp set is an asymmetric trapezoid, and that method is only valid for symmetric output sets. The maxima methods only see the tallest plateau and ignore the Sharp contribution. COG uses the whole shape and gives a smooth response, so it was selected, at the cost of more computation.",
  methods: [
    { key: "cog", name: "Centre of gravity", tag: "Selected" },
    { key: "wa", name: "Weighted average", tag: "" },
    { key: "mom", name: "Mean of maximum", tag: "" },
    { key: "fom", name: "First of maxima", tag: "" },
    { key: "lom", name: "Last of maxima", tag: "" },
  ],
};

export const surfaceCopy = {
  index: "06",
  title: "Control surface",
  lead:
    "The steering output for every input pair. Click or drag across the map to move the inputs.",
  findings: [
    "Steering rises as distance falls and speed rises. Within 10 m above 90 km/h it peaks at about 39.6°.",
    "A near obstacle at low speed gives a moderate 25° turn: there is time for a gentler manoeuvre.",
    "From 20 to 35 m the angle stays Small (10°) unless the car is fast, up to 25°. From 40 m on it is 10° at every speed.",
    "The overlapping sets make the transitions smooth, so the car never jerks between fixed steering levels.",
  ],
  limitation:
    "Because the smallest output set is centred at 10°, COG never returns 0°, even with no obstacle near. A Straight set such as tri(0, 0, 5) for the Far rules would let the car hold its lane.",
};

export const figures = {
  title: "Figures from the Python program and the simulation",
  items: [
    { src: "/report/figures/fig1_membership.png", caption: "Membership functions with the example inputs" },
    { src: "/report/figures/fig2_rule_evaluation.png", caption: "Rule evaluation for the four fired rules" },
    { src: "/report/figures/fig3_aggregation_cog.png", caption: "Aggregated output set and its centre of gravity" },
    { src: "/report/figures/fig4_control_surface.png", caption: "3D control surface" },
    { src: "/report/figures/fig5_simulation.jpg", caption: "The same FIS in the 3D simulation at 12 m, 70 km/h" },
  ],
};

export const conclusion = {
  index: "07",
  title: "Conclusion",
  text:
    "A Mamdani FIS was built for autonomous steering from distance and speed. Triangular and trapezoidal membership functions fuzzify the inputs, nine IF–THEN rules form the knowledge base, min and max drive the inference, and centre of gravity defuzzifies the result. At 12 m and 70 km/h the car steers 25.6°, and the control surface confirms it steers harder as the obstacle gets nearer and the car goes faster.",
  closing: "Steer by degrees.",
  downloads: [
    { label: "Report (PDF)", key: "pdf" },
    { label: "Report (Word)", key: "docx" },
    { label: "Python source", key: "python" },
    { label: "Simulation", key: "sim" },
  ] as const,
  footer: "Irfan Syahmi bin Norazman · A200958",
};

export const dock = {
  label: "Inputs",
  reset: "12 m · 70 km/h",
  resetLabel: "Reset to the worked example",
  output: "Steering",
};
