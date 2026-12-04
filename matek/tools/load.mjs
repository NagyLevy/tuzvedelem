// Közös betöltő a Node-os ellenőrzőkhöz: a böngészős modulokat egy vm-kontextusba tölti (window = globális).
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const root = path.resolve(here, '..');

export function betolt(fajlok) {
  const ctx = { console, performance };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const rel of fajlok) vm.runInContext(readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
  return ctx;
}
