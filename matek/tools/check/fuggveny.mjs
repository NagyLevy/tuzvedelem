// Ellenőrző: 1. feladat (Függvények), js/gen/fuggveny.js — ertelm, inverz, transzf és a négy minta (A1–D1).
// Futtatás a tools mappából: node check/fuggveny.mjs   (--mutat: a négy minta levezetése szövegesen)
// A helyes válaszokat a generátortól függetlenül számolja:
//   értelmezési tartomány: a beírható alak (param.f) pontos, BigInt-törtes kiértékelése egy k/120-as rácson
//     (minden lehetséges végpont rácspont), a végpontok zártsága egy ε-nal mellette;
//   inverz: f(f⁻¹(y)) = y és f⁻¹(f(x)) = x, a képlet újraszámolva a feladat szövegéből;
//   transzformáció: k, p, q a függvényértékekből, értékkészlet mintavétellel, zérushely előjelváltásból.
import { betolt } from '../load.mjs';
import { createRequire } from 'node:module';
const katex = createRequire('file:///D:/tuzvedelem/matek/tools/')('katex');
const W = betolt(['js/mat.js', 'js/deriv.js', 'js/valasz.js', 'js/tipusok.js', 'js/gen/fuggveny.js']);
const { M, MAT, VAL } = W;
const MUTAT = process.argv.includes('--mutat');
const SEEDEK = 300;

/* ---------- hibagyűjtés (fajtánként legfeljebb 6 példa) ---------- */
let hibak = 0;
const hibaLista = new Map();
function hiba(hol, msg) {
  hibak++;
  const k = msg.split(':')[0];
  if (!hibaLista.has(k)) hibaLista.set(k, { db: 0, pl: [] });
  const l = hibaLista.get(k);
  l.db++;
  if (l.pl.length < 6) l.pl.push(`${hol}: ${msg}`);
}

