// A 2. feladat (határérték) generátorainak ellenőrzése: node check/hatarertek.mjs [--minta] [--n 300]
// Minden típusból 300 seed + a négy mintavizsga (A2–D2):
//   nem dob hibát; minden TeX (sorok, eredmény, chip, szabály, $…$ a szövegekben) hibátlanul renderel (throwOnError);
//   nincs NaN / Infinity / undefined a szövegekben; nincs rag a képlet után, jó a névelő a számok előtt;
//   a határérték független numerikus ellenőrzése a feladat SZÖVEGÉBŐL (a kiírt képletből) számolva;
//   VAL.ellenoriz(spec, helyes válasz szövegként) → ok; az ábrák hívásai véges, a nézetbe eső koordinátákkal.
import { betolt } from '../load.mjs';
import { createRequire } from 'node:module';

const katex = createRequire(import.meta.url)('katex');
const W = betolt(['js/mat.js', 'js/valasz.js', 'js/tipusok.js', process.env.HE_GEN || 'js/gen/hatarertek.js']); // HE_GEN: a checker önellenőrzéséhez (hibás másolat)
const { MAT, VAL } = W;

const arg = process.argv.slice(2);
const N = Number(arg[arg.indexOf('--n') + 1]) || 300;
const MUTAT = arg.includes('--minta');

let hibaDb = 0;
const DB = { tex: 0, num: 0, val: 0, rajz: 0, feltetel: 0 };
/** Egyforma üzenetből (a hely nélkül) csak az első három látszik, a többi megszámolva. */
const fajtak = new Map();
const hiba = (hol, msg) => {
  hibaDb++;
  const k = msg.replace(/-?d+(.d+)?/g, '#').slice(0, 90);
  const f = fajtak.get(k) || { db: 0, pl: [] };
  f.db++; if (f.pl.length < 3) f.pl.push(`${hol}: ${msg}`);
  fajtak.set(k, f);
};

