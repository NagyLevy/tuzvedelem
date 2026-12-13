// Villámkártyák ellenőrzése: minden TeX hibátlanul renderel, egyedi az id, minden mező megvan.
// Futtatás a tools mappából: node check/kartyak.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const katex = createRequire(import.meta.url)('katex');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../../data/kartyak.js', import.meta.url), 'utf8'), ctx);
const K = ctx.window.KARTYAK;
const opt = { throwOnError: true, strict: false, trust: true };
const html = (s, hol) => String(s || '').replace(/\$([^$]+?)\$/g, (_, t) => { katex.renderToString(t, opt); return ''; });
const ids = new Set();
let hiba = 0;
for (const k of K) {
  try {
    if (ids.has(k.id)) throw new Error('ismétlődő id');
    ids.add(k.id);
    for (const m of ['id', 't', 'cs', 'e', 'h', 'f']) if (!k[m]) throw new Error('hiányzó mező: ' + m);
    if (!['d', 'i'].includes(k.t)) throw new Error('rossz t');
    html(k.e); html(k.m); html(k.fe);
    katex.renderToString(k.h, { ...opt, displayMode: true });
    if (k.fh) katex.renderToString(k.fh, { ...opt, displayMode: true });
    if (/undefined|NaN/.test(k.e + k.h + (k.m || ''))) throw new Error('undefined/NaN a szövegben');
  } catch (e) { hiba++; console.log('HIBA', k.id, e.message); }
}
console.log(`${K.length} kártya (${K.filter((k) => k.t === 'd').length} deriválás, ${K.filter((k) => k.t === 'i').length} integrálás), ${hiba} hiba`);
process.exit(hiba ? 1 : 0);
