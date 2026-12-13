// Lentera Rawa dossier builder: salin game/ + screenshots/, tulis dossier.json.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const hereRawa = fileURLToPath(new URL('.', import.meta.url));
const outRawa = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const capsRawa: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outRawa, { recursive: true });
for (const subRawa of ['game', 'screenshots']) {
  try { rmSync(join(outRawa, subRawa), { recursive: true, force: true }); }
  catch (cleanErrRawa) { console.error(`lewati bersih ${subRawa}: ${String(cleanErrRawa).slice(0, 120)}`); }
}
cpSync(join(hereRawa, 'game'), join(outRawa, 'game'), { recursive: true });
mkdirSync(join(outRawa, 'screenshots'), { recursive: true });
if (existsSync(join(hereRawa, 'screenshots'))) {
  cpSync(join(hereRawa, 'screenshots'), join(outRawa, 'screenshots'), { recursive: true });
}
try { writeFileSync(join(outRawa, 'dossier.json'), buildDossier(outRawa, capsRawa)); }
catch (dossierErrRawa) {
  if (dossierErrRawa instanceof DossierError) console.error(`dossier ditolak: ${dossierErrRawa.message}`);
  if (!(dossierErrRawa instanceof DossierError)) throw dossierErrRawa;
  process.exitCode = 1;
}
console.log('lentera-rawa dossier selesai');
