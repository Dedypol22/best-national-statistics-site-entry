// Nusantara Stats - Entry Hand-in (Node 22, standard library only)
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
// Clear any previous run's output first, so stale files can never leak
// into the dossier and two runs from the same tree stay byte-identical.
for (const name of ['app', 'screenshots', 'dossier.json']) {
  rmSync(join(out, name), { recursive: true, force: true });
}
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Write dossier.json using buildDossier
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { 
    text_max_bytes: 163840, 
    screenshots: { max: 4, max_bytes: 262144 }, 
    app_max_files: 993, 
    app_max_bytes: 16777216 
  }),
);
