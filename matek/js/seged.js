/* Közös segédek a feladatgenerátoroknak (window.SEG): számok kiírása a tanár írásmódjával,
   tagok összefűzése előjellel, egyenlőséglánc tördelése, névelő, számszerű önellenőrzés.
   A generátorok a képleteket kézzel írt TeX-ből rakják össze; a számoláshoz az M.parse fáját használják. */
(function () {
  'use strict';
  const { M } = window;
  const Q = M.Q;
  const SEG = (window.SEG = {});

  SEG.sz = (s) => ({ sz: s });
  /** Tört TeX-ben: 3, -\frac{7}{3} */
  SEG.qt = (q) => Q.tex(Q.of(q));
  /** Szorzótényezőként: a negatív szám zárójelben. */
  SEG.qp = (q) => { q = Q.of(q); if (q.p >= 0) return SEG.qt(q); return q.q === 1 ? `(${SEG.qt(q)})` : `\\left(${SEG.qt(q)}\\right)`; };
  /** Együttható betű előtt: 1 → '', −1 → '-'. */
  SEG.egyh = (q) => { q = Q.of(q); return q.p === q.q ? '' : q.p === -q.q ? '-' : SEG.qt(q); };
  /** Tizedes tört, ha véges (legfeljebb d jegy), különben közönséges tört: 3.5, -7, \frac{38}{9} */
  SEG.tiz = (q, d = 4) => {
    q = Q.of(q);
    let n = q.q; while (n % 2 === 0) n /= 2; while (n % 5 === 0) n /= 5;
    if (n !== 1) return SEG.qt(q);
    const s = M.fmt(Q.val(q), d);
    return Math.abs(parseFloat(s) - Q.val(q)) < 1e-12 ? s : SEG.qt(q);
  };
  /** Csonkolt tizedes tört, ahogy a tanár: 0.367..., -1.344... */
  SEG.csonk = (v, d = 3) => {
    const p = Math.pow(10, d);
    const t = Math.trunc(Math.abs(v) * p + 1e-9) / p;
    return (v < 0 ? '-' : '') + t.toFixed(d) + '...';
  };
  /** Beírható szám: 3/2, -7 */
  SEG.qs = (q) => { q = Q.of(q); return q.q === 1 ? String(q.p) : `${q.p}/${q.q}`; };

  /** Tagok összege előjelekkel: [[együttható, TeX-törzs, pont?]] → „2x - 2 \cdot x^{-2}”.
      Az 1 együttható elmarad, ha van törzs; pont: szorzópont az együttható és a törzs között. */
  SEG.osszeg = (tagok) => {
    let out = '';
    for (const [c0, torzs, pont] of tagok) {
      const c = Q.of(c0);
      if (c.p === 0) continue;
      const a = Q(Math.abs(c.p), c.q);
      const egy = a.p === 1 && a.q === 1;
      const t = !torzs ? SEG.qt(a) : egy ? torzs : SEG.qt(a) + (pont ? ' \\cdot ' : '') + torzs;
      out += out ? (c.p < 0 ? ' - ' : ' + ') + t : (c.p < 0 ? '-' : '') + t;
    }
    return out || '0';
  };
  /** ax + b alak: 2x - 3, -x + 2, x */
  SEG.lin = (a, b, v = 'x') => SEG.osszeg([[a, v], [b, '']]);
  /** b + ax alak: 3 + x, 1 - 2x */
  SEG.linF = (b, a, v = 'x') => SEG.osszeg([[b, ''], [a, v]]);

  /** Egyenlőséglánc sorokra törve, ahogy a tanár: a sor végén és a következő elején „=”. */
  SEG.lanc = (bal, r, soronkent = 2) => {
    if (r.length <= soronkent) return [`${bal} = ${r.join(' = ')}`];
    const sorok = [`${bal} = ${r[0]} =`];
    for (let i = 1; i < r.length; i += soronkent) sorok.push(`= ${r.slice(i, i + soronkent).join(' = ')}${i + soronkent < r.length ? ' =' : ''}`);
    return sorok;
  };
  /** Súlyozott választás: [{w, …}] */
  SEG.sulyos = (r, l) => { let t = r.next() * l.reduce((s, c) => s + c.w, 0); for (const c of l) if ((t -= c.w) < 0) return c; return l[l.length - 1]; };
  SEG.felsorol = (a, ko = 'és') => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ` ${ko} ` + a[a.length - 1]);

  /** Névelő a képlet kiejtése szerint: az 1, az 5, a 2, a −3, az x, az f, a g, az ln, a √ */
  SEG.nevelo = (t) => {
    t = String(t).trim().replace(/^\\displaystyle\s*/, '').replace(/^\\htmlClass\{[^}]*\}\{/, '').replace(/^\\left/, '').replace(/^[([{]\s*/, '');
    if (t[0] === '-') return 'a';
    const d = t.match(/^\d+/);
    if (d) return d[0][0] === '5' || (d[0][0] === '1' && [1, 4, 7].includes(d[0].length)) ? 'az' : 'a';
    if (t.startsWith('\\frac{')) return SEG.nevelo(t.slice(6));
    if (/^\\(ln|arcsin|arccos|arctg|mathbb|int)/.test(t)) return 'az';
    if (/^\\/.test(t)) return 'a';
    return /^[aeiouflmnrsxyAEIOUFLMNRSXY]/.test(t) ? 'az' : 'a';
  };
  /** „az $x = 1$”, „a $g(x)$” */
  SEG.nv = (t, nagy) => { const n = SEG.nevelo(t); return `${nagy ? n[0].toUpperCase() + n.slice(1) : n} $${t}$`; };

  /** JS-függvény beírható alakból: SEG.fv('x^2 - 1/x') */
  SEG.fv = (s) => M.f(M.parse(s));
  SEG.kb = (a, b, tol = 1e-7) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
  /** Önellenőrzés: a kiírt derivált (dS) tényleg az fS deriváltja-e a megadott pontokban. */
  SEG.derivOk = (fS, dS, pontok, hol = '') => {
    const f = typeof fS === 'function' ? fS : SEG.fv(fS), d = typeof dS === 'function' ? dS : SEG.fv(dS);
    for (const p of pontok) {
      const a = M.numDeriv(f, p, 1e-5), b = d(p);
      if (!isFinite(a) || !isFinite(b) || Math.abs(a - b) > 1e-5 * Math.max(1, Math.abs(b))) throw new Error(`a kiírt derivált nem egyezik (${hol}): x = ${p}, ${a} ≠ ${b}`);
    }
  };
  SEG.egyenlo = (a, b, hol = '', tol = 1e-7) => { if (!SEG.kb(a, b, tol)) throw new Error(`önellenőrzés (${hol}): ${a} ≠ ${b}`); };

  /* ---------- π többszörösei és a + b√3 alakú számok (a szögfüggvények értékei a π/6-os rácson) ---------- */
  /** A π többszöröse: \frac{2\pi}{3}, -\frac{\pi}{6}, \pi, 0 */
  SEG.piT = (q) => {
    q = Q.of(q);
    if (q.p === 0) return '0';
    const a = Math.abs(q.p), s = a === 1 ? '\\pi' : `${a}\\pi`;
    return (q.p < 0 ? '-' : '') + (q.q === 1 ? s : `\\frac{${s}}{${q.q}}`);
  };
  /** Beírható alak: (2/3)*pi */
  SEG.piS = (q) => `(${SEG.qs(q)})*pi`;
  /** Zárójel a negatív köré: (-2), \left(-\frac{1}{2}\right) */
  SEG.par = (t) => (t.startsWith('-') ? (t.includes('\\frac') ? `\\left(${t}\\right)` : `(${t})`) : t);
  /** Zárójel mindig; törtnél nagy zárójel. */
  SEG.zj = (t) => (t.includes('\\frac') ? `\\left(${t}\\right)` : `(${t})`);
  SEG.S3 = (a, b) => ({ a: Q.of(a), b: Q.of(b) });
  {
    const S3 = SEG.S3, H = Q(1, 2), MH = Q(-1, 2);
    const SIN6 = [S3(0, 0), S3(H, 0), S3(0, H), S3(1, 0), S3(0, H), S3(H, 0), S3(0, 0), S3(MH, 0), S3(0, MH), S3(-1, 0), S3(0, MH), S3(MH, 0)];
    /** sin(k·π/6) pontos értéke; cos(k·π/6) = sin6(k + 3) */
    SEG.sin6 = (k) => SIN6[((k % 12) + 12) % 12];
  }
  /** a + b√3 TeX-ben: \frac{2 - \sqrt{3}}{2}, \sqrt{3}, -\frac{1}{2} */
  SEG.s3T = (v) => {
    if (v.b.p === 0) return SEG.qt(v.a);
    if (v.b.p < 0 && v.a.p <= 0) return '-' + SEG.s3T(SEG.S3(Q.neg(v.a), Q.neg(v.b)));
    const d = M.lcm(v.a.q, v.b.q), A = v.a.p * (d / v.a.q), B = v.b.p * (d / v.b.q);
    const g = (Math.abs(B) === 1 ? '' : Math.abs(B)) + '\\sqrt{3}';
    const s = A === 0 ? g : B > 0 ? `${g} ${A < 0 ? '-' : '+'} ${Math.abs(A)}` : `${A} - ${g}`;
    return d === 1 ? s : `\\frac{${s}}{${d}}`;
  };
  SEG.s3S = (v) => `(${SEG.qs(v.a)}) + (${SEG.qs(v.b)})*sqrt(3)`;
  SEG.s3V = (v) => Q.val(v.a) + Q.val(v.b) * Math.sqrt(3);
})();
