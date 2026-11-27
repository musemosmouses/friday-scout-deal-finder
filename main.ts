// Friday Scout — entrypoint: hand the static site in, twice the same way.
// Copies app/ and screenshots/ into the output dir (dotfiles skipped on
// both copies, and the output dir itself is never deleted), then writes
// dossier.json with the kit's buildDossier helper. Node stdlib only.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const rootDir = process.cwd();

function skipDotfiles(src) {
  const base = src.split("/").pop() || "";
  return !base.startsWith(".");
}

mkdirSync(outDir, { recursive: true });
cpSync(join(rootDir, "app"), join(outDir, "app"), {
  recursive: true,
  filter: skipDotfiles,
});
if (existsSync(join(rootDir, "screenshots"))) {
  cpSync(join(rootDir, "screenshots"), join(outDir, "screenshots"), {
    recursive: true,
    filter: skipDotfiles,
  });
}

// The dossier is built from the copied app/ and screenshots/ in the output
// dir, so the dossier always describes exactly what was handed in.
const dossierBytes = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossierBytes);

