/* 8. feladat (b): numerikus integrálás egyszerű érintő-, trapéz- és Simpson-formulával.
   A menet Lukács Antal „12. hét, Numerikus integrálás” jegyzetét követi [NUM]: a = …, b = …, (a+b)/2 = …,
   „Trapézformulával:” és a behelyettesített lánc, a végén „Pontos érték:” a Newton–Leibniz-szabállyal.
   Írásmód a gyakorlatok szerint: tizedespont, a kerekített érték előtt ≈ (a jegyzet tizedesvesszőt és = jelet használ), 4 tizedesjegy.
   SAJÁT (nincs forrás): a lépések címe, a formulák szemléletes „miért” magyarázata és a rajzok.
   A csomópontok értéke mindig racionális szám; a közelítést és a pontos értéket a motor számszerűen ellenőrzi. */
(function () {
  'use strict';
  const { M, MAT, SEG } = window;
  const Q = M.Q;
  const sz = SEG.sz, qt = SEG.qt, qs = SEG.qs, qp = SEG.qp, par = SEG.par, zj = SEG.zj, S3 = SEG.S3;
  const egyedi = (l) => l.filter((t, i) => t != null && (!i || t !== l[i - 1]));
  const lim = (t) => (t.includes('\\frac') ? `{\\textstyle ${t}}` : `{${t}}`);
  const hatT = (aT, bT) => `_${lim(aT)}^${lim(bT)}`;
  const egesz = (x) => { if (!Q.isInt(x)) throw new Error('numint: a csomópont nem egész'); return x.p; };
  /** Pontos tört és a tizedes alakja: 4, \frac{3}{4} = 0.75, \frac{2}{3} \approx 0.6667 */
  const kozelT = (q) => {
    const t = qt(q);
    if (q.q === 1) return t;
    const d = SEG.tiz(q);
    return d !== t ? `${t} = ${d}` : `${t} \\approx ${M.fmt(Q.val(q), 4)}`;
  };

  const MODSZER = {
    erinto: { nev: 'érintőformulával', cim: 'Érintőformulával:', kep: 'f\\left(\\frac{a+b}{2}\\right)(b-a)',
      miert: 'A görbe alatti területet egy téglalappal közelítjük: a magassága a függvény értéke az intervallum felezőpontjában, a szélessége $b - a$.' },
    trapez: { nev: 'trapézformulával', cim: 'Trapézformulával:', kep: '\\frac{f(a)+f(b)}{2}(b-a)',
      miert: 'A görbe alatti területet egy trapézzal közelítjük: a két párhuzamos oldala $f(a)$ és $f(b)$, a magassága $b - a$.' },
    simpson: { nev: 'Simpson-formulával', cim: 'Simpson-formulával:', kep: '\\frac{f(a)+4f\\left(\\frac{a+b}{2}\\right)+f(b)}{6}(b-a)',
      miert: 'A függvényt azzal a parabolával közelítjük, amely a két végpontban és a felezőpontban megegyezik vele. A formula a parabola alatti területet adja.' },
  };
  const ALTALANOS = (m) => `\\int\\limits_a^b f(x)\\,dx \\approx ${MODSZER[m].kep}`;

  /* =====================================================================
     Függvénycsaládok — D: { csalad, fT, dx, fS, a, b (Q), pi?, xT(x), xv(x), node(x) → { kifT, q, osszeg? }, pontos(IT, hat) → { sorok, v }, megj?, tart? }
     ===================================================================== */
  /* ---------- sin x, cos x a π/6 többszörösein (a és b: k·π/6) ---------- */
  function trig(fn, ka, kb) {
    const sin = fn === 'sin', a = Q(ka, 6), b = Q(kb, 6);
    const kOf = (x) => egesz(Q.mul(x, 6));
    const arg = (t) => (t.startsWith('-') ? `\\left(${t}\\right)` : t.startsWith('\\frac') ? t : ` ${t}`);
    const aT = SEG.piT(a), bT = SEG.piT(b);
    /* a primitív függvény (−cos x, illetve sin x) értékei a határokon */
    const P = (k) => SEG.sin6(sin ? k + 3 : k);
    const pa = P(ka), pb = P(kb);
    const ex = sin ? S3(Q.sub(pa.a, pb.a), Q.sub(pa.b, pb.b)) : S3(Q.sub(pb.a, pa.a), Q.sub(pb.b, pa.b));
    const exV = SEG.s3V(ex);
    const exT = ex.b.p === 0 ? kozelT(ex.a) : `${SEG.s3T(ex)} \\approx ${M.fmt(exV, 4)}`;
    return {
      csalad: fn, fT: `\\${fn} x`, dx: '\\,dx', fS: `${fn}(x)`, a, b, pi: true,
      xT: (x) => SEG.piT(x), xv: (x) => Q.val(x) * Math.PI,
      node: (x) => {
        const v = SEG.sin6(sin ? kOf(x) : kOf(x) + 3);
        if (v.b.p !== 0) throw new Error('numint: a csomópont értéke nem racionális');
        return { kifT: `\\${fn}${arg(SEG.piT(x))}`, q: v.a };
      },
      pontos: (IT, hat) => ({
        v: exV,
        sorok: sin
          ? [`${IT} = \\left[-\\cos x\\right]${hat} = -\\cos${arg(bT)} - \\left(-\\cos${arg(aT)}\\right) =`, `= -${par(SEG.s3T(pb))} + ${par(SEG.s3T(pa))} = ${exT}`]
          : [`${IT} = \\left[\\sin x\\right]${hat} = \\sin${arg(bT)} - \\sin${arg(aT)} =`, `= ${SEG.s3T(pb)} - ${par(SEG.s3T(pa))} = ${exT}`],
      }),
    };
  }

  /* ---------- Bˣ egész határokkal ---------- */
  function expo(B, a, b) {
    const BQ = Q.of(B), tort = BQ.q !== 1;
    if (BQ.p <= 0 || (BQ.p === 1 && BQ.q === 1)) throw new Error('numint: rossz alap');
    const BT = tort ? `\\left(${qt(BQ)}\\right)` : qt(BQ), lnT = tort ? `\\ln${qt(BQ)}` : `\\ln ${qt(BQ)}`;
    const h = (x) => `${BT}^{${x}}`;
    const va = Q.pow(BQ, a), vb = Q.pow(BQ, b), D = Q.sub(vb, va);
    const v = Q.val(D) / Math.log(Q.val(BQ));
    const DT = `${D.p < 0 ? '-' : ''}\\frac{${Math.abs(D.p)}}{${D.q === 1 ? '' : D.q}${lnT}}`;
    return {
      csalad: 'exp', fT: `${BT}^x`, dx: tort ? ' dx' : '\\,dx', fS: `(${qs(BQ)})^x`, a: Q(a), b: Q(b),
      xT: (x) => qt(x), xv: (x) => Q.val(x),
      node: (x) => ({ kifT: h(egesz(x)), q: Q.pow(BQ, egesz(x)) }),
      pontos: (IT, hat) => ({
        v,
        sorok: [
          `${IT} = \\left[\\frac{${BT}^x}{${lnT}}\\right]${hat} = \\frac{${h(b)}}{${lnT}} - \\frac{${h(a)}}{${lnT}} =`,
          `= ${egyedi([`\\frac{${qt(vb)} - ${qt(va)}}{${lnT}}`, DT]).join(' = ')} \\approx ${M.fmt(v, 4)}`,
        ],
      }),
    };
  }

  /* ---------- k/(x + c), a nevező az intervallumon pozitív ---------- */
  function recip(k, c, a, b) {
    if (a + c < 1) throw new Error('numint: a nevező nem pozitív');
    const nev = (x) => (c === 0 ? `${x}` : `${x} ${c < 0 ? '-' : '+'} ${Math.abs(c)}`);
    const kT = k === 1 ? '' : String(k);
    const v = k * (Math.log(b + c) - Math.log(a + c));
    const veg = egyedi([`${kT}\\ln ${b + c} - ${kT}\\ln ${a + c}`, a + c === 1 ? `${kT}\\ln ${b + c}` : null]).join(' = ');
    return {
      csalad: 'k/(x+c)', fT: `\\frac{${k}}{${nev('x')}}`, dx: '\\,dx', fS: `${k}/(x + (${c}))`, a: Q(a), b: Q(b),
      tart: [-c + 0.3 * (a + c), Infinity],
      xT: (x) => qt(x), xv: (x) => Q.val(x),
      node: (x) => ({ kifT: `\\frac{${k}}{${nev(egesz(x))}}`, q: Q(k, egesz(x) + c) }),
      megj: 'Az intervallumon a nevező pozitív, ezért az abszolútérték-jel elhagyható.',
      pontos: (IT, hat) => ({
        v,
        sorok: c === 0
          ? [`${IT} = \\left[${kT}\\ln x\\right]${hat} = ${veg} \\approx ${M.fmt(v, 4)}`]
          : [`${IT} = \\left[${kT}\\ln(${nev('x')})\\right]${hat} = ${kT}\\ln(${nev(b)}) - ${kT}\\ln(${nev(a)}) =`, `= ${veg} \\approx ${M.fmt(v, 4)}`],
      }),
    };
  }

  /* ---------- xⁿ + d egész határokkal ---------- */
  function hatv(n, d, a, b) {
    const zx = (x) => (x < 0 ? `(${x})` : `${x}`);
    const dT = d ? ` ${d < 0 ? '-' : '+'} ${Math.abs(d)}` : '';
    const F = (x) => Q.add(Q(Math.pow(x, n + 1), n + 1), Q(d * x));
    const sub = (x) => `\\frac{${zx(x)}^${n + 1}}{${n + 1}}` + (d ? ` ${d < 0 ? '-' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d) + ' \\cdot '}${zx(x)}` : '');
    const ex = Q.sub(F(b), F(a));
    return {
      csalad: 'hatvány', fT: `x^${n}${dT}`, dx: '\\,dx', fS: `x^${n} + (${d})`, a: Q(a), b: Q(b),
      xT: (x) => qt(x), xv: (x) => Q.val(x),
      node: (x) => { const t = egesz(x); return { kifT: `${zx(t)}^${n}${dT}`, q: Q(Math.pow(t, n) + d), osszeg: d !== 0 }; },
      pontos: (IT, hat) => ({
        v: Q.val(ex),
        sorok: d
          ? [`${IT} = \\left[\\frac{x^${n + 1}}{${n + 1}} ${d < 0 ? '-' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}x\\right]${hat} =`, `= \\left(${sub(b)}\\right) - \\left(${sub(a)}\\right) = ${kozelT(ex)}`]
          : [`${IT} = \\left[\\frac{x^${n + 1}}{${n + 1}}\\right]${hat} = ${sub(b)} - ${sub(a)} = ${kozelT(ex)}`],
      }),
    };
  }

  /* =====================================================================
     A feladat és a levezetés
     ===================================================================== */
  function num(D, modszer) {
    const MO = MODSZER[modszer], { a, b } = D, m = Q.div(Q.add(a, b), 2);
    const f = SEG.fv(D.fS), av = D.xv(a), bv = D.xv(b), mv = D.xv(m), w = bv - av;
    const N = (x) => ({ ...D.node(x), xT: D.xT(x), xv: D.xv(x) });
    const kozep = modszer !== 'trapez', veg = modszer !== 'erinto';
    const na = veg ? N(a) : null, nb = veg ? N(b) : null, nm = kozep ? N(m) : null;
    const aT = D.xT(a), bT = D.xT(b), hat = hatT(aT, bT);
    const IT = `\\int\\limits${hat} ${D.fT}${D.dx}`;

    /* a szélesség és a formula három alakja: f(·), a behelyettesített kifejezések, az értékek */
    const Wq = Q.sub(b, a), WT = D.pi ? SEG.piT(Wq) : qt(Wq), egy = !D.pi && Wq.p === 1 && Wq.q === 1;
    const szor = (t) => (egy ? t : `${t} \\cdot ${WT}`);
    const fN = (n) => `f${zj(n.xT)}`, tag = (n) => (n.osszeg ? `(${n.kifT})` : n.kifT);
    let X, Y, Z, S;
    if (modszer === 'trapez') {
      X = `\\frac{${fN(na)} + ${fN(nb)}}{2}`; Y = `\\frac{${na.kifT} + ${nb.kifT}}{2}`; Z = `\\frac{${qt(na.q)} + ${qp(nb.q)}}{2}`;
      S = Q.div(Q.add(na.q, nb.q), 2);
    } else if (modszer === 'erinto') {
      X = fN(nm); Y = tag(nm); Z = qt(nm.q); S = nm.q;
    } else {
      X = `\\frac{${fN(na)} + 4${fN(nm)} + ${fN(nb)}}{6}`;
      Y = `\\frac{${na.kifT} + 4 \\cdot ${tag(nm)} + ${nb.kifT}}{6}`;
      Z = `\\frac{${qt(na.q)} + 4 \\cdot ${qp(nm.q)} + ${qp(nb.q)}}{6}`;
      S = Q.div(Q.add(Q.add(na.q, Q.mul(nm.q, 4)), nb.q), 6);
    }
    const Rq = Q.mul(S, Wq);
    if (Rq.p === 0) throw new Error('numint: a közelítés 0');
    const R = Q.val(Rq) * (D.pi ? Math.PI : 1);
    const resT = D.pi ? `${SEG.piT(Rq)} \\approx ${M.fmt(R, 4)}` : kozelT(Rq);
    const be = D.pi ? SEG.piS(Rq) : qs(Rq);

    /* önellenőrzés és a többi formula eredménye (rossz válasznak) */
    const szamol = (mod) => (mod === 'erinto' ? f(mv) * w : mod === 'trapez' ? ((f(av) + f(bv)) / 2) * w : ((f(av) + 4 * f(mv) + f(bv)) / 6) * w);
    SEG.egyenlo(R, szamol(modszer), `numint (${D.csalad}, ${modszer})`, 1e-9);
    const rossz = [`-(${be})`];
    for (const mod of ['erinto', 'trapez', 'simpson']) {
      const t = szamol(mod);
      if (mod !== modszer && isFinite(t) && Math.abs(t - R) > 0.02 * Math.max(1, Math.abs(R))) rossz.push(t.toFixed(6));
    }
    const P = D.pontos(IT, hat);
    SEG.egyenlo(P.v, M.numInt(f, av, bv, 4000), `numint (${D.csalad}): pontos érték`, 1e-6);

    /* a behelyettesített lánc, ahogy a jegyzet: f(·)-ek, kifejezések, értékek, eredmény */
    const reszek = egyedi([`${X}${zj(`${bT} - ${par(aT)}`)}`, szor(Y), szor(Z)]);
    const lanc = modszer === 'erinto'
      ? [`${IT} \\approx ${reszek.join(' = ')} = ${resT}`]
      : reszek.map((t, i) => (i ? '= ' : `${IT} \\approx `) + t + (i < reszek.length - 1 ? ' =' : ` = ${resT}`));

    /* rajz */
    let xa = av - 0.35 * w, xb = bv + 0.35 * w;
    if (D.tart) { xa = Math.max(xa, D.tart[0]); xb = Math.min(xb, D.tart[1]); }
    const graf = { ...MAT.nezet([f], xa, xb), ...(D.pi ? { pi: true } : {}) };
    const parab = (x) => (f(av) * (x - mv) * (x - bv)) / ((av - mv) * (av - bv)) + (f(mv) * (x - av) * (x - bv)) / ((mv - av) * (mv - bv)) + (f(bv) * (x - av) * (x - mv)) / ((bv - av) * (bv - mv));
    const pontok = [...(veg ? [av, bv] : []), ...(kozep ? [mv] : [])];
    const alak = (G) => {
      if (modszer === 'trapez') G.sokszog([[av, 0], [av, f(av)], [bv, f(bv)], [bv, 0]], { k: 'k4', id: 'alak' });
      else if (modszer === 'erinto') G.sokszog([[av, 0], [av, f(mv)], [bv, f(mv)], [bv, 0]], { k: 'k4', id: 'alak' });
      else { G.terulet(parab, null, av, bv, { k: 'k4', id: 'alak' }); G.fn(parab, { k: 'k4', dash: true, from: av, to: bv, id: 'par' }); }
    };

    return {
      szoveg: `Határozza meg az $\\displaystyle${IT}$ integrál közelítő értékét egyszerű ${MO.nev}!`,
      valaszok: [{ tipus: 'szam', nev: `${IT} \\approx`, helyes: R, tex: resT, be, rossz }],
      tipp: `Az egyszerű formula: $${ALTALANOS(modszer)}$.`,
      lepesek: [
        {
          cim: 'Az adatok',
          sorok: [
            sz('Olvassuk le az integrálási határokat.'),
            `a = ${aT}, \\quad b = ${bT}${kozep ? `, \\quad \\frac{a+b}{2} = ${D.xT(m)}` : ''}`,
          ],
          abra: (G) => { G.fugg(av, { id: 'ha' }); G.fugg(bv, { id: 'hb' }); pontok.forEach((x, i) => G.pont(x, f(x), { k: 'k2', id: 'p' + i })); },
        },
        {
          cim: 'A formula',
          sorok: [sz(MO.cim), ALTALANOS(modszer)],
          miert: MO.miert,
          abra: alak,
        },
        {
          cim: 'Behelyettesítés',
          sorok: lanc,
          eredmeny: `${IT} \\approx ${resT}`,
        },
        {
          cim: 'Összehasonlítás: a pontos érték',
          sorok: [sz('Pontos érték:'), ...P.sorok],
          megj: (D.megj ? D.megj + ' ' : '') + 'A feladat csak a közelítő értéket kéri; a pontos érték az összehasonlítás kedvéért szerepel.',
          abra: (G) => G.terulet(f, null, av, bv, { k: 'k1', id: 'pontos' }),
        },
      ],
      graf,
      alap: (G) => G.fn(f, { k: 'k1' }),
      csalad: `${D.csalad} / ${modszer}`,
      param: { tipus: 'numint', fS: D.fS, A: av, B: bv, modszer },
    };
  }

  /* ---------- 8(b): generátor ---------- */
  function genNumint(r) {
    const modszer = r.pick(['erinto', 'trapez', 'simpson', 'simpson']);
    const cs = SEG.sulyos(r, [{ w: 30, k: 'trig' }, { w: 25, k: 'exp' }, { w: 25, k: 'recip' }, { w: 20, k: 'hatv' }]).k;
    const szel = (l1, l2) => r.pick(modszer === 'trapez' ? l1 : l2);
    for (let proba = 0; proba < 600; proba++) {
      try {
        if (cs === 'trig') {
          const ka = r.pick([0, 0, 0, 1, 2, 2, 3, 3, 4, 6, -1, -2, -3]);
          return num(trig(r.pick(['sin', 'cos']), ka, ka + szel([1, 2, 3, 4, 6], [2, 4, 6])), modszer);
        }
        if (cs === 'exp') {
          const B = r.pick([2, 2, 3, Q(1, 2), Q(1, 2), Q(1, 3)]), nagy = Q.of(B).p === 3 || Q.of(B).q === 3;
          const a = r.int(-3, 1), b = a + szel([1, 2, 2, 3], [2, 2, 4]);
          if (Math.max(Math.abs(a), Math.abs(b)) > (nagy ? 2 : 3)) continue;
          return num(expo(B, a, b), modszer);
        }
        if (cs === 'recip') {
          const k = r.pick([1, 1, 2, 2, 3, 4, 6]), c = r.int(-3, 5), a = r.int(1 - c, 4 - c);
          return num(recip(k, c, a, a + szel([1, 2, 2, 3], [2, 2, 4])), modszer);
        }
        const a = r.int(-2, 2);
        return num(hatv(r.pick([2, 3, 3]), r.pick([0, 0, 1, 2, -1]), a, a + szel([1, 2, 2, 3], [2, 2, 4])), modszer);
      } catch (e) { if (proba === 599) throw e; }
    }
    throw new Error('numint: nem sikerült feladatot generálni');
  }

  MAT.tipus({
    id: 'numint', vf: 8, resz: 'b', nev: 'Közelítő integrálás', rovid: 'Érintő-, trapéz- és Simpson-formula', het: 12, pont: 7,
    leiras: 'Egy határozott integrál közelítő értéke az egyszerű érintő-, trapéz- vagy Simpson-formulával.', gen: genNumint,
  });

  /* ---------- A mintavizsgák 8. feladata: az (a) rész az alkalmazas.js-ből ---------- */
  MAT.minta = MAT.minta || {};
  const ket = (x, y) => [{ ...x, resz: 'a' }, { ...y, resz: 'b' }];
  MAT.minta.A8 = () => ket(MAT.minta8a.A(), num(trig('sin', 0, 1), 'trapez'));
  MAT.minta.B8 = () => ket(MAT.minta8a.B(), num(expo(Q(1, 2), -2, 0), 'simpson'));
  MAT.minta.C8 = () => ket(MAT.minta8a.C(), num(recip(2, 4, 1, 3), 'erinto'));
  MAT.minta.D8 = () => ket(MAT.minta8a.D(), num(trig('cos', 2, 6), 'simpson'));
})();