/* ---------- TeX ---------- */
const KOPT = { throwOnError: true, strict: 'ignore', trust: true };
function texOk(hol, t, display) {
  DB.tex++;
  try { katex.renderToString(String(t), { ...KOPT, displayMode: !!display }); } catch (e) { hiba(hol, `TeX: ${String(e.message).split('\n')[0]} ← ${t}`); }
}
/** HTML-szöveg: $$…$$ és $…$ részek renderelése, a képletek közti szöveg vizsgálata. */
const MAGAN = 'aáeéiíoóöőuúüűfFlLmMnNrRsSxXyY'; // „az” kell elé: magánhangzó, ill. ef, el, em, en, er, es, iksz, ipszilon
function htmlOk(hol, html) {
  if (html == null) return;
  const s = String(html);
  const D = [];
  const s2 = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, d) => { D.push(d); return ' ⟦D⟧ '; });
  D.forEach((d) => texOk(hol, d, true));
  const r = s2.split('$');
  if (r.length % 2 === 0) { hiba(hol, `páratlan $: ${s}`); return; }
  for (let i = 1; i < r.length; i += 2) texOk(hol, r[i], false);
  for (let i = 0; i < r.length; i += 2) {
    const sz = r[i].replace(/<\/?(b|i|p|br)\s*\/?>/g, (m) => (/p|br/.test(m) ? '\n' : ''));
    // rag a képlet után (pl. „$n^2$-tel”): helyette szövegben kell írni
    if (i > 0 && /^-?[a-záéíóöőúüű]/i.test(sz)) hiba(hol, `rag a képlet után: „$${r[i - 1]}$${sz.slice(0, 8)}”`);
    // névelő szám előtt a szövegben
    for (const m of sz.matchAll(/(?:^|[\s(])(a|az|A|Az)\s+([−-]?\d+)/g)) {
      const v = Number(m[2].replace('−', '-'));
      if (m[1].toLowerCase() !== azKell(v)) hiba(hol, `névelő: „${m[1]} ${m[2]}” ← ${sz.trim().slice(0, 60)}`);
    }
    // névelő képlet előtt
    const ne = sz.match(/(?:^|\s)(a|az|A|Az)\s*$/);
    if (ne && i + 1 < r.length) {
      const k = r[i + 1].replace(/^\\displaystyle\s*/, '').replace(/^\(/, '');
      let kell = null;
      const sz0 = k.match(/^(\d+)/);
      if (sz0) kell = azKell(Number(sz0[1]));
      else if (/^-/.test(k)) kell = 'a';
      else if (/^[a-zA-Z]/.test(k)) kell = MAGAN.includes(k[0]) ? 'az' : 'a';
      else if (/^\\lim|^\\sqrt/.test(k)) kell = 'a';
      if (kell && ne[1].toLowerCase() !== kell) hiba(hol, `névelő képlet előtt: „${ne[1]} $${r[i + 1].slice(0, 20)}$”`);
    }
    if (/ {2,}/.test(sz.replace(/\s*⟦D⟧\s*/g, ' ').replace(/^ +| +$/gm, ''))) hiba(hol, `dupla szóköz: „${sz.trim().slice(0, 50)}”`);
    if (/\s[,.!?:]/.test(sz) && !/⟦D⟧\s*[,.]/.test(sz)) hiba(hol, `szóköz írásjel előtt: „${sz.trim().slice(0, 50)}”`);
  }
}
const azKell = (v) => (v > 0 && (v === 1 || /^5/.test(String(v))) ? 'az' : 'a');
const ROSSZ = /NaN|Infinity|undefined|(?<![a-záéíóöőúüű])null(?![a-záéíóöőúüű])|\[object|=>/i;
function szovegOk(hol, s) { if (s != null && ROSSZ.test(String(s))) hiba(hol, `tiltott szó: ${String(s).slice(0, 120)}`); }

/* ---------- Független kiértékelés: a kiírt TeX-ből ---------- */
function tokenek(s) {
  const T = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (s.startsWith('\\htmlClass{', i)) { i = s.indexOf('}', i) + 1; continue; } // az osztálynév kimarad, a tartalom csoportként marad
    if (s.startsWith('\\left', i)) { i += 5; continue; }
    if (s.startsWith('\\right', i)) { i += 6; continue; }
    if (s.startsWith('\\displaystyle', i)) { i += 13; continue; }
    if (s.startsWith('\\frac', i)) { T.push({ t: 'frac' }); i += 5; continue; }
    if (s.startsWith('\\dfrac', i)) { T.push({ t: 'frac' }); i += 6; continue; }
    if (s.startsWith('\\sqrt', i)) { T.push({ t: 'sqrt' }); i += 5; continue; }
    if (s.startsWith('\\cdot', i)) { T.push({ t: 'cdot' }); i += 5; continue; }
    if (s.startsWith('\\,', i) || s.startsWith('\\ ', i)) { i += 2; continue; }
    const m = s.slice(i).match(/^\d+(\.\d+)?/);
    if (m) { T.push({ t: 'num', v: Number(m[0]) }); i += m[0].length; continue; }
    if (c === 'n' || c === 'x') { T.push({ t: 'var', v: c }); i++; continue; }
    if ('+-(){}^'.includes(c)) { T.push({ t: c }); i++; continue; }
    throw new Error(`ismeretlen jel: „${s.slice(i, i + 12)}” ← ${s}`);
  }
  return T;
}
function texFv(s) {
  const tk = tokenek(s);
  let p = 0;
  const peek = () => tk[p], take = () => tk[p++];
  const expect = (t) => { const x = take(); if (!x || x.t !== t) throw new Error(`várt „${t}” ← ${s}`); };
  const atomKezd = (x) => x && ['num', 'var', 'frac', 'sqrt', '(', '{'].includes(x.t);
  function expr() {
    let a = term();
    for (;;) {
      const x = peek();
      if (!x || (x.t !== '+' && x.t !== '-')) return a;
      take();
      const b = term(), A = a;
      a = x.t === '+' ? (e) => A(e) + b(e) : (e) => A(e) - b(e);
    }
  }
  function term() {
    let a = unary();
    for (;;) {
      const x = peek();
      let b;
      if (x && x.t === 'cdot') { take(); b = unary(); } else if (atomKezd(x)) b = power(); else return a;
      const A = a;
      a = (e) => A(e) * b(e);
    }
  }
  function unary() { if (peek() && peek().t === '-') { take(); const a = unary(); return (e) => -a(e); } return power(); }
  function power() { const a = atom(); if (peek() && peek().t === '^') { take(); const b = atom(); return (e) => Math.pow(a(e), b(e)); } return a; }
  function atom() {
    const x = take();
    if (!x) throw new Error('váratlan vég ← ' + s);
    if (x.t === 'num') return () => x.v;
    if (x.t === 'var') return (e) => e[x.v];
    if (x.t === 'frac') { const a = atom(), b = atom(); return (e) => a(e) / b(e); }
    if (x.t === 'sqrt') { const a = atom(); return (e) => Math.sqrt(a(e)); }
    if (x.t === '(') { const a = expr(); expect(')'); return a; }
    if (x.t === '{') { const a = expr(); expect('}'); return a; }
    throw new Error(`váratlan „${x.t}” ← ${s}`);
  }
  const f = expr();
  if (p !== tk.length) throw new Error('maradék ← ' + s);
  return f;
}
/** {…} csoport vége (index a záró } után) */
function csoportVeg(s, i) { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return j + 1; } return -1; }

