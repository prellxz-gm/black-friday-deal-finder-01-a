// DealSieve hand-in (Node 22, standard library only).
//
// The site is app/: plain static files, no build step, no network at runtime.
// This program stages the hand-in: it copies app/ and screenshots/ from this
// repository into the output directory and writes dossier.json there, using
// buildDossier from the vendored make.fun library (vendor/ is untouched).
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function stageFolder(name) {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  if (!existsSync(from)) return;
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
stageFolder('app');
stageFolder('screenshots');

// The caps are the scorer's own: at most 4 screenshots of 256 KiB each,
// app/ at most 993 files and 16 MiB, and the dossier text capped so the
// scorer view stays readable. buildDossier refuses anything over the caps.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log('wrote ' + join(outputDir, 'dossier.json') + ' (' + dossier.length + ' bytes)');
