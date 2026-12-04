/* 1. feladat — Függvények. A négy mintavizsga 1. feladata (A–D) alapján három típus:
   ertelm (a): értelmezési tartomány. arcsin/arccos((ax + b)/c) ± √(lineáris), ln(lineáris) ± arccos/arcsin(…),
     √(x² − c²)/(x + d), √(c² − x²)/(x + d). Kikötésenként egy lépés számegyenessel, a végén a metszet.
   inverz (b): e^{ax+b} + c, log_a(bx + c) + d, ∛(ax + b) + c inverze; ha a feladat kéri, az inverz értelmezési
     tartománya és értékkészlete is. Az ábrán f és f⁻¹, egymás tükörképei az y = x egyenesre.
   transzf (b): k√(x − p) + q, k(x − p)² + q, k/(x − p) + q ábrázolása lineáris transzformációkkal (minden lépés
     animálva az ábrán), az értékkészlet leolvasása, a zérushely kiszámolása.
   Források (a tanár mondatai szó szerint, csak a függvény és a számok változnak):
     [L8]   8. heti lecke, 39. feladat (nevező; „A függvény értelmezési tartománya tehát”), 40–41. feladat
            („Határozzuk meg a legbővebb halmazt…”, „A logaritmus miatt kell kikötést tennünk…”, „Nem kell kikötést tennünk”);
     [L9]   9. heti lecke, 4. o. (nevező), 5–6. o. („Vegyük mindkét oldal logaritmusát… függvény és az inverze”), 17. o. (értékkészlet);
     [GYFM] függvényvizsgálat-gyakorlat megoldása, 3. o. (kitevőre emelés), 5–6. o. (parabola), 13. o. („Ha x eleget tesz…”);
     [L2]   7. heti 2. lecke, 17. feladat („lineáris transzformáltjával van dolgunk”), [L2b] 7. heti lecke (2. rész), 4–5. o.;
     [L11]  11. heti 1. lecke, 26–27. o. (eltolás az y-tengely mentén; „Az ábráról sejthető…”).
   Az 1–6. heti anyag (inverz függvény, transzformációk) nincs meg: ahol nincs forrás, ott // SAJÁT: nincs forrás. */