/** Sorozat: a_n a szövegből; nagy n-re kiértékelve. */
function sorozatNum(F) {
  const m = F.szoveg.match(/a_n=([^$]+)\$/);
  if (!m) throw new Error('nincs a_n a szövegben');
  const f = texFv(m[1]);
  const a = (n) => f({ n });
  if (F.ell.exp) return { a, n1: 100, n2: 200 };
  return { a, n1: 1e8, n2: 1e10 };
}
function sorozatEll(hol, F, v) {
  const { a, n1, n2 } = sorozatNum(F);
  const y1 = a(n1), y2 = a(n2);
  DB.num++;
  if (isFinite(v)) {
    if (!(Math.abs(y2 - v) < 1e-4 * Math.max(1, Math.abs(v)))) hiba(hol, `numerikusan a(${n2}) = ${y2}, de a válasz ${v}`);
  } else if (!(Math.sign(y2) === Math.sign(v) && Math.abs(y2) > Math.abs(y1) && Math.abs(y2) > 50)) hiba(hol, `numerikusan a(${n1}) = ${y1}, a(${n2}) = ${y2}, de a válasz ${v}`);
}
/** Függvény: a lim utáni tört és a hely a szövegből. */
function fvEll(hol, F, v) {
  const i = F.szoveg.indexOf('\\lim_{');
  const j = csoportVeg(F.szoveg, i + 5);
  const hely = F.szoveg.slice(i + 6, j - 1).match(/^x\\to\{?(-?\d+)\}?(\^[-+])?$/);
  if (!hely) { hiba(hol, 'nem olvasható a hely: ' + F.szoveg.slice(i, j)); return; }
  const x0 = Number(hely[1]), o = hely[2] ? (hely[2] === '^-' ? -1 : 1) : 0;
  const tort = F.szoveg.slice(j).split('$')[0].replace(/=\s*$/, '');
  const f = texFv(tort), fx = (x) => f({ x });
  DB.num++;
  if (Math.abs(x0 - F.ell.x0) > 0 || o !== F.ell.oldal) hiba(hol, `a szöveg helye (${x0}, ${o}) ≠ ell (${F.ell.x0}, ${F.ell.oldal})`);
  if (isFinite(fx(x0))) hiba(hol, `a függvény értelmezve van x0 = ${x0}-ban: ${fx(x0)}`);
  if (isFinite(v)) {
    for (const s of o ? [o] : [-1, 1]) { const y = fx(x0 + s * 1e-7); if (!(Math.abs(y - v) < 1e-5 * Math.max(1, Math.abs(v)))) hiba(hol, `f(${x0}${s < 0 ? '−' : '+'}h) = ${y}, a válasz ${v}`); }
  } else {
    const y = fx(x0 + o * 1e-9), z = fx(x0 - o * 1e-9);
    if (!(Math.sign(y) === Math.sign(v) && Math.abs(y) > 1e6)) hiba(hol, `f(${x0}${o < 0 ? '−' : '+'}h) = ${y}, a válasz ${v}`);
    if (!(Math.sign(z) === -Math.sign(v))) hiba(hol, `a másik oldal nem ellentétes előjelű (f = ${z}), pedig a megjegyzés ezt állítja`);
  }
}
/** Vázlat: a szöveg feltételei teljesülnek-e a megrajzolt függvényre; és szép-e a rajz. */
function vazlatEll(hol, F) {
  const { f, spec, nezet, szak } = F.ell;
  const ki = (F.szoveg.match(/\\setminus\\\{([^}]*)\\\}/) || [])[1];
  if (!ki) { hiba(hol, 'nincs D_f a szövegben'); return; }
  const kiL = ki.split(/,(?:\\,|\\ )?/).map((t) => Number(t.trim()));
  if (kiL.join() !== spec.ki.join()) hiba(hol, `D_f ${kiL} ≠ ${spec.ki}`);
  let db = 0;
  for (const m of F.szoveg.matchAll(/\\lim_\{x\\to(-?\\infty|\{?-?\d+\}?(?:\^[-+])?)\}f\(x\)=(-?\\infty|-?\d+)/g)) {
    db++; DB.feltetel++;
    const [, hova, mi] = m;
    const v = mi === '\\infty' ? Infinity : mi === '-\\infty' ? -Infinity : Number(mi);
    const pr = (x) => {
      const y = f(x);
      if (isFinite(v)) return Math.abs(y - v) < 1e-3;
      return Math.sign(y) === Math.sign(v) && Math.abs(y) > (Math.abs(x) > 1e3 ? 1e3 : 1e4);
    };
    if (hova === '-\\infty' || hova === '\\infty') {
      const x = hova === '\\infty' ? 1e7 : -1e7;
      if (!pr(x)) hiba(hol, `lim x→${hova}: f(${x}) = ${f(x)}, a feltétel ${mi}`);
      continue;
    }
    const hm = hova.match(/^\{?(-?\d+)\}?(\^[-+])?$/);
    const p = Number(hm[1]), o = hm[2] ? (hm[2] === '^-' ? -1 : 1) : 0;
    for (const s of o ? [o] : [-1, 1]) if (!pr(p + s * 1e-7)) hiba(hol, `lim x→${hova} (${s < 0 ? 'bal' : 'jobb'}): f = ${f(p + s * 1e-7)}, a feltétel ${mi}`);
  }
  const vart = 2 + spec.pontok.reduce((s, q) => s + ('v' in q.b && 'v' in q.j && q.b.v === q.j.v || 's' in q.b && 's' in q.j && q.b.s === q.j.s ? 1 : 2), 0) + spec.belso.length;
  if (db !== vart) hiba(hol, `${db} feltétel a szövegben, ${vart} kellene`);
  // értelmezési tartomány és szépség: a nézetben a pólusoktól és a végtelenbe tartó szélektől távol a görbe az ábrán belül
  const [X0, X1] = nezet.x, [Y0, Y1] = nezet.y;
  for (const p of spec.ki) if (!Number.isNaN(f(p))) hiba(hol, `f(${p}) értelmezve, pedig kizárt hely`);
  for (let x = X0; x <= X1; x += 0.01) {
    if (spec.ki.some((p) => Math.abs(x - p) < 1e-6)) continue;
    const y = f(x);
    if (!isFinite(y)) { hiba(hol, `f(${x.toFixed(2)}) = ${y}`); break; }
    const s = szak.find((q) => x > q.a && x < q.b);
    if (isFinite(s.a) && 's' in s.bal && x - s.a < 0.5) continue;
    if (isFinite(s.b) && 's' in s.jobb && s.b - x < 0.5) continue;
    if (!isFinite(s.b) && 's' in s.jobb && x > X1 - 2.2) continue;
    if (!isFinite(s.a) && 's' in s.bal && x < X0 + 2.2) continue;
    if (y < Y0 + 0.2 || y > Y1 - 0.2) { hiba(hol, `a görbe kilóg az ábrából: f(${x.toFixed(2)}) = ${y.toFixed(2)}, nézet y ${Y0.toFixed(1)}…${Y1.toFixed(1)}`); break; }
  }
}

