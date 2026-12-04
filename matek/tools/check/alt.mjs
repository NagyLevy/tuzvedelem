// Általános ellenőrző a generátorokhoz (4–8. feladat).
// Futtatás a tools mappából:
//   node check/alt.mjs --tip monoton,konvex --minta A4,B4,C4,D4 [--n 300]
//   node check/alt.mjs --mutat monoton teszt1      (egy feladat levezetése szövegesen; minta: --mutat A4)
// Ellenőriz: KaTeX minden képleten (a szövegek $…$ részein is), NaN/undefined, névelő, rag képlet után,
//   táblázatok alakja, ábrahívások, a beírható helyes válasz (valaszok[].be) átmegy-e a VAL.ellenoriz-en,
//   és típusonként független számolás (lent, FUGGETLEN).
import { betolt } from '../load.mjs';
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const katex = createRequire('file:///D:/tuzvedelem/matek/tools/')('katex');
const GEN = ['fuggveny', 'hatarertek', 'derival', 'derival2', 'vizsgalat', 'konvex', 'erinto', 'taylor', 'integral', 'integral7', 'alkalmazas', 'numint'];
const W = betolt(['js/mat.js', 'js/deriv.js', 'js/valasz.js', 'js/tipusok.js', 'js/seged.js',
  ...GEN.map((g) => `js/gen/${g}.js`).filter((p) => existsSync(new URL('../../' + p, import.meta.url)))]);
const { M, MAT, VAL } = W;
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const N = +arg('n', 300);
const TIP = (arg('tip', '') || '').split(',').filter(Boolean);
const MINTA = (arg('minta', '') || '').split(',').filter(Boolean);

