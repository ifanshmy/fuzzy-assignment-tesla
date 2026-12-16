# Fuzzy Steering FIS: KKMM4843 Assignment

Fuzzy Inference System for autonomous vehicle steering, built for KKMM4843 Artificial Intelligence in Manufacturing (matric A200958).

- **Inputs:** distance to obstacle (0 to 50 m), vehicle speed (0 to 120 km/h)
- **Output:** steering angle (0 to 45°)
- **Method:** Mamdani inference (AND = min, clip implication, max aggregation), Centre of Gravity defuzzification
- **Worked example:** 12 m at 70 km/h gives a steering angle of 25.6°

## Contents

| Folder | What is inside |
| --- | --- |
| [`website/`](website) | The report dashboard: a one-page site with the simulation as the hero and live, interactive charts for every FIS stage. Deployed to GitHub Pages. |
| [`simulation/`](simulation) | `fuzzy-driving-sim.html`, a single-file 3D driving simulation (Kuala Lumpur street) where the car steers around obstacles using the FIS live. Open it in a browser, no build needed. `screens/` has screenshots. |
| [`report/`](report) | The assignment report (`FIS Steering Irfan Syahmi (A200958).pdf`, `.docx`, and `report.html`), the Python implementation `fis_steering.py`, and the figures it generates. |

## Run

Dashboard website (Node 20+):

```bash
cd website
npm install
npm run dev
```

Simulation: open `simulation/fuzzy-driving-sim.html` in a modern browser.

Python FIS (needs `numpy` and `matplotlib`):

```bash
cd report
python fis_steering.py
```
