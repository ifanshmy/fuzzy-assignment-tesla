// Copies the repo's simulation/ and report/ folders into public/ so the site
// serves the exact same files. Run automatically before dev and build.
import { cpSync, rmSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, "..", "..");
const pub = resolve(here, "..", "public");

for (const [from, to] of [["simulation", "sim"], ["report", "report"]]) {
  const dest = resolve(pub, to);
  rmSync(dest, { recursive: true, force: true });
  mkdirSync(dest, { recursive: true });
  cpSync(resolve(repo, from), dest, { recursive: true });
}
console.log("copied simulation/ -> public/sim and report/ -> public/report");