/* ---------- TeX és szöveg ---------- */
const KOPT = { throwOnError: true, strict: false, trust: (c) => c.command === '\\htmlClass' };
function tex(hol, t) {
  if (typeof t !== 'string') return hiba(hol, `TeX: nem szöveg (${t})`);
  if (t.includes('$')) hiba(hol, `TeX: $ a képletben: ${t}`);
  if (/\d,\d/.test(t)) hiba(hol, `tizedesvessző: ${t}`);
  try { katex.renderToString(t, KOPT); } catch (e) { hiba(hol, `TeX: ${e.message.split('\n')[0]} | ${t}`); }
}
/** Névelő kiejtés szerint: a −2, az 1, az 5, a 2√x, az x, az f, az ln, a log, az arcsin, a √ (gyök), az ℝ */
const szamNev = (d) => (d[0] === '5' || (d[0] === '1' && [1, 4, 7].includes(d.length)) ? 'az' : 'a');
function kiejt(t) {
  for (let r = t.trim(); ; ) {
    const u = r.replace(/^\\displaystyle\s*/, '').replace(/^\\htmlClass\{[^}]*\}\{/, '').replace(/^\\left/, '').replace(/^[([{]\s*/, '');
    if (u === r) { t = r; break; }
    r = u;
  }
  if (t[0] === '-') return 'a';
  const sz = t.match(/^\d+/);
  if (sz) return szamNev(sz[0]);
  if (t.startsWith('\\frac{')) return kiejt(t.slice(6));
  if (/^\\(sqrt|log|lg|sin|cos|tg|ctg|infty)/.test(t)) return 'a';
  if (/^\\(ln|arcsin|arccos|arctg|mathbb)/.test(t)) return 'az';
  if (/^[aeiouyflmnrsxAEIOUFLMNRSX]/.test(t)) return 'az';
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
  if (/\u0001-[a-záéíóöőúüű]/i.test(maradek)) hiba(hol, `rag képlet után: ${s}`);
  for (const m of s.matchAll(/(^|[\s(„>])([Aa]z?) \$([^$]+)\$/g)) {
    const v = kiejt(m[3]);
    if (v && v !== m[2].toLowerCase()) hiba(hol, `névelő: „${m[2]} $${m[3]}$” (${v} kell)`);
  }
  if (/\s[,.!?]/.test(maradek.replace(/\u0001/g, 'K'))) hiba(hol, `szóköz írásjel előtt: ${s}`);
}
function bejar(hol, o, ut = '') {
  if (typeof o === 'string') { if (/NaN|Infinity|undefined|\[object|\bnull\b/.test(o)) hiba(hol, `rossz szöveg (${ut}): ${o}`); return; }
  if (Array.isArray(o)) return o.forEach((x, i) => bejar(hol, x, `${ut}[${i}]`));
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (k !== 'tipus') bejar(hol, v, ut + '.' + k);
}

/* ---------- lépések, számegyenes ---------- */
function szegy(hol, { spec, sor }) {
  if (!spec || !isFinite(spec.min) || !isFinite(spec.max) || !(spec.min < spec.max)) return hiba(hol, 'számegyenes: rossz min/max');
  if (!(sor >= 0 && sor < spec.sorok.length)) hiba(hol, `számegyenes: rossz sor (${sor})`);
  for (const s of spec.sorok) {
    if (typeof s.cimke !== 'string' || /\$|\\(?! \{)/.test(s.cimke)) hiba(hol, `számegyenes: a felirat nem sima szöveg: ${s.cimke}`);
    for (const I of s.halmaz) {
      if (Number.isNaN(I.a) || Number.isNaN(I.b) || !(I.a <= I.b)) hiba(hol, 'számegyenes: rossz intervallum');
      for (const v of [I.a, I.b]) if (isFinite(v) && (v < spec.min || v > spec.max)) hiba(hol, `számegyenes: végpont kilóg (${v})`);
    }
    for (const p of s.ki || []) if (!isFinite(p) || p < spec.min || p > spec.max) hiba(hol, `számegyenes: kizárt pont kilóg (${p})`);
  }
  const met = spec.sorok.filter((s) => s.metszet);
  if (met.length !== 1 || met[0] !== spec.sorok[spec.sorok.length - 1] || met[0].k !== 'ok') hiba(hol, 'számegyenes: az utolsó sor a metszet, k: ok');
  // a tengely számai ne fedjék egymást (13 px, kb. 7.3 px/karakter, a sáv 608 px)
  const u = [...(spec.jelolt || [])].sort((a, b) => a - b);
  const px = 608 / (spec.max - spec.min), sz = (v) => 7.3 * String(Math.round(v * 1000) / 1000).length;
  u.forEach((v, i) => {
    if (!isFinite(v)) hiba(hol, 'számegyenes: nem véges jelölt pont');
    if (i && (v - u[i - 1]) * px < (sz(v) + sz(u[i - 1])) / 2 + 2) hiba(hol, `számegyenes: a számok fedik egymást (${u[i - 1]}, ${v})`);
  });
}
function lepesek(hol, F) {
  const L = F.lepesek;
  if (!Array.isArray(L) || !L.length) return hiba(hol, 'lépés: nincs');
  L.forEach((l, i) => {
    const h = `${hol} #${i + 1}`;
    if (!l.cim) hiba(h, 'lépés: nincs cím');
    for (const k of ['cim', 'miert', 'megj', 'csoport']) html(`${h} ${k}`, l[k]);
    (l.sorok || []).forEach((s) => (s && typeof s === 'object' ? html(`${h} sz`, s.sz) : tex(`${h} sor`, s)));
    for (const k of ['eredmeny', 'chip', 'szabaly']) if (l[k] != null) tex(`${h} ${k}`, l[k]);
    if (l.szegy) szegy(h, l.szegy);
    if (!(l.sorok || []).length && !l.eredmeny && !l.szegy) hiba(h, 'lépés: üres');
  });
}

/* ---------- ábra: a LEV.rajzol menete egy próba-G-n ---------- */
function probaG(hol, nz) {
  const G = { animal: false, nezet: { x: nz.x.slice(), y: nz.y.slice() } };
  const veges = (nev, ...a) => { if (!a.every((v) => typeof v === 'number' && isFinite(v))) hiba(hol, `ábra: ${nev} nem véges (${a.join(', ')})`); };
  const bent = (nev, x, y) => {
    const [x0, x1] = G.nezet.x, [y0, y1] = G.nezet.y;
    if (x < x0 || x > x1 || y < y0 || y > y1) hiba(hol, `ábra: ${nev} a nézeten kívül (${x}, ${y}) | ${G.nezet.x} × ${G.nezet.y}`);
  };
  Object.assign(G, {
    fn(f, op = {}) {
      if (typeof f !== 'function') return hiba(hol, 'ábra: fn nem függvény');
      const a = op.from ?? G.nezet.x[0], b = op.to ?? G.nezet.x[1];
      let db = 0;
      for (let i = 0; i <= 300; i++) { const y = f(a + ((b - a) * i) / 300); if (isFinite(y) && y >= G.nezet.y[0] && y <= G.nezet.y[1]) db++; }
      if (db < 12) hiba(hol, `ábra: a görbe alig látszik (${op.id || op.k}, ${db} pont)`);
    },
    vonal(xa, ya, xb, yb) { veges('vonal', xa, ya, xb, yb); },
    egyenes(m, b) { veges('egyenes', m, b); },
    fugg(x) { veges('fugg', x); if (x < G.nezet.x[0] || x > G.nezet.x[1]) hiba(hol, `ábra: függőleges egyenes a nézeten kívül (${x})`); },
    vizsz(y) { veges('vizsz', y); if (y < G.nezet.y[0] || y > G.nezet.y[1]) hiba(hol, `ábra: vízszintes egyenes a nézeten kívül (${y})`); },
    pont(x, y, op = {}) { veges('pont', x, y); bent('pont', x, y); if (op.cimke != null && /NaN|undefined|Infinity/.test(op.cimke)) hiba(hol, 'ábra: rossz címke'); },
    szoveg(x, y) { veges('szoveg', x, y); bent('szöveg', x, y); },
    terulet() {}, sokszog() {}, forgas() {}, torol() {}, reset() {},
    ujNezet(x, y) { G.nezet = { x, y }; },
  });
  return G;
}
function abrak(hol, F) {
  const L = F.lepesek;
  const fo = F.graf || (L.find((l) => l.graf) || {}).graf;
  if (!fo) return hiba(hol, 'ábra: nincs nézet');
  for (const g of [fo, ...L.filter((l) => l.graf).map((l) => l.graf)]) {
    if (![...g.x, ...g.y].every(isFinite) || !(g.x[0] < g.x[1] && g.y[0] < g.y[1])) hiba(hol, `ábra: rossz nézet ${JSON.stringify(g)}`);
  }
  for (let i = 0; i < L.length; i++) {
    let k = -1;
    for (let j = i; j >= 0; j--) if (L[j].graf) { k = j; break; }
    const G = probaG(`${hol} #${i + 1}`, k >= 0 ? L[k].graf : fo);
    const alap = k >= 0 ? L[k].alap || F.alap : F.alap;
    try {
      if (alap) alap(G);
      for (let j = Math.max(0, k); j <= i; j++) if (L[j].abra) { G.animal = j === i; L[j].abra(G, G.animal); }
    } catch (e) { hiba(`${hol} #${i + 1}`, `ábra: kivétel: ${e.message}`); }
  }
}

/* ---------- pontos törtek (BigInt) és az értelmezettség ---------- */
const babs = (x) => (x < 0n ? -x : x);
const bgcd = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a; };
const R = (n, d = 1n) => { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const g = bgcd(n, d) || 1n; return { n: n / g, d: d / g }; };
const Radd = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d);
const Rmul = (a, b) => R(a.n * b.n, a.d * b.d);
const Rdiv = (a, b) => R(a.n * b.d, a.d * b.n);
const Rneg = (a) => ({ n: -a.n, d: a.d });
const Rsgn = (a) => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0);
const Rcmp = (a, b) => Rsgn(Radd(a, Rneg(b)));
const Rf = (a) => Number(a.n) / Number(a.d);
const Rpow = (a, n) => { let r = R(1); for (let i = 0; i < n; i++) r = Rmul(r, a); return r; };

/** Értelmezett-e a kifejezés az x (pontos tört) helyen? → { ok, v: pontos érték vagy null (irracionális), f: közelítés } */
function ert(e, x) {
  const NEM = { ok: false };
  switch (e.t) {
    case 'n': { const v = R(e.p, e.q); return { ok: true, v, f: Rf(v) }; }
    case 'v': return e.n === 'x' ? { ok: true, v: x, f: Rf(x) } : NEM;
    case 'c': return { ok: true, v: null, f: e.n === 'pi' ? Math.PI : Math.E };
    case '+': case '*': {
      const ossz = e.t === '+';
      let v = R(ossz ? 0 : 1), f = ossz ? 0 : 1;
      for (const t of e.a) {
        const r = ert(t, x);
        if (!r.ok) return NEM;
        v = v && r.v ? (ossz ? Radd(v, r.v) : Rmul(v, r.v)) : null;
        f = ossz ? f + r.f : f * r.f;
      }
      return { ok: true, v, f };
    }
    case '-': { const r = ert(e.a, x); return r.ok ? { ok: true, v: r.v && Rneg(r.v), f: -r.f } : NEM; }
    case '/': {
      const a = ert(e.a, x), b = ert(e.b, x);
      if (!a.ok || !b.ok || (b.v ? Rsgn(b.v) === 0 : Math.abs(b.f) < 1e-12)) return NEM;
      return { ok: true, v: a.v && b.v ? Rdiv(a.v, b.v) : null, f: a.f / b.f };
    }
    case '^': {
      const a = ert(e.a, x), b = ert(e.b, x);
      if (!a.ok || !b.ok) return NEM;
      const nulla = a.v ? Rsgn(a.v) === 0 : a.f === 0;
      if (b.v) {
        const p = b.v.n, q = b.v.d;
        if (q === 1n) {
          if (p < 0n && nulla) return NEM;
          if (a.v && babs(p) <= 64n) return { ok: true, v: p >= 0n ? Rpow(a.v, Number(p)) : Rdiv(R(1), Rpow(a.v, Number(-p))), f: Math.pow(a.f, Number(p)) };
          return { ok: true, v: null, f: Math.pow(a.f, Number(p)) };
        }
        if (p < 0n && nulla) return NEM;
        if (q % 2n === 0n) return (a.v ? Rsgn(a.v) >= 0 : a.f >= 0) ? { ok: true, v: null, f: Math.pow(a.f, Rf(b.v)) } : NEM; // páros gyök
        return { ok: true, v: null, f: Math.sign(a.f) * Math.pow(Math.abs(a.f), Rf(b.v)) }; // páratlan gyök
      }
      if (a.v ? Rsgn(a.v) <= 0 : a.f <= 0) return NEM; // irracionális kitevő: csak pozitív alap
      return { ok: true, v: null, f: Math.pow(a.f, b.f) };
    }
    case 'f': {
      const a = ert(e.a, x);
      if (!a.ok) return NEM;
      const poz = a.v ? Rsgn(a.v) > 0 : a.f > 0;
      switch (e.n) {
        case 'arcsin': case 'arccos': {
          const ok = a.v ? Rcmp(a.v, R(-1)) >= 0 && Rcmp(a.v, R(1)) <= 0 : Math.abs(a.f) <= 1;
          return ok ? { ok: true, v: null, f: Math[e.n === 'arcsin' ? 'asin' : 'acos'](Math.max(-1, Math.min(1, a.f))) } : NEM;
        }
        case 'ln': return poz ? { ok: true, v: null, f: Math.log(a.f) } : NEM;
        case 'lg': return poz ? { ok: true, v: null, f: Math.log10(a.f) } : NEM;
        case 'log': { const b = ert(e.b, x); return poz && b.ok && b.f > 0 && b.f !== 1 ? { ok: true, v: null, f: Math.log(a.f) / Math.log(b.f) } : NEM; }
        case 'exp': return { ok: true, v: null, f: Math.exp(a.f) };
        case 'sqrt': return (a.v ? Rsgn(a.v) >= 0 : a.f >= 0) ? { ok: true, v: null, f: Math.sqrt(a.f) } : NEM;
        case 'cbrt': return { ok: true, v: null, f: Math.cbrt(a.f) };
        default: return NEM;
      }
    }
  }
  return NEM;
}

/** Az értelmezési tartomány a k/120-as rácson [−24, 24]-en (minden végpont nevezője 1…6), a végpontok zártsága ε-nal. */
const N = 120;
function tartomany(e, lo = -24, hi = 24) {
  const benn = (r) => ert(e, r).ok;
  const pont = (k) => R(k, N);
  const mellette = (k) => R(BigInt(k) * 1000n + 1n, BigInt(N) * 1000n); // k/N + 1/(1000 N)
  const tavol = (s) => [25, 50, 100, 1000, 100000].every((t) => benn(R(s * t)));
  const K0 = lo * N, K1 = hi * N, ivek = [];
  for (let k = K0; k <= K1; k++) {
    if (!benn(pont(k))) continue;
    const i = k;
    while (k + 1 <= K1 && benn(pont(k + 1))) k++;
    const j = k;
    ivek.push({
      a: i === K0 && tavol(-1) ? null : benn(mellette(i - 1)) ? [i - 1, false] : [i, true],
      b: j === K1 && tavol(1) ? null : benn(mellette(j)) ? [j + 1, false] : [j, true],
    });
  }
  return ivek;
}
const tortSz = (k) => { const r = R(k, N); return r.d === 1n ? `${r.n}` : `${r.n}/${r.d}`; };
function halmazSz(ivek) {
  if (!ivek.length) return 'üres';
  if (ivek.length === 1 && !ivek[0].a && !ivek[0].b) return 'R';
  return ivek.map((I) => `${I.a ? (I.a[1] ? '[' : '(') + tortSz(I.a[0]) : '(-∞'}, ${I.b ? tortSz(I.b[0]) + (I.b[1] ? ']' : ')') : '∞)'}`).join(' ∪ ');
}
/** Rossz válasz: az első véges végpont zártsága megfordítva */
function elront(ivek) {
  const v = ivek.map((I) => ({ a: I.a && [...I.a], b: I.b && [...I.b] }));
  const I = v.find((x) => x.a || x.b);
  if (!I) return null;
  if (I.a) I.a[1] = !I.a[1]; else I.b[1] = !I.b[1];
  return halmazSz(v);
}

/* ---------- a szövegbeli képlet = a beírható alak (param.f) ---------- */
function tex2ascii(t) {
  let s = t.replace(/\\displaystyle/g, '').replace(/\\left|\\right/g, '').replace(/\\[,;!]/g, '');
  for (let i = 0; i < 8; i++) {
    s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\sqrt\[3\]\{([^{}]*)\}/g, 'cbrt($1)')
      .replace(/\\sqrt\{([^{}]*)\}/g, 'sqrt($1)').replace(/\^\{([^{}]*)\}/g, '^($1)').replace(/_\{([^{}]*)\}/g, '_$1');
  }
  return s.replace(/\\(arcsin|arccos|ln|log)/g, '$1').replace(/\\cdot/g, '*');
}
function egyezik(hol, fTex, e) {
  let t;
  try { t = M.parse(tex2ascii(fTex)); } catch (err) { return hiba(hol, `képlet: a szöveg képlete nem olvasható: ${fTex} → ${tex2ascii(fTex)}`); }
  let db = 0;
  for (let i = 0; i <= 900; i++) {
    const x = -19.7 + 0.04377 * i, a = M.ev(t, x), b = M.ev(e, x);
    if (Number.isNaN(a) !== Number.isNaN(b) || (isFinite(a) && Math.abs(a - b) > 1e-9 * Math.max(1, Math.abs(a)))) return hiba(hol, `képlet: a szöveg és a param.f eltér x = ${x}: ${a} ≠ ${b} | ${fTex}`);
    if (isFinite(a)) db++;
  }
  if (db < 4) hiba(hol, `képlet: alig értelmezett: ${fTex}`);
}
const fKeplet = (szoveg) => [...szoveg.matchAll(/\$f\(x\) = (.*?)\$/g)].map((m) => m[1]);
const lin = (s) => { const e = M.parse(s); const b = M.ev(e, 0); return { a: M.ev(e, 1) - b, b }; }; // ax + b együtthatói
const kerek = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) : v);
const szamSz = (v) => { v = kerek(v); if (Number.isInteger(v)) return String(v); const q = M.Q.of(v); return `${q.p}/${q.q}`; };