let hibak = 0;
const hibaLista = new Map();
function hiba(hol, msg) {
  hibak++;
  const k = msg.split(':')[0];
  if (!hibaLista.has(k)) hibaLista.set(k, { db: 0, pl: [] });
  const l = hibaLista.get(k);
  l.db++;
  if (l.pl.length < 5) l.pl.push(`${hol}: ${msg}`);
}
const KOPT = { throwOnError: true, strict: false, trust: (c) => c.command === '\\htmlClass' };
let texDb = 0;
function tex(hol, t) {
  if (typeof t !== 'string') return hiba(hol, `TeX: nem szöveg (${JSON.stringify(t)})`);
  texDb++;
  if (t.includes('$')) hiba(hol, `TeX: $ a képletben: ${t}`);
  if (/\d,\d/.test(t.replace(/\\[,;]/g, '').replace(/_.1,2./g, ''))) hiba(hol, `tizedesvessző: ${t}`);
  if (/\+\s*-|-\s*-\s*\d|\+\s*\+|=\s*=|-\s*\+/.test(t.replace(/\^\{-/g, '^{m').replace(/\\pm/g, ''))) hiba(hol, `előjelhiba: ${t}`);
  try { katex.renderToString(t, KOPT); } catch (e) { hiba(hol, `TeX: ${e.message.split('\n')[0]} | ${t}`); }
}
const szamNev = (d) => (d[0] === '5' || (d[0] === '1' && [1, 4, 7].includes(d.length)) ? 'az' : 'a');
function kiejt(t) {
  for (let r = t.trim(); ;) {
    const u = r.replace(/^\\displaystyle\s*/, '').replace(/^\\htmlClass\{[^}]*\}\{/, '').replace(/^\\left/, '').replace(/^[([{]\s*/, '');
    if (u === r) { t = r; break; }
    r = u;
  }
  if (t[0] === '-') return 'a';
  const sz = t.match(/^\d+/);
  if (sz) return szamNev(sz[0]);
  if (t.startsWith('\\frac{')) return kiejt(t.slice(6));
  if (/^\\(sqrt|log|lg|sin|cos|tg|ctg|infty|pi)/.test(t)) return 'a';
  if (/^\\(ln|arcsin|arccos|arctg|mathbb|int)/.test(t)) return 'az';
  if (/^[aeiouflmnrsxyAEIOUFLMNRSXY]/.test(t)) return 'az';
  if (/^[a-zA-Z]/.test(t)) return 'a';
  return null;
}
function html(hol, s) {
  if (s == null) return;
  if (typeof s !== 'string') return hiba(hol, 'HTML: nem szöveg');
  const re = /\$\$([^$]+)\$\$|\$([^$]+)\$/g;
  const maradek = s.replace(re, '\u0001');
  if (maradek.includes('$')) hiba(hol, `páratlan $: ${s}`);
  for (const m of s.matchAll(re)) tex(hol, m[1] ?? m[2]);
  if (/\u0001-(?!tengely)[a-záéíóöőúüű]/i.test(maradek)) hiba(hol, `rag képlet után: ${s}`);
  for (const m of s.matchAll(/(^|[\s(„>])([Aa]z?) \$([^$]+)\$/g)) {
    const v = kiejt(m[3]);
    if (v && v !== m[2].toLowerCase()) hiba(hol, `névelő: „${m[2]} $${m[3]}$” (${v} kell)`);
  }
  if (/\s[,.!?]/.test(maradek.replace(/\u0001/g, 'K'))) hiba(hol, `szóköz írásjel előtt: ${s}`);
  if (/ {2}/.test(maradek)) hiba(hol, `dupla szóköz: ${s}`);
}
function bejar(hol, o, ut = '') {
  if (typeof o === 'string') { if (/NaN|Infinity|undefined|\[object|\bnull\b/.test(o)) hiba(hol, `rossz szöveg (${ut}): ${o}`); return; }
  if (typeof o === 'number') { if (Number.isNaN(o)) hiba(hol, `NaN szám (${ut})`); return; }
  if (Array.isArray(o)) return o.forEach((x, i) => bejar(hol, x, `${ut}[${i}]`));
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (k !== 'tipus' && k !== 'param') bejar(hol, v, ut + '.' + k);
}
const CELLA = new Set(['+', '-', '0', 'x', 'fel', 'le', 'cx', 'cv', 'max', 'min', 'infl']);
let rajzDb = 0;
function rajz(hol, fn, graf) {
  const G = new Proxy({ nezet: graf }, {
    get: (t, k) => (k in t ? t[k] : (...a) => {
      rajzDb++;
      for (const v of a) if (typeof v === 'number' && !isFinite(v)) hiba(hol, `ábra: nem véges szám (${String(k)})`);
      if (k === 'fn' || k === 'terulet' || k === 'forgas') {
        for (const f of a) {
          if (typeof f !== 'function') continue;
          const [x0, x1] = graf.x;
          let jo = 0;
          for (let i = 0; i <= 40; i++) if (isFinite(f(x0 + ((x1 - x0) * i) / 40))) jo++;
          if (!jo) hiba(hol, 'ábra: a görbe sehol sem véges a nézetben');
        }
      }
      return G;
    }),
  });
  try { fn(G); } catch (e) { hiba(hol, `ábra: kivétel: ${e.message}`); }
}
function nezet(hol, g) {
  if (!g || !g.x || !g.y || ![...g.x, ...g.y].every(isFinite) || !(g.x[0] < g.x[1]) || !(g.y[0] < g.y[1])) hiba(hol, `ábra: rossz nézet ${JSON.stringify(g)}`);
}
function lepesek(hol, F) {
  if (!Array.isArray(F.lepesek) || !F.lepesek.length) return hiba(hol, 'nincs lépés');
  F.lepesek.forEach((s, i) => {
    const h = `${hol} #${i + 1}`;
    if (!s.cim) hiba(h, 'lépés: nincs cím');
    html(h, s.cim); html(h, s.miert); html(h, s.megj); html(h, s.csoport);
    if (s.eredmeny != null) tex(h, s.eredmeny);
    if (s.chip != null) tex(h, s.chip);
    for (const sor of s.sorok || []) {
      if (typeof sor === 'string') tex(h, sor);
      else if (sor && typeof sor.sz === 'string') html(h, sor.sz);
      else hiba(h, `sor: ismeretlen alak ${JSON.stringify(sor)}`);
    }
    if (s.tabla) {
      const t = s.tabla;
      t.fej.forEach((f, j) => (j || f) && tex(h, f));
      for (const r of t.sorok) {
        tex(h, r.nev);
        if (r.c.length !== t.fej.length - 1) hiba(h, `táblázat: ${r.c.length} cella, ${t.fej.length - 1} oszlop`);
        r.c.forEach((c) => { if (!CELLA.has(c)) tex(h, c); });
      }
    }
    if (s.graf) nezet(h, s.graf);
    if (s.abra) { if (!F.graf && !s.graf) hiba(h, 'ábra: nincs graf nézet'); else rajz(h, s.abra, s.graf || F.graf); }
    if (!s.sorok?.length && !s.tabla && !s.miert && !s.megj && !s.eredmeny) hiba(h, 'üres lépés');
  });
}
let valDb = 0;
function feladat(hol, F, tip) {
  if (!F || typeof F !== 'object') return hiba(hol, 'nincs feladat');
  html(hol, F.szoveg); html(hol, F.tipp); html(hol, F.cim);
  if (typeof F.szoveg !== 'string' || !F.szoveg) hiba(hol, 'nincs szöveg');
  bejar(hol, F);
  lepesek(hol, F);
  if (F.graf) { nezet(hol, F.graf); if (F.alap) rajz(hol, F.alap, F.graf); }
  if (!Array.isArray(F.valaszok)) return hiba(hol, 'nincs valaszok');
  for (const v of F.valaszok) {
    if (v.nev != null) tex(hol, v.nev);
    if (v.tex != null) tex(hol, v.tex);
    if (typeof v.be !== 'string') { hiba(hol, `válasz: nincs be (${v.nev})`); continue; }
    valDb++;
    let r;
    try { r = VAL.ellenoriz(v, v.be); } catch (e) { r = { ok: false, msg: 'kivétel: ' + (e.message || e.msg) }; }
    if (!r.ok) hiba(hol, `válasz: a helyes „${v.be}” nem megy át (${v.nev}) ${r.msg || ''}`);
    for (const rossz of v.rossz || []) {
      let q;
      try { q = VAL.ellenoriz(v, rossz); } catch (e) { q = { ok: false }; }
      if (q.ok) hiba(hol, `válasz: a hibás „${rossz}” átmegy (${v.nev})`);
    }
  }
  const fg = FUGGETLEN[F.param?.tipus || tip];
  if (fg) { try { fg(hol, F); } catch (e) { hiba(hol, `független: kivétel: ${e.message || e.msg}`); } } else hiba(hol, `független: nincs ellenőrző ehhez: ${F.param?.tipus || tip}`);
}

/* ---------- Független számolás típusonként ---------- */
const fv = (s) => M.f(M.parse(s));
const kb = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
const FUGGETLEN = {};
/** 4. feladat: a nő/csökken (konvex/konkáv) halmazok a függvényértékekből, véges különbséggel. */
FUGGETLEN.vizsg = function (hol, F) {
  const p = F.param, f = fv(p.fS), konv = p.mod === 'konv';
  const [A, B] = F.valaszok.filter((v) => v.tipus === 'halmaz').map((v) => v.helyes);
  const h = 1e-3;
  let db = 0;
  for (let x = -12.0137; x < 12; x += 0.0173) {
    if (p.hatarok.some((b) => Math.abs(x - b) < 0.02)) continue;
    const a = f(x - h), b = f(x), c = f(x + h);
    if (![a, b, c].every(isFinite)) {
      if (VAL.benne(A, x) || VAL.benne(B, x)) hiba(hol, `független: x = ${x.toFixed(3)} nincs az értelmezési tartományban, de a válaszban benne van`);
      continue;
    }
    const d = konv ? (a - 2 * b + c) / (h * h) : (c - a) / (2 * h);
    if (Math.abs(d) < 1e-6 * Math.max(1, Math.abs(b))) continue;
    db++;
    if (VAL.benne(A, x) !== d > 0 || VAL.benne(B, x) !== d < 0) hiba(hol, `független: x = ${x.toFixed(3)}, ${konv ? "f''" : "f'"} ≈ ${d.toFixed(5)}, de a válasz mást mond`);
  }
  if (db < 200) hiba(hol, `független: kevés pont (${db})`);
  for (const v of F.valaszok.filter((v) => v.tipus === 'pontok')) for (const [x, y] of v.helyes) if (!kb(f(x), y)) hiba(hol, `független: f(${x}) = ${f(x)} ≠ ${y}`);
  const d1 = fv(p.d1S);
  for (const x of p.proba) { const a = M.numDeriv(f, x, 1e-5), b = d1(x); if (!kb(a, b, 1e-4)) hiba(hol, `független: f'(${x}) ${a} ≠ ${b}`); }
  if (p.d2S) { const d2 = fv(p.d2S); for (const x of p.proba) { const a = M.numDeriv(d1, x, 1e-5), b = d2(x); if (!kb(a, b, 1e-4)) hiba(hol, `független: f''(${x}) ${a} ≠ ${b}`); } }
};

/** 5. feladat: érintő. Az érintési pont a görbén van, a meredekség a derivált, és nem maradt ki érintő. */
FUGGETLEN.erinto = function (hol, F) {
  const p = F.param, f = M.f(p.fE);
  if (p.pontok.length !== p.egyenesek.length) hiba(hol, 'független: a pontok és az egyenesek száma eltér');
  p.pontok.forEach(([x0, y0], i) => {
    const { m, b } = p.egyenesek[i];
    if (!kb(f(x0), y0)) hiba(hol, `független: f(${x0}) = ${f(x0)} ≠ ${y0}`);
    if (!kb(m * x0 + b, y0)) hiba(hol, `független: az egyenes nem megy át a ponton (${x0}; ${y0})`);
    const d = M.numDeriv(f, x0, 1e-5);
    if (!kb(d, m, 1e-4)) hiba(hol, `független: f'(${x0}) ≈ ${d} ≠ ${m}`);
    if (p.irany === 'par' && !kb(m, p.me)) hiba(hol, `független: nem párhuzamos (${m} ≠ ${p.me})`);
    if (p.irany === 'mer' && !kb(m * p.me, -1)) hiba(hol, `független: nem merőleges (${m} · ${p.me} ≠ -1)`);
  });
  const hv = F.valaszok[0].helyes;
  if (hv.length !== p.egyenesek.length || hv.some((e, i) => !kb(e.m, p.egyenesek[i].m) || !kb(e.b, p.egyenesek[i].b))) hiba(hol, 'független: a válasz nem a param egyenesei');
  if (p.irany === 'pont') return;
  // kimaradt érintő: f'(x) = m gyökei előjelváltásból
  const m = p.egyenesek[0].m, g = (x) => M.numDeriv(f, x, 1e-5) - m;
  let elozo = null, ex = null;
  for (let x = -30.0113; x < 30; x += 0.0097) {
    const v = g(x);
    if (!isFinite(v) || !isFinite(f(x))) { elozo = null; continue; }
    if (elozo !== null && elozo * v < 0 && Math.abs(v - elozo) < 1) {
      const gy = ex + (x - ex) * elozo / (elozo - v);
      if (!p.pontok.some(([x0]) => Math.abs(x0 - gy) < 0.02)) hiba(hol, `független: kimaradt érintő x ≈ ${gy.toFixed(3)} körül`);
    }
    elozo = v; ex = x;
  }
};
/** 5. (a): a Taylor-polinom n-edrendben érinti a függvényt: (f − T)/tⁿ → 0, és a hiba t-vel arányosan csökken. */
FUGGETLEN.taylor = function (hol, F) {
  const p = F.param, f = fv(p.fS), T = fv(p.polS);
  if (!kb(f(p.a), T(p.a), 1e-9)) hiba(hol, `független: T(x0) = ${T(p.a)} ≠ f(x0) = ${f(p.a)}`);
  for (const s of [1, -1]) {
    const e = (t) => Math.abs(f(p.a + s * t) - T(p.a + s * t)) / Math.pow(t, p.n);
    const e1 = e(0.04), e2 = e(0.02);
    if (!isFinite(e1) || !isFinite(e2)) { hiba(hol, 'független: a függvény nem értelmezett x0 közelében'); continue; }
    if (e1 > 0.5 * Math.max(1, Math.abs(f(p.a))) * 40 || e2 > 0.62 * e1 + 1e-7) hiba(hol, `független: nem ${p.n}-edrendű érintés (${e1.toExponential(2)}, ${e2.toExponential(2)})`);
  }
  // a fokszám: az (n+1)-edik differencia eltűnik
  const h = 0.3; let d = 0;
  for (let k = 0, c = 1; k <= p.n + 1; k++) { d += (k % 2 ? -1 : 1) * c * T(p.a + k * h); c = c * (p.n + 1 - k) / (k + 1); }
  if (Math.abs(d) > 1e-7) hiba(hol, `független: a polinom foka nagyobb, mint ${p.n}`);
  if (!kb(T(p.a + 0.37), M.f(F.valaszok[0].helyes)(p.a + 0.37), 1e-9)) hiba(hol, 'független: a válasz nem a param polinomja');
};
/** 5. (b): a differenciahányadosok újraszámolva. */
FUGGETLEN.numder = function (hol, F) {
  const p = F.param, h = p.xs[1] - p.xs[0], N = p.xs.length;
  if (F.valaszok.length !== p.kerd.length) hiba(hol, 'független: a válaszok száma');
  p.kerd.forEach((k, j) => {
    const i = k.i;
    const [a, b, o] = k.sema === 'elore' ? [i + 1, i, 1] : k.sema === 'vissza' ? [i, i - 1, 1] : [i + 1, i - 1, 2];
    if (b < 0 || a >= N) { hiba(hol, `független: a(z) ${k.sema} séma nem alkalmazható az x_${i} helyen`); return; }
    const v = (p.fs[a] - p.fs[b]) / (o * h);
    if (!kb(v, F.valaszok[j].helyes, 1e-9)) hiba(hol, `független: ${k.sema} x_${i}: ${v} ≠ ${F.valaszok[j].helyes}`);
    if (!F.szoveg.includes(`f'(${String(+p.xs[i].toFixed(6))})`)) hiba(hol, `független: a szövegben nincs f'(${p.xs[i]})`);
  });
  if (p.kerd[0].sema === p.kerd[1].sema && p.kerd[0].i === p.kerd[1].i) hiba(hol, 'független: kétszer ugyanaz a kérdés');
};

FUGGETLEN.alapint = function (hol, F) {
  const f = fv(F.param.fS), v = F.valaszok[0];
  const P = M.f(v.helyes), B = fv(String(v.be).replace(/\+ c$/, ''));
  for (const x of [0.5, 0.9, 1.7, 2.6, 3.4]) {
    if (!kb(M.numDeriv(P, x), f(x), 1e-4)) hiba(hol, `a primitív függvény deriváltja nem az integrandus (x = ${x})`);
    if (!kb(M.numDeriv(B, x), f(x), 1e-4)) hiba(hol, `a „be” deriváltja nem az integrandus (x = ${x})`);
  }
};
FUGGETLEN.hatarozott = function (hol, F) {
  const { fS, A, B } = F.param, v = F.valaszok[0];
  const I = M.numInt(fv(fS), A, B, 6000);
  if (!kb(I, v.helyes, 1e-6)) hiba(hol, `az integrál értéke ${I}, a megoldásban ${v.helyes}`);
  if (!kb(fv(v.be)(0), I, 1e-6)) hiba(hol, 'a „be” értéke nem az integrál');
};

FUGGETLEN.primitiv = function (hol, F) {
  const { fS, tart } = F.param, v = F.valaszok[0];
  const f = fv(fS), P = M.f(v.helyes), B = fv(String(v.be).replace(/\+ c$/, ''));
  for (const t of [0.13, 0.37, 0.61, 0.89]) {
    const x = tart[0] + t * (tart[1] - tart[0]);
    if (!kb(M.numDeriv(P, x), f(x), 1e-4)) hiba(hol, `a primitív függvény deriváltja nem az integrandus (x = ${x})`);
    if (!kb(M.numDeriv(B, x), f(x), 1e-4)) hiba(hol, `a „be” deriváltja nem az integrandus (x = ${x})`);
  }
};

FUGGETLEN.terulet = function (hol, F) {
  const { fS, gS, A, B } = F.param, v = F.valaszok[0];
  const f = fv(fS), g = fv(gS);
  if (!kb(f(A), g(A), 1e-7) || !kb(f(B), g(B), 1e-7)) hiba(hol, 'a határok nem metszéspontok');
  const T = M.numInt((x) => Math.abs(g(x) - f(x)), A, B, 6000);
  if (!kb(T, v.helyes, 1e-6)) hiba(hol, `a terület ${T}, a megoldásban ${v.helyes}`);
  if (!kb(fv(v.be)(0), T, 1e-6)) hiba(hol, 'a „be” értéke nem a terület');
};

FUGGETLEN.terfogat = function (hol, F) {
  const { fS, A, B } = F.param, v = F.valaszok[0];
  const f = fv(fS);
  const V = Math.PI * M.numInt((x) => f(x) * f(x), A, B, 40000);
  if (!kb(V, v.helyes, 1e-4)) hiba(hol, `a térfogat ${V}, a megoldásban ${v.helyes}`);
  if (!kb(fv(v.be)(0), v.helyes, 1e-9)) hiba(hol, 'a „be” értéke nem a térfogat');
};

FUGGETLEN.numint = function (hol, F) {
  const { fS, A, B, modszer } = F.param, v = F.valaszok[0];
  const f = fv(fS), m = (A + B) / 2;
  const R = modszer === 'erinto' ? f(m) * (B - A) : modszer === 'trapez' ? ((f(A) + f(B)) / 2) * (B - A) : ((f(A) + 4 * f(m) + f(B)) / 6) * (B - A);
  if (!kb(R, v.helyes, 1e-9)) hiba(hol, `a közelítés ${R}, a megoldásban ${v.helyes}`);
  if (!kb(fv(v.be)(0), R, 1e-9)) hiba(hol, 'a „be” értéke nem a közelítés');
  if (!['erinto', 'trapez', 'simpson'].includes(modszer)) hiba(hol, 'ismeretlen módszer');
};
FUGGETLEN.deriv = function (hol, F) {
  const { fS, tart } = F.param, v = F.valaszok[0];
  const f = fv(fS), d = fv(v.be);
  for (let i = 1; i <= 7; i++) {
    const x = tart[0] + ((tart[1] - tart[0]) * i) / 8, h = 1e-4;
    const n = (f(x - 2 * h) - 8 * f(x - h) + 8 * f(x + h) - f(x + 2 * h)) / (12 * h);
    if (!isFinite(n) || !kb(n, d(x), 1e-6)) hiba(hol, `f'(${x}) = ${n}, a megoldásban ${d(x)}`);
  }
};


/* ---------- Szöveges kiírás ---------- */
function mutat(F) {
  const l = Array.isArray(F) ? F : Array.isArray(F.reszek) ? F.reszek : [F];
  for (const f of l) {
    console.log('==== ' + (f.cim || '') + (f.resz ? ` (${f.resz})` : '') + '\n' + f.szoveg);
    if (f.tipp) console.log('TIPP: ' + f.tipp);
    for (const v of f.valaszok) console.log(`  VÁLASZ ${v.nev}: be = ${v.be} | tex = ${v.tex}`);
    f.lepesek.forEach((s, i) => {
      console.log(`\n-- ${i + 1}. ${s.cim}${s.chip ? '   [chip: ' + s.chip + ']' : ''}`);
      if (s.miert) console.log('   MIÉRT: ' + s.miert);
      for (const sor of s.sorok || []) console.log(typeof sor === 'string' ? '      ' + sor : '   ' + sor.sz);
      if (s.tabla) { console.log('   TÁBLA: ' + s.tabla.fej.join(' | ')); for (const r of s.tabla.sorok) console.log('     ' + r.nev + ': ' + r.c.join(' | ')); }
      if (s.eredmeny) console.log('   EREDMÉNY: ' + s.eredmeny);
      if (s.megj) console.log('   MEGJ: ' + s.megj);
    });
  }
}
const mi = process.argv.indexOf('--mutat');
if (mi >= 0) {
  const id = process.argv[mi + 1], seed = process.argv[mi + 2];
  mutat(MAT.minta[id] ? MAT.minta[id]() : MAT.general(id, seed || 'teszt1'));
  process.exit(0);
}

/* ---------- Futás ---------- */
const csaladok = new Map();
for (const id of TIP) {
  for (let i = 0; i < N; i++) {
    const hol = `${id}:s${i}`;
    let F;
    try { F = MAT.general(id, 's' + i); } catch (e) { hiba(hol, `kivétel: ${e.message || e.msg}`); continue; }
    feladat(hol, F, id);
    const k = `${id} / ${F.csalad || '?'}`;
    csaladok.set(k, (csaladok.get(k) || 0) + 1);
  }
}
for (const k of MINTA) {
  if (!MAT.minta[k]) { hiba(k, 'nincs ilyen minta'); continue; }
  let F;
  try { F = MAT.minta[k](); } catch (e) { hiba(k, `kivétel: ${e.message || e.msg}`); continue; }
  const l = Array.isArray(F) ? F : Array.isArray(F.reszek) ? F.reszek : [F];
  l.forEach((f, i) => feladat(`${k}${l.length > 1 ? '/' + (f.resz || i) : ''}`, f, null));
}
for (const [k, v] of [...csaladok].sort()) console.log(`  ${k}: ${v}`);
console.log(`${texDb} TeX, ${valDb} válasz, ${rajzDb} rajzhívás, ${hibak} hiba`);
for (const [k, l] of hibaLista) { console.log(`\n[${l.db}×] ${k}`); l.pl.forEach((p) => console.log('   ' + p)); }
process.exit(hibak ? 1 : 0);
