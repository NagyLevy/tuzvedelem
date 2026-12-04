/* 3. feladat (2. rész): deriválás — tört és összetett függvény; a négy mintavizsga 3. feladata.
   A mondatok és a menet Lukács Antal „Gyakorlat, 8. hét, megoldás” anyagából [GY8M] valók, szó szerint:
   tört [GY8M 4., 9.], egyszerű összetett függvény [GY8M 5.], többszörösen összetett [GY8M 6.],
   összetett függvény, aminek a belső függvénye szorzat [GY8M 10.].
   Családok a mintavizsgák szerint: (x² − ln x)/2ˣ és sin⁴(3−2x) (A), arctg x/∛x, sin(x²·ln x) és tg(5x−2)⁴ (B),
   log₂² x² (C), (⁵√x − x³)/ln x és sin(2x+π)⁴ (D).
   SAJÁT (nincs forrás): a lépések címe; „Így a számláló deriváltja:”; a [GY8M 10.] mondata törtről szól, itt szorzatra írva;
   a gyökös törtnél a [GY8M 4.] és a [GY8M 9.] mondata összevonva.
   A közös segédek a derival.js-ből jönnek (MAT._der). */
(function () {
  'use strict';
  const { M, MAT, SEG } = window;
  const sz = SEG.sz;
  const { kesz, gyok, KUL, betuk, zar, xp, TG, ARCTG, GYOK_MONDAT } = MAT._der;
  const D = MAT._der;

  /* =====================================================================
     Tört [GY8M 4., 9.]
     ===================================================================== */
  const tSzabaly = (g, h) => `\\left(\\frac{${g}}{${h}}\\right)' = \\frac{${g}' \\cdot ${h} - ${g} \\cdot ${h}'}{${h}^2}`;
  const tMiert = (g, h, elemi) => `Most egy törtet kell deriválnunk. Mivel nem tudjuk átalakítással kiküszöbölni a törtet, így alkalmaznunk kell ${SEG.nv(tSzabaly(g, h))} szabályt. Helyettesítsünk be ebbe.`
    + (elemi ? ' Ahol elemi alapfüggvény deriváltja szerepel, ott azt helyettesítsük is be.' : '');
  const tTipp = (g, h) => `A tört deriváltja: $${tSzabaly(g, h)}$.`;

  /* ---------- (xⁿ ± u)/aˣ [GY8M 4.; A minta (b)] ---------- */
  const SZAML = {
    ln: { T: '\\ln x', d: '\\frac{1}{x}', S: 'ln(x)', dS: '1/x', poz: true },
    sin: { T: '\\sin x', d: '\\cos x', S: 'sin(x)', dS: 'cos(x)' },
    cos: { T: '\\cos x', d: '\\sin x', neg: true, S: 'cos(x)', dS: 'sin(x)' },
    arctg: { T: `${ARCTG}x`, d: '\\frac{1}{1+x^2}', S: 'arctg(x)', dS: '1/(1 + x^2)' },
  };
  function tPolyAlap(p, o = {}) {
    const nev = o.nev || 'f', [g, h] = betuk(nev)[0], U = SZAML[p.u], e = p.a === 'e', n = p.n;
    const aT = e ? 'e^x' : `${p.a}^x`, a2 = e ? 'e^{2x}' : `${p.a}^{2x}`, aS = aT;
    const dElo = (p.elo === '+') !== !!U.neg ? '+' : '-';
    const szT = `x^${n} ${p.elo} ${U.T}`, dSz = `${n}${xp(n - 1)} ${dElo} ${U.d}`;
    const szS = `x^${n} ${p.elo} ${U.S}`, dSzS = `${n}*x^${n - 1} ${dElo} ${U.dS}`;
    const fT = `\\frac{${szT}}{${aT}}`;
    const mar = e ? `${dSz} - (${szT})` : `${dSz} - \\ln ${p.a} \\cdot (${szT})`, dT = `\\frac{${mar}}{${aT}}`;
    const lnS = e ? '' : `ln(${p.a})*`;
    return kesz({
      ...o, fT, fS: `(${szS})/${aS}`, dT, dS: `(${dSzS} - ${lnS}(${szS}))/${aS}`,
      rossz: [`(${dSzS} + ${lnS}(${szS}))/${aS}`, `(${dSzS})/(${lnS}${aS})`],
      tart: U.poz ? [0.4, 3] : [-1.2, 2.2], nez: U.poz ? [0.1, 4] : [-2, 3], csalad: 'tört: (xⁿ ± u)/aˣ', tipp: tTipp(g, h),
      lepesek: [
        {
          cim: 'A tört deriválási szabálya', miert: tMiert(g, h),
          sorok: [
            `${nev}'(x) = \\left(${fT}\\right)' = \\frac{(${szT})' \\cdot ${aT} - (${szT}) \\cdot (${aT})'}{(${aT})^2} =`,
            `= \\frac{${zar(dSz)} \\cdot ${aT} - (${szT}) \\cdot ${e ? aT : `(${aT} \\cdot \\ln ${p.a})`}}{${a2}}`,
          ],
        },
        {
          cim: 'Kiemelés és egyszerűsítés', miert: 'Az eredményen most is alakíthatunk. A számlálóban kiemelhetünk, majd utána egyszerűsíteni lehet.',
          sorok: [`${nev}'(x) = \\frac{${aT}${zar(mar)}}{${a2}} = ${dT}`],
        },
      ],
    });
  }

  /* ---------- u/ⁿ√x [B minta (a)] ---------- */
  const SZ3 = {
    arctg: { T: `${ARCTG}x`, dT: '\\frac{1}{1+x^2}', nevezo: '1+x^2', S: 'arctg(x)', dS: '1/(1 + x^2)' },
    ln: { T: '\\ln x', dT: '\\frac{1}{x}', nevezo: 'x', S: 'ln(x)', dS: '1/x' },
    tg: { T: `${TG}x`, dT: '\\frac{1}{\\cos^2 x}', nevezo: '\\cos^2 x', S: 'tg(x)', dS: '1/cos(x)^2', szuk: true },
    sin: { T: '\\sin x', dT: '\\cos x', S: 'sin(x)', dS: 'cos(x)' },
    cos: { T: '\\cos x', dT: '-\\sin x', neg: true, S: 'cos(x)', dS: '-sin(x)' },
  };
  function tGyokNevezo(p, o = {}) {
    const nev = o.nev || 'f', [g, h] = betuk(nev)[0], U = SZ3[p.u], G = gyok(p.n);
    const fT = `\\frac{${U.T}}{${G.T}}`, behU = U.neg ? `(${U.dT})` : U.dT;
    const t1 = U.nevezo ? `\\frac{${G.T}}{${U.nevezo}}` : U.neg ? `-${G.T} \\cdot \\sin x` : `${G.T} \\cdot ${U.dT}`;
    const dT = `\\frac{${t1} - \\frac{${U.T}}{${G.dNev}}}{${G.negyzet}}`;
    const eleje = `\\frac{${behU} \\cdot ${G.T} - ${U.T} \\cdot `;
    return kesz({
      ...o, fT, fS: `${U.S}/${G.S}`, dT, dS: `((${U.dS})*${G.S} - ${U.S}/${G.dNevS})/${G.negyzetS}`,
      rossz: [`((${U.dS})*${G.S} + ${U.S}/${G.dNevS})/${G.negyzetS}`, `(${U.dS})/(${G.dS})`],
      tart: U.szuk ? [0.3, 1.3] : [0.4, 3], nez: U.szuk ? [0.1, 1.45] : [0.1, 4], csalad: 'tört: u/ⁿ√x', tipp: tTipp(g, h),
      lepesek: [
        {
          cim: 'A tört deriválási szabálya', miert: tMiert(g, h, true),
          sorok: [
            `${nev}'(x) = \\left(${fT}\\right)' = \\frac{(${U.T})' \\cdot ${G.T} - ${U.T} \\cdot (${G.T})'}{(${G.T})^2} =`,
            `= ${eleje}(${G.T})'}{${G.negyzet}}`,
          ],
        },
        { cim: 'A gyök deriváltja', miert: `Maradt egy olyan részletünk, ahol még deriválni kell: $${G.T}$.${GYOK_MONDAT}`, sorok: G.sorok, chip: G.chip },
        {
          cim: 'Vissza az eredeti függvényhez', miert: 'Helyettesítsük ezt be az eredeti függvény deriváltjába.',
          sorok: [`${nev}'(x) = ${eleje}${G.dT}}{${G.negyzet}} =`, `= ${dT}`],
        },
      ],
    });
  }

  /* ---------- (ⁿ√x ± xᵐ)/v, v = ln x vagy sin x [D minta (b)] ---------- */
  const NEV4 = {
    ln: { T: '\\ln x', n2: '\\ln^2 x', dT: '\\frac{1}{x}', S: 'ln(x)', dS: '(1/x)', tart: [1.3, 3.5], nez: [1.15, 4] },
    sin: { T: '\\sin x', n2: '\\sin^2 x', dT: '\\cos x', S: 'sin(x)', dS: 'cos(x)', tart: [0.4, 2.6], nez: [0.2, 2.9] },
  };
  function tGyokSzamlalo(p, o = {}) {
    const nev = o.nev || 'f', [g, h] = betuk(nev)[0], V = NEV4[p.v], G = gyok(p.n), m = p.m;
    const szT = `${G.T} ${p.elo} x^${m}`, dSz = `${G.dT} ${p.elo} ${m}${xp(m - 1)}`;
    const szS = `${G.S} ${p.elo} x^${m}`, dSzS = `${G.dS} ${p.elo} ${m}*x^${m - 1}`;
    const fT = `\\frac{${szT}}{${V.T}}`;
    const dT = `\\frac{\\left(${dSz}\\right) \\cdot ${V.T} - (${szT}) \\cdot ${V.dT}}{${V.n2}}`;
    return kesz({
      ...o, fT, fS: `(${szS})/${V.S}`, dT, dS: `((${dSzS})*${V.S} - (${szS})*${V.dS})/${V.S}^2`,
      rossz: [`((${dSzS})*${V.S} + (${szS})*${V.dS})/${V.S}^2`, `(${dSzS})/${V.dS}`],
      tart: V.tart, nez: V.nez, csalad: 'tört: (ⁿ√x ± xᵐ)/v', tipp: tTipp(g, h),
      lepesek: [
        {
          cim: 'A tört deriválási szabálya', miert: tMiert(g, h, true),
          sorok: [
            `${nev}'(x) = \\left(${fT}\\right)' = \\frac{(${szT})' \\cdot ${V.T} - (${szT}) \\cdot (${V.T})'}{(${V.T})^2} =`,
            `= \\frac{(${szT})' \\cdot ${V.T} - (${szT}) \\cdot ${V.dT}}{${V.n2}}`,
          ],
        },
        {
          cim: 'A számláló deriváltja', miert: `Maradt egy olyan részletünk, ahol még deriválni kell: $${szT}$.${GYOK_MONDAT}`,
          sorok: [...G.sorok, sz('Így a számláló deriváltja:'), `(${szT})' = ${dSz}`], chip: `(${szT})' = ${dSz}`,
        },
        { cim: 'Vissza az eredeti függvényhez', miert: 'Helyettesítsük ezt be az eredeti függvény deriváltjába.', sorok: [`${nev}'(x) = ${dT}`] },
      ],
    });
  }

  /* =====================================================================
     Összetett függvény [GY8M 5., 6., 10.]
     ===================================================================== */
  const lSzabaly = (g, h) => `\\big(${g}(${h}(x))\\big)' = ${g}'\\big(${h}(x)\\big) \\cdot ${h}'(x)`;
  const lTipp = (g, h) => `Az összetett függvény deriváltja: $${lSzabaly(g, h)}$.`;
  const HATV = { 2: 'a négyzetre emelés', 3: 'a harmadik hatványra emelés', 4: 'a negyedik hatványra emelés', 5: 'az ötödik hatványra emelés' };
  const FN = { sin: '\\sin', cos: '\\cos', tg: TG };
  const KLN = { x: '\\ln x', T: (u) => `\\ln(${u})`, dx: '\\frac{1}{x}', d: (u) => `\\frac{1}{${u}}`, S: (u) => `ln(${u})` };

  /** ax + b; b egész, 'pi' vagy '-pi'. A negatív a hátra kerül, ha lehet: 3 - 2x. */
  function lin(a, b) {
    const bp = b === 'pi' ? [1, '\\pi', 'pi', Math.PI] : b === '-pi' ? [-1, '\\pi', 'pi', -Math.PI] : [b, '', '', b];
    const hatul = a < 0 && bp[0] > 0, tx = [a, 'x'], tb = [bp[0], bp[1]];
    const sx = `${Math.abs(a)}*x`, sb = bp[2] || String(Math.abs(bp[0]));
    return {
      a, T: SEG.osszeg(hatul ? [tb, tx] : [tx, tb]), nulla: -bp[3] / a,
      S: hatul ? `${sb} - ${sx}` : `${a < 0 ? '-' : ''}${sx} ${bp[0] < 0 ? '-' : '+'} ${sb}`,
    };
  }

  /* ---------- Egyszerű összetett függvény: sin(2x+1), e^{x²+3}, ln(3x+2) [GY8M 5.] ---------- */
  function lEgyszeru(p, o = {}) {
    const nev = o.nev || 'f', [g, h] = betuk(nev)[0], K = p.fn === 'ln' ? KLN : KUL[p.fn];
    const B = p.negyzet ? { T: `x^2 + ${p.c}`, S: `x^2 + ${p.c}`, c: 2, x: 'x' } : { ...lin(p.a, p.b), c: p.a, x: '' };
    const u = B.T, fT = K.T(u), cc = K.neg ? -B.c : B.c, dU = `${B.c}${B.x}`, mS = (c) => `(${c}${B.x ? '*x' : ''})`;
    let dT, dS, rossz;
    if (p.fn === 'ln') { dT = `\\frac{${dU}}{${u}}`; dS = `${mS(B.c)}/(${B.S})`; rossz = [`1/(${B.S})`]; }
    else {
      const mag = p.fn === 'exp' ? `e^{${u}}` : `\\${K.co}(${u})`, magS = p.fn === 'exp' ? `e^(${B.S})` : `${K.co}(${B.S})`;
      dT = `${cc}${B.x}${B.x ? ' \\cdot ' : ''}${mag}`; dS = `${mS(cc)}*${magS}`; rossz = [`${K.neg ? '-' : ''}${magS}`, `${mS(-cc)}*${magS}`];
    }
    return kesz({
      ...o, fT, fS: K.S(B.S), dT, dS, rossz, tipp: lTipp(g, h),
      tart: p.fn === 'ln' ? [0.2, 2.5] : [-1.5, 1.5], nez: p.fn === 'ln' ? [0.05, 3] : [-2, 2], csalad: 'összetett: egyszerű',
      lepesek: [
        {
          cim: 'Külső és belső függvény',
          miert: `Most egy összetett függvény deriválása a feladat. Ahhoz, hogy alkalmazhassuk a rájuk vonatkozó $${lSzabaly(g, h)}$ szabályt, először el kell döntenünk, hogy mi a külső, és mi a belső függvény.`,
          sorok: [
            sz(`Külső függvény: $${g}(x) = ${K.x}$.`), sz(`Belső függvény: $${h}(x) = ${u}$.`),
            sz('A szabály alkalmazásához mindkettőnek a deriváltjára szükségünk van.'),
            `${g}'(x) = (${K.x})' = ${K.dx}`, `${h}'(x) = (${u})' = ${dU}`,
          ],
        },
        {
          cim: 'Helyettesítés a szabályba', miert: 'Ezután helyettesítünk a szabályba.',
          sorok: [`${nev}'(x) = (${fT})' = ${K.d(u)} \\cdot (${u})' =`, `= ${K.d(u)} \\cdot ${SEG.par(dU)} = ${dT}`],
          megj: 'A szabály alkalmazása formálisan azt jelenti, hogy a külső függvény deriváltjában a változó helyére a belső függvényt helyettesítjük, majd ezt még megszorozzuk a belső függvény deriváltjával.',
        },
      ],
    });
  }

  /* ---------- Többszörösen összetett függvény: a közös váz [GY8M 6.] ---------- */
  const TOBBSZ = 'Most is összetett függvény szerepel, de nem csak két függvényből áll a kompozíció. Az ilyen függvényeket nevezzük többszörösen összetett függvényeknek. '
    + 'Ilyenkor is az összetett függvényekre vonatkozó szabályt használhatjuk. A függvényt felbontjuk külső és belső függvényre úgy, hogy a külső függvény ne legyen összetett. Ha a belső még az, nem baj. '
    + 'Ezután alkalmazzuk a szabályt. Amikor szorozni kell a belső függvény deriváltjával, akkor azt újra felbontjuk külső és belső függvényre, és újra használjuk a deriválási szabályt.';
  const KIJELOL = 'Vesszük a külső függvény deriváltját, a változó helyére a belső függvényt írjuk, majd szorzunk a belső függvény deriváltjával. A belső függvény deriválását egyelőre csak kijelöljük, s majd később hajtjuk végre azt.';

  function tobbsz(o) {
    const nev = o.nev || 'f', [[g, h], [k, l]] = betuk(nev);
    return kesz({
      ...o, tipp: lTipp(g, h),
      lepesek: [
        {
          cim: 'Külső és belső függvény', miert: TOBBSZ,
          sorok: [
            sz('A külső függvény meghatározásához célszerű egy kicsit más alakban felírni a függvényt.'),
            `${nev}(x) = ${o.fT} = ${o.alt}`,
            sz(`Ebből az alakból jól látszik, hogy a hozzárendelések sorában ${o.utolso} az utolsó. Ezért a felbontás a következő:`),
            sz(`Külső függvény: $${g}(x) = ${o.gx}$.`), sz(`Belső függvény: $${h}(x) = ${o.hx}$.`),
          ],
        },
        {
          cim: 'A külső függvény deriváltja', miert: 'A külső függvény deriváltja könnyen meghatározható.',
          sorok: [
            `${g}'(x) = (${o.gx})' = ${o.gdx}`,
            sz(`Ebből elkezdhetjük felírni ${SEG.nv(`${nev}(x)`)} függvény deriváltját. ${KIJELOL}`),
            `${nev}'(x) = (${o.fZ})' = ${o.kd} \\cdot (${o.hx})'`,
          ],
        },
        {
          cim: 'A belső függvény deriváltja', miert: 'Mivel a belső függvény még összetett, ezért deriválásához felbontjuk külső és belső függvényre.',
          sorok: [
            sz(`Külső függvény: $${k}(x) = ${o.kx}$.`), sz(`Belső függvény: $${l}(x) = ${o.lx}$.`),
            sz('Állítsuk elő ezen két függvény deriváltját.'),
            `${k}'(x) = (${o.kx})' = ${o.kdx}`, `${l}'(x) = (${o.lx})' = ${o.ldx}`,
            sz(`Ezekből felírhatjuk ${SEG.nv(`${h}(x) = ${o.hx}`)} függvény deriváltját.`),
            ...SEG.lanc(`${h}'(x) = (${o.hx})'`, o.hLanc, 2),
          ],
          chip: `(${o.hx})' = ${o.hd}`,
        },
        {
          cim: 'Vissza az eredeti függvényhez', miert: 'Ezzel a részeredménnyel térjünk vissza az eredeti függvény deriváltjához.',
          sorok: [`${nev}'(x) = ${o.kd} \\cdot (${o.hx})' = ${o.kd} \\cdot ${SEG.par(o.hd)} =`, `= ${o.dT}`],
        },
      ],
    });
  }

  /* ---------- sinⁿ(ax + b), cosⁿ(ax + b) [GY8M 6.; A minta (c)] ---------- */
  function lTrigHatvany(p, o = {}) {
    const K = KUL[p.fn], n = p.n, U = lin(p.a, p.b), u = U.T, cf = K.neg ? -p.a : p.a;
    const trig = (m) => (m === 1 ? `\\${p.fn}(${u})` : `\\${p.fn}^${m}(${u})`), co = `\\${K.co}(${u})`;
    const hd = `${cf}${co}`, sS = `${p.fn}(${U.S})`, cS = `${K.co}(${U.S})`, hat = n === 2 ? sS : `${sS}^${n - 1}`;
    return tobbsz({
      ...o, fT: trig(n), alt: `(${trig(1)})^${n}`, fZ: trig(n), utolso: HATV[n],
      gx: `x^${n}`, gdx: `${n}${xp(n - 1)}`, hx: trig(1), kd: `${n}${trig(n - 1)}`,
      kx: K.x, kdx: K.dx, lx: u, ldx: String(p.a),
      hLanc: [`${K.d(u)} \\cdot (${u})'`, `${K.d(u)} \\cdot ${SEG.par(String(p.a))}`, hd], hd,
      dT: `${n * cf}${trig(n - 1)} \\cdot ${co}`,
      fS: `${sS}^${n}`, dS: `(${n * cf})*${hat}*${cS}`, rossz: [`${n}*${hat}*${cS}`, `(${-n * cf})*${hat}*${cS}`],
      tart: [-1.5, 1.5], nez: [-2, 2], csalad: 'összetett: trigⁿ(ax + b)',
    });
  }

  /* ---------- sin(ax + b)ⁿ, cos(ax + b)ⁿ, tg(ax + b)ⁿ [B és D minta (c)] ---------- */
  function lHatvanyBelul(p, o = {}) {
    const K = KUL[p.fn], n = p.n, a = p.a, U = lin(a, p.b), u = U.T;
    const pu = (m) => (m === 1 ? `(${u})` : `(${u})^${m}`), puS = (m) => (m === 1 ? `(${U.S})` : `(${U.S})^${m}`);
    const hd = `${n * a}${pu(n - 1)}`, hdS = `${n * a}*${puS(n - 1)}`, bS = puS(n);
    const dT = p.fn === 'tg' ? `\\frac{${hd}}{\\cos^2(${pu(n)})}` : `${K.neg ? '-' : ''}${hd} \\cdot \\${K.co}(${pu(n)})`;
    const dS = p.fn === 'tg' ? `${hdS}/cos(${bS})^2` : `${K.neg ? '-' : ''}${hdS}*${K.co}(${bS})`;
    const rossz = p.fn === 'tg' ? [`1/cos(${bS})^2`, `${n}*${puS(n - 1)}/cos(${bS})^2`] : [`${K.neg ? '-' : ''}${K.co}(${bS})`, `${K.neg ? '-' : ''}${n}*${puS(n - 1)}*${K.co}(${bS})`];
    const f = 0.9 / a, fn = (p.fn === 'tg' ? 1.05 : 1.3) / a;
    return tobbsz({
      ...o, fT: `${FN[p.fn]}(${u})^${n}`, alt: K.T(pu(n)), fZ: K.T(pu(n)), utolso: K.nev,
      gx: K.x, gdx: K.dx, hx: pu(n), kd: K.d(pu(n)),
      kx: `x^${n}`, kdx: `${n}${xp(n - 1)}`, lx: u, ldx: String(a),
      hLanc: [`${n}${pu(n - 1)} \\cdot (${u})'`, `${n}${pu(n - 1)} \\cdot ${a}`, hd], hd,
      dT, fS: K.S(bS), dS, rossz,
      tart: [U.nulla - f, U.nulla + f], nez: [U.nulla - fn, U.nulla + fn], csalad: 'összetett: trig((ax + b)ⁿ)',
    });
  }

  /* ---------- log_aᵖ xⁿ, lnᵖ xⁿ [C minta (c)] ---------- */
  function lLogHatvany(p, o = {}) {
    const e = p.a === 'e', n = p.n, pp = p.p, L = e ? '\\ln' : `\\log_${p.a}`;
    const arg = `x^${n}`, logm = (m) => (m === 1 ? `${L}(${arg})` : `${L}^${m}(${arg})`);
    const nevezo = (t) => (e ? t : `${t} \\cdot \\ln ${p.a}`), hd = `\\frac{${n}}{${nevezo('x')}}`;
    const LS = e ? `ln(x^${n})` : `(ln(x^${n})/ln(${p.a}))`, lna = e ? '' : `*ln(${p.a})`, hat = pp === 2 ? LS : `${LS}^${pp - 1}`;
    return tobbsz({
      ...o, fT: `${L}^${pp} ${arg}`, alt: `(${logm(1)})^${pp}`, fZ: `${L}^${pp} ${arg}`, utolso: HATV[pp],
      gx: `x^${pp}`, gdx: `${pp}${xp(pp - 1)}`, hx: logm(1), kd: `${pp}${logm(pp - 1)}`,
      kx: `${L} x`, kdx: `\\frac{1}{${nevezo('x')}}`, lx: arg, ldx: `${n}${xp(n - 1)}`,
      hLanc: [`\\frac{1}{${nevezo(arg)}} \\cdot (${arg})'`, `\\frac{1}{${nevezo(arg)}} \\cdot ${n}${xp(n - 1)}`, hd], hd,
      dT: `\\frac{${pp * n}${logm(pp - 1)}}{${nevezo('x')}}`,
      fS: `${LS}^${pp}`, dS: `${pp * n}*${hat}/(x${lna})`, rossz: [`${pp}*${hat}/(x${lna})`, `${pp}*${hat}`],
      tart: [0.4, 3], nez: [0.15, 4], csalad: 'összetett: logᵖ xⁿ',
    });
  }

  /* ---------- sin(xⁿ·ln x), cos(xⁿ·ln x) [GY8M 10.; B minta (b)] ---------- */
  function lSzorzatBelul(p, o = {}) {
    const nev = o.nev || 'f', [g, h] = betuk(nev)[0], K = KUL[p.fn], n = p.n;
    const bel = `x^${n} \\cdot \\ln x`, kd = K.d(bel), x1 = xp(n - 1), hd = `${x1}(${n}\\ln x + 1)`;
    const dT = `${K.neg ? '-' : ''}${hd} \\cdot \\${K.co}(${bel})`, belS = `x^${n}*ln(x)`, hdS = `x^${n - 1}*(${n}*ln(x) + 1)`;
    return kesz({
      ...o, fT: K.T(bel), fS: K.S(belS), dT, dS: `${K.neg ? '-' : ''}${hdS}*${K.co}(${belS})`,
      rossz: [`${K.neg ? '-' : ''}${K.co}(${belS})`, `${K.neg ? '-' : ''}${n}*x^${n - 1}*(1/x)*${K.co}(${belS})`],
      tart: [0.4, 2.2], nez: [0.1, n === 2 ? 2.6 : 2.2], csalad: 'összetett: trig(xⁿ·ln x)', tipp: lTipp(g, h),
      lepesek: [
        {
          cim: 'Az összetett függvény deriválási szabálya',
          miert: 'Most egy olyan összetett függvényről van szó, melynek belső függvénye egy szorzat. Elsőként tehát az összetett függvények deriválási szabályát alkalmazzuk, majd utána a belső függvényre a szorzat deriválási szabályát.',
          sorok: [
            sz(`Külső függvény: $${g}(x) = ${K.x}$.`), sz(`Belső függvény: $${h}(x) = ${bel}$.`),
            sz(`A külső függvény deriváltja: $${g}'(x) = (${K.x})' = ${K.dx}$.`),
            sz('Alkalmazzuk ezután az összetételre a szabályt, a belső függvény deriválását csak jelöljük ki.'),
            `${nev}'(x) = (${K.T(bel)})' = ${kd} \\cdot (${bel})'`,
          ],
        },
        {
          cim: 'A belső függvény deriváltja',
          miert: 'Ezután foglalkozzunk azzal a résszel, ahol még deriválás szerepel. Itt használjuk a szorzatra vonatkozó szabályt. A deriválás után rögtön alakítsunk is az eredményen.',
          sorok: [
            `(${bel})' = (x^${n})' \\cdot \\ln x + x^${n} \\cdot (\\ln x)' =`,
            `= ${n}${x1} \\cdot \\ln x + x^${n} \\cdot \\frac{1}{x} = ${n}${x1}\\ln x + ${x1} = ${hd}`,
          ],
          chip: `(${bel})' = ${hd}`,
        },
        {
          cim: 'Vissza az eredeti feladathoz', miert: 'Térjünk vissza az eredeti feladatunkhoz ezzel a részeredménnyel.',
          sorok: [`${nev}'(x) = ${kd} \\cdot (${bel})' = ${kd} \\cdot ${hd} =`, `= ${dT}`],
        },
      ],
    });
  }

  /* ---------- Generátorok ---------- */
  function genTort(r) {
    const t = SEG.sulyos(r, [{ w: 40, k: 'alap' }, { w: 30, k: 'nevezo' }, { w: 30, k: 'szamlalo' }]).k;
    if (t === 'alap') return tPolyAlap({ n: r.int(2, 4), elo: r.pick(['+', '-']), u: r.pick(['ln', 'ln', 'sin', 'cos', 'arctg']), a: r.pick([2, 3, 5, 'e']) });
    if (t === 'nevezo') return tGyokNevezo({ u: r.pick(['arctg', 'ln', 'tg', 'sin', 'cos']), n: r.pick([2, 3, 4, 5]) });
    return tGyokSzamlalo({ n: r.pick([2, 3, 4, 5]), elo: r.pick(['+', '-']), m: r.int(2, 4), v: r.pick(['ln', 'ln', 'sin']) });
  }
  function genLanc(r) {
    const t = SEG.sulyos(r, [{ w: 20, k: 'egy' }, { w: 25, k: 'trigh' }, { w: 25, k: 'belul' }, { w: 15, k: 'log' }, { w: 15, k: 'szorzat' }]).k;
    const a = () => r.sign() * r.int(2, 5);
    if (t === 'egy') {
      const fn = r.pick(['sin', 'cos', 'exp', 'ln']);
      if (r.chance(0.35)) return lEgyszeru({ fn, negyzet: true, c: r.int(1, 5) });
      if (fn === 'ln') return lEgyszeru({ fn, a: r.int(2, 5), b: r.int(1, 5) });
      return lEgyszeru({ fn, a: fn === 'exp' ? r.sign() * r.int(2, 3) : a(), b: r.nz(-5, 5) });
    }
    if (t === 'trigh') return lTrigHatvany({ fn: r.pick(['sin', 'cos']), n: r.int(2, 5), a: a(), b: r.nz(-5, 5) });
    if (t === 'belul') return lHatvanyBelul({ fn: r.pick(['sin', 'cos', 'tg']), n: r.int(2, 4), a: r.int(2, 5), b: r.chance(0.25) ? r.pick(['pi', '-pi']) : r.nz(-5, 5) });
    if (t === 'log') return lLogHatvany({ a: r.pick([2, 3, 5, 'e']), p: r.int(2, 3), n: r.int(2, 4) });
    return lSzorzatBelul({ fn: r.pick(['sin', 'cos']), n: r.int(2, 3) });
  }

  MAT.tipus({
    id: 'dtort', vf: 3, resz: 'b', nev: 'Tört deriválása', rovid: 'Hányadosszabály', het: 8, pont: 4,
    leiras: 'Tört deriválása; a számlálóban vagy a nevezőben gyök is lehet.', gen: genTort,
  });
  MAT.tipus({
    id: 'dlanc', vf: 3, resz: 'c', nev: 'Összetett függvény deriválása', rovid: 'Láncszabály, többszörös összetétel', het: 8, pont: 4,
    leiras: 'Egyszerű és többszörösen összetett függvény deriválása; a belső függvény szorzat is lehet.', gen: genLanc,
  });

  /* ---------- A négy mintavizsga 3. feladata: f (a), g (b), h (c) ---------- */
  MAT.minta = MAT.minta || {};
  const harom = (a, b, c) => [{ ...a, resz: 'a' }, { ...b, resz: 'b' }, { ...c, resz: 'c' }];
  const F = { nev: 'f', minta: true }, G = { nev: 'g', minta: true }, H = { nev: 'h', minta: true };
  MAT.minta.A3 = () => harom(D.szGyokTrig({ n: 5, fn: 'cos', k: 3 }, F), tPolyAlap({ n: 2, elo: '-', u: 'ln', a: 2 }, G), lTrigHatvany({ fn: 'sin', n: 4, a: -2, b: 3 }, H));
  MAT.minta.B3 = () => harom(tGyokNevezo({ u: 'arctg', n: 3 }, F), lSzorzatBelul({ fn: 'sin', n: 2 }, G), lHatvanyBelul({ fn: 'tg', n: 4, a: 5, b: -2 }, H));
  MAT.minta.C3 = () => harom(D.hatvany({ alak: 'gyokben', c: 3, p: 1, n: 3 }, F), D.szExpOsszeg({ k: 2, u: 'tg', elo: '-', c: 'pi' }, G), lLogHatvany({ a: 2, p: 2, n: 2 }, H));
  MAT.minta.D3 = () => harom(D.szAlapTrig({ a: 3, fn: 'sin', k: 6 }, F), tGyokSzamlalo({ n: 5, elo: '-', m: 3, v: 'ln' }, G), lHatvanyBelul({ fn: 'sin', n: 4, a: 2, b: 'pi' }, H));
})();
