/* 5. feladat — érintő és Taylor-polinom. A mintavizsgák (A–D) 5. feladata, véletlen számokkal:
   párhuzamos és merőleges érintő (A5, C5, D5), érintő adott pontban ([GyM] 1.), Taylor- és Maclaurin-polinom (B5 a),
   numerikus derivált előrelépő, visszalépő és centrális sémával (B5 b).
   Források: [GyM] 1–11. feladat, [L10] 2–4., 13–19., 28–30. o., [L13] 7. o. (megoldóképlet).
   A deriváltak értékét a DER.d adja; a kiírt sorokat családonként kézzel építjük, a tanár írásmódjával,
   és ellenőrizzük, hogy a kiírt alak ugyanazt adja, mint a DER.d. */
(function () {
  'use strict';
  const { M, MAT, DER } = window;
  const Q = M.Q, x = M.x, kk = M.kk;
  const sz = (s) => ({ sz: s });

  /* ---------- Számok kiírása ---------- */
  const qt = (q) => Q.tex(Q.of(q));
  const qn = (q) => { q = Q.of(q); return M.n(q.p, q.q); };
  /** Szorzótényezőként: a negatív szám zárójelben, (−2), \left(−\frac12\right). */
  const qp = (q) => { q = Q.of(q); if (q.p >= 0) return qt(q); return q.q === 1 ? `(${qt(q)})` : `\\left(${qt(q)}\\right)`; };
  /** Együttható betű előtt: 1 → '', −1 → '-'. */
  const egyh = (q) => { q = Q.of(q); return q.p === q.q ? '' : q.p === -q.q ? '-' : qt(q); };
  /** Lebegőpontos érték → pontos tört (a DER.d láncának értékei). */
  function qOf(v) {
    if (!isFinite(v)) throw new Error('nem véges érték: ' + v);
    const n = Math.round(v);
    return Math.abs(v - n) < 1e-9 ? Q(n) : Q.of(+v.toFixed(12));
  }
  const kozel = (a, b) => Math.abs(Q.val(a) - Q.val(b)) < 1e-9 * Math.max(1, Math.abs(Q.val(b)));
  /** y = mx + b alakban: −x + 2, \frac12x − 3 */
  const linTex = (m, b) => M.tex(M.simp(M.add(M.mul(qn(m), x()), qn(b))));
  /** Beírható egyenes: y = -1/4*x + 5/4 */
  const egyBe = (m, b) => {
    m = Q.of(m); b = Q.of(b);
    const qs = (q) => (q.q === 1 ? String(q.p) : `${q.p}/${q.q}`);
    let s = m.p === 0 ? "" : Math.abs(m.p) === 1 && m.q === 1 ? (m.p < 0 ? "-x" : "x") : `${qs(m)}*x`;
    if (b.p !== 0 || !s) s += s ? (b.p < 0 ? " - " : " + ") + qs(Q(Math.abs(b.p), b.q)) : qs(b);
    return "y = " + s;
  };
  /** P₁(4, 2); törtnél nagy zárójel */
  const pontTex = (nev, x0, y0) => {
    const t = !Q.isInt(x0) || !Q.isInt(y0);
    return `${nev}${t ? '\\left(' : '('}${qt(x0)}, ${qt(y0)}${t ? '\\right)' : ')'}`;
  };
  const FAKT = [1, 1, 2, 6];
  const VESZ = ['', "'", "''", "'''"];
  const SORSZ = ['', 'első', 'második', 'harmadik'];
  /** Súlyozott választás: [{w, …}] */
  const sulyos = (r, l) => { let t = r.next() * l.reduce((s, c) => s + c.w, 0); for (const c of l) if ((t -= c.w) < 0) return c; return l[l.length - 1]; };
  const felsorol = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' és ' + a[a.length - 1]);

  /* ---------- Behelyettesítés ---------- */
  /** A fában x helyére v. */
  function csere(e, v) {
    if (!e || typeof e !== 'object') return e;
    if (e.t === 'v' && e.n === 'x') return v;
    const o = { ...e };
    if (Array.isArray(o.a)) o.a = o.a.map((y) => csere(y, v));
    else if (o.a) o.a = csere(o.a, v);
    if (o.b) o.b = csere(o.b, v);
    return o;
  }
  const X0 = M.v('x_0');
  /** A behelyettesítendő hely: érték, TeX, negatív-e, tört-e. */
  const hely = (q) => { q = Q.of(q); return { q, v: Q.val(q), tex: qt(q), neg: q.p < 0, tort: q.q !== 1, fa: qn(q) }; };
  /** π-s hely: \frac{\pi}{4}, \frac{3\pi}{2}, 2\pi (q a π együtthatója). */
  const helyPi = (q) => {
    q = Q.of(q);
    const s = q.p === 1 ? M.PI : M.mul(q.p, M.PI);
    const fa = q.q === 1 ? s : M.div(s, q.q);
    return { pi: q, q: null, v: Q.val(q) * Math.PI, tex: M.tex(fa), neg: false, tort: q.q !== 1, fa };
  };
  /** f(2), f'\left(\frac12\right), f''(2\pi) */
  const fJel = (j, h) => `f${VESZ[j]}${h.tort ? `\\left(${h.tex}\\right)` : `(${h.tex})`}`;
  const PH = 'Ω';
  /** A kifejezés TeX-je x helyén a hely értékével, ahogy a tanár behelyettesít:
      szám után szorzópont (3 · 2, e^{3 · 0}), negatív szám zárójelben ((−2)³, 1 − (−3)), tört és π hatványalapként zárójelben. */
  function helyT(e, h) {
    const s = M.texL(csere(M.E(e), M.v(PH)));
    let out = '';
    for (let i = 0; i < s.length; i++) {
      if (s[i] !== PH) { out += s[i]; continue; }
      let j = out.length - 1; while (j >= 0 && out[j] === ' ') j--;
      const elo = j >= 0 ? out[j] : '';
      let k = i + 1; while (k < s.length && s[k] === ' ') k++;
      const utan = k < s.length ? s[k] : '';
      const szorzo = /[0-9}]/.test(elo);
      const kezdo = elo === '' || elo === '(' || elo === '{' || elo === '|';
      const egesz = elo === '{' && utan === '}';
      let v = h.tex;
      if (!egesz && ((h.neg && !(kezdo && utan !== '^')) || (utan === '^' && (h.neg || h.tort || h.pi)))) v = h.tort || h.pi ? `\\left(${v}\\right)` : `(${v})`;
      out += (szorzo ? ' \\cdot ' : '') + v;
    }
    return out;
  }

  /* ---------- Egyenesek ---------- */
  /** Ax + By = C (a vizsgalap alakja: 2x + y = 1, 8x − 2y = 3) */
  const egyenesTex = (e) => `${M.tex(M.simp(M.add(M.mul(e.A, x()), M.mul(e.B, M.v('y')))))} = ${e.C}`;
  /** Adott meredekségű egyenes Ax + By = C alakban; a tiltott tengelymetszetek (az érintőké) kimaradnak. */
  function egyenesSpec(r, me, tilt = []) {
    me = Q.of(me);
    let A = -me.p, B = me.q;
    if (A < 0) { A = -A; B = -B; }
    const t = r.pick([1, 1, 1, 2]);
    A *= t; B *= t;
    for (;;) {
      const C = r.nz(-9, 9);
      if (!tilt.some((q) => Q.eq(q, Q(C, B)))) return { A, B, C };
    }
  }
  /** [GyM] 1., 4.: y = m(x − x₀) + f(x₀) = … = mx + b. Színek: m k2, x₀ k4, f(x₀) k5. */
  function erintoReszek(m, x0, y0) {
    m = Q.of(m); x0 = Q.of(x0); y0 = Q.of(y0);
    const b = Q.sub(y0, Q.mul(m, x0));
    const mT = egyh(m);
    const reszek = [`${mT ? kk('k2', mT) : ''}\\left(x - ${kk('k4', qp(x0))}\\right) + ${kk('k5', qp(y0))}`];
    if (x0.p < 0) reszek.push(`${mT}\\left(x + ${qt(Q.neg(x0))}\\right) + ${qp(y0)}`);
    const c1 = Q.neg(Q.mul(m, x0));
    if (c1.p !== 0 && y0.p !== 0) reszek.push(M.tex(M.add(M.mul(qn(m), x()), qn(c1), qn(y0))));
    reszek.push(linTex(m, b));
    return { reszek, b, vegso: `y = ${linTex(m, b)}` };
  }
  /** Egyenlőséglánc sorokra törve, ahogy a tanár: a sor végén és a következő elején „=”. */
  function lanc(bal, r) {
    if (r.length <= 2) return [`${bal} = ${r.join(' = ')}`];
    const sorok = [`${bal} = ${r[0]} =`];
    for (let i = 1; i < r.length; i += 2) sorok.push(`= ${r.slice(i, i + 2).join(' = ')}${i + 2 < r.length ? ' =' : ''}`);
    return sorok;
  }

  /* ---------- Ábra ---------- */
  // SAJÁT: nincs forrás — merőleges érintőnél egyforma lépték a két tengelyen, hogy a derékszög látsszon
  const ARANY = 360 / 590; // a rajzterület magassága / szélessége (GRAF: 640 × 400, margók nélkül)
  function egyenloLeptek(nz) {
    const wx = nz.x[1] - nz.x[0], wy = nz.y[1] - nz.y[0];
    if (wx * ARANY >= wy) { const c = (nz.y[0] + nz.y[1]) / 2, f = (wx * ARANY) / 2; return { nz: { x: nz.x, y: [c - f, c + f] }, ok: true }; }
    const kx = wy / ARANY;
    if (kx <= wx * 2.2) { const c = (nz.x[0] + nz.x[1]) / 2; return { nz: { x: [c - kx / 2, c + kx / 2], y: nz.y }, ok: true }; }
    return { nz, ok: false };
  }
  /** Felirat helye a görbe mellett, a nézeten belül (balról vagy jobbról keresve). */
  function cimkeHely(f, nz, bal = true) {
    const [a, b] = nz.x, [c, d] = nz.y, H = d - c;
    for (let i = 0; i <= 40; i++) {
      const t = bal ? 0.06 + i * 0.02 : 0.94 - i * 0.02;
      const xx = a + (b - a) * t, yy = f(xx);
      if (isFinite(yy) && yy > c + 0.08 * H && yy < d - 0.18 * H) return [xx, yy + 0.07 * H];
    }
    return null;
  }
  /** Nézet az érintési pontok köré; a gyök értelmezési határa is látsszon. */
  function erintoNezet(fF, pts, hatar) {
    const xs = pts.map((p) => p[0]);
    let a = Math.min(...xs), b = Math.max(...xs);
    const d = Math.max(2, (b - a) * 0.5);
    a -= d; b += d;
    if (hatar != null) { if (hatar > b - 0.5) b = hatar + 0.8; else if (hatar < a + 0.5) a = hatar - 0.8; }
    const nz = MAT.nezet([fF], a, b, { p: 0.02 });
    const ys = pts.map((p) => p[1]);
    const lo = Math.min(nz.y[0], ...ys), hi = Math.max(nz.y[1], ...ys), marg = (hi - lo) * 0.1;
    return { x: [a, b], y: [Math.min(nz.y[0], Math.min(...ys) - marg), Math.max(nz.y[1], Math.max(...ys) + marg)] };
  }
  /** A görbe felirata (f), ha van neki hely. */
  function fCimke(G, fF, nz, nev = 'f', k = 'k1', bal = true) {
    const h = cimkeHely(fF, nz, bal);
    if (h) G.szoveg(h[0], h[1], nev, { k, id: 'c-' + nev });
  }

  /** Racionális szám pontos négyzetgyöke, ha van. */
  const gyokQ = (q) => {
    q = Q.of(q);
    if (q.p < 0) return null;
    const a = Math.round(Math.sqrt(q.p)), b = Math.round(Math.sqrt(q.q));
    return a * a === q.p && b * b === q.q ? Q(a, b) : null;
  };

  /* ---------- Érintő: függvénycsaládok ----------
     Mindegyik: f, d (= DER.d(f)), dSzep (a derivált kiírt alakja), dSorok(mod, elo) a deriválás sorai,
     oldo(m) → { sorok, x0s, eset? } az f'(x₀) = m egyenlet megoldása, fKozep?(h) köztes alak f(x₀)-hoz, hatar? (gyök). */

  /** Polinom ([GyM] 5.: 4x − x²; A5, D5: harmadfokú). */
  function polyCs(co) {
    const f = M.poly(co), d = DER.d(f), fok = co.length - 1;
    return {
      f, d, dSzep: d, csalad: fok === 3 ? 'harmadfokú polinom' : 'másodfokú polinom',
      dSorok: (mod, elo) => [sz(elo), `f'(x) = \\left(${M.texL(f)}\\right)' = ${M.texL(d)}`],
      oldo(m) {
        const bal = `${M.texL(csere(d, X0))} = ${qt(m)}`;
        if (fok === 2) { // [GyM] 5.: 4 − 2x₀ = 2 ⟶ x₀ = 1
          const x0 = Q.div(Q.sub(m, co[1]), 2 * co[0]);
          return { sorok: [`${bal} \\;\\longrightarrow\\; x_0 = ${kk('k4', qt(x0))}`], x0s: [x0] };
        }
        if (!Q.isInt(m)) throw new Error('harmadfokúnál egész meredekség kell');
        const A = 3 * co[0], B = 2 * co[1], C = co[2] - Q.val(m);
        const D = B * B - 4 * A * C, s = Math.round(Math.sqrt(Math.max(D, 0)));
        if (s * s !== D || s === 0) throw new Error('nem szép diszkrimináns: ' + D);
        const x1 = Q(-B + s, 2 * A), x2 = Q(-B - s, 2 * A);
        return {
          x0s: [x1, x2],
          sorok: [bal, sz('Rendezve az alábbit kapjuk:'), `${M.texL(M.poly([A, B, C], 'x_0'))} = 0`,
            // SAJÁT: nincs forrás — a megoldóképlet az [L13] 7. o. írásmódjával (x₁,₂ = …, kapcsos zárójel)
            sz('A másodfokú egyenletet a megoldóképlettel oldjuk meg.'),
            `x_0 = \\frac{${B === 0 ? '0' : '-' + qp(B)} \\pm \\sqrt{${qp(B)}^{2} - 4 \\cdot ${A} \\cdot ${qp(C)}}}{2 \\cdot ${A}} =`,
            `= \\frac{${-B} \\pm ${s}}{${2 * A}} = \\begin{cases} ${kk('k4', qt(x1))} \\\\ ${kk('k4', qt(x2))} \\end{cases}`],
          eset: [`A megoldás innentől két esetre bomlik. Az első esetben $x_0 = ${qt(x1)}$.`, `Most nézzük a másik esetet. Ekkor $x_0 = ${qt(x2)}$.`],
        };
      },
    };
  }

  /** √(px + q) (C5: √(1 − x)). [GyM] 7.: törtkitevős hatvány, a belső függvény deriváltjával szorzunk. */
  function gyokCs(p, q) {
    const B = p > 0 ? M.simp(M.lin(p, q)) : M.simp(M.lin2(q, p));
    const f = M.sqrt(B), d = DER.d(f), dSzep = M.szep(d);
    const BT = M.texL(B), B0 = M.texL(csere(B, X0));
    const belso = 'Mivel összetett függvényt deriválunk, a külső függvény deriváltját szoroznunk kell még a belső függvény deriváltjával. ' +
      `A belső függvény most $${BT}$, aminek deriváltja ${p === 1 ? '1.' : `$${p}$, ezért szerepel a deriváltban a $${p}$ szorzó.`}`;
    const dl = [`\\frac{1}{2}\\left(${BT}\\right)^{-1/2}${p === 1 ? '' : ` \\cdot ${qp(p)}`}`];
    if (p !== 1) dl.push(M.texL(d));
    dl.push(M.texL(dSzep));
    return {
      f, d, dSzep, csalad: 'gyökfüggvény', hatar: -q / p,
      dSorok(mod, elo) {
        const at = `f(x) = ${M.texL(f)} = \\left(${BT}\\right)^{1/2}`;
        // [GyM] 1.: „A függvényt ehhez célszerű hatványként írni.” · [GyM] 7.: „A gyök helyett írjunk törtkitevős hatványt.”
        if (mod === 'pont') return [sz(`${elo} A függvényt ehhez célszerű hatványként írni.`), at, sz('Most következhet a deriválás.'), ...lanc("f'(x)", dl), sz(belso)];
        return [sz(`${elo} A deriválás előtt célszerű átalakítani a függvényt. A gyök helyett írjunk törtkitevős hatványt.`), at,
          sz('Ebből az alakból már egyszerű a deriválás.'), ...lanc("f'(x)", dl), sz(belso)];
      },
      oldo(m) {
        const u = Q.div(p, Q.mul(2, m)); // p / (2√B) = m  ⟹  √B = p / (2m)
        if (u.p <= 0) return null;
        const u2 = Q.mul(u, u), x0 = Q.div(Q.sub(u2, q), p);
        return {
          x0s: [x0],
          sorok: [`${M.texL(csere(dSzep, X0))} = ${qt(m)}`, sz('Rendezve az alábbit kapjuk:'), `\\sqrt{${B0}} = ${qt(u)}`,
            // SAJÁT: nincs forrás
            sz('Mindkét oldalt négyzetre emelve:'), `${B0} = ${qt(u2)} \\;\\longrightarrow\\; x_0 = ${kk('k4', qt(x0))}`],
        };
      },
      fKozep: (h) => `\\sqrt{${qt(Q.add(Q.mul(p, h.q), q))}}`,
    };
  }

  /** c/(x − a) ([GyM] 4.: 2/(x − 3)); (x₀ − a)² = k², két érintési pont. */
  function tortCs(c, a) {
    const B = M.simp(M.lin(1, -a)), f = M.div(c, B), d = DER.d(f);
    const dSzep = M.div(qn(-c), M.pow(B, 2));
    const BT = M.texL(B), B0 = M.texL(csere(B, X0));
    return {
      f, d, dSzep, csalad: 'törtfüggvény',
      dSorok: (mod, elo) => [sz(elo),
        `f'(x) = \\left(${M.texL(f)}\\right)' = ${egyh(c)}\\left(\\left(${BT}\\right)^{-1}\\right)' =`,
        `= ${egyh(-c)}\\left(${BT}\\right)^{-2} = ${M.texL(dSzep)}`],
      oldo(m) {
        const k2 = Q.div(-c, m), k = gyokQ(k2);
        if (!k || k.p === 0) return null;
        const x1 = Q.add(a, k), x2 = Q.sub(a, k);
        return {
          x0s: [x1, x2],
          sorok: [`${M.texL(csere(dSzep, X0))} = ${qt(m)}`, sz('Rendezve az alábbit kapjuk:'), `\\left(${B0}\\right)^{2} = ${qt(k2)}`,
            sz('Mindkét oldalból gyököt vonva:'), `\\left|${B0}\\right| = ${qt(k)}`],
          eset: [`A megoldás innentől két esetre bomlik. Az első esetben $${B0} = ${qt(k)}$, amiből $x_0 = ${qt(x1)}$.`,
            `Most nézzük a másik esetet. Ekkor $${B0} = ${qt(Q.neg(k))}$, amiből $x_0 = ${qt(x2)}$.`],
        };
      },
    };
  }

  /** c/√x ([GyM] 1.: 1/√x az x₀ = 4 helyen) — csak az adott pontbeli érintőhöz. */
  function recGyokCs(c) {
    const f = M.div(c, M.sqrt(x())), d = DER.d(f), dSzep = M.szep(d);
    const ct = egyh(c);
    const dl = [`\\left(${ct}x^{-1/2}\\right)'`, `${c === 1 ? '-\\frac{1}{2}' : `${c} \\cdot \\left(-\\frac{1}{2}\\right)`} \\cdot x^{-3/2}`];
    if (c !== 1) dl.push(M.texL(M.mul(qn(Q(-c, 2)), M.pow(x(), qn(Q(-3, 2))))));
    dl.push(M.texL(dSzep));
    return {
      f, d, dSzep, csalad: 'c/√x', hatar: 0,
      dSorok: (mod, elo) => [sz(`${elo} A függvényt ehhez célszerű hatványként írni.`), `f(x) = ${M.texL(f)} = ${ct}x^{-1/2}`,
        sz('Most következhet a deriválás.'), ...lanc("f'(x)", dl)],
    };
  }

  /* ---------- Érintő adott meredekséggel: párhuzamos ([GyM] 4., A5) és merőleges ([GyM] 5., C5, D5) ---------- */
  const HAROM = 'Egy érintő felírásához három dolgot kell ismernünk. Az érintési pont két koordinátáját, ezek $x_0$ és $f(x_0)$, ' +
    "illetve az érintő meredekségét, ami $f'(x_0)$. Ezen három szám közül az egyiket ismernünk kell ahhoz, hogy a másik kettőt meg tudjuk határozni. " +
    'Jelen esetben a meredekséget adták meg, csak kicsit burkolt formában.';
  const DER_ELO = {
    par: 'Olyan pontokat kell keresnünk a függvény grafikonján, ahol a függvény differenciálhányadosa éppen a meredekséggel egyenlő. ' +
      "Meg kell tehát oldanunk az $f'(x_0) = m$ egyenletet, s ebből kapjuk meg az érintési pont helyét, azaz az $x_0$ értéket. " +
      'Az egyenlet felírásához állítsuk elő a függvény deriváltját.',
    mer: 'Előállítjuk a függvény deriváltját.',
    pont: 'Ezután állítsuk elő a függvény deriváltját.',
  };
  // SAJÁT: nincs forrás — az ábrán a merőlegesség csak egyforma léptéknél látszik derékszögnek
  const LEPTEK_MEGJ = 'Az ábrán a két tengely beosztása eltér, ezért a merőlegesség nem látszik derékszögnek.';

  /** o: { cs (család), irany: 'par' | 'mer', m (az érintő meredeksége), e: {A, B, C} (Ax + By = C), egy?, vesszo? (a vizsgalap szövege) } */
  function erintoFeladat(o) {
    const { cs, irany } = o, mer = irany === 'mer';
    const m = Q.of(o.m), me = mer ? Q.div(-1, m) : m, e = o.e;
    if (!Q.eq(Q(-e.A, e.B), me)) throw new Error('az egyenes meredeksége nem ' + qt(me));
    const eb = Q(e.C, e.B), eT = egyenesTex(e);
    const fF = M.f(cs.f), dF = M.f(cs.d), dsF = M.f(cs.dSzep);
    const mo = cs.oldo(m);
    if (!mo) throw new Error('nincs érintési pont');
    const tobb = mo.x0s.length > 1;
    const pts = mo.x0s.map((x0, i) => {
      const v = Q.val(x0);
      if (Math.abs(dF(v) - Q.val(m)) > 1e-9 || Math.abs(dsF(v) - Q.val(m)) > 1e-9) throw new Error("f'(x₀) ≠ m");
      const y0 = qOf(fF(v)), nev = tobb ? `P_${i + 1}` : 'P';
      return { x0, y0, nev, cimke: tobb ? 'P' + '₁₂'[i] : 'P', h: hely(x0), pT: pontTex(nev, x0, y0), ...erintoReszek(m, x0, y0) };
    });
    let graf = erintoNezet(fF, pts.map((p) => [Q.val(p.x0), Q.val(p.y0)]), cs.hatar), egyenlo = true;
    if (mer) { const r = egyenloLeptek(graf); graf = r.nz; egyenlo = r.ok; }

    const fSor = (p) => `f(x_0) = ${fJel(0, p.h)} = ${helyT(cs.f, p.h)}${cs.fKozep ? ' = ' + cs.fKozep(p.h) : ''} = ${kk('k5', qt(p.y0))}`;
    const pontAbra = (p, i) => (G) => { G.torol('x' + i); G.pont(Q.val(p.x0), Q.val(p.y0), { k: 'k2', cimke: p.cimke, id: 'p' + i }); };
    const erAbra = (p, i) => (G) => G.egyenes(Q.val(m), Q.val(p.b), { k: 'k2', id: 't' + i });
    const L = [{
      cim: 'Az egyenes meredeksége',
      miert: HAROM + (mer ? ' Abból indulunk ki, hogy a megadott egyenesből meghatározzuk az érintő meredekségét.'
        : ' Ha ugyanis a keresett érintők párhuzamosak egy megadott egyenessel, akkor meredekségük ugyanaz, mint a megadott egyenesnek.'),
      sorok: [
        sz(mer ? `Első lépésként rendezzük a megadott $e\\colon\\ ${eT}$ egyenes egyenletét az $y$ változóra.`
          : 'Elsőként tehát az adott egyenes egyenletéből ki kell olvasnunk a meredekségét. Ehhez rendezzük az egyenletet az $y$ változóra.'),
        `${eT} \\;\\longrightarrow\\; y = ${linTex(me, eb)}`,
        sz(mer ? `Ebből kiolvashatjuk, hogy az $e$ egyenes meredeksége $m_e = ${kk('k3', qt(me))}$.`
          : `Az egyenes meredeksége ekkor az $x$ együtthatója lesz, jelen esetben tehát $m = ${kk('k2', qt(m))}$.`),
      ],
      chip: mer ? `m_e = ${qt(me)}` : `m = ${qt(m)}`,
      abra: (G) => {
        G.egyenes(Q.val(me), Q.val(eb), { k: 'k3', dash: true, id: 'e' });
        if (mer) fCimke(G, (t) => Q.val(me) * t + Q.val(eb), graf, 'e', 'k3', false);
      },
    }];
    if (mer) L.push({
      cim: 'Az érintő meredeksége',
      sorok: [
        sz('A keresett érintő jele legyen $g$. Mivel az $e$ és $g$ egyenesek merőlegesek, a meredekségeik szorzata $-1$. Ebből megkapjuk a $g$ egyenes meredekségét.'),
        `m_g \\cdot m_e = -1 \\;\\longrightarrow\\; m_g = \\frac{-1}{m_e} = \\frac{-1}{${qt(me)}} = ${kk('k2', qt(m))}`,
        sz(`A keresett érintő meredeksége tehát $${qt(m)}$.`),
      ],
      chip: `m_g = ${qt(m)}`,
    });
    L.push({ cim: 'A derivált', sorok: cs.dSorok(irany, DER_ELO[irany]), chip: `f'(x) = ${M.texL(cs.dSzep)}` });
    L.push({
      cim: `Az $f'(x_0) = ${mer ? 'm_g' : 'm'}$ egyenlet`,
      sorok: [sz(mer ? "Megoldjuk az $f'(x_0) = m_g$ egyenletet, hiszen olyan pontot keresünk, ahol a függvény deriváltja megegyezik az érintő meredekségével."
        : 'Ezután írjuk fel az egyenletet.'), ...mo.sorok],
      chip: `x_0 = ${mo.x0s.map(qt).join(';\\ ')}`,
      // SAJÁT: nincs forrás — az ábrán szaggatott függőleges jelöli az érintési pontok helyét
      abra: (G) => pts.forEach((p, i) => G.fugg(Q.val(p.x0), { id: 'x' + i })),
    });
    if (tobb) {
      pts.forEach((p, i) => {
        L.push({
          cim: `${i ? 'A második' : 'Az első'} érintési pont`,
          sorok: [sz(mo.eset[i] + (i ? ' Az érintési pont második koordinátája ekkor:' : ' Az érintő felírásához még az érintési pont második koordinátájára van szükségünk.')),
            fSor(p), sz(i ? `A másik érintési pont tehát $${p.pT}$.` : `Az egyik érintési pont tehát a $${p.pT}$.`)],
          chip: p.pT,
          abra: pontAbra(p, i),
        });
        L.push({
          cim: `Az érintő a $${p.nev}$ pontban`,
          sorok: [sz(i ? 'Ezen pontban az érintő egyenlete:' : 'Ebben a pontban az érintő egyenlete:'), ...lanc('y', p.reszek)],
          eredmeny: p.vegso,
          abra: erAbra(p, i),
        });
      });
      L.push({
        cim: 'Összefoglalás',
        sorok: [sz(`Foglaljuk össze az eredményt. A függvény grafikonjának ${pts.length} pontban ${mer ? 'merőleges az érintője a megadott egyenesre' : 'párhuzamos az érintője a megadott egyenessel'}. ` +
          pts.map((p, i) => `${i ? 'a' : 'A'} $${p.pT}$ pontban, ahol az érintő egyenlete $${p.vegso}$`).join(', és ') + '.')],
        eredmeny: pts.map((p) => p.vegso).join(' \\quad\\text{és}\\quad '),
        megj: mer && !egyenlo ? LEPTEK_MEGJ : undefined,
      });
    } else {
      const p = pts[0];
      L.push({ cim: 'Az érintési pont', sorok: [sz('A kapott $x_0$ értéket behelyettesítjük a függvénybe.'), fSor(p)], chip: p.pT, abra: pontAbra(p, 0) });
      L.push({
        cim: 'Az érintő egyenlete',
        sorok: [sz("Végül az érintőt az $y = f'(x_0)(x - x_0) + f(x_0)$ képletbe történő helyettesítéssel kapjuk."), ...lanc('y', p.reszek),
          sz(`A keresett érintő egyenlete tehát: $${p.vegso}$.`)],
        eredmeny: p.vegso,
        megj: mer && !egyenlo ? LEPTEK_MEGJ : undefined,
        abra: erAbra(p, 0),
      });
    }
    return {
      cim: mer ? 'Merőleges érintő' : 'Párhuzamos érintő',
      szoveg: `Határozza meg az $f(x) = ${M.tex(cs.f)}$ függvény $${eT}$ ${mer ? 'egyenesre merőleges' : 'egyenessel párhuzamos'} ` +
        `${o.egy ? 'érintőjének' : `érintőjének${o.vesszo ? ',' : ''} vagy érintőinek`} egyenletét!`,
      valaszok: [{ tipus: 'egyenesek', nev: '\\text{Érintő(k):}', helyes: pts.map((p) => ({ m: Q.val(m), b: Q.val(p.b) })), tex: pts.map((p) => p.vegso).join(';\\quad '), be: pts.map((p) => egyBe(m, p.b)).join("; "), rossz: [pts.map((p) => egyBe(m, Q.add(p.b, 1))).join("; "), ...(pts.length > 1 ? [egyBe(m, pts[0].b)] : [])] }],
      tipp: mer ? 'Rendezzük az egyenes egyenletét az $y$ változóra, és olvassuk ki a meredekségét. Merőleges egyenesek meredekségeinek szorzata $-1$: $m_g \\cdot m_e = -1$. ' +
        "Utána oldjuk meg az $f'(x_0) = m_g$ egyenletet."
        : "Elsőként az adott egyenes egyenletéből ki kell olvasnunk a meredekségét: rendezzük az egyenletet az $y$ változóra. Utána oldjuk meg az $f'(x_0) = m$ egyenletet.",
      lepesek: L, graf,
      alap: (G) => { G.fn(fF, { k: 'k1' }); fCimke(G, fF, graf); },
      csalad: `${mer ? 'merőleges' : 'párhuzamos'}: ${cs.csalad}`,
      param: { tipus: 'erinto', irany, fE: cs.f, me: Q.val(me), eb: Q.val(eb), pontok: pts.map((p) => [Q.val(p.x0), Q.val(p.y0)]), egyenesek: pts.map((p) => ({ m: Q.val(m), b: Q.val(p.b) })) },
    };
  }

  /* ---------- Érintő adott pontban ([GyM] 1.) ---------- */
  function pontFeladat(o) {
    const { cs } = o, h = hely(o.x0);
    const fF = M.f(cs.f), dF = M.f(cs.d), dsF = M.f(cs.dSzep);
    const y0 = qOf(fF(h.v)), m = qOf(dF(h.v));
    if (Math.abs(dsF(h.v) - Q.val(m)) > 1e-9) throw new Error('a kiírt derivált nem egyezik');
    const { reszek, b, vegso } = erintoReszek(m, h.q, y0);
    const pT = pontTex('P', h.q, y0);
    const graf = erintoNezet(fF, [[h.v, Q.val(y0)]], cs.hatar);
    const L = [{
      cim: 'A függvény értéke: $f(x_0)$',
      miert: "Tudjuk, hogy függvény grafikonjának érintőjét egy megadott $x_0$ helyen az $y = f'(x_0)(x - x_0) + f(x_0)$ egyenlet adja meg. " +
        'Ahhoz, hogy ebbe behelyettesíthessünk, meg kell határoznunk a függvény $x_0$ helyen vett értékét, azaz az $f(x_0)$ értéket, ' +
        "és a függvény $x_0$ helyen vett differenciálhányadosának értékét, azaz az $f'(x_0)$ értéket.",
      sorok: [sz('Elsőként helyettesítsünk a függvénybe.'), `f(x_0) = ${fJel(0, h)} = ${helyT(cs.f, h)}${cs.fKozep ? ' = ' + cs.fKozep(h) : ''} = ${kk('k5', qt(y0))}`],
      chip: pT,
      abra: (G) => G.pont(h.v, Q.val(y0), { k: 'k2', cimke: 'P', id: 'p0' }),
    }, {
      cim: 'A derivált',
      sorok: cs.dSorok('pont', DER_ELO.pont),
      chip: `f'(x) = ${M.texL(cs.dSzep)}`,
    }, {
      cim: "A meredekség: $f'(x_0)$",
      sorok: [sz('A deriváltba helyettesítsük a megadott $x_0$ értéket.'), `f'(x_0) = ${fJel(1, h)} = ${helyT(cs.dSzep, h)} = ${kk('k2', qt(m))}`],
      chip: `f'(x_0) = ${qt(m)}`,
    }, {
      cim: 'Az érintő egyenlete',
      sorok: [sz('Ezek alapján az érintő egyenlete:'), `y = ${reszek[0]}`, sz('Ennek jobb oldalát célszerű rendezni.'), ...lanc('y', reszek),
        sz(`Eredményünk egyben azt is jelenti, hogy az $f(x)$ függvényt az $x_0 = ${h.tex}$ hely környezetében a $g(x) = ${linTex(m, b)}$ lineáris függvény közelíti meg a legpontosabban. ` +
          `Ezt a függvényt nevezzük az $f(x)$ függvény linearizáltjának az $x_0 = ${h.tex}$ helyen.`)],
      eredmeny: vegso,
      abra: (G) => G.egyenes(Q.val(m), Q.val(b), { k: 'k2', id: 't0' }),
    }];
    return {
      cim: 'Érintő adott pontban',
      szoveg: `Írja fel az $f(x) = ${M.tex(cs.f)}$ függvény grafikonjának érintőjét az $x_0 = ${h.tex}$ helyen!`,
      valaszok: [{ tipus: 'egyenesek', nev: '\\text{Az érintő:}', helyes: [{ m: Q.val(m), b: Q.val(b) }], tex: vegso, be: egyBe(m, b), rossz: [egyBe(m, Q.add(b, 1)), egyBe(Q.add(m, 1), b)] }],
      tipp: "Az érintő egyenlete: $y = f'(x_0)(x - x_0) + f(x_0)$. Ehhez kell az $f(x_0)$ és az $f'(x_0)$ érték.",
      lepesek: L, graf,
      alap: (G) => { G.fn(fF, { k: 'k1' }); fCimke(G, fF, graf); },
      csalad: `adott pont: ${cs.csalad}`,
      param: { tipus: 'erinto', irany: 'pont', fE: cs.f, pontok: [[h.v, Q.val(y0)]], egyenesek: [{ m: Q.val(m), b: Q.val(b) }] },
    };
  }

  /* ---------- Érintő: generátor ---------- */
  /** f = x³ + px² + qx + c, f'(x) = m gyökei x₁ > x₂ egészek (3x² + 2px + q − m = 3(x − x₁)(x − x₂)). */
  function kobSpec(r, mod) {
    for (;;) {
      const x1 = r.int(-3, 4), x2 = r.int(-3, 4);
      if (x1 <= x2 || (x1 + x2) % 2 !== 0 || x1 + x2 === 0) continue;
      const m = mod === 'mer' ? r.pick([-3, -2, -1, 1, 2, 3]) : r.nz(-6, 6);
      const p = (-3 * (x1 + x2)) / 2, q = m + 3 * x1 * x2, c = r.int(-9, 9);
      if (q === 0 || Math.abs(q) > 25) continue;
      const f = (t) => t ** 3 + p * t * t + q * t + c;
      if (Math.abs(f(x1)) > 50 || Math.abs(f(x2)) > 50) continue;
      return { cs: polyCs([1, p, q, c]), m };
    }
  }
  /** √(px + q), f'(x₀) = p / (2u), ahol √(px₀ + q) = u. */
  function gyokSpec(r) {
    for (;;) {
      const p = r.pick([-1, -1, 1, 1, -2, 2]), u = r.pick([1, 2, 2, 3]), x0 = r.int(-6, 6);
      const q = u * u - p * x0;
      if (q === 0 || Math.abs(q) > 9 || (p < 0 && q < 0)) continue;
      return { cs: gyokCs(p, q), m: Q(p, 2 * u) };
    }
  }
  /** c/(x − a), f'(x₀) = m két helyen: x₀ = a ± k, c = −m·k². */
  function tortSpec(r) {
    for (;;) {
      const a = r.pick([-3, -2, -1, 1, 2, 3]), k = r.pick([1, 1, 2]);
      const m = k === 2 && r.chance(0.35) ? Q(r.sign(), 2) : Q(r.pick([-3, -2, -1, 1, 2, 3]));
      const c = Q.neg(Q.mul(m, k * k));
      if (!Q.isInt(c) || Math.abs(c.p) > 12) continue;
      return { cs: tortCs(c.p, a), m };
    }
  }
  /** ax² + bx + c ([GyM] 5. 4x − x²), egész x₀. */
  function negyzetSpec(r, mod) {
    for (;;) {
      const a = r.pick([-2, -1, 1, 2]), x0 = r.int(-3, 4);
      const m = mod === 'mer' ? r.pick([-3, -2, -1, 1, 2, 3]) : r.nz(-6, 6);
      const b = m - 2 * a * x0;
      if (Math.abs(b) > 10) continue;
      return { cs: polyCs([a, b, r.int(-6, 6)]), m };
    }
  }
  function pontSpec(r) {
    const fam = sulyos(r, [{ w: 3, n: 'poly' }, { w: 2.5, n: 'gyok' }, { w: 1.5, n: 'rec' }, { w: 2, n: 'tort' }]).n;
    for (;;) {
      if (fam === 'poly') {
        const co = r.chance(0.5) ? [r.pick([-1, 1]), r.int(-3, 3), r.int(-5, 5), r.int(-6, 6)] : [r.pick([-2, -1, 1, 2]), r.int(-5, 5), r.int(-6, 6)];
        const cs = polyCs(co), x0 = r.int(-2, 3);
        const m = M.f(cs.d)(x0), y0 = M.f(cs.f)(x0);
        if (m === 0 || Math.abs(m) > 20 || Math.abs(y0) > 30) continue;
        return { cs, x0 };
      }
      if (fam === 'gyok') {
        const p = r.pick([-2, -1, 1, 1, 2]), u = r.pick([1, 2, 3]), x0 = r.int(-5, 6), q = u * u - p * x0;
        if (q === 0 || Math.abs(q) > 9 || (p < 0 && q < 0)) continue;
        return { cs: gyokCs(p, q), x0 };
      }
      if (fam === 'rec') return { cs: recGyokCs(r.pick([1, 1, 2, 4])), x0: r.pick([1, 4, 4, 9]) };
      const a = r.nz(-3, 3), k = r.pick([1, 2]);
      return { cs: tortCs(r.nz(-6, 6), a), x0: a + r.sign() * k };
    }
  }
  function genErinto(r) {
    const mod = r.pick(['par', 'par', 'mer', 'mer', 'pont']);
    if (mod === 'pont') return pontFeladat(pontSpec(r));
    const fam = sulyos(r, [{ w: 4, f: kobSpec }, { w: 2.5, f: gyokSpec }, { w: 2, f: tortSpec }, { w: 1.5, f: negyzetSpec }]);
    const s = fam.f(r, mod);
    const mo = s.cs.oldo(s.m), fF = M.f(s.cs.f);
    const me = mod === 'mer' ? Q.div(-1, s.m) : Q.of(s.m);
    // a megadott egyenes ne essen egybe egyik érintővel sem
    const tilt = mod === 'par' ? mo.x0s.map((x0) => Q.sub(qOf(fF(Q.val(x0))), Q.mul(s.m, x0))) : [];
    return erintoFeladat({ cs: s.cs, irany: mod, m: s.m, e: egyenesSpec(r, me, tilt) });
  }


  /* ---------- Típusok ---------- */
  MAT.tipus({
    id: 'erinto', vf: 5, resz: null, nev: 'Érintő', rovid: 'Párhuzamos, merőleges, adott pontban', het: 10, pont: 12,
    leiras: 'Az érintő meredeksége a megadott egyenesből; az f\'(x₀) = m egyenletből az érintési pontok, végül y = f\'(x₀)(x − x₀) + f(x₀).', gen: genErinto,
  });

  /* ---------- A mintavizsgák 5. feladata ---------- */
  MAT.minta = MAT.minta || {};
  MAT.minta.A5 = () => erintoFeladat({ cs: polyCs([1, -3, -11, 8]), irany: 'par', m: -2, e: { A: 2, B: 1, C: 1 }, vesszo: true });
  MAT.minta.C5 = () => erintoFeladat({ cs: gyokCs(-1, 1), irany: 'mer', m: Q(-1, 4), e: { A: 8, B: -2, C: 3 }, egy: true });
  MAT.minta.D5 = () => erintoFeladat({ cs: polyCs([1, -3, -7, 5]), irany: 'mer', m: 2, e: { A: 1, B: 2, C: 1 } });
})();
