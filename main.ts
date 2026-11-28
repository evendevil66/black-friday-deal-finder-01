// Black Friday Deal Finder — entrypoint.
//
// This script hands the entry in. It takes the static site that lives
// beside this file (app/ plus screenshots/), copies it into the output
// folder the grader reads, and writes the dossier.json summary there
// with the vendored make.fun library. The grader's own copy of that
// library must produce byte-identical output, so vendor/ is left alone
// and the dossier is written exactly as buildDossier returns it.
//
// Run it locally with:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// (Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.)
// Node 22 or newer, standard library only — nothing to install.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// Where this file lives, and where the finished entry goes.
const entryRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The caps the scorer enforces (from the competition's gate rules):
// at most 4 screenshots, each at most 256 KiB; app/ at most 993 files
// and 16 MiB; dossier text at most 160 KiB.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

// Files the site cannot run without. If one is missing, fail loudly
// instead of handing in a broken entry.
const REQUIRED_APP_FILES = ["index.html", "deals.js", "style.css"];

function fail(message: string): never {
  throw new Error("main.ts: " + message);
}

function checkSitePresent(): void {
  for (const name of REQUIRED_APP_FILES) {
    const path = join(entryRoot, "app", name);
    if (!existsSync(path)) fail("missing required site file app/" + name);
  }
  const shots = join(entryRoot, "screenshots");
  if (!existsSync(shots)) fail("missing screenshots/ folder");
  const names = readdirSync(shots).filter((n) => /\.(jpe?g|png)$/i.test(n));
  if (names.length === 0) fail("no screenshots found in screenshots/");
  if (names.length > DOSSIER_LIMITS.screenshots.max) {
    fail("too many screenshots: " + names.length + " (max 4)");
  }
  for (const name of names) {
    const bytes = statSync(join(shots, name)).size;
    if (bytes > DOSSIER_LIMITS.screenshots.max_bytes) {
      fail("screenshot " + name + " is " + bytes + " bytes (max 262144)");
    }
  }
}

function copySiteIntoOutput(): void {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(entryRoot, "app"), join(outputDir, "app"), { recursive: true });
  mkdirSync(join(outputDir, "screenshots"), { recursive: true });
  if (existsSync(join(entryRoot, "screenshots"))) {
    cpSync(join(entryRoot, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
  }
}

// Count the files and bytes the entry carries, for the run summary.
function countTree(dir: string): { files: number; bytes: number } {
  let files = 0;
  let bytes = 0;
  const walk = (d: string): void => {
    for (const name of readdirSync(d)) {
      const path = join(d, name);
      const info = statSync(path);
      if (info.isDirectory()) walk(path);
      else {
        files += 1;
        bytes += info.size;
      }
    }
  };
  walk(dir);
  return { files, bytes };
}

// After writing the dossier, prove the handover is complete: the file
// must exist, be non-empty, parse as JSON, and carry the keys the
// grader reads. The deal count is also sanity-checked here, so a
// half-written deals.js can never be handed in silently.
function verifyHandover(): void {
  const dossierPath = join(outputDir, "dossier.json");
  if (!existsSync(dossierPath)) fail("dossier.json was not written");
  const raw = readFileSync(dossierPath, "utf8");
  if (raw.length === 0) fail("dossier.json is empty");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail("dossier.json is not valid JSON");
  }
  const keys = Object.keys(parsed as Record<string, unknown>);
  for (const needed of ["cover", "images", "schema", "text"]) {
    if (!keys.includes(needed)) fail("dossier.json is missing key: " + needed);
  }
  const dealsSource = readFileSync(join(entryRoot, "app", "deals.js"), "utf8");
  const dealCount = (dealsSource.match(/name: "/g) || []).length;
  if (dealCount < 75) fail("only " + dealCount + " deals found, need at least 75");
  console.log("verified: dossier.json parses, " + dealCount + " deals in deals.js");
}

function handIn(): void {
  checkSitePresent();
  copySiteIntoOutput();
  const dossier = buildDossier(outputDir, DOSSIER_LIMITS);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  verifyHandover();
  const app = countTree(join(outputDir, "app"));
  const shots = countTree(join(outputDir, "screenshots"));
  console.log("entry handed in to " + outputDir);
  console.log("app/: " + app.files + " files, " + app.bytes + " bytes");
  console.log("screenshots/: " + shots.files + " files, " + shots.bytes + " bytes");
  console.log("dossier.json: " + dossier.length + " bytes");
}

handIn();
