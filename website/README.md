# FIS report dashboard

A one-page website that presents the fuzzy steering assignment: the live 3D simulation as the hero, then every stage of the FIS (fuzzifier, rule base, Mamdani inference, defuzzification, control surface) with charts that recompute in the browser as you move the inputs.

Stack: Next.js (static export), Tailwind CSS, Lenis, Motion, GSAP. The FIS engine in `src/lib/fis.ts` is a port of `../report/fis_steering.py` and reproduces the report's numbers (COG 25.60° at 12 m, 70 km/h). All copy lives in `src/content/site.ts`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

`npm run dev` and `npm run build` first copy `../simulation` and `../report` into `public/`, so the site always serves the same files as the repo.

Deploys to GitHub Pages through `.github/workflows/pages.yml` on every push to `main`.