(function () {
  'use strict';
  const { M, MAT } = window;
  const Q = M.Q;
  const INF = Infinity;

  /* ---------- Számok, képletek ---------- */
  const qv = (a) => Q.val(Q.of(a));
  const qt = (a) => Q.tex(Q.of(a));
  /** Sima szöveg (a számegyenes felirata, ott nincs TeX): 4/3, −2 */
  const qs = (a) => { a = Q.of(a); return (a.p < 0 ? '−' : '') + Math.abs(a.p) + (a.q === 1 ? '' : '/' + a.q); };
  /** a·v + b (2x - 3), illetve b + a·v (4 - 3x) */
  const linT = (a, b, v = 'x') => M.tex(M.simp(M.lin(Q.of(a), Q.of(b), v)));
  const lin2T = (b, a, v = 'x') => M.tex(M.simp(M.lin2(Q.of(b), Q.of(a), v)));
  /** Összeadandó egy képlet végére: „ + 5”, „ - 5” */
  const tagT = (c) => (qv(c) < 0 ? ` - ${qt(Q.neg(Q.of(c)))}` : ` + ${qt(c)}`);
  const sima = (t) => t.replace(/\s+/g, '');
  /** Névelő szám előtt: az 1, az 5, az 1/2, a 2, a −3 */
  const nev = (a) => {
    a = Q.of(a);
    if (a.p < 0) return 'a';
    const s = String(a.p);
    return s[0] === '5' || (s[0] === '1' && [1, 4, 7].includes(s.length)) ? 'az' : 'a';
  };
  /** Névelő képlet előtt, az első jele szerint: a √x, az x², az 1/x, a −2√(x + 1) */
  const nevT = (t) => {
    if (/^-/.test(t)) return 'a';
    if (/^\\frac\{/.test(t)) return nevT(t.slice(6));
    const m = t.match(/^\d+/);
    if (m) return nev(+m[0]);
    return /^\(?[xe]/.test(t) || /^\\(ln|arc)/.test(t) ? 'az' : 'a';
  };
  const Nagy = (s) => s[0].toUpperCase() + s.slice(1);

  /* ---------- Halmazok pontos végpontokkal ({iv, ki} mint a VAL.halmaz, plusz a racionális végpontok) ---------- */
  const iv = (a, b, ac = false, bc = false) => ({
    a: a === -INF ? -INF : qv(a), b: b === INF ? INF : qv(b), ac: a !== -INF && ac, bc: b !== INF && bc, aQ: a, bQ: b,
  });
  const halmaz = (ivek, ki = []) => ({ iv: ivek, ki: ki.map(qv), kiQ: ki });
  const teljes = (I) => I.a === -INF && I.b === INF;

  function ivMetsz(I, J) {
    const A = I.a > J.a || (I.a === J.a && !I.ac) ? I : J; // a szigorúbb bal vég
    const B = I.b < J.b || (I.b === J.b && !I.bc) ? I : J;
    const K = { a: A.a, aQ: A.aQ, ac: A.ac, b: B.b, bQ: B.bQ, bc: B.bc };
    return K.a < K.b || (K.a === K.b && K.ac && K.bc) ? K : null;
  }
  /** Két halmaz metszete. A kizárt pontok szétvágják az intervallumot: (−∞, −2) ∪ (−2, −1]; ℝ \ {…} marad, ha az egész számegyenesből hiányoznak. */
  function metszet(A, B) {
    let ivek = [];
    for (const I of A.iv) for (const J of B.iv) { const K = ivMetsz(I, J); if (K) ivek.push(K); }
    const ki = [...A.kiQ, ...B.kiQ].filter((p, i, t) => t.findIndex((s) => qv(s) === qv(p)) === i);
    if (ivek.length === 1 && teljes(ivek[0])) return halmaz(ivek, ki);
    for (const p of ki) {
      const v = qv(p);
      ivek = ivek.flatMap((I) => {
        if (v < I.a || v > I.b) return [I];
        if (v === I.a) return [{ ...I, ac: false }];
        if (v === I.b) return [{ ...I, bc: false }];
        return [{ ...I, b: v, bQ: p, bc: false }, { ...I, a: v, aQ: p, ac: false }];
      }).filter((I) => I.a < I.b || (I.ac && I.bc));
    }
    return halmaz(ivek.sort((I, J) => I.a - J.a));
  }
  /** A tanár jelölése: [−2, 4/3], (−∞, −2) ∪ (−2, −1], ℝ \ {1} */
  const vegT = (v, vQ) => (v === INF ? '\\infty' : v === -INF ? '-\\infty' : qt(vQ));
  function halmazTex(H) {
    if (!H.iv.length) return '\\emptyset';
    if (H.iv.length === 1 && teljes(H.iv[0])) return H.kiQ.length ? `\\mathbb{R} \\setminus \\{${H.kiQ.map(qt).join(',\\, ')}\\}` : '\\mathbb{R}';
    return H.iv.map((I) => `${I.ac ? '\\left[' : '\\left('}${vegT(I.a, I.aQ)},\\, ${vegT(I.b, I.bQ)}${I.bc ? '\\right]' : '\\right)'}`).join(' \\cup ');
  }
  /** Ugyanez sima szövegben (a számegyenes felirata) */
  function halmazSz(H) {
    const v = (x, xQ) => (x === INF ? '∞' : x === -INF ? '−∞' : qs(xQ));
    if (!H.iv.length) return '∅';
    if (H.iv.length === 1 && teljes(H.iv[0])) return 'ℝ' + (H.kiQ.length ? ` \\ {${H.kiQ.map(qs).join(', ')}}` : '');
    return H.iv.map((I) => `${I.ac ? '[' : '('}${v(I.a, I.aQ)}, ${v(I.b, I.bQ)}${I.bc ? ']' : ')'}`).join(' ∪ ');
  }

  /* ---------- Számegyenes és ábra-jelölések ---------- */
  const szSor = (cimke, H, k, metsz = false) => ({ cimke, halmaz: H.iv.map(({ a, b, ac, bc }) => ({ a, b, ac, bc })), ki: H.ki.slice(), k, metszet: metsz });
  function szegySpec(sorok) {
    const pts = [];
    for (const s of sorok) { for (const I of s.halmaz) for (const v of [I.a, I.b]) if (isFinite(v)) pts.push(v); pts.push(...s.ki); }
    const u = [...new Set(pts)].sort((a, b) => a - b);
    const lo = u[0], hi = u[u.length - 1], w = Math.max(hi - lo, 2);
    return { min: lo - 0.2 * w - 0.6, max: hi + 0.2 * w + 0.6, sorok, jelolt: u };
  }
  /** Halmaz az x-tengelyen (értelmezési tartomány): vastag szakasz, telt / üres végpont, kizárt pont piros karikával. */
  function tartJelol(G, H, k = 'ok', d = 0) {
    const [x0, x1] = G.nezet.x;
    H.iv.forEach((I, i) => {
      const t = d + i * 220;
      G.vonal(isFinite(I.a) ? I.a : x0 - 1, 0, isFinite(I.b) ? I.b : x1 + 1, 0, { k, w: 6, ms: 700, delay: t });
      if (isFinite(I.a)) G.pont(I.a, 0, { k, ures: !I.ac, delay: t + 500 });
      if (isFinite(I.b)) G.pont(I.b, 0, { k, ures: !I.bc, delay: t + 500 });
    });
    H.ki.forEach((p) => G.pont(p, 0, { k: 'bad', ures: true, delay: d + 600 }));
  }
  /** Halmaz az y-tengelyen (értékkészlet). */
  function ertJelol(G, H, k = 'ok') {
    const [y0, y1] = G.nezet.y;
    H.iv.forEach((I) => {
      G.vonal(0, isFinite(I.a) ? I.a : y0 - 1, 0, isFinite(I.b) ? I.b : y1 + 1, { k, w: 6, ms: 700 });
      if (isFinite(I.a)) G.pont(0, I.a, { k, ures: !I.ac, delay: 500 });
      if (isFinite(I.b)) G.pont(0, I.b, { k, ures: !I.bc, delay: 500 });
    });
    H.ki.forEach((p) => G.pont(0, p, { k: 'bad', ures: true, delay: 600 }));
  }

  /* =====================================================================
     (a) Értelmezési tartomány
     ===================================================================== */
  const ARC = { arcsin: '\\arcsin', arccos: '\\arccos' };

  /** arcsin / arccos((ax + b)/c): −1 ≤ (ax + b)/c ≤ 1, ahol a, c > 0 */
  function arcKikotes({ fn, a, b, c }, k) {
    const L = Q(-c - b, a), R = Q(c - b, a);
    const sorok = [
      // SAJÁT: nincs forrás. A [L8] 41. feladat mondatának mintájára; a [−1, 1] a [L2b] 4–5. o. táblázatából.
      { sz: `Mivel az $${ARC[fn]}$ függvény csak a $[-1,\\, 1]$ intervallumon értelmezett, így kikötjük, hogy` },
      `-1 \\le \\frac{${linT(a, b)}}{${c}} \\le 1`,
      `\\iff ${-c} \\le ${linT(a, b)} \\le ${c}`,
    ];
    if (a !== 1) sorok.push(`\\iff ${-c - b} \\le ${linT(a, 0)} \\le ${c - b}`);
    sorok.push(`\\iff ${qt(L)} \\le x \\le ${qt(R)}`);
    return {
      nev: `az $${ARC[fn]}$`, cim: `Az $${ARC[fn]}$ miatt`, sorok, k,
      H: halmaz([iv(L, R, true, true)]),
      egyenl: `${qt(L)} \\le x \\le ${qt(R)}`,
      chip: `\\left[${qt(L)},\\, ${qt(R)}\\right]`,
      cimke: `${fn}: ${qs(L)} ≤ x ≤ ${qs(R)}`,
    };
  }

  /** √(ex + d) vagy √(d − ex) (≥ 0), ln(ex + d) vagy ln(d − ex) (> 0); e > 0. irany: 'fel' = ex + d, 'le' = d − ex */
  function felKikotes({ fajta, irany, e, d }, k) {
    const ln = fajta === 'ln';
    const [rel, relS] = ln ? ['>', '>'] : ['\\ge', '≥'];
    const [relL, relLS] = ln ? ['<', '<'] : ['\\le', '≤'];
    const sorok = [
      ln
        ? { sz: 'Mivel csak pozitív számoknak létezik logaritmusa, így kikötjük, hogy' } // [L8] 41. feladat
        : { sz: 'Mivel csak nemnegatív számoknak létezik négyzetgyöke, így kikötjük, hogy' }, // SAJÁT: nincs forrás ([L8] 41. mintájára)
      `${irany === 'fel' ? linT(e, d) : lin2T(d, -e)} ${rel} 0`,
    ];
    let s, H, egyenl, cimke;
    if (irany === 'fel') {
      s = Q(-d, e);
      if (e !== 1) sorok.push(`\\iff ${linT(e, 0)} ${rel} ${-d}`);
      egyenl = `x ${rel} ${qt(s)}`;
      cimke = `x ${relS} ${qs(s)}`;
      H = halmaz([iv(s, INF, !ln)]);
    } else {
      s = Q(d, e);
      if (e !== 1) sorok.push(`\\iff ${d} ${rel} ${linT(e, 0)}`);
      egyenl = `x ${relL} ${qt(s)}`;
      cimke = `x ${relLS} ${qs(s)}`;
      H = halmaz([iv(-INF, s, false, !ln)]);
    }
    sorok.push(`\\iff ${egyenl}`);
    return {
      nev: ln ? 'a logaritmus' : 'a gyök', cim: ln ? 'A logaritmus miatt' : 'A gyök miatt', sorok, k, H, egyenl,
      chip: egyenl, cimke: `${ln ? 'ln' : 'gyök'}: ${cimke}`,
    };
  }

  /** A nevező: x + d ≠ 0 */
  function nevezoKikotes(d, k) {
    const p = Q(-d);
    const sorok = [{ sz: 'Mivel a nevezőben nem állhat 0, így' }, `${linT(1, d)} \\ne 0`]; // [L9] 4. o.
    if (d !== 0) sorok.push(`\\iff x \\ne ${qt(p)}`);
    return {
      nev: 'a nevező', cim: 'A nevező miatt', sorok, k,
      H: halmaz([iv(-INF, INF)], [p]),
      egyenl: `x \\ne ${qt(p)}`, chip: `x \\ne ${qt(p)}`, cimke: `nevező: x ≠ ${qs(p)}`,
      abra: (G) => G.fugg(qv(p), { k }), // itt a nevező 0
    };
  }

  /** √(x² − c²) (konvex parabola) vagy √(c² − x²) (konkáv): a [GYFM] 5–6. o. parabolás menete. Saját ábranézet. */
  function parabolaKikotes(c, konkav, k) {
    const c2 = c * c;
    const arg = konkav ? `${c2} - x^2` : `x^2 - ${c2}`;
    const H = konkav ? halmaz([iv(Q(-c), Q(c), true, true)]) : halmaz([iv(-INF, Q(-c), false, true), iv(Q(c), INF, true)]);
    const ahol = konkav ? `$${-c} \\le x \\le ${c}$` : `$x \\le ${-c}$ vagy $${c} \\le x$`;
    const pf = (t) => (konkav ? c2 - t * t : t * t - c2);
    const xr = c + Math.max(1, 0.6 * c), y0 = Math.min(pf(0), pf(xr), 0), y1 = Math.max(pf(0), pf(xr), 0), pad = (y1 - y0) * 0.12;
    return {
      nev: 'a gyök', cim: 'A gyök miatt', k, H,
      sorok: [
        { sz: 'Mivel csak nemnegatív számoknak létezik négyzetgyöke, így kikötjük, hogy' }, // SAJÁT: nincs forrás ([L8] 41. mintájára)
        `${arg} \\ge 0`,
        // [GYFM] 5. o.: „Mivel a nevező olyan másodfokú kifejezés, amiben x² együtthatója pozitív, ezért a nevező grafikonja konvex parabola.”
        { sz: `Mivel a gyök alatt olyan másodfokú kifejezés áll, amiben $x^2$ együtthatója ${konkav ? 'negatív' : 'pozitív'}, ezért a grafikonja ${konkav ? 'konkáv' : 'konvex'} parabola.` },
        `${arg} = 0 \\iff x^2 = ${c2} \\iff x = \\pm ${c}`,
        { sz: `Ismerjük a parabola zérushelyeit, ezek a $${-c}$ és ${nev(c)} $${c}$, így könnyen ábrázolhatjuk a parabolát.` }, // [GYFM] 5–6. o.
        { sz: `Amint az ábráról leolvasható, ha ${ahol}, akkor $${arg} \\ge 0$.` }, // [GYFM] 6. o.
      ],
      egyenl: konkav ? `${-c} \\le x \\le ${c}` : `\\left(x \\le ${-c} \\text{ vagy } ${c} \\le x\\right)`,
      chip: konkav ? `${-c} \\le x \\le ${c}` : `x \\le ${-c} \\text{ vagy } ${c} \\le x`,
      cimke: konkav ? `gyök: −${c} ≤ x ≤ ${c}` : `gyök: x ≤ −${c} vagy x ≥ ${c}`,
      graf: { x: [-xr, xr], y: [y0 - pad, y1 + pad] },
      alap: () => {}, // a parabola-nézet üresen indul
      abra: (G) => {
        G.fn(pf, { k, ms: 1000 });
        G.pont(-c, 0, { k, delay: 800 });
        G.pont(c, 0, { k, delay: 950 });
        tartJelol(G, H, 'ok', 1300);
      },
    };
  }

  /** Ábranézet az f grafikonjához: az értelmezési tartomány körül (a nevező zérushelye is látsszon) */
  function ertelmNezet(fF, D, extra) {
    const v = [...extra];
    D.iv.forEach((I) => { if (isFinite(I.a)) v.push(I.a); if (isFinite(I.b)) v.push(I.b); });
    v.push(...D.ki);
    const lo = Math.min(...v), hi = Math.max(...v), w = Math.max(hi - lo, 1.5);
    const bal = D.iv[0].a === -INF ? Math.max(3, 0.5 * w) : Math.max(1, 0.3 * w);
    const jobb = D.iv[D.iv.length - 1].b === INF ? Math.max(3, 0.5 * w) : Math.max(1, 0.3 * w);
    return MAT.nezet([fF], lo - bal, hi + jobb, { p: 0.02 });
  }

  /**
   * Az értelmezési tartomány feladata és levezetése.
   * o: { fTex (a feladat írásmódja), fSzin (f(x) a kikötések színeivel), fFa (kifejezésfa), felt: [két kikötés], fStr (beírható alak), csalad }
   */
  function ertelmFeladat({ fTex, fSzin, fFa, felt, fStr, csalad }) {
    const D = felt.map((f) => f.H).reduce(metszet);
    const Dt = halmazTex(D);
    const spec = szegySpec([...felt.map((f) => szSor(f.cimke, f.H, f.k)), szSor(`metszet: ${halmazSz(D)}`, D, 'ok', true)]);
    const fF = M.f(fFa);
    const graf = ertelmNezet(fF, D, felt.flatMap((f) => f.H.ki));
    const alap = (G) => G.fn(fF, { k: 'k1', anim: false });
    const lepesek = [{
      cim: 'Kikötések',
      miert: 'Határozzuk meg a legbővebb halmazt, amin értelmezhető a függvény.', // [L8] 40–41. feladat
      // [L8] 41. feladat: „A logaritmus miatt kell kikötést tennünk.”
      sorok: [`f(x) = ${fSzin}`, { sz: `${Nagy(felt.map((f) => f.nev).join(' és '))} miatt kell kikötést tennünk.` }],
    }];
    let masNezet = false; // a parabola lépése után vissza kell váltani az f ábrájára
    felt.forEach((f, i) => {
      const l = { cim: f.cim, sorok: f.sorok, chip: f.chip, szegy: { spec, sor: i } };
      if (f.graf) { l.graf = f.graf; l.alap = f.alap; masNezet = true; } else if (masNezet) { l.graf = graf; l.alap = alap; masNezet = false; }
      if (f.abra) l.abra = f.abra;
      lepesek.push(l);
    });
    const vege = { cim: 'Az értelmezési tartomány', eredmeny: `D_f = ${Dt}`, szegy: { spec, sor: felt.length }, abra: (G) => tartJelol(G, D) };
    if (masNezet) { vege.graf = graf; vege.alap = alap; }
    if (halmazTex(felt[0].H) === Dt) vege.sorok = [{ sz: 'Ha $x$ eleget tesz az első kikötésnek, akkor a második kikötés is teljesül, ezért' }]; // [GYFM] 13. o. (fordított sorrend)
    else if (halmazTex(felt[1].H) === Dt) vege.sorok = [{ sz: 'Ha $x$ eleget tesz a második kikötésnek, akkor az első kikötés is teljesül, ezért' }]; // [GYFM] 13. o.
    else {
      vege.sorok = [
        { sz: 'A két kikötésnek egyszerre kell teljesülnie.' }, // SAJÁT: nincs forrás
        `${felt[0].egyenl} \\quad \\text{és} \\quad ${felt[1].egyenl}`,
        { sz: 'A függvény értelmezési tartománya tehát:' }, // [L8] 39. feladat
      ];
    }
    lepesek.push(vege);
    return {
      szoveg: `Határozza meg a valós számok legbővebb részhalmazát, amelyen az $f(x) = \\displaystyle ${fTex}$ függvény értelmezhető!`,
      valaszok: [{ tipus: 'halmaz', nev: 'D_f =', helyes: D, tex: Dt }],
      // SAJÁT: nincs forrás
      tipp: 'Minden részre külön kikötés kell: az $\\arcsin$ és az $\\arccos$ argumentuma $-1$ és $1$ közé esik, a gyök alatt nemnegatív, a logaritmusban pozitív szám áll, a nevező nem $0$. A végén vedd a kikötések metszetét.',
      lepesek, graf, alap, csalad,
      param: { f: fStr },
    };
  }

  /** arcsin/arccos((ax + b)/c) ± √(…) vagy ln(…): az A, B, D minta. elol: 'arc' | 'fel' (melyik tag áll elöl), jel: +1 | −1 */
  function ertelmArcFel({ arc, fel, elol, jel }) {
    const arcArg = linT(arc.a, arc.b);
    const felArg = fel.irany === 'fel' ? linT(fel.e, fel.d) : lin2T(fel.d, -fel.e);
    const felLin = fel.irany === 'fel' ? M.lin(fel.e, fel.d) : M.lin2(fel.d, -fel.e);
    const A = {
      tex: `${ARC[arc.fn]}\\frac{${arcArg}}{${arc.c}}`, fa: M.fn(arc.fn, M.div(M.lin(arc.a, arc.b), arc.c)),
      str: `${arc.fn}((${sima(arcArg)})/${arc.c})`, kik: (k) => arcKikotes(arc, k),
    };
    const F = fel.fajta === 'ln'
      ? { tex: `\\ln(${felArg})`, fa: M.ln(felLin), str: `ln(${sima(felArg)})`, kik: (k) => felKikotes(fel, k) }
      : { tex: `\\sqrt{${felArg}}`, fa: M.sqrt(felLin), str: `sqrt(${sima(felArg)})`, kik: (k) => felKikotes(fel, k) };
    const [t1, t2] = elol === 'arc' ? [A, F] : [F, A];
    const op = jel < 0 ? ' - ' : ' + ';
    return ertelmFeladat({
      fTex: t1.tex + op + t2.tex,
      fSzin: M.kk('k3', t1.tex) + op + M.kk('k4', t2.tex),
      fFa: jel < 0 ? M.sub(t1.fa, t2.fa) : M.add(t1.fa, t2.fa),
      felt: [t1.kik('k3'), t2.kik('k4')],
      fStr: t1.str + op.trim() + t2.str,
      csalad: `${arc.fn}((ax + b)/c) ± ${fel.fajta === 'ln' ? 'ln' : '√'}(lineáris)`,
    });
  }

  /** √(x² − c²)/(x + d) vagy √(c² − x²)/(x + d): a C minta */
  function ertelmTort({ c, d, konkav }) {
    const c2 = c * c;
    const szam = konkav ? `\\sqrt{${c2}-x^2}` : `\\sqrt{x^2-${c2}}`;
    const nevezo = linT(1, d);
    const x2 = M.pow(M.x(), 2);
    return ertelmFeladat({
      fTex: `\\frac{${szam}}{${nevezo}}`,
      fSzin: `\\frac{${M.kk('k3', szam)}}{${M.kk('k4', nevezo)}}`,
      fFa: M.div(M.sqrt(konkav ? M.sub(c2, x2) : M.sub(x2, c2)), M.lin(1, d)),
      felt: [parabolaKikotes(c, konkav, 'k3'), nevezoKikotes(d, 'k4')],
      fStr: `sqrt(${konkav ? `${c2}-x^2` : `x^2-${c2}`})/(${sima(nevezo)})`,
      csalad: konkav ? '√(c² − x²)/(x + d)' : '√(x² − c²)/(x + d)',
    });
  }

  /* ----- véletlen paraméterek ----- */
  function arcParam(r) {
    for (;;) {
      const a = r.int(1, 4), c = r.int(2, 9), b = r.nz(-9, 9);
      if (M.gcd(M.gcd(a, b), c) !== 1 || 2 * c < 1.5 * a) continue;
      return { fn: r.pick(['arcsin', 'arccos']), a, b, c };
    }
  }
  /** A számegyenes számai (13 px, a graf.js kerekítésével, 608 px széles sávon) ne fedjék egymást. */
  const szamSzel = (v) => 7.3 * String(Math.round(v * 1000) / 1000).length;
  function nemFed(pts) {
    const u = [...new Set(pts)].sort((a, b) => a - b);
    const w = Math.max(u[u.length - 1] - u[0], 2), px = 608 / (u[u.length - 1] - u[0] + 0.4 * w + 1.2);
    return u.every((v, i) => !i || (v - u[i - 1]) * px >= (szamSzel(v) + szamSzel(u[i - 1])) / 2 + 6);
  }
  /** A félegyenes végpontja az arcsin-intervallum belsejébe essen (mint mind a négy mintán). */
  function felParam(r, fajta, arc) {
    const L = (-arc.c - arc.b) / arc.a, R = (arc.c - arc.b) / arc.a;
    for (let t = 0; t < 200; t++) {
      const irany = fajta === 'ln' ? (r.chance(0.75) ? 'fel' : 'le') : r.pick(['fel', 'le']);
      const e = r.int(1, 6), d = irany === 'le' ? r.int(1, 9) : r.nz(-9, 9); // d − ex alakban d > 0, mint a mintán (4 − 3x)
      if (M.gcd(e, d) !== 1) continue;
      const s = irany === 'fel' ? -d / e : d / e;
      if (s - L >= 0.3 && R - s >= 0.3 && nemFed([L, s, R])) return { fajta, irany, e, d };
    }
    return null;
  }
  function tortParam(r) {
    const konkav = r.chance(0.35), c = r.int(1, 3), eset = r.pick([1, 1, 1, 2, 3]);
    let d;
    if (eset === 1) d = konkav ? r.int(-(c - 1), c - 1) : r.sign() * (c + r.int(1, 3)); // a kizárt pont szétvágja a halmazt
    else if (eset === 2) d = konkav ? r.sign() * (c + r.int(1, 3)) : r.int(-(c - 1), c - 1); // a nevező kikötése magától teljesül
    else d = r.sign() * c; // a kizárt pont épp a parabola zérushelye
    return { c, d, konkav };
  }
  function genErtelm(r) {
    const cs = r.pick(['arc-gyok', 'arc-gyok', 'arc-gyok', 'ln-arc', 'ln-arc', 'tort', 'tort']);
    if (cs === 'tort') return ertelmTort(tortParam(r));
    for (;;) {
      const arc = arcParam(r);
      const fel = felParam(r, cs === 'ln-arc' ? 'ln' : 'gyok', arc);
      if (!fel) continue;
      const elol = cs === 'ln-arc' ? (r.chance(0.7) ? 'fel' : 'arc') : r.pick(['arc', 'fel']);
      return ertelmArcFel({ arc, fel, elol, jel: r.pick([1, -1]) });
    }
  }

  /* =====================================================================
     (b) Inverz függvény
     ===================================================================== */
  /** „ax + b = R” → x: a sorok (2x = R + 7, x = (R + 7)/2) és a végső alak */
  function xKifejez(a, b, R) {
    const sz = b !== 0 ? `${R}${tagT(-b)}` : R;
    const sorok = [];
    if (b !== 0) sorok.push(`${linT(a, 0)} = ${sz}`);
    if (a !== 1) sorok.push(`x = \\frac{${sz}}{${a}}`);
    return { sorok, x: a !== 1 ? `\\frac{${sz}}{${a}}` : sz };
  }
  const LEGYEN = { sz: 'Legyen $y = f(x)$. Ebből fejezzük ki az $x$ változót.' }; // SAJÁT: nincs forrás
  const RENDEZ = { sz: 'Rendezzük át az egyenletet.' }; // [L9] 5. o.: „A második egyenletet rendezzük át.”
  const ERTKESZ = { sz: 'Az inverz függvény értékkészlete az eredeti függvény értelmezési tartománya.' }; // SAJÁT: nincs forrás
  const LOGKIK = { sz: 'A logaritmus miatt kell kikötést tennünk. Mivel csak pozitív számoknak létezik logaritmusa, így kikötjük, hogy' }; // [L8] 41. feladat

  /**
   * o.fajta: 'exp' {a, b, c}: e^{ax+b} + c · 'log' {A, B, C, D}: log_A(Bx + C) + D (A = 'e': ln) · 'kob' {a, b, c}: ∛(ax + b) + c
   * ker: a feladat kéri-e az inverz értelmezési tartományát és értékkészletét (D minta).
   */
  function inverzFeladat(o, ker) {
    let fTex, fFa, finvFa, lep, P, aszF, aszI, Dinv, Rinv, Dlep, Rlep, inv, fStr, finvStr, tart;
    if (o.fajta === 'exp') {
      const { a, b, c } = o;
      const be = linT(a, b), yc = linT(1, -c, 'y');
      const Rv = (v) => `\\ln(${linT(1, -c, v)})`;
      fTex = `e^{${be}}${tagT(c)}`;
      fFa = M.add(M.pow(M.EU, M.lin(a, b)), c);
      finvFa = M.div(M.add(M.ln(M.lin(1, -c)), -b), a);
      const xk = xKifejez(a, b, Rv('y'));
      inv = xKifejez(a, b, Rv('x')).x;
      lep = [
        { cim: 'Az egyenlet', sorok: [LEGYEN, `y = ${fTex}`, RENDEZ, `${yc} = e^{${be}}`] },
        {
          cim: 'Mindkét oldal logaritmusa',
          sorok: [
            { sz: 'Vegyük mindkét oldal logaritmusát.' }, // [L9] 5–6. o.
            `\\ln(${yc}) = \\ln\\left(e^{${be}}\\right)`,
            // [L9] 6. o. („Mivel a bal oldalon egy függvény és az inverze áll…”): itt a jobb oldalon áll
            { sz: `Mivel a jobb oldalon egy függvény és az inverze áll egy összetételben, így ott valójában egyszerűen $${be}$ szerepel.` },
            `\\ln(${yc}) = ${be}`,
          ],
        },
        { cim: 'Az $x$ kifejezése', sorok: xk.sorok },
      ];
      P = [-b / a, c + 1]; aszF = { y: c }; aszI = { x: c };
      Dinv = halmaz([iv(Q(c), INF)]); Rinv = halmaz([iv(-INF, INF)]);
      Dlep = [LOGKIK, `${linT(1, -c)} > 0 \\iff x > ${c}`];
      Rlep = [ERTKESZ, { sz: 'Az $f$ függvénynél nem kell kikötést tennünk, így' }]; // [L8] 40. feladat: „Nem kell kikötést tennünk, így”
      fStr = sima(`e^(${be})${tagT(c)}`);
      tart = [c + 0.25, c + 9];
    } else if (o.fajta === 'log') {
      const { A, B, C, D } = o;
      const bel = linT(B, C), yd = linT(1, -D, 'y');
      const aT = A === 'e' ? 'e' : String(A);
      const logT = A === 'e' ? `\\ln(${bel})` : `\\log_{${A}}(${bel})`;
      const Rv = (v) => `${aT}^{${linT(1, -D, v)}}`;
      fTex = `${logT}${tagT(D)}`;
      fFa = M.add(A === 'e' ? M.ln(M.lin(B, C)) : M.log(A, M.lin(B, C)), D);
      finvFa = M.div(M.add(M.pow(A === 'e' ? M.EU : A, M.lin(1, -D)), -C), B);
      const xk = xKifejez(B, C, Rv('y'));
      inv = xKifejez(B, C, Rv('x')).x;
      lep = [
        { cim: 'Az egyenlet', sorok: [LEGYEN, `y = ${fTex}`, RENDEZ, `${yd} = ${logT}`] },
        {
          cim: 'Kitevőre emelés',
          sorok: [
            // [GYFM] 3. o. (ott a 10 számot, és a bal oldalon áll a kompozíció)
            { sz: `Az egyenlet mindkét oldalát tekintsük úgy mint kitevőt, s ${A === 'e' ? 'az' : nev(A)} $${aT}$ számot emeljük fel ezen kitevőkre.` },
            `${aT}^{${yd}} = ${aT}^{${logT}}`,
            { sz: `Így a jobb oldalon olyan kompozíciót kapunk, amiben egy függvény és inverze szerepel, így ott egyszerűen $${bel}$ áll.` },
            `${aT}^{${yd}} = ${bel}`,
          ],
        },
        { cim: 'Az $x$ kifejezése', sorok: xk.sorok },
      ];
      const s = Q(-C, B);
      P = [(1 - C) / B, D]; aszF = { x: qv(s) }; aszI = { y: qv(s) };
      Dinv = halmaz([iv(-INF, INF)]); Rinv = halmaz([iv(s, INF)]);
      Dlep = [{ sz: 'Nem kell kikötést tennünk, így' }]; // [L8] 40. feladat
      Rlep = [ERTKESZ, LOGKIK, `${bel} > 0`];
      if (B !== 1) Rlep.push(`\\iff ${linT(B, 0)} > ${-C}`);
      Rlep.push(`\\iff x > ${qt(s)}`);
      fStr = sima(`${A === 'e' ? 'ln' : `log_${A}`}(${bel})${tagT(D)}`);
      tart = [-3, 3];
    } else {
      const { a, b, c } = o;
      const bel = linT(a, b), gyT = `\\sqrt[3]{${bel}}`;
      const Rv = (v) => (c === 0 ? `${v}^3` : `(${linT(1, -c, v)})^3`);
      fTex = c === 0 ? gyT : `${gyT}${tagT(c)}`;
      fFa = M.add(M.root(M.lin(a, b), 3), c);
      finvFa = M.div(M.add(M.pow(M.lin(1, -c), 3), -b), a);
      const xk = xKifejez(a, b, Rv('y'));
      inv = xKifejez(a, b, Rv('x')).x;
      lep = [
        { cim: 'Az egyenlet', sorok: c === 0 ? [LEGYEN, `y = ${fTex}`] : [LEGYEN, `y = ${fTex}`, RENDEZ, `${linT(1, -c, 'y')} = ${gyT}`] },
        {
          cim: 'Köbre emelés',
          sorok: [
            { sz: 'Emeljük mindkét oldalt köbre.' }, // SAJÁT: nincs forrás
            `${Rv('y')} = \\left(${gyT}\\right)^3`,
            // [L9] 6. o. („Mivel a bal oldalon egy függvény és az inverze áll…”): itt a jobb oldalon áll
            { sz: `Mivel a jobb oldalon egy függvény és az inverze áll egy összetételben, így ott valójában egyszerűen $${bel}$ szerepel.` },
            `${Rv('y')} = ${bel}`,
          ],
        },
        { cim: 'Az $x$ kifejezése', sorok: xk.sorok },
      ];
      P = [-b / a, c]; aszF = {}; aszI = {};
      Dinv = halmaz([iv(-INF, INF)]); Rinv = halmaz([iv(-INF, INF)]);
      Dlep = [{ sz: 'Nem kell kikötést tennünk, így' }]; // [L8] 40. feladat
      // SAJÁT: nincs forrás (a páratlan gyök értelmezési tartománya ℝ: [L2b] 4–5. o.)
      Rlep = [ERTKESZ, { sz: 'A köbgyök minden valós számra értelmezett, így az $f$ függvénynél nem kell kikötést tennünk:' }];
      fStr = sima(c === 0 ? `cbrt(${bel})` : `cbrt(${bel})${tagT(c)}`);
      tart = [-3, 3];
    }
    finvStr = inv;
    const fF = M.f(fFa), gF = M.f(finvFa);

    // Ábra: négyzetes léptékű nézet, hogy az y = x tükrözés látsszon (a rajzterület 590 × 360 képpont). SAJÁT: nincs forrás
    const ert = [P[0], P[1], aszF.x, aszF.y, 0].filter((v) => v != null);
    const lo = Math.min(...ert) - 3, hi = Math.max(...ert) + 3;
    const W = ((hi - lo) * 590) / 360, cx = (lo + hi) / 2;
    const graf = { x: [cx - W / 2, cx + W / 2], y: [lo, hi] };
    const alap = (G) => {
      if (aszF.x != null) G.fugg(aszF.x, { anim: false });
      if (aszF.y != null) G.vizsz(aszF.y, { anim: false });
      G.fn(fF, { k: 'k1', anim: false });
      G.pont(P[0], P[1], { k: 'k1', cimke: 'f', anim: false });
    };
    const tukor = (G) => {
      G.egyenes(1, 0, { k: 'g-asz', dash: true, ms: 600 });
      if (aszI.x != null) G.fugg(aszI.x, { k: 'k2', delay: 300 });
      if (aszI.y != null) G.vizsz(aszI.y, { k: 'k2', delay: 300 });
      G.fn(gF, { k: 'k2', ms: 1300, delay: 400 });
      G.vonal(P[0], P[1], P[1], P[0], { k: 'g-asz', dash: true, delay: 1500 });
      G.pont(P[1], P[0], { k: 'k2', cimke: 'f⁻¹', delay: 1800 });
    };
    lep.push({
      cim: 'Az inverz függvény',
      sorok: [{ sz: 'Végül cseréljük fel az $x$ és az $y$ betűt:' }, `y = ${inv}`], // SAJÁT: nincs forrás
      eredmeny: `f^{-1}(x) = ${inv}`,
      abra: tukor,
    });
    const valaszok = [{ tipus: 'kif', nev: 'f^{-1}(x) =', helyes: finvFa, tex: inv, tart }];
    if (ker) {
      lep.push(
        { cim: 'Az inverz értelmezési tartománya', sorok: Dlep, eredmeny: `D_{f^{-1}} = ${halmazTex(Dinv)}`, abra: (G) => tartJelol(G, Dinv, 'k2') },
        { cim: 'Az inverz értékkészlete', sorok: Rlep, eredmeny: `R_{f^{-1}} = D_f = ${halmazTex(Rinv)}`, abra: (G) => ertJelol(G, Rinv, 'k2') },
      );
      valaszok.push(
        { tipus: 'halmaz', nev: 'D_{f^{-1}} =', helyes: Dinv, tex: halmazTex(Dinv) },
        { tipus: 'halmaz', nev: 'R_{f^{-1}} =', helyes: Rinv, tex: halmazTex(Rinv) },
      );
    }
    return {
      szoveg: ker
        ? `Határozza meg az $f(x) = ${fTex}$ függvény inverzének hozzárendelési utasítását. Adja meg az inverz függvény legbővebb értelmezési tartományát és értékkészletét is!`
        : `Határozza meg az $f(x) = ${fTex}$ függvény inverzének hozzárendelési utasítását!`,
      valaszok,
      tipp: 'Legyen $y = f(x)$. Fejezd ki az $x$ változót, végül cseréld fel az $x$ és az $y$ betűt.', // SAJÁT: nincs forrás
      lepesek: lep, graf, alap,
      csalad: { exp: 'e^{ax+b} + c', log: 'log_a(bx + c) + d', kob: '∛(ax + b) + c' }[o.fajta],
      param: { f: fStr, finv: finvStr, ker },
    };
  }

  function genInverz(r) {
    const fajta = r.pick(['exp', 'log', 'kob']);
    const ker = r.chance(0.4);
    if (fajta === 'exp') return inverzFeladat({ fajta, a: r.int(1, 3), b: r.nz(-8, 8), c: r.nz(-6, 6) }, ker);
    if (fajta === 'log') {
      for (;;) {
        const B = r.int(1, 5), C = r.nz(-6, 6);
        if (M.gcd(B, C) !== 1) continue;
        return inverzFeladat({ fajta, A: r.chance(0.2) ? 'e' : r.pick([2, 3, 4, 5, 7]), B, C, D: r.nz(-5, 5) }, ker);
      }
    }
    for (;;) {
      const a = r.int(1, 5), b = r.nz(-9, 9);
      if (M.gcd(a, b) !== 1) continue;
      return inverzFeladat({ fajta, a, b, c: r.chance(0.5) ? 0 : r.nz(-4, 4) }, ker);
    }
  }

  /* =====================================================================
     (b) Ábrázolás lineáris transzformációkkal
     ===================================================================== */
  const SZOR = { 2: 'a kétszeresére', 3: 'a háromszorosára', 4: 'a négyszeresére', 5: 'az ötszörösére', 6: 'a hatszorosára' };
  const ALAPFV = { gyok: Math.sqrt, parab: (t) => t * t, hiperb: (t) => (t === 0 ? NaN : 1 / t) };
  const SZINEK = ['k3', 'k4', 'k5', 'k6'];

  /** o: { fajta: 'gyok' | 'parab' | 'hiperb', k, p, q }: f(x) = k·g(x − p) + q */
  function transzfFeladat({ fajta, k, p, q }) {
    const g = ALAPFV[fajta];
    /** kk·g(u) TeX-ben: -2\sqrt{x + 1}, 2(x - 1)^2, -\frac{2}{x - 1} */
    const kG = (kk, u) => {
      const s = kk < 0 ? '-' : '', K = Math.abs(kk);
      if (fajta === 'hiperb') return `${s}\\frac{${K}}{${u}}`;
      return `${s}${K === 1 ? '' : K}${fajta === 'gyok' ? `\\sqrt{${u}}` : u === 'x' ? 'x^2' : `(${u})^2`}`;
    };
    const u = linT(1, -p), K = Math.abs(k);
    // a követett pont: (t, g(t)); ne essen az y-tengelyre (x = t + p ≠ 0), különben a függőleges nyilak a tengelyen futnak
    const t = p !== -1 ? 1 : fajta === 'gyok' ? 4 : -1, gt = g(t);
    const st = [{ cim: 'Az alapfüggvény', tex: kG(1, 'x'), f: g, kp: [0, 0], pt: [t, gt] }];
    const utolso = () => st[st.length - 1];
    if (p !== 0) {
      st.push({
        cim: 'Eltolás az x-tengely mentén', tex: kG(1, u), f: (x) => g(x - p), kp: [p, 0], pt: [t + p, gt],
        // SAJÁT: nincs forrás ([L11] 26. o. „…grafikonját kell 8-cal lefelé eltolnunk az y-tengely mentén” mintájára)
        sz: `${Nagy(nevT(utolso().tex))} $${utolso().tex}$ grafikonját ${Math.abs(p)} egységgel ${p > 0 ? 'jobbra' : 'balra'} kell eltolnunk az x-tengely mentén.`,
      });
    }
    if (K !== 1) {
      st.push({
        cim: 'Nyújtás az y-tengely mentén', tex: kG(K, u), f: (x) => K * g(x - p), kp: [p, 0], pt: [t + p, K * gt],
        sz: `${Nagy(nevT(utolso().tex))} $${utolso().tex}$ grafikonját az y-tengely mentén ${SZOR[K]} nyújtjuk.`, // SAJÁT: nincs forrás
      });
    }
    if (k < 0) {
      st.push({
        cim: 'Tükrözés az x-tengelyre', tex: kG(k, u), f: (x) => k * g(x - p), kp: [p, 0], pt: [t + p, k * gt],
        sz: `${Nagy(nevT(utolso().tex))} $${utolso().tex}$ grafikonját tükrözzük az x-tengelyre.`, // SAJÁT: nincs forrás
      });
    }
    const fT = kG(k, u) + tagT(q);
    const fF = (x) => k * g(x - p) + q;
    st.push({
      cim: 'Eltolás az y-tengely mentén', tex: fT, f: fF, kp: [p, q], pt: [t + p, k * gt + q],
      // [L11] 26. o.: „Az ábrázolás könnyű, hiszen az x³ grafikonját kell 8-cal lefelé eltolnunk az y-tengely mentén.”
      sz: `Az ábrázolás könnyű, hiszen ${nevT(utolso().tex)} $${utolso().tex}$ grafikonját kell ${Math.abs(q)} egységgel ${q > 0 ? 'felfelé' : 'lefelé'} eltolnunk az y-tengely mentén.`,
    });
    st.forEach((s, i) => { s.k = i === st.length - 1 ? 'k1' : SZINEK[i]; });

    // zérushely(ek) és értékkészlet
    let zerus, zLep, zSpec, Rf, rSz;
    const kmT = (m) => (k === 1 ? `${m}` : k === -1 ? `-${m}` : `${k} \\cdot ${m}`); // k·m kiírva
    const behelyT = (x0) => (p === 0 ? `${x0}` : `${x0}${tagT(-p)}`);
    const MEGOLD = { sz: `Természetesen ${nevT(fT)} $${fT} = 0$ egyenletet is megoldhatjuk.` }; // [L11] 27. o.
    if (fajta === 'gyok' || fajta === 'parab') {
      const gv = Q(-q, k); // g(x − p) = −q/k: √(x − p) = m, illetve (x − p)² = m²
      const van = qv(gv) >= 0;
      const m = !van ? null : fajta === 'gyok' ? qv(gv) : Math.round(Math.sqrt(qv(gv)));
      Rf = k > 0 ? halmaz([iv(Q(q), INF, true)]) : halmaz([iv(-INF, Q(q), false, true)]);
      // SAJÁT: nincs forrás
      rSz = `A ${k > 0 ? 'legkisebb' : 'legnagyobb'} érték a ${fajta === 'gyok' ? 'kezdőpontban' : 'csúcspontban'} van: $f(${p}) = ${q}$.`;
      zLep = [];
      if (van && fajta === 'gyok') {
        const x0 = p + m * m;
        zerus = [x0];
        zLep.push(
          { sz: `Az ábráról sejthető, hogy $x = ${x0}$ a zérushely, s ez a függvénybe helyettesítéssel könnyen ellenőrizhető is.` }, // [L11] 27. o.
          `f(${x0}) = ${kG(k, behelyT(x0))}${tagT(q)} = ${kmT(m)}${tagT(q)} = 0`,
          MEGOLD, `${fT} = 0`, `\\iff ${kG(k, u)} = ${-q}`,
        );
        if (k !== 1) zLep.push(`\\iff \\sqrt{${u}} = ${m}`);
        zLep.push({ sz: 'Emeljük mindkét oldalt négyzetre.' }, `${u} = ${m * m}`); // SAJÁT: nincs forrás
        if (p !== 0) zLep.push(`\\iff x = ${x0}`);
      } else if (van) {
        const x1 = p - m, x2 = p + m;
        zerus = [x1, x2];
        zLep.push(
          { sz: `Az ábráról sejthető, hogy $x_1 = ${x1}$ és $x_2 = ${x2}$ a zérushelyek, s ez a függvénybe helyettesítéssel könnyen ellenőrizhető is.` }, // [L11] 27. o. (többes számban)
          `f(${x1}) = ${kG(k, behelyT(x1))}${tagT(q)} = ${kmT(m * m)}${tagT(q)} = 0`,
          `f(${x2}) = ${kG(k, behelyT(x2))}${tagT(q)} = ${kmT(m * m)}${tagT(q)} = 0`,
          MEGOLD, `${fT} = 0`, `\\iff ${kG(k, u)} = ${-q}`,
        );
        if (k !== 1) zLep.push(`\\iff ${kG(1, u)} = ${m * m}`);
        zLep.push({ sz: 'Vonjunk gyököt mindkét oldalból.' }, `${u} = \\pm ${m}`); // SAJÁT: nincs forrás
        if (p !== 0) zLep.push(`\\iff x_1 = ${x1}, \\quad x_2 = ${x2}`);
      } else {
        zerus = [];
        zLep.push(
          { sz: 'Az ábráról leolvasható, hogy a grafikon nem metszi az x-tengelyt.' }, // SAJÁT: nincs forrás
          MEGOLD, `${fT} = 0`, `\\iff ${kG(k, u)} = ${-q}`,
        );
        if (k !== 1) zLep.push(`\\iff ${kG(1, u)} = ${qt(gv)}`);
        // SAJÁT: nincs forrás
        zLep.push({ sz: fajta === 'gyok' ? 'Mivel a négyzetgyök értéke nem lehet negatív, az egyenletnek nincs megoldása.' : 'Mivel egy szám négyzete nem lehet negatív, az egyenletnek nincs megoldása.' });
      }
    } else {
      // k/(x − p) + q = 0 → x − p = −k/q
      const x0 = p - k / q;
      zerus = [x0];
      Rf = halmaz([iv(-INF, INF)], [Q(q)]);
      rSz = `A függvény ${nev(q)} $${q}$ értéket nem veszi fel: az $y = ${q}$ egyenes vízszintes aszimptota.`; // SAJÁT: nincs forrás
      zLep = [
        { sz: `Az ábráról sejthető, hogy $x = ${x0}$ a zérushely, s ez a függvénybe helyettesítéssel könnyen ellenőrizhető is.` }, // [L11] 27. o.
        `f(${x0}) = ${kG(k, behelyT(x0))}${tagT(q)} = ${-q}${tagT(q)} = 0`,
        MEGOLD, `${fT} = 0`, `\\iff ${kG(k, u)} = ${-q}`,
        { sz: 'Szorozzuk meg mindkét oldalt a nevezővel.' }, // SAJÁT: nincs forrás
        `${k} = ${-q === 1 ? '' : -q === -1 ? '-' : -q}(${u})`,
        `\\iff ${u} = ${qt(Q(-k, q))}`,
      ];
      if (p !== 0) zLep.push(`\\iff x = ${x0}`);
    }
    const zTex = zerus.length === 0 ? '\\text{nincs zérushely}' : zerus.length === 1 ? `x = ${zerus[0]}` : `x_1 = ${zerus[0]}, \\quad x_2 = ${zerus[1]}`;
    zSpec = fajta === 'parab'
      ? { tipus: 'lista', nev: '\\text{zérushelyek: } x =', helyes: zerus, tex: zerus.length ? zerus.join(';\\ ') : '\\text{nincs}', utana: '(több: ;-vel, ha nincs: „nincs”)' }
      : { tipus: 'szam', nev: '\\text{zérushely: } x =', helyes: zerus.length ? zerus[0] : NaN, tex: zerus.length ? String(zerus[0]) : '\\text{nincs}', utana: '(ha nincs: „nincs”)' };

    // nézet: minden állapot látsszon
    let x0 = fajta === 'gyok' ? Math.min(0, p) - 1.5 : fajta === 'parab' ? Math.min(0, p) - 2.6 : Math.min(0, p) - 5;
    let x1 = fajta === 'gyok' ? Math.max(0, p) + 6 : fajta === 'parab' ? Math.max(0, p) + 2.6 : Math.max(0, p) + 5;
    for (const z of zerus) { x0 = Math.min(x0, z - 1); x1 = Math.max(x1, z + 1); }
    const nz = MAT.nezet(st.map((s) => s.f), x0, x1, { p: 0.03 });
    const graf = { x: nz.x, y: [Math.min(nz.y[0], q - 1, -1.5), Math.max(nz.y[1], q + 1, 1.5)] };

    const lepesek = st.map((s, i) => {
      const elozo = st[i - 1];
      const l = {
        cim: s.cim,
        sorok: i === 0
          ? [{ sz: `Azt látjuk, hogy ${nevT(s.tex)} $${s.tex}$ elemi függvény lineáris transzformáltjával van dolgunk.` }, `y = ${M.kk(s.k, s.tex)}`] // [L2] 17. feladat („Azt is látjuk…”)
          : [{ sz: s.sz }, `${i === st.length - 1 ? 'f(x)' : 'y'} = ${M.kk(s.k, s.tex)}`],
        abra: (G) => {
          G.torol('nyil');
          if (elozo) G.fn(elozo.f, { k: elozo.k, id: 'elozo', halv: true, dash: true, anim: false });
          G.fn(s.f, { k: s.k, id: 'most', ms: 1100 });
          if (fajta === 'hiperb') { G.fugg(s.kp[0], { k: s.k, id: 'aszx' }); G.vizsz(s.kp[1], { k: s.k, id: 'aszy' }); } // aszimptoták
          else G.pont(s.kp[0], s.kp[1], { k: s.k, id: 'kp', delay: 500 });
          // egy pont útja: (t, g(t)) → … (látszik, mit csinál a transzformáció)
          if (elozo) G.vonal(elozo.pt[0], elozo.pt[1], s.pt[0], s.pt[1], { k: s.k, id: 'nyil', dash: true, delay: 300 });
          G.pont(s.pt[0], s.pt[1], { k: s.k, id: 'pt', r: 4, delay: 900 });
        },
      };
      return l;
    });
    lepesek.push({
      cim: 'Az értékkészlet',
      sorok: [{ sz: 'A grafikonról leolvasható az értékkészlet.' }, { sz: rSz }], // [L9] 17. o.: „A (helyes) grafikonról leolvasható az értékkészlet.”
      eredmeny: `R_f = ${halmazTex(Rf)}`,
      abra: (G) => { ['elozo', 'nyil', 'pt'].forEach((id) => G.torol(id)); ertJelol(G, Rf); },
    }, {
      cim: 'A zérushely',
      sorok: zLep,
      eredmeny: zTex,
      abra: (G) => zerus.forEach((z, i) => G.pont(z, 0, { k: 'ok', cimke: `x = ${String(z).replace('-', '−')}`, delay: 300 + 250 * i })),
    });
    const ascii = (t) => sima(t).replace(/\\sqrt\{([^}]*)\}/, 'sqrt($1)').replace(/\\frac\{(\d+)\}\{([^}]*)\}/, '$1/($2)');
    return {
      szoveg: `Ábrázolja lineáris transzformációkkal az $f(x) = ${fT}$ függvényt! Olvassa le az ábráról a függvény értékkészletét! Számolja ki a függvény zérushelyét!`,
      valaszok: [{ tipus: 'halmaz', nev: 'R_f =', helyes: Rf, tex: halmazTex(Rf) }, zSpec],
      // SAJÁT: nincs forrás
      tipp: 'Az alapfüggvényből indulj. Előbb told el az x-tengely mentén, aztán nyújtsd és tükrözd, végül told el az y-tengely mentén.',
      lepesek, graf, alap: () => {},
      csalad: { gyok: 'k√(x − p) + q', parab: 'k(x − p)² + q', hiperb: 'k/(x − p) + q' }[fajta],
      param: { f: ascii(fT).replace(/^(-?\d+)(sqrt|\()/, '$1*$2'), zerus },
    };
  }

  function genTranszf(r) {
    const fajta = r.pick(['gyok', 'gyok', 'gyok', 'parab', 'hiperb']);
    const p = r.nz(-4, 4);
    if (fajta === 'gyok') {
      const k = r.pick([-3, -2, -2, -1, 2, 3]);
      if (r.chance(0.85)) return transzfFeladat({ fajta, k, p, q: -k * r.int(1, 3) }); // zérushely: x = p + m²
      return transzfFeladat({ fajta, k, p, q: Math.sign(k) * r.int(1, 5) }); // nincs zérushely
    }
    if (fajta === 'parab') {
      const k = r.pick([-2, -1, 1, 2]);
      if (r.chance(0.85)) { const m = r.int(1, 2); return transzfFeladat({ fajta, k, p, q: -k * m * m }); }
      return transzfFeladat({ fajta, k, p, q: Math.sign(k) * r.int(1, 4) });
    }
    for (;;) {
      const q = r.pick([-3, -2, -1, 1, 2, 3]), j = r.nz(-3, 3), k = q * j; // egész zérushely: x = p − j
      if (Math.abs(k) <= 6) return transzfFeladat({ fajta, k, p, q });
    }
  }

  /* ---------- Típusok ---------- */
  MAT.tipus({
    id: 'ertelm', vf: 1, resz: 'a', nev: 'Értelmezési tartomány', rovid: 'arcsin, arccos, gyök, ln, nevező', het: 1, pont: 6,
    leiras: 'A legbővebb halmaz, amin a függvény értelmezhető: kikötésenként számegyenes, a végén a metszet.', gen: genErtelm,
  });
  MAT.tipus({
    id: 'inverz', vf: 1, resz: 'b', nev: 'Inverz függvény', rovid: 'eˣ, logaritmus, köbgyök', het: 2, pont: 6,
    leiras: 'Az inverz hozzárendelési utasítása; az inverz értelmezési tartománya és értékkészlete.', gen: genInverz,
  });
  MAT.tipus({
    id: 'transzf', vf: 1, resz: 'b', nev: 'Lineáris transzformációk', rovid: 'Ábrázolás, értékkészlet, zérushely', het: 2, pont: 7,
    leiras: 'Ábrázolás lépésenként az alapfüggvényből; az értékkészlet leolvasása, a zérushely kiszámolása.', gen: genTranszf,
  });

  /* ---------- A mintavizsgák 1. feladata ---------- */
  /** Az (a) és (b) rész egy feladatban: csoportfej, a részek saját ábranézete az első lépésükön. */
  function osszefuz(reszek, pont) {
    const lepesek = [], valaszok = [];
    for (const [b, F] of reszek) {
      F.lepesek.forEach((l, i) => {
        const s = { ...l, csoport: `(${b})` };
        if (i === 0 && !s.graf && F.graf) { s.graf = F.graf; s.alap = F.alap; } else if (s.graf && !s.alap) s.alap = F.alap;
        lepesek.push(s);
      });
      F.valaszok.forEach((v) => valaszok.push({ ...v, nev: `\\text{(${b})}\\ ${v.nev}` }));
    }
    return {
      szoveg: reszek.map(([b, F]) => `<p><b>(${b})</b> ${F.szoveg}</p>`).join(''),
      valaszok, lepesek, pont,
      tipp: reszek.map(([b, F]) => `<b>(${b})</b> ${F.tipp}`).join('<br>'),
      csalad: 'minta',
      param: Object.fromEntries(reszek.map(([b, F]) => [b, F.param])),
    };
  }
  MAT.minta = MAT.minta || {};
  MAT.minta.A1 = () => osszefuz([
    ['a', ertelmArcFel({ arc: { fn: 'arcsin', a: 2, b: -3, c: 7 }, fel: { fajta: 'gyok', irany: 'le', e: 3, d: 4 }, elol: 'arc', jel: -1 })],
    ['b', inverzFeladat({ fajta: 'exp', a: 2, b: -7, c: 5 }, false)],
  ], 12);
  MAT.minta.B1 = () => osszefuz([
    ['a', ertelmArcFel({ arc: { fn: 'arccos', a: 3, b: 2, c: 8 }, fel: { fajta: 'ln', irany: 'fel', e: 5, d: 6 }, elol: 'fel', jel: 1 })],
    ['b', inverzFeladat({ fajta: 'log', A: 5, B: 4, C: 3, D: -2 }, false)],
  ], 12);
  MAT.minta.C1 = () => osszefuz([
    ['a', ertelmTort({ c: 1, d: 2, konkav: false })],
    ['b', transzfFeladat({ fajta: 'gyok', k: -2, p: -1, q: 4 })],
  ], 13);
  MAT.minta.D1 = () => osszefuz([
    ['a', ertelmArcFel({ arc: { fn: 'arcsin', a: 2, b: 3, c: 4 }, fel: { fajta: 'gyok', irany: 'fel', e: 6, d: 5 }, elol: 'fel', jel: 1 })],
    ['b', inverzFeladat({ fajta: 'kob', a: 3, b: 7, c: 0 }, true)],
  ], 12);
})();