/* ---------- típusonként ---------- */
const stat = {};
const szamol = (k) => { stat[k] = (stat[k] || 0) + 1; };

function ellErtelm(hol, F) {
  const [fTex] = fKeplet(F.szoveg);
  if (!fTex) return hiba(hol, 'ertelm: nincs f(x) a szövegben');
  const e = M.parse(F.param.f);
  egyezik(hol, fTex, e);
  const ivek = tartomany(e), s = halmazSz(ivek);
  const spec = F.valaszok[0];
  if (F.valaszok.length !== 1 || spec.tipus !== 'halmaz') hiba(hol, 'ertelm: egy halmaz-válasz kell');
  if (!VAL.ellenoriz(spec, s).ok) hiba(hol, `ertelm: a független számolás mást ad: ${s} | generátor: ${spec.tex} | ${F.param.f}`);
  const rossz = elront(ivek);
  if (rossz && VAL.ellenoriz(spec, rossz).ok) hiba(hol, `ertelm: a rossz válasz is elfogadva: ${rossz}`);
  const L = F.lepesek, vege = L[L.length - 1];
  if (!/^D_f = /.test(vege.eredmeny || '')) hiba(hol, 'ertelm: az utolsó lépés eredménye D_f = …');
  if (vege.eredmeny !== `D_f = ${spec.tex}`) hiba(hol, 'ertelm: az eredmény és a válasz TeX-je eltér');
  szamol(`ertelm ${F.csalad}`);
  if (L.some((l) => (l.sorok || []).some((x) => x.sz && /eleget tesz/.test(x.sz)))) szamol('ertelm: az egyik kikötés magától teljesül');
  if (ivek.length > 1) szamol('ertelm: több intervallum');
}

