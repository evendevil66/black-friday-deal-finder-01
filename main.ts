// The Deal Ledger — hand-in program (Node 22, standard library only).
//
// What it does, in plain terms:
//   1. Checks the site is complete before anything is copied: the three
//      app files exist, every deal in deals.js carries a direct store
//      link, and every product photo the data names is really on disk.
//   2. Copies app/ and screenshots/ next to this file into the output
//      folder the grader reads (MAKEFUN_OUTPUT_DIR outside the grader,
//      /output inside it).
//   3. Asks the vendored make.fun library to write dossier.json, the
//      summary the judge reads. The dossier has to be byte for byte what
//      that library writes, so this file never edits it afterwards.
//   4. Reads the dossier back and proves it is small enough to hand in
//      (at most 1.5 MiB), then prints a one-line summary for the log.
//
// Run it from this folder with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// --- where things live -------------------------------------------------

const here = fileURLToPath(new URL('.', import.meta.url));
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, as the kit states them: at most 4 screenshots
// and none over 256 KiB; at most 993 files and 16 MiB under app/; the
// dossier itself must stay under 1.5 MiB.
const MAX_SCREENSHOTS = 4;
const MAX_SHOT_BYTES = 262144;
const MAX_DOSSIER_BYTES = 1572864;

function fail(message) {
  console.error('main.ts: ' + message);
  process.exit(1);
}

// --- 1. pre-flight: the site must be whole before it is handed in ------

const requiredAppFiles = ['index.html', 'deals.js', 'style.css'];
for (const name of requiredAppFiles) {
  if (!existsSync(join(appDir, name))) fail('missing app file: app/' + name);
}

const dealsSource = readFileSync(join(appDir, 'deals.js'), 'utf8');
const dealCount = (dealsSource.match(/salePrice:/g) ?? []).length;
if (dealCount < 100) fail('only ' + dealCount + ' deals found in app/deals.js, expected at least 100');

const directLinks = (dealsSource.match(/direct: true,/g) ?? []).length;
if (directLinks !== dealCount) fail(directLinks + ' of ' + dealCount + ' deals carry a direct store link');

const photoNames = [...new Set([...dealsSource.matchAll(/image: '(images\/[0-9]+\.jpg)'/g)].map((m) => m[1]))];
let photosOnDisk = 0;
for (const photo of photoNames) {
  if (!existsSync(join(appDir, photo))) fail('deal data names a photo that is not on disk: ' + photo);
  photosOnDisk += 1;
}

if (!existsSync(shotsDir)) fail('missing screenshots/ folder');
const shots = readdirSync(shotsDir).filter((name) => /\.(jpe?g|png)$/i.test(name)).sort();
if (shots.length === 0) fail('no screenshots in screenshots/');
if (shots.length > MAX_SCREENSHOTS) fail(shots.length + ' screenshots, at most ' + MAX_SCREENSHOTS + ' allowed');
for (const shot of shots) {
  const size = statSync(join(shotsDir, shot)).size;
  if (size > MAX_SHOT_BYTES) fail('screenshot over 256 KiB: ' + shot + ' (' + size + ' bytes)');
}

console.log(
  'pre-flight ok: ' + dealCount + ' deals, ' + directLinks + ' direct links, ' +
  photosOnDisk + ' product photos on disk, ' + shots.length + ' screenshots',
);

// --- 2. copy the site and its screenshots into the output folder ------

mkdirSync(outDir, { recursive: true });
cpSync(appDir, join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
for (const shot of shots) copyFileSync(join(shotsDir, shot), join(outDir, 'screenshots', shot));

// --- 3. let the vendored library write the dossier ---------------------

writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: MAX_SCREENSHOTS, max_bytes: MAX_SHOT_BYTES },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// --- 4. post-write: prove the dossier is real and small enough ---------

const dossierPath = join(outDir, 'dossier.json');
const dossierBytes = readFileSync(dossierPath);
if (dossierBytes.length > MAX_DOSSIER_BYTES) {
  fail('dossier.json is ' + dossierBytes.length + ' bytes, over the 1.5 MiB limit');
}
let dossier;
try {
  dossier = JSON.parse(dossierBytes.toString('utf8'));
} catch {
  fail('dossier.json is not valid JSON');
}
const sha = createHash('sha256').update(dossierBytes).digest('hex');

console.log(
  'dossier ok: ' + dossierBytes.length + ' bytes, sha256 ' + sha.slice(0, 16) + '…, ' +
  Object.keys(dossier).length + ' top-level keys, ' + shots.join(', '),
);
console.log('hand-in ready in ' + outDir);
