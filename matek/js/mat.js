/* Matek-mag (window.M): véletlen, racionális számok, kifejezésfa, TeX-kiírás, kiértékelés, deriválás,
   elemző. Minden feladatgenerátor, a levezetés-motor és a válaszellenőrzés erre épül.
   Tiszta adat és számolás, nincs benne DOM: a tools/check.mjs Node-ban is betölti. */
(function () {
  'use strict';
  const M = (window.M = window.M || {});

  /* ---------- Véletlen: ugyanabból a seedből mindig ugyanaz a feladat ---------- */
  M.rng = function (seed) {
    let h = 2166136261 >>> 0;
    const s = String(seed);
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    let a = h >>> 0;
    const next = () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const R = {
      next,
      int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
      /** nem nulla egész */
      nz: (lo, hi) => { let v; do v = R.int(lo, hi); while (v === 0); return v; },
      pick: (arr) => arr[Math.floor(next() * arr.length)],
      sign: () => (next() < 0.5 ? -1 : 1),
      chance: (p) => next() < p,
      shuffle: (arr) => {
        const b = arr.slice();
        for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
        return b;
      },
    };
    return R;
  };
  M.ujSeed = () => Math.random().toString(36).slice(2, 7);

  /* ---------- Racionális számok ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
  M.gcd = gcd;
  M.lcm = (a, b) => Math.abs(a / gcd(a, b) * b);
  const Q = (M.Q = function (p, q = 1) {
    if (typeof p === 'object') return p;
    if (q === 0) throw new Error('nullával osztás');
    if (q < 0) { p = -p; q = -q; }
    const g = gcd(p, q) || 1;
    return { p: p / g + 0, q: q / g };
  });
  Q.of = (x) => {
    if (typeof x === 'object') return x;
    if (Number.isInteger(x)) return Q(x, 1);
    for (let q = 2; q <= 20000; q++) { const p = Math.round(x * q); if (Math.abs(p / q - x) < 1e-11) return Q(p, q); }
    throw new Error('nem racionális: ' + x);
  };
  Q.add = (a, b) => (a = Q.of(a), b = Q.of(b), Q(a.p * b.q + b.p * a.q, a.q * b.q));
  Q.sub = (a, b) => (a = Q.of(a), b = Q.of(b), Q(a.p * b.q - b.p * a.q, a.q * b.q));
  Q.mul = (a, b) => (a = Q.of(a), b = Q.of(b), Q(a.p * b.p, a.q * b.q));
  Q.div = (a, b) => (a = Q.of(a), b = Q.of(b), Q(a.p * b.q, a.q * b.p));
  Q.neg = (a) => (a = Q.of(a), Q(-a.p, a.q));
  Q.pow = (a, n) => (a = Q.of(a), n >= 0 ? Q(a.p ** n, a.q ** n) : Q(a.q ** -n, a.p ** -n));
  Q.val = (a) => (typeof a === 'number' ? a : a.p / a.q);
  Q.eq = (a, b) => (a = Q.of(a), b = Q.of(b), a.p === b.p && a.q === b.q);
  Q.isInt = (a) => Q.of(a).q === 1;
  Q.tex = (a) => {
    a = Q.of(a);
    if (a.q === 1) return String(a.p);
    return (a.p < 0 ? '-' : '') + `\\frac{${Math.abs(a.p)}}{${a.q}}`;
  };

  /* ---------- Számkiírás: a tanár tizedesPONTot használ (0.4375, 1.25) ---------- */
  M.fmt = (x, d = 4) => {
    if (!isFinite(x)) return x > 0 ? '\\infty' : x < 0 ? '-\\infty' : '?';
    let s = (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d);
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    if (s === '-0') s = '0';
    return s;
  };
  /** Ugyanaz sima szövegbe (HTML). */
  M.fmtT = (x, d = 4) => M.fmt(x, d).replace('{,}', ',').replace('\\infty', '∞').replace('-', '−');
  /** Közelítő érték: „≈ 1,2346” ha nem egész, különben „= 3”. */
  M.kozel = (x, d = 4) => (Math.abs(x - Math.round(x)) < 1e-9 ? '= ' + M.fmt(Math.round(x)) : '\\approx ' + M.fmt(x, d));

  /* ---------- Kifejezésfa ----------
     n: szám {p,q} · v: változó {n} · c: állandó {n: 'pi' | 'e'} · '+': {a:[…]} · '*': {a:[…]} · '/': {a, b}
     '^': {a: alap, b: kitevő, gy?: gyökként írjuk} · '-': {a} · f: {n: név, a: argumentum, b?: log alapja}
     Bármelyik csúcson: k = színosztály (k1…k6, a levezetés színkódja), par = mindig zárójelben. */
  const isNode = (v) => v !== null && typeof v === 'object' && typeof v.t === 'string';
  const num = (p, q = 1) => { const r = Q(p, q); return { t: 'n', p: r.p, q: r.q }; };
  const E = (v) => {
    if (isNode(v)) return v;
    if (typeof v === 'number') { const r = Q.of(v); return { t: 'n', p: r.p, q: r.q }; }
    if (typeof v === 'string') return { t: 'v', n: v };
    if (v && typeof v === 'object' && 'p' in v) return num(v.p, v.q);
    throw new Error('nem kifejezés: ' + JSON.stringify(v));
  };
  M.E = E;
  M.n = num;
  M.x = () => ({ t: 'v', n: 'x' });
  M.v = (n) => ({ t: 'v', n });
  M.PI = { t: 'c', n: 'pi' };
  M.EU = { t: 'c', n: 'e' };
  M.add = (...a) => ({ t: '+', a: a.map(E) });
  M.mul = (...a) => ({ t: '*', a: a.map(E) });
  M.div = (a, b) => ({ t: '/', a: E(a), b: E(b) });
  M.pow = (a, b) => ({ t: '^', a: E(a), b: E(b) });
  M.neg = (a) => ({ t: '-', a: E(a) });
  M.sub = (a, b) => M.add(a, M.neg(b));
  M.sqrt = (a) => ({ t: '^', a: E(a), b: num(1, 2), gy: 1 });
  /** n-edik gyök a^k alatt: root(x, 3, 2) = ∛(x²) */
  M.root = (a, n, k = 1) => ({ t: '^', a: E(a), b: num(k, n), gy: 1 });
  M.fn = (n, a, b) => (b == null ? { t: 'f', n, a: E(a) } : { t: 'f', n, a: E(a), b: E(b) });
  ['sin', 'cos', 'tg', 'ctg', 'ln', 'lg', 'exp', 'arcsin', 'arccos', 'arctg', 'abs'].forEach((n) => { M[n] = (a) => M.fn(n, a); });
  M.log = (alap, a) => M.fn('log', a, alap);
  /** Színezés: másolatot ad, az eredeti csúcs nem változik. */
  M.k = (e, k) => ({ ...E(e), k });
  M.par = (e) => ({ ...E(e), par: 1 });
  /** a·x + b (a, b szám vagy tört) */
  M.lin = (a, b, v = 'x') => M.add(M.mul(a, M.v(v)), b);
  /** b + a·x sorrendben (pl. 3 − 2x) */
  M.lin2 = (b, a, v = 'x') => M.add(b, M.mul(a, M.v(v)));
  /** Polinom együtthatókból (legmagasabb fok elöl): [1, -3, 0, 2] → x³ − 3x² + 2 */
  M.poly = (co, v = 'x') => {
    const n = co.length - 1;
    const tagok = [];
    co.forEach((c, i) => {
      const k = n - i;
      if (Q.val(c) === 0) return;
      if (k === 0) tagok.push(E(c));
      else if (k === 1) tagok.push(M.mul(c, M.v(v)));
      else tagok.push(M.mul(c, M.pow(M.v(v), k)));
    });
    if (!tagok.length) return num(0);
    return tagok.length === 1 ? M.simp(tagok[0]) : M.simp({ t: '+', a: tagok });
  };

  M.dep = function dep(e, v = 'x') {
    switch (e.t) {
      case 'n': case 'c': return false;
      case 'v': return e.n === v;
      case '+': case '*': return e.a.some((x) => dep(x, v));
      case '/': case '^': return dep(e.a, v) || dep(e.b, v);
      case '-': return dep(e.a, v);
      case 'f': return dep(e.a, v);
    }
    return false;
  };

  /* ---------- TeX-kiírás (a tanár jelölésével: tg, ctg, arctg, tizedespont) ---------- */
  const FN = { sin: '\\sin', cos: '\\cos', tg: '\\operatorname{tg}', ctg: '\\operatorname{ctg}', ln: '\\ln', lg: '\\lg',
    arcsin: '\\arcsin', arccos: '\\arccos', arctg: '\\operatorname{arctg}' };
  const TRIGSZERU = new Set(['sin', 'cos', 'tg', 'ctg', 'ln', 'lg']);
  /** Kitevőben sima zárójel: x^{(2+1/3)} */
  const par = (s) => (KIT ? `(${s})` : `\\left(${s}\\right)`);

  /** Ha a tag negatív előjellel írandó, a „pozitív” párját adja, különben null. */
  function negOf(e) {
    if (e.k) return null;
    if (e.t === 'n') return e.p < 0 ? num(-e.p, e.q) : null;
    if (e.t === '-') return e.a;
    if (e.t === '*' && e.a.length && e.a[0].t === 'n' && e.a[0].p < 0 && !e.a[0].k) {
      const c = num(-e.a[0].p, e.a[0].q);
      const rest = e.a.slice(1);
      if (c.p === 1 && c.q === 1) return rest.length === 1 ? rest[0] : { t: '*', a: rest };
      return { t: '*', a: [c, ...rest] };
    }
    if (e.t === '/') { const n = negOf(e.a); return n ? { t: '/', a: n, b: e.b } : null; }
    return null;
  }
  M.negOf = negOf;

  /** Egyszerű argumentum, ami zárójel nélkül is olvasható: x, 3x, 2πx… (cos 3x, ln x).
      Levezetésben (ZARG) a tanár írásmódja: sin x, ln 3, arctg√x, de cos(3x), arctg(x²). */
  const csakSzam = (e) => e.t === 'n' || ((e.t === '+' || e.t === '*') && e.a.every(csakSzam)) || ((e.t === '-' || e.t === '/') && csakSzam(e.a) && (!e.b || csakSzam(e.b)));
  function egyszeruArg(a) {
    if (a.t === 'v' || a.t === 'c') return true;
    if (a.t === 'n') return a.q === 1 && a.p >= 0;
    if (a.t === '^' && a.gy && a.b.t === 'n' && a.b.p === 1 && a.a.t === 'v') return true; // arctg √x
    if (ZARG) return false;
    if (a.t === '*') return a.a.length === 2 && a.a[0].t === 'n' && a.a[0].p > 0 && a.a[0].q === 1 && (a.a[1].t === 'v' || a.a[1].t === 'c');
    return false;
  }

  const PREC = { '+': 1, '-': 2, '*': 3, '/': 4, f: 4, '^': 5 };
  function prec(e) {
    if (e.par) return 0;
    if (e.t === 'raw') return 6;
    if (e.t === 'n') return e.p < 0 ? 2 : e.q !== 1 ? 4 : 6;
    if (e.t === 'v' || e.t === 'c') return 6;
    if (e.t === '^' && e.gy) return 6;
    if (e.t === '*' && negOf(e)) return 2;
    return PREC[e.t] || 6;
  }

  /** Kitevő: a tanár a törtkitevőt perjellel írja (x^{1/3}, x^{(7/3-1)}), az együtthatót tört­vonallal (\frac73). */
  let KIT = 0, ZARG = 0;
  function texKitevo(b) {
    KIT++;
    try { return tex(b); } finally { KIT--; }
  }

  function tex(e) {
    const s = tex0(e);
    return e.k ? `\\htmlClass{${e.k}}{${s}}` : s;
  }

  function tex0(e) {
    switch (e.t) {
      case 'raw': return e.par ? par(e.s) : e.s; // kész TeX-darab (a levezetésben pl. a kijelölt derivált: (…)′)
      case 'n':
        if (e.q === 1) return String(e.p);
        if (KIT) return (e.p < 0 ? '-' : '') + `${Math.abs(e.p)}/${e.q}`;
        return (e.p < 0 ? '-' : '') + `\\frac{${Math.abs(e.p)}}{${e.q}}`;
      case 'v': return e.n;
      case 'c': return e.n === 'pi' ? '\\pi' : 'e';
      case '+': {
        if (e.par) return par(tex({ ...e, par: 0 }));
        let s = '';
        e.a.forEach((x, i) => {
          if (i === 0) { s += x.t === '+' ? par(tex(x)) : tex(x); return; }
          const n = negOf(x);
          if (n) s += ' - ' + (prec(n) <= 1 ? par(tex(n)) : tex(n));
          else s += ' + ' + (x.t === '+' ? par(tex(x)) : tex(x));
        });
        return s;
      }
      case '-': {
        if (e.par) return par(tex({ ...e, par: 0 }));
        return '-' + (prec(e.a) <= 2 ? par(tex(e.a)) : tex(e.a));
      }
      case '*': {
        if (e.par) return par(tex({ ...e, par: 0 }));
        // kitevőben számok szorzata: x^{(3/2 · 1/3)}
        if (KIT && e.a.every((x) => x.t === 'n')) return e.a.map((x) => (x.p < 0 ? par(tex(x)) : tex(x))).join(' \\cdot ');
        // behelyettesítő sor: minden tényező között pont, ahogy a tanár írja: 4 · (3 − x), (3^x · ln 3) · cos x
        if (e.pont) return e.a.map((x, i) => (prec(x) <= 1 || (i > 0 && (prec(x) <= 2 || (x.t === 'n' && x.p < 0))) ? par(tex(x)) : tex(x))).join(' \\cdot ');
        const f = e.a.slice();
        let s = '';
        let elo = false;
        if (f.length > 1 && f[0].t === 'n' && !f[0].k) {
          const c = f.shift();
          if (c.p === -1 && c.q === 1) s = '-';
          else if (c.p === 1 && c.q === 1) s = '';
          else { s = tex(c); elo = true; }
        }
        f.forEach((x, i) => {
          let t = prec(x) <= 2 || (x.t === 'n' && (i > 0 || elo)) ? par(tex(x)) : tex(x);
          if (i === 0) {
            // szám után közvetlenül: 3x, 5\sqrt{x}, 2\sin x; de 3 · 2^x és 2 · (…) helyett 2(…)
            const sz = elo && (/^[0-9]/.test(t) || (x.t === '^' && !x.gy && x.a.t === 'n'));
            s += sz ? ' \\cdot ' + t : t;
          } else if (e.kiem && x.t === '+' && !x.k) s += t; // kiemelt alak: 3^x(\ln 3 \cdot \cos x - \sin x)
          else s += ' \\cdot ' + t;
        });
        return s;
      }
      case '/': {
        if (e.par) return par(tex({ ...e, par: 0 }));
        const n = negOf(e.a);
        if (n && !e.a.k) return `-\\frac{${tex(n)}}{${tex(e.b)}}`;
        return `\\frac{${tex(e.a)}}{${tex(e.b)}}`;
      }
      case '^': {
        if (e.par) return par(tex({ ...e, par: 0 }));
        const a = e.a, b = e.b;
        if (e.gy && b.t === 'n' && b.q > 1) {
          const k = Math.abs(b.p), n = b.q;
          const belso = k === 1 ? tex(a) : (prec(a) < 6 ? par(tex(a)) : tex(a)) + `^{${k}}`;
          const g = n === 2 ? `\\sqrt{${belso}}` : `\\sqrt[${n}]{${belso}}`;
          return b.p < 0 ? `\\frac{1}{${g}}` : g;
        }
        // (2^x)^2 kiírva 2^{2x} (a nevező négyzete), a fában hatvány hatványa marad, hogy egyszerűsíteni lehessen
        if (e.hh && a.t === '^' && !a.k) {
          const ab = a.a.t === 'c' && a.a.n === 'e' ? 'e' : (prec(a.a) < 6 ? par(tex(a.a)) : tex(a.a));
          return `${ab}^{${texKitevo(simp({ t: '*', a: [b, a.b] }))}}`;
        }
        if (a.t === 'c' && a.n === 'e' && !a.k) return `e^{${texKitevo(b)}}`;
        // sin³ x, ln² x — de a „hatv” jelű csúcs kiírva (sin(3 − 2x))⁴, ahogy a tanár átírja
        if (a.t === 'f' && TRIGSZERU.has(a.n) && !a.k && !e.hatv && b.t === 'n' && b.q === 1 && b.p > 1) {
          const arg = egyszeruArg(a.a) ? ' ' + tex(a.a) : par(tex(a.a));
          return `${FN[a.n]}^{${b.p}}${arg}`;
        }
        // log₂² x² (a vizsgalap írásmódja)
        if (a.t === 'f' && a.n === 'log' && !a.k && !e.hatv && b.t === 'n' && b.q === 1 && b.p > 1) {
          const arg = a.rov || egyszeruArg(a.a) ? ' ' + tex(a.a) : par(tex(a.a));
          return `\\log_{${tex(a.b)}}^{${b.p}}${arg}`;
        }
        let alap = tex(a);
        if (prec(a) < 6 || (a.t === 'n' && (a.p < 0 || a.q !== 1)) || a.t === '^') alap = par(alap);
        // számolás közben a kitevő zárójelben: x^{(7/3-1)}, x^{(2+1/3)}; de e^{1-2x} zárójel nélkül
        const kt = texKitevo(b);
        return `${alap}^{${(b.t === '+' || b.t === '*') && csakSzam(b) ? `(${kt})` : kt}}`;
      }
      case 'f': {
        const a = e.a;
        if (e.n === 'exp') return `e^{${tex(a)}}`;
        if (e.n === 'abs') return `\\left|${tex(a)}\\right|`;
        if (e.n === 'log') return `\\log_{${tex(e.b)}}` + (egyszeruArg(a) ? ' ' + tex(a) : par(tex(a)));
        const nev = FN[e.n] || `\\operatorname{${e.n}}`;
        // a vizsgalap rövid írásmódja: tg(5x − 2)⁴ = tg((5x − 2)⁴)
        if (e.rov && a.t === '^' && !a.gy) return nev + tex(a);
        return nev + (egyszeruArg(a) ? ' ' + tex(a) : par(tex(a)));
      }
    }
    return '?';
  }
  M.tex = (e) => tex(E(e));
  /** Levezetés-mód: a függvény argumentuma zárójelben, ha nem egyetlen betű (cos(3x), arctg(x²)), ahogy a [GY8M]-ben. */
  M.texL = (e) => { ZARG++; try { return tex(E(e)); } finally { ZARG--; } };
  /** Csak a kitevő-írásmód (perjeles tört) — kitevőket kézzel összerakó kódnak. */
  M.texK = (e) => texKitevo(E(e));
  /** Színezett TeX-darab: \htmlClass{k1}{…} */
  M.kk = (k, s) => `\\htmlClass{${k}}{${s}}`;

  /* ---------- Egyszerűsítés (óvatos: a levezetésben látszó alakot nem forgatja fel) ---------- */
  /** A szín és az írásmód-jelzők (rov, hatv, hh, kiem) megmaradnak az egyszerűsítés után is. */
  const JELZO = ['rov', 'hatv', 'hh', 'kiem'];
  const keep = (n, o) => {
    if (!o) return n;
    let r = o.k ? { ...n, k: o.k } : n;
    if (n.t === o.t) for (const j of JELZO) if (o[j] && !r[j]) r = { ...r, [j]: o[j] };
    return r;
  };
  function simp(e) {
    switch (e.t) {
      case 'n': case 'v': case 'c': return e;
      case '-': {
        const a = simp(e.a);
        if (a.t === 'n' && !e.k) return num(-a.p, a.q);
        if (a.t === '-' && !e.k) return a.a;
        if (a.t === '*' && a.a[0].t === 'n' && !e.k && !a.k) return simp({ t: '*', a: [num(-a.a[0].p, a.a[0].q), ...a.a.slice(1)] });
        return keep({ t: '-', a }, e);
      }
      case '+': {
        let tagok = [];
        for (const x of e.a.map(simp)) { if (x.t === '+' && !x.k && !x.par) tagok.push(...x.a); else tagok.push(x); }
        let c = Q(0), hol = -1;
        const rest = [];
        for (const x of tagok) {
          if (x.t === 'n' && !x.k) { if (hol < 0) hol = rest.length; c = Q.add(c, x); } else rest.push(x);
        }
        if (c.p !== 0) rest.splice(hol, 0, num(c.p, c.q));
        if (!rest.length) return num(0);
        if (rest.length === 1) return keep(rest[0], e);
        return keep({ t: '+', a: rest }, e);
      }
      case '*': {
        let fak = [];
        // a kiemelt alak (kiem) egy egység marad: x(2 ln x + 1) · cos(…)
        for (const x of e.a.map(simp)) { if (x.t === '*' && !x.k && !x.par && !x.kiem) fak.push(...x.a); else fak.push(x); }
        let c = Q(1);
        const rest = [];
        for (const x of fak) {
          if (x.t === 'n' && !x.k) c = Q.mul(c, x);
          else if (x.t === '-' && !x.k) { c = Q.neg(c); rest.push(x.a); } else rest.push(x);
        }
        if (c.p === 0) return num(0);
        if (!rest.length) return keep(num(c.p, c.q), e);
        if (c.p === 1 && c.q === 1) return rest.length === 1 ? keep(rest[0], e) : keep({ t: '*', a: rest }, e);
        return keep({ t: '*', a: [num(c.p, c.q), ...rest] }, e);
      }
      case '/': {
        const a = simp(e.a), b = simp(e.b);
        if (b.t === 'n' && b.p === 1 && b.q === 1) return keep(a, e);
        if (a.t === 'n' && a.p === 0) return num(0);
        if (a.t === 'n' && b.t === 'n' && !a.k && !b.k) { const r = Q.div(a, b); return keep(num(r.p, r.q), e); }
        return keep({ t: '/', a, b }, e);
      }
      case '^': {
        const a = simp(e.a), b = simp(e.b);
        if (b.t === 'n' && b.p === 0) return num(1);
        if (b.t === 'n' && b.p === 1 && b.q === 1) return keep(a, e);
        if (a.t === 'n' && b.t === 'n' && b.q === 1 && !a.k) { const r = Q.pow(a, b.p); if (Math.abs(r.p) < 1e9 && r.q < 1e9) return keep(num(r.p, r.q), e); }
        if (a.t === 'n' && a.p === 1 && a.q === 1) return num(1);
        const o = { t: '^', a, b };
        if (e.gy && b.t === 'n') o.gy = 1;
        return keep(o, e);
      }
      case 'f': {
        const a = simp(e.a);
        if (a.t === 'n' && a.p === 0 && !a.k) {
          if (['sin', 'tg', 'arcsin', 'arctg'].includes(e.n)) return num(0);
          if (['cos', 'exp'].includes(e.n)) return num(1);
        }
        if (a.t === 'n' && a.p === 1 && a.q === 1 && (e.n === 'ln' || e.n === 'lg' || e.n === 'log')) return num(0);
        if (e.n === 'ln' && a.t === 'c' && a.n === 'e' && !a.k) return num(1);
        const o = { t: 'f', n: e.n, a };
        if (e.b) o.b = e.b;
        return keep(o, e);
      }
    }
    return e;
  }
  M.simp = (e) => simp(E(e));

  /* ---------- Kiértékelés (valós: páratlan gyök negatívból is) ---------- */
  function powR(a, b, bn) {
    if (bn && bn.t === 'n' && a < 0) {
      if (bn.q % 2 === 1) { const r = Math.pow(-a, bn.p / bn.q); return bn.p % 2 === 0 ? r : -r; }
      return NaN;
    }
    if (a === 0 && b < 0) return NaN;
    return Math.pow(a, b);
  }
  function ev(e, x) {
    switch (e.t) {
      case 'n': return e.p / e.q;
      case 'v': return typeof x === 'object' ? (x[e.n] ?? NaN) : x;
      case 'c': return e.n === 'pi' ? Math.PI : Math.E;
      case '+': { let s = 0; for (const t of e.a) s += ev(t, x); return s; }
      case '*': { let s = 1; for (const t of e.a) s *= ev(t, x); return s; }
      case '-': return -ev(e.a, x);
      case '/': { const b = ev(e.b, x); return b === 0 ? NaN : ev(e.a, x) / b; }
      case '^': return powR(ev(e.a, x), ev(e.b, x), e.b);
      case 'f': {
        const a = ev(e.a, x);
        switch (e.n) {
          case 'sin': return Math.sin(a);
          case 'cos': return Math.cos(a);
          case 'tg': return Math.abs(Math.cos(a)) < 1e-14 ? NaN : Math.tan(a);
          case 'ctg': return Math.abs(Math.sin(a)) < 1e-14 ? NaN : 1 / Math.tan(a);
          case 'ln': return a > 0 ? Math.log(a) : NaN;
          case 'lg': return a > 0 ? Math.log10(a) : NaN;
          case 'log': { const b = ev(e.b, x); return a > 0 ? Math.log(a) / Math.log(b) : NaN; }
          case 'exp': return Math.exp(a);
          case 'arcsin': return a >= -1 - 1e-12 && a <= 1 + 1e-12 ? Math.asin(Math.max(-1, Math.min(1, a))) : NaN;
          case 'arccos': return a >= -1 - 1e-12 && a <= 1 + 1e-12 ? Math.acos(Math.max(-1, Math.min(1, a))) : NaN;
          case 'arctg': return Math.atan(a);
          case 'abs': return Math.abs(a);
        }
      }
    }
    return NaN;
  }
  M.ev = (e, x) => ev(E(e), x);
  /** JS-függvény a kifejezésből (ábrákhoz). */
  M.f = (e, v = 'x') => { const k = E(e); return (x) => ev(k, { [v]: x, C: 0 }); };

  /* ---------- Deriválás (sima, levezetés nélkül; a levezetéses változat a deriv.js-ben) ---------- */
  function d(e, v) {
    switch (e.t) {
      case 'n': case 'c': return num(0);
      case 'v': return num(e.n === v ? 1 : 0);
      case '+': return { t: '+', a: e.a.map((x) => d(x, v)) };
      case '-': return { t: '-', a: d(e.a, v) };
      case '*': {
        const tagok = [];
        e.a.forEach((x, i) => {
          if (!M.dep(x, v)) return;
          tagok.push({ t: '*', a: e.a.map((y, j) => (i === j ? d(y, v) : y)) });
        });
        return tagok.length ? { t: '+', a: tagok } : num(0);
      }
      case '/': {
        if (!M.dep(e.b, v)) return { t: '/', a: d(e.a, v), b: e.b };
        return { t: '/', a: { t: '+', a: [{ t: '*', a: [d(e.a, v), e.b] }, { t: '-', a: { t: '*', a: [e.a, d(e.b, v)] } }] }, b: { t: '^', a: e.b, b: num(2) } };
      }
      case '^': {
        const ad = M.dep(e.a, v), bd = M.dep(e.b, v);
        if (!ad && !bd) return num(0);
        if (!bd) return { t: '*', a: [e.b, { t: '^', a: e.a, b: { t: '+', a: [e.b, num(-1)] } }, d(e.a, v)] };
        if (!ad) return { t: '*', a: [e, M.ln(e.a), d(e.b, v)] };
        return { t: '*', a: [e, { t: '+', a: [{ t: '*', a: [d(e.b, v), M.ln(e.a)] }, { t: '/', a: { t: '*', a: [e.b, d(e.a, v)] }, b: e.a }] }] };
      }
      case 'f': {
        const u = e.a;
        const kulso = M.kulsoDeriv(e.n, u, e.b);
        if (!kulso) throw new Error('nem deriválható: ' + e.n);
        return { t: '*', a: [kulso, d(u, v)] };
      }
    }
    return num(0);
  }
  /** A külső függvény deriváltja a belső helyén (a láncszabály „külső” része). */
  M.kulsoDeriv = (n, u, b) => {
    switch (n) {
      case 'sin': return M.cos(u);
      case 'cos': return M.neg(M.sin(u));
      case 'tg': return M.div(1, M.pow(M.cos(u), 2));
      case 'ctg': return M.neg(M.div(1, M.pow(M.sin(u), 2)));
      case 'ln': return M.div(1, u);
      case 'lg': return M.div(1, M.mul(u, M.ln(10)));
      case 'log': return M.div(1, M.mul(u, M.ln(b)));
      case 'exp': return M.exp(u);
      case 'arcsin': return M.div(1, M.sqrt(M.sub(1, M.pow(u, 2))));
      case 'arccos': return M.neg(M.div(1, M.sqrt(M.sub(1, M.pow(u, 2)))));
      case 'arctg': return M.div(1, M.add(1, M.pow(u, 2)));
    }
    return null;
  };
  M.d = (e, v = 'x') => simp(d(E(e), v));
  M.dNyers = (e, v = 'x') => d(E(e), v);

  /* ---------- Numerikus segédek (ellenőrzéshez, ábrákhoz) ---------- */
  M.numDeriv = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
  M.numInt = (f, a, b, n = 2000) => { // Simpson
    if (n % 2) n++;
    const h = (b - a) / n;
    let s = f(a) + f(b);
    for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
    return (s * h) / 3;
  };

  /* ---------- Elemző: a diák beírt válasza → kifejezés ----------
     Elfogad: 3x^2, 5*sqrt(x)*cos(3x), 5√x·cos 3x, e^(2x), ln(x), tg x, arctg, x^(1/3), 2/3*x^(3/2), +C … */
  const NEVEK = [
    ['arcsin', 'arcsin'], ['asin', 'arcsin'], ['arccos', 'arccos'], ['acos', 'arccos'], ['arctg', 'arctg'], ['arctan', 'arctg'], ['atan', 'arctg'],
    ['sqrt', 'sqrt'], ['gyok', 'sqrt'], ['cbrt', 'cbrt'], ['sin', 'sin'], ['cos', 'cos'], ['ctg', 'ctg'], ['cotg', 'ctg'], ['cot', 'ctg'],
    ['tg', 'tg'], ['tan', 'tg'], ['ln', 'ln'], ['lg', 'lg'], ['log', 'log'], ['exp', 'exp'], ['abs', 'abs'], ['pi', 'pi'],
  ].sort((a, b) => b[0].length - a[0].length);
  const FUGGV = new Set(['arcsin', 'arccos', 'arctg', 'sqrt', 'cbrt', 'sin', 'cos', 'ctg', 'tg', 'ln', 'lg', 'log', 'exp', 'abs']);

  function tokenek(s) {
    s = s.replace(/[−–]/g, '-').replace(/[·⋅×∙]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/∛/g, 'cbrt')
      .replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4').replace(/\s+/g, ' ').replace(/[{[]/g, '(').replace(/[}\]]/g, ')')
      .replace(/(\d),(\d)/g, '$1.$2').replace(/gyök/gi, 'gyok');
    const t = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (ch === ' ') { t.push({ k: ' ' }); i++; continue; }
      if (/[0-9.]/.test(ch)) {
        const m = s.slice(i).match(/^\d*\.?\d+|^\d+\.?/);
        t.push({ k: 'n', v: parseFloat(m[0]), s: m[0] }); i += m[0].length; continue;
      }
      if ('+-*/^()_|'.includes(ch)) { t.push({ k: ch }); i++; continue; }
      if (/[a-zA-Z]/.test(ch)) {
        const rest = s.slice(i);
        const low = rest.toLowerCase();
        const nev = NEVEK.find(([n]) => low.startsWith(n));
        if (nev) { t.push(nev[1] === 'pi' ? { k: 'c', v: 'pi' } : { k: 'fn', v: nev[1] }); i += nev[0].length; continue; }
        if (ch === 'e') { t.push({ k: 'c', v: 'e' }); i++; continue; }
        if (ch === 'x' || ch === 't' || ch === 'n') { t.push({ k: 'v', v: ch }); i++; continue; }
        if (ch === 'C' || ch === 'c') { t.push({ k: 'v', v: 'C' }); i++; continue; }
        throw { msg: `Ismeretlen betű: „${ch}”`, pos: i };
      }
      throw { msg: `Ismeretlen jel: „${ch}”`, pos: i };
    }
    return t;
  }

  M.parse = function (str) {
    let s = String(str).trim();
    // „f'(x) = …”, „y = …” előtag levágása
    const eq = s.lastIndexOf('=');
    if (eq >= 0) s = s.slice(eq + 1);
    if (!s.trim()) throw { msg: 'Üres' };
    const tk = tokenek(s);
    let p = 0, absM = 0; // absM: nyitott |…| szintek (a belső „|” ilyenkor zár, nem nyit)
    const peek = (skip = true) => { let q = p; while (skip && tk[q] && tk[q].k === ' ') q++; return tk[q]; };
    const take = () => { while (tk[p] && tk[p].k === ' ') p++; return tk[p++]; };
    const expect = (k) => { const x = take(); if (!x || x.k !== k) throw { msg: k === ')' ? 'Hiányzó „)”' : `Hiányzó „${k}”` }; };
    const kezd = (x) => x && (x.k === 'n' || x.k === 'v' || x.k === 'c' || x.k === 'fn' || x.k === '(' || x.k === '|');

    function expr() {
      let a = term();
      const tagok = [a];
      for (;;) {
        const x = peek();
        if (x && (x.k === '+' || x.k === '-')) { take(); const b = term(); tagok.push(x.k === '-' ? M.neg(b) : b); } else break;
      }
      return tagok.length === 1 ? tagok[0] : { t: '+', a: tagok };
    }
    function term() {
      let a = unary();
      for (;;) {
        const x = peek();
        if (x && x.k === '*') { take(); a = M.mul(a, unary()); } else if (x && x.k === '/') { take(); a = M.div(a, unary()); } else if (kezd(x) && !(x.k === '|' && absM > 0)) { a = M.mul(a, power()); } else break;
      }
      return a;
    }
    function unary() {
      const x = peek();
      if (x && x.k === '-') { take(); return M.neg(unary()); }
      if (x && x.k === '+') { take(); return unary(); }
      return power();
    }
    function power() {
      const a = primary();
      if (peek() && peek().k === '^') { take(); const b = unary(); return M.pow(a, b); }
      return a;
    }
    // függvény argumentuma zárójel nélkül: „sin 3x”, „ln x”, „cos x^2” — szám és utána betűk, műveleti jel nélkül
    function nyersArg() {
      if (!kezd(peek())) throw { msg: 'Hiányzik a függvény argumentuma' };
      let a = power();
      for (;;) {
        const y = peek();
        if (y && (y.k === 'v' || y.k === 'c')) a = M.mul(a, power()); else break;
      }
      return a;
    }
    function primary() {
      const x = take();
      if (!x) throw { msg: 'Hiányos kifejezés' };
      if (x.k === 'n') return E(x.v);
      if (x.k === 'v') return x.v === 'C' ? { t: 'v', n: 'C' } : M.v(x.v);
      if (x.k === 'c') return x.v === 'pi' ? M.PI : M.EU;
      if (x.k === '(') { const a = expr(); expect(')'); return a; }
      if (x.k === '|') { absM++; const a = expr(); expect('|'); absM--; return M.abs(a); }
      if (x.k === 'fn') {
        let alap = null, kit = null;
        if (x.v === 'log') {
          if (peek(false) && peek(false).k === '_') { take(); alap = primary(); } else if (peek(false) && peek(false).k === 'n') { alap = E(take().v); } else alap = E(10);
        }
        if (peek() && peek().k === '^' && FUGGV.has(x.v) && x.v !== 'sqrt' && x.v !== 'cbrt') {
          take(); kit = primary();
        }
        let a;
        if (peek() && peek().k === '(') { take(); a = expr(); expect(')'); } else a = nyersArg();
        let f;
        if (x.v === 'sqrt') f = M.sqrt(a);
        else if (x.v === 'cbrt') f = M.root(a, 3);
        else if (x.v === 'log') f = M.log(alap, a);
        else f = M.fn(x.v, a);
        return kit ? M.pow(f, kit) : f;
      }
      throw { msg: 'Váratlan jel' };
    }
    const r = expr();
    if (peek()) throw { msg: `Fölösleges rész: „${tk.slice(p).map((q) => q.s || q.v || q.k).join('')}”` };
    return r;
  };

  /** Szerepel-e a kifejezésben a C (integrálási állandó)? */
  M.vanC = function vanC(e) {
    if (!e) return false;
    if (e.t === 'v') return e.n === 'C';
    if (e.a && Array.isArray(e.a)) return e.a.some(vanC);
    return vanC(e.a) || vanC(e.b);
  };
})();