function inverzKeplet(fTex) {
  let m;
  if ((m = fTex.match(/^e\^\{(.+)\} ([+-]) (\d+)$/))) {
    const { a, b } = lin(m[1]), c = (m[2] === '-' ? -1 : 1) * +m[3];
    return { jo: `(ln(x-(${c}))-(${b}))/(${a})`, rossz: b ? `(ln(x-(${c}))+(${b}))/(${a})` : `(ln(x+(${c})))/(${a})` };
  }
  if ((m = fTex.match(/^(?:\\log_\{(\d+)\}|\\ln)\((.+)\) ([+-]) (\d+)$/))) {
    const A = m[1] || 'e', { a, b } = lin(m[2]), D = (m[3] === '-' ? -1 : 1) * +m[4];
    return { jo: `(${A}^(x-(${D}))-(${b}))/(${a})`, rossz: `(${A}^(x+(${D}))-(${b}))/(${a})` };
  }
  if ((m = fTex.match(/^\\sqrt\[3\]\{(.+)\}(?: ([+-]) (\d+))?$/))) {
    const { a, b } = lin(m[1]), c = m[2] ? (m[2] === '-' ? -1 : 1) * +m[3] : 0;
    return { jo: `((x-(${c}))^3-(${b}))/(${a})`, rossz: `((x-(${c}))^3+(${b}))/(${a})` };
  }
  return null;
}
function ellInverz(hol, F) {
  const [fTex] = fKeplet(F.szoveg);
  if (!fTex) return hiba(hol, 'inverz: nincs f(x) a szövegben');
  const e = M.parse(F.param.f);
  egyezik(hol, fTex, e);
  const [kif, Ds, Rs] = F.valaszok;
  const f = (x) => M.ev(e, x), g = (x) => M.ev(kif.helyes, x);
  const jol = (h, x) => { const d = M.numDeriv(h, x); return isFinite(d) && Math.abs(d) > 0.02 && Math.abs(d) < 50; }; // jól kondicionált hely
  let db1 = 0, db2 = 0;
  for (let i = -120; i <= 120; i++) {
    const x = i / 9.3;
    const y = f(x);
    if (isFinite(y) && jol(f, x)) { db1++; const z = g(y); if (!(Math.abs(z - x) < 1e-7 * Math.max(1, Math.abs(x)))) hiba(hol, `inverz: f⁻¹(f(${x})) = ${z} | ${fTex}`); }
    const u = g(x);
    if (isFinite(u) && jol(g, x)) { db2++; const w = f(u); if (!(Math.abs(w - x) < 1e-7 * Math.max(1, Math.abs(x)))) hiba(hol, `inverz: f(f⁻¹(${x})) = ${w} | ${fTex}`); }
  }
  if (db1 < 15 || db2 < 15) hiba(hol, `inverz: kevés mintapont (${db1}, ${db2}) | ${fTex}`);
  const k = inverzKeplet(fTex);
  if (!k) hiba(hol, `inverz: ismeretlen alak: ${fTex}`);
  else {
    if (!VAL.ellenoriz(kif, k.jo).ok) hiba(hol, `inverz: a független képlet nem fogadott: ${k.jo} | ${kif.tex}`);
    if (VAL.ellenoriz(kif, k.rossz).ok) hiba(hol, `inverz: a rossz képlet is elfogadva: ${k.rossz}`);
  }
  const ker = /értelmezési tartományát és értékkészletét/.test(F.szoveg);
  if (ker !== (F.valaszok.length === 3)) hiba(hol, 'inverz: a szöveg és a válaszmezők száma eltér');
  if (ker) {
    const Dg = tartomany(kif.helyes), Df = tartomany(e);
    if (!VAL.ellenoriz(Ds, halmazSz(Dg)).ok) hiba(hol, `inverz: D(f⁻¹) független: ${halmazSz(Dg)} | generátor: ${Ds.tex}`);
    if (!VAL.ellenoriz(Rs, halmazSz(Df)).ok) hiba(hol, `inverz: R(f⁻¹) = D(f) független: ${halmazSz(Df)} | generátor: ${Rs.tex}`);
    const r1 = elront(Dg), r2 = elront(Df);
    if (r1 && VAL.ellenoriz(Ds, r1).ok) hiba(hol, `inverz: rossz D(f⁻¹) is elfogadva: ${r1}`);
    if (r2 && VAL.ellenoriz(Rs, r2).ok) hiba(hol, `inverz: rossz R(f⁻¹) is elfogadva: ${r2}`);
    if (VAL.ellenoriz(Ds, 'R \\ {0}').ok) hiba(hol, 'inverz: R \\ {0} is elfogadva');
    szamol('inverz: értelmezési tartomány és értékkészlet is');
  }
  szamol(`inverz ${F.csalad}`);
}