/* ---------- Ábra: GRAF-utánzat, a LEV.rajzol menetével ---------- */
function abraOk(hol, F) {
  const L = F.lepesek;
  const elso = L.find((s) => s.graf);
  const nezetOk = (g, h) => { if (!g || !Array.isArray(g.x) || !Array.isArray(g.y) || !(g.x[0] < g.x[1]) || !(g.y[0] < g.y[1]) || ![...g.x, ...g.y].every(Number.isFinite)) hiba(h, `rossz nézet: ${JSON.stringify(g)}`); };
  L.forEach((s, i) => {
    let k = i;
    while (k >= 0 && !L[k].graf) k--;
    const nz = k >= 0 ? L[k].graf : elso ? elso.graf : null;
    if (!nz) return;
    const h = `${hol} #${i + 1} ${s.cim}`;
    nezetOk(nz, h);
    const [x0, x1] = nz.x, [y0, y1] = nz.y;
    const tol = 1e-9;
    const bent = (x, y, mi) => { if (!Number.isFinite(x) || !Number.isFinite(y)) hiba(h, `${mi}: nem véges (${x}, ${y})`); else if (x < x0 - tol || x > x1 + tol || y < y0 - tol || y > y1 + tol) hiba(h, `${mi} a nézeten kívül: (${x.toFixed(2)}, ${y.toFixed(2)}) ∉ [${x0.toFixed(2)}, ${x1.toFixed(2)}]×[${y0.toFixed(2)}, ${y1.toFixed(2)}]`); };
    const G = {
      animal: false, nezet: nz,
      fn(f, op = {}) {
        DB.rajz++;
        const a = op.from ?? x0, b = op.to ?? x1;
        if (!(a < b)) { hiba(h, `üres fn-tartomány ${a}…${b}`); return; }
        let lat = 0;
        for (let j = 0; j <= 200; j++) { const y = f(a + ((b - a) * j) / 200); if (Number.isFinite(y) && y >= y0 && y <= y1) lat++; }
        if (lat < 5) hiba(h, `a görbe (${op.id || '?'}) alig látszik a nézetben (${lat}/201)`);
      },
      vonal(xa, ya, xb, yb) { if (![xa, ya, xb, yb].every(Number.isFinite)) hiba(h, `vonal nem véges: ${[xa, ya, xb, yb]}`); },
      egyenes(m, b) { if (![m, b].every(Number.isFinite)) hiba(h, 'egyenes nem véges'); },
      fugg(x) { bent(x, (y0 + y1) / 2, 'függőleges'); },
      vizsz(y) { bent((x0 + x1) / 2, y, 'vízszintes'); },
      pont(x, y, op = {}) { DB.rajz++; bent(x, y, `pont ${op.id || ''}`); if (op.cimke) szovegOk(h, op.cimke); },
      szoveg(x, y, t, op = {}) { bent(x, y, `szöveg „${t}”`); szovegOk(h, t); if (!t) hiba(h, 'üres felirat'); },
      terulet() {}, sokszog() {}, forgas() {}, torol() {}, reset() {}, ujNezet() {},
    };
    try {
      const alap = k >= 0 ? L[k].alap || F.alap : F.alap;
      if (alap) alap(G);
      for (let j = Math.max(0, k); j <= i; j++) if (L[j].abra) L[j].abra(G, false);
    } catch (e) { hiba(h, 'ábra hiba: ' + e.message); }
  });
}