function ellTranszf(hol, F) {
  const [fTex] = fKeplet(F.szoveg);
  if (!fTex) return hiba(hol, 'transzf: nincs f(x) a szövegben');
  const e = M.parse(F.param.f);
  egyezik(hol, fTex, e);
  const f = (x) => M.ev(e, x);
  const [Rs, Zs] = F.valaszok;
  // k, p, q a függvényértékekből (a generátortól függetlenül)
  let Rsz, Rrossz, zerus, fajta;
  if (/\\sqrt/.test(fTex)) {
    fajta = 'gyok';
    const D = tartomany(e), p = D[0].a[0] / N, q = kerek(f(p)), k = kerek(f(p + 1) - q);
    Rsz = k > 0 ? `[${szamSz(q)}, ∞)` : `(-∞, ${szamSz(q)}]`;
    Rrossz = k > 0 ? `(${szamSz(q)}, ∞)` : `(-∞, ${szamSz(q)})`;
    zerus = -q / k >= 0 ? [p + (q / k) ** 2] : [];
  } else if (/\^2/.test(fTex)) {
    fajta = 'parab';
    const k = kerek((f(1) + f(-1) - 2 * f(0)) / 2), p = kerek((f(-1) - f(1)) / (4 * k)), q = kerek(f(p));
    Rsz = k > 0 ? `[${szamSz(q)}, ∞)` : `(-∞, ${szamSz(q)}]`;
    Rrossz = k > 0 ? `(${szamSz(q)}, ∞)` : `(-∞, ${szamSz(q)})`;
    const m2 = -q / k;
    zerus = m2 > 0 ? [p - Math.sqrt(m2), p + Math.sqrt(m2)] : m2 === 0 ? [p] : [];
  } else {
    fajta = 'hiperb';
    const D = tartomany(e), p = D[0].b[0] / N, k = kerek(2 * (f(p + 1) - f(p + 2))), q = kerek(f(p + 1) - k);
    Rsz = `R \\ {${szamSz(q)}}`;
    Rrossz = 'R';
    zerus = [p - k / q];
  }
  zerus = zerus.map(kerek);
  if (!VAL.ellenoriz(Rs, Rsz).ok) hiba(hol, `transzf: értékkészlet, független: ${Rsz} | generátor: ${Rs.tex} | ${fTex}`);
  if (VAL.ellenoriz(Rs, Rrossz).ok) hiba(hol, `transzf: a rossz értékkészlet is elfogadva: ${Rrossz}`);
  // mintavétel: minden érték az értékkészletben; a véges végpontot felveszi (zárt) vagy megközelíti (nyílt); a végtelen felé nő
  const H = Rs.helyes, ys = [];
  for (let i = -4000; i <= 4000; i++) { const y = f(i / 100); if (isFinite(y)) ys.push(y); }
  for (const t of [1e3, 1e5, -1e3, -1e5]) { const y = f(t); if (isFinite(y)) ys.push(y); }
  if (ys.some((y) => !VAL.benne(H, kerek(y)))) hiba(hol, `transzf: van érték az értékkészleten kívül | ${fTex}`);
  for (const I of H.iv) {
    for (const [v, zart] of [[I.a, I.ac], [I.b, I.bc]]) {
      if (isFinite(v)) { const d = Math.min(...ys.map((y) => Math.abs(y - v))); if (zart ? d > 1e-9 : d > 0.05) hiba(hol, `transzf: a(z) ${v} végpontot nem éri el (${d})`); }
    }
    if (!isFinite(I.b) && Math.max(...ys) < 15) hiba(hol, 'transzf: felfelé nem nő elég nagyra');
    if (!isFinite(I.a) && Math.min(...ys) > -15) hiba(hol, 'transzf: lefelé nem csökken elég kicsire');
  }
  for (const p of H.ki) if (Math.min(...ys.map((y) => Math.abs(y - p))) > 0.05) hiba(hol, `transzf: a kizárt ${p} értéket nem közelíti`);
  // zérushelyek: előjelváltás a rácson, és f(x0) = 0
  const gyokok = [];
  for (let i = -8000; i < 8000; i++) {
    const a = f(i / 200), b = f((i + 1) / 200);
    if (a === 0) gyokok.push(i / 200);
    else if (isFinite(a) && isFinite(b) && b !== 0 && Math.sign(a) !== Math.sign(b) && Math.abs(a - b) < 5) gyokok.push((i + 0.5) / 200);
  }
  if (gyokok.length !== zerus.length || gyokok.some((g, i) => Math.abs(g - zerus[i]) > 0.01)) hiba(hol, `transzf: zérushelyek: rács ${gyokok} | független ${zerus} | ${fTex}`);
  for (const z of zerus) if (Math.abs(f(z)) > 1e-9) hiba(hol, `transzf: f(${z}) ≠ 0`);
  const zsz = zerus.length ? zerus.map(szamSz).join('; ') : 'nincs';
  if (!VAL.ellenoriz(Zs, Zs.tipus === 'szam' ? (zerus.length ? szamSz(zerus[0]) : 'nincs') : zsz).ok) hiba(hol, `transzf: zérushely, független: ${zsz} | generátor: ${Zs.tex}`);
  const rossz = zerus.length ? szamSz(zerus[0] + 1) : '0';
  if (VAL.ellenoriz(Zs, rossz).ok) hiba(hol, `transzf: rossz zérushely is elfogadva: ${rossz}`);
  if (Zs.tipus !== (fajta === 'parab' ? 'lista' : 'szam')) hiba(hol, 'transzf: a zérushely-mező típusa');
  // a lépések: alapfüggvény → … → f, majd értékkészlet és zérushely
  const L = F.lepesek;
  if (L[L.length - 2].cim !== 'Az értékkészlet' || L[L.length - 1].cim !== 'A zérushely') hiba(hol, 'transzf: a két utolsó lépés');
  szamol(`transzf ${fajta}${zerus.length ? '' : ' (nincs zérushely)'}`);
}

/* ---------- közös ellenőrzés ---------- */
function kozos(hol, F) {
  html(`${hol} szoveg`, F.szoveg);
  html(`${hol} tipp`, F.tipp);
  html(`${hol} cim`, F.cim);
  if (!F.valaszok || !F.valaszok.length) hiba(hol, 'válasz: nincs mező');
  for (const v of F.valaszok || []) {
    tex(`${hol} válasz nev`, v.nev);
    tex(`${hol} válasz tex`, v.tex);
    html(`${hol} válasz utana`, v.utana);
  }
  lepesek(hol, F);
  abrak(hol, F);
  bejar(hol, { ...F, lepesek: F.lepesek.map(({ abra, alap, ...l }) => l) });
}

const TIPUS = { ertelm: [1, 'a', ellErtelm], inverz: [1, 'b', ellInverz], transzf: [1, 'b', ellTranszf] };
for (const [id, [vf, resz, ell]] of Object.entries(TIPUS)) {
  const t = MAT.byId[id];
  if (!t) { hiba(id, 'típus: nincs regisztrálva'); continue; }
  if (t.vf !== vf || t.resz !== resz || !t.nev || !t.rovid || !t.leiras || !(t.pont > 0) || !(t.het > 0)) hiba(id, 'típus: hiányos adatok');
  const seedek = ['teszt1', 'teszt2', 'teszt3', ...Array.from({ length: SEEDEK }, (_, i) => 's' + (i + 1))];
  for (const seed of seedek) {
    const hol = `${id}?s=${seed}`;
    let F;
    try { F = MAT.general(id, seed); } catch (e) { hiba(hol, `kivétel: ${e.message || e.msg || e}`); continue; }
    try { kozos(hol, F); ell(hol, F); } catch (e) { hiba(hol, `kivétel az ellenőrzésben: ${e.stack || e.msg || e}`); }
    // ugyanaz a seed → ugyanaz a feladat
    if (seed === 'teszt1' && MAT.general(id, seed).szoveg !== F.szoveg) hiba(hol, 'seed: nem determinisztikus');
  }
}