/* ---------- Egy feladat ---------- */
const texSzoveg = (t) => String(t).replace(/\\sqrt\{([^{}]*)\}/g, 'sqrt($1)').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)')
  .replace(/\\infty/g, '∞').replace(/\\cdot/g, '*').replace(/[{}]/g, '').replace(/(\d)([a-z(])/g, '$1*$2');

function feladat(hol, F, ellL) {
  if (!F || !Array.isArray(F.lepesek) || !F.lepesek.length) { hiba(hol, 'nincs levezetés'); return; }
  [F.cim, F.szoveg, F.tipp].forEach((s) => { szovegOk(hol, s); htmlOk(hol, s); });
  F.lepesek.forEach((s, i) => {
    const h = `${hol} #${i + 1}`;
    if (!s.cim) hiba(h, 'nincs cím');
    [s.cim, s.miert, s.megj, s.csoport].forEach((x) => { szovegOk(h, x); htmlOk(h, x); });
    [s.eredmeny, s.chip, s.szabaly].forEach((x) => { if (x != null) { szovegOk(h, x); texOk(h, x, true); } });
    (s.sorok || []).forEach((x) => {
      if (x && typeof x === 'object') { szovegOk(h, x.sz); htmlOk(h, x.sz); } else { if (typeof x !== 'string' || !x) hiba(h, 'üres sor'); szovegOk(h, x); texOk(h, x, true); }
    });
  });
  abraOk(hol, F);
  // válaszok
  F.valaszok.forEach((v, i) => {
    szovegOk(hol, v.nev); szovegOk(hol, v.tex); texOk(hol, v.nev, false); texOk(hol, v.tex, false);
    const sz = texSzoveg(v.tex);
    let r;
    DB.val++;
    try { r = VAL.ellenoriz(v, sz); } catch (e) { hiba(hol, `VAL hiba: ${e.message}`); return; }
    if (!r || !r.ok) hiba(hol, `VAL.ellenoriz nem fogadja el a helyes választ: „${sz}” (helyes: ${v.helyes}) → ${JSON.stringify(r)}`);
    const e = ellL[i];
    if (e && !(e.v === v.helyes || Math.abs(e.v - v.helyes) < 1e-12)) hiba(hol, `ell.v ${e.v} ≠ helyes ${v.helyes}`);
  });
}
function reszEll(hol, F, e) {
  try {
    if (e.tipus === 'sorozat') sorozatEll(hol, F, e.v);
    else if (e.tipus === 'fv') fvEll(hol, F, e.v);
    else if (e.tipus === 'vazlat') vazlatEll(hol, F);
  } catch (err) { hiba(hol, 'ellenőrzés: ' + err.message); }
}

/* ---------- Futtatás ---------- */
const csaladok = {};
const minta = {};
for (const id of ['sorozat', 'fvhatar', 'vazlat']) {
  const t = MAT.byId[id];
  if (!t || t.vf !== 2 || t.resz !== { sorozat: 'a', fvhatar: 'b', vazlat: 'c' }[id]) hiba(id, 'nincs regisztrálva jól');
  const seeds = ['teszt1', ...Array.from({ length: N }, (_, i) => String(i))];
  for (const seed of seeds) {
    const hol = `${id}?s=${seed}`;
    let F;
    try { F = MAT.general(id, seed); } catch (e) { hiba(hol, 'dob: ' + (e.stack || e.message).split('\n').slice(0, 3).join(' | ')); continue; }
    csaladok[id + ': ' + F.csalad] = (csaladok[id + ': ' + F.csalad] || 0) + 1;
    if (seed === 'teszt1') minta[hol] = F;
    try { feladat(hol, F, [F.ell]); reszEll(hol, F, F.ell); } catch (e) { hiba(hol, 'ellenőrzés dob: ' + (e.stack || e.message).split('\n').slice(0, 3).join(' | ')); }
    if (id === 'vazlat' && F.valaszok.length) hiba(hol, 'a vázlatnak nem kell válaszmező');
    if (id !== 'vazlat' && (F.valaszok.length !== 1 || F.valaszok[0].tipus !== 'szam')) hiba(hol, 'egy szam válasz kell');
  }
}
const VART = { A2: [-0.5, -Infinity], B2: [Infinity, -0.2], C2: [0, -Infinity], D2: [0, 2 / 3] };
for (const k of ['A2', 'B2', 'C2', 'D2']) {
  let F;
  try { F = MAT.minta[k](); } catch (e) { hiba(k, 'dob: ' + (e.stack || e.message).split('\n').slice(0, 3).join(' | ')); continue; }
  minta[k] = F;
  const ell = F.ell.filter((e) => e.tipus !== 'vazlat');
  feladat(k, F, ell);
  const h = F.valaszok.map((v) => v.helyes);
  if (h.length !== VART[k].length || h.some((v, i) => Math.abs(v - VART[k][i]) > 1e-12 && v !== VART[k][i])) hiba(k, `válaszok ${h} ≠ ${VART[k]}`);
  // a részek ellenőrzése a saját szövegükből: a szöveg <p><b>(a)</b> …</p> darabjai
  const darabok = F.szoveg.split('<p><b>').slice(1).map((d) => d.replace(/^\([abc]\)<\/b>\s*/, '').replace(/<\/p>$/, ''));
  F.ell.forEach((e, i) => reszEll(`${k}(${'abc'[i]})`, { szoveg: darabok[i], ell: e }, e));
  if (F.ell.length !== (k === 'C2' ? 2 : 3)) hiba(k, `${F.ell.length} rész`);
}

/* ---------- Kimenet ---------- */
console.log(`Típusonként ${N + 1} feladat + 4 minta.`);
console.log('Családok:');
for (const [c, n] of Object.entries(csaladok).sort()) console.log(`  ${String(n).padStart(4)}  ${c}`);
if (MUTAT) {
  for (const [hol, F] of Object.entries(minta)) {
    console.log(`\n==================== ${hol} ====================\n${F.szoveg}`);
    F.lepesek.forEach((s, i) => {
      console.log(`\n  ${s.csoport ? s.csoport + ' ' : ''}${i + 1}. ${s.cim}${s.chip ? '   [' + s.chip + ']' : ''}${s.graf ? '   (ábra)' : ''}${s.abra ? '   (+rajz)' : ''}`);
      if (s.szabaly) console.log('     Szabály: ' + s.szabaly);
      (s.sorok || []).forEach((x) => console.log('     ' + (typeof x === 'object' ? '» ' + x.sz : x)));
      if (s.eredmeny) console.log('     => ' + s.eredmeny);
      if (s.megj) console.log('     megj: ' + s.megj);
    });
    console.log('  válasz: ' + F.valaszok.map((v) => `${v.nev} ${v.tex}`).join(' | '));
  }
}
for (const [, f] of fajtak) console.log('\n' + f.pl.join('\n') + (f.db > f.pl.length ? `\n  … és még ${f.db - f.pl.length} ugyanilyen` : ''));
console.log(`\nEllenőrizve: ${DB.tex} TeX, ${DB.num} numerikus határérték, ${DB.feltetel} vázlat-feltétel, ${DB.val} VAL-válasz, ${DB.rajz} rajzhívás.`);
console.log(`hibák: ${hibaDb}`);
process.exit(hibaDb ? 1 : 0);