/* ---------- a négy minta ---------- */
const MINTA = {
  A1: { pont: 12, kepletek: ['\\arcsin\\frac{2x-3}{7}-\\sqrt{4-3x}', 'e^{2x-7}+5'], jo: ['[-2, 4/3]', '(ln(x-5)+7)/2'], rossz: ['[-2, 4/3)', '(ln(x+5)+7)/2'] },
  B1: { pont: 12, kepletek: ['\\ln(5x+6)+\\arccos\\frac{3x+2}{8}', '\\log_{5}(4x+3)-2'], jo: ['(-6/5, 2]', '(5^(x+2)-3)/4'], rossz: ['[-6/5, 2]', '(5^(x-2)-3)/4'] },
  C1: { pont: 13, kepletek: ['\\frac{\\sqrt{x^2-1}}{x+2}', '-2\\sqrt{x+1}+4'], jo: ['(-∞, -2) ∪ (-2, -1] ∪ [1, ∞)', '(-∞, 4]', '3'], rossz: ['(-∞, -1] ∪ [1, ∞)', '(-∞, 4)', '-3'] },
  D1: { pont: 12, kepletek: ['\\sqrt{6x+5}+\\arcsin\\frac{2x+3}{4}', '\\sqrt[3]{3x+7}'], jo: ['[-5/6, 1/2]', '(x^3-7)/3', 'R', 'R'], rossz: ['(-5/6, 1/2]', '(x^3+7)/3', 'R \\ {0}', '[0, ∞)'] },
};
const MONDAT = {
  A1: ['Határozza meg a valós számok legbővebb részhalmazát, amelyen az', 'függvény inverzének hozzárendelési utasítását!'],
  B1: ['Határozza meg a valós számok legbővebb részhalmazát, amelyen az', 'függvény inverzének hozzárendelési utasítását!'],
  C1: ['Ábrázolja lineáris transzformációkkal az', 'Olvassa le az ábráról a függvény értékkészletét! Számolja ki a függvény zérushelyét!'],
  D1: ['függvény inverzének hozzárendelési utasítását. Adja meg az inverz függvény legbővebb értelmezési tartományát és értékkészletét is!'],
};
const tomor = (t) => t.replace(/\\displaystyle|\s+/g, '');
for (const [kulcs, m] of Object.entries(MINTA)) {
  const hol = `minta ${kulcs}`;
  if (typeof MAT.minta[kulcs] !== 'function') { hiba(hol, 'minta: nincs'); continue; }
  let F;
  try { F = MAT.minta[kulcs](); } catch (e) { hiba(hol, `kivétel: ${e.message}`); continue; }
  try { kozos(hol, F); } catch (e) { hiba(hol, `kivétel az ellenőrzésben: ${e.stack}`); }
  if (F.pont !== m.pont) hiba(hol, `minta: pont ${F.pont} ≠ ${m.pont}`);
  const k = fKeplet(F.szoveg).map(tomor);
  if (JSON.stringify(k) !== JSON.stringify(m.kepletek)) hiba(hol, `minta: a képletek ${JSON.stringify(k)}`);
  for (const s of MONDAT[kulcs]) if (!F.szoveg.includes(s)) hiba(hol, `minta: hiányzó mondat: ${s}`);
  if (F.valaszok.length !== m.jo.length) hiba(hol, `minta: ${F.valaszok.length} válaszmező, ${m.jo.length} kell`);
  F.valaszok.forEach((v, i) => {
    if (!VAL.ellenoriz(v, m.jo[i]).ok) hiba(hol, `minta: a helyes válasz nem fogadott: ${m.jo[i]} | ${v.tex}`);
    if (VAL.ellenoriz(v, m.rossz[i]).ok) hiba(hol, `minta: a rossz válasz is elfogadva: ${m.rossz[i]}`);
  });
  const cs = [...new Set(F.lepesek.map((l) => l.csoport))];
  if (JSON.stringify(cs) !== '["(a)","(b)"]') hiba(hol, `minta: csoportok ${cs}`);
  if (MUTAT) {
    console.log(`\n══ ${kulcs} (${F.pont} p) ══\n${F.szoveg.replace(/<[^>]+>/g, ' ').trim()}`);
    F.lepesek.forEach((l, i) => {
      console.log(`  ${l.csoport} ${i + 1}. ${l.cim}${l.chip ? '   [' + l.chip + ']' : ''}`);
      if (l.miert) console.log(`       » ${l.miert}`);
      (l.sorok || []).forEach((s) => console.log(`       ${typeof s === 'object' ? '» ' + s.sz : s}`));
      if (l.eredmeny) console.log(`       ⇒ ${l.eredmeny}`);
    });
  }
}

/* ---------- összegzés ---------- */
console.log('\nEloszlás (300 + 3 seed típusonként):');
for (const [k, v] of Object.entries(stat).sort()) console.log(`  ${k}: ${v}`);
if (hibak) {
  console.log(`\nHIBÁK: ${hibak}`);
  for (const [k, { db, pl }] of hibaLista) { console.log(`\n[${k}] ${db}×`); pl.forEach((p) => console.log('  ' + p)); }
  process.exitCode = 1;
} else console.log('\nhibák: 0');
