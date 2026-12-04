/* 3. feladat (1. rész): deriválás — hatványra hozás és szorzat.
   A mondatok és a menet Lukács Antal „Gyakorlat, 8. hét, megoldás” anyagából [GY8M] valók, szó szerint:
   hatványra hozás [GY8M 1., 2.], szorzat [GY8M 3., 8., 11.], gyök deriválása [GY8M 8.], kiemelés [GY8M 3., 11.].
   Családok a mintavizsgák szerint: ⁵√x·cos 3x (A), 3/∛(x√x) és e^{2x}(tg x − π) (C), 3ˣ·sin 6x (D).
   A képleteket kézzel írt TeX adja a tanár írásmódjával; a kiírt deriváltat a motor számszerűen ellenőrzi.
   SAJÁT (nincs forrás): a lépések címe, a záró megjegyzés az ábráról, a konstans tag megjegyzése.
   A tört és az összetett függvény a derival2.js-ben van; a közös segédek: MAT._der. */
(function () {
  'use strict';
  const { M, MAT, SEG } = window;
  const Q = M.Q;
  const sz = SEG.sz, qt = SEG.qt, qs = SEG.qs, egyh = SEG.egyh;
  const egyedi = (l) => l.filter((t, i) => t != null && (!i || t !== l[i - 1]));
  const TG = '\\operatorname{tg}', CTG = '\\operatorname{ctg}', ARCTG = '\\operatorname{arctg}';
  /** A szabályok betűi; ha a függvény neve g vagy h (mintavizsga), a k–l és a p–q pár jön. */
  const betuk = (nev) => (nev === 'f' ? [['g', 'h'], ['k', 'l']] : [['k', 'l'], ['p', 'q']]);
  const zar = (t) => (t.includes('\\frac') ? `\\left(${t}\\right)` : `(${t})`);
  const beh = (t) => (t.z ? zar(t.dT) : t.dT);
  const lancSor = (l) => l.map((t, i) => `= ${t}${i < l.length - 1 ? ' =' : ''}`);

  /* ---------- A kész feladat: önellenőrzés, válaszmező, ábra ---------- */
  function kesz(o) {
    const nev = o.nev || 'f';
    const f = SEG.fv(o.fS), d = SEG.fv(o.dS), [ta, tb] = o.tart;
    SEG.derivOk(f, d, [1, 2, 3, 4, 5].map((i) => ta + ((tb - ta) * i) / 6), o.csalad);
    const [xa, xb] = o.nez || o.tart;
    const lep = o.lepesek, ut = lep[lep.length - 1];
    ut.eredmeny = `${nev}'(x) = ${o.dT}`;
    ut.abra = (G) => G.fn(d, { k: 'k2', id: 'fd' });
    ut.megj = (ut.megj ? ut.megj + ' ' : '') + 'Az ábrán a kék görbe a függvény, a narancssárga a deriváltja: ahol a függvény nő, ott a derivált pozitív.';
    return {
      szoveg: o.minta ? `$\\displaystyle ${nev}(x) = ${o.fT}$` : `Határozza meg az alábbi függvény deriváltját!$$${nev}(x) = ${o.fT}$$`,
      valaszok: [{ tipus: 'kif', nev: `${nev}'(x) =`, helyes: M.parse(o.dS), tex: o.dT, tart: o.tart, be: o.dS, rossz: o.rossz || [] }],
      tipp: o.tipp, lepesek: lep,
      graf: MAT.nezet([f, d], xa, xb), alap: (G) => G.fn(f, { k: 'k1' }),
      csalad: o.csalad, param: { tipus: 'deriv', fS: o.fS, tart: o.tart },
    };
  }

  /* ---------- Gyök: ⁿ√x és a deriváltja [GY8M 8.] ---------- */
  const gyT = (n, b) => (n === 2 ? `\\sqrt{${b}}` : `\\sqrt[${n}]{${b}}`);
  const xp = (k) => (k === 1 ? 'x' : `x^${k}`);
  function gyok(n) {
    const T = gyT(n, 'x'), gy = n === 2 ? T : gyT(n, xp(n - 1));
    const hat = `x^{1/${n}}`, dHat = `\\frac{1}{${n}}x^{-${n - 1}/${n}}`;
    const dNev = `${n}${gy}`, dT = `\\frac{1}{${dNev}}`;
    return {
      n, T, hat, dT, dNev, S: `x^(1/${n})`, dS: `(1/${n})*x^(-${n - 1}/${n})`, dNevS: `(${n}*x^(${n - 1}/${n}))`,
      negyzet: n === 2 ? 'x' : n === 4 ? '\\sqrt{x}' : gyT(n, 'x^2'), negyzetS: `x^(2/${n})`,
      sorok: [
        `${T} = ${hat}`, sz('Ennek deriváltja:'), `(${T})' = (${hat})' = ${dHat}`,
        sz('Ezt gyakran inkább gyökös formában írjuk.'),
        `(${T})' = ${dHat} = \\frac{1}{${n}} \\cdot \\frac{1}{${gy}} = ${dT}`,
      ],
      chip: `(${T})' = ${dT}`,
    };
  }
  const GYOK_MONDAT = ' A gyököket át kell írni törtkitevős alakra, s abból lehet deriválni.';

  /* ---------- Külső függvények (a levezetésben az argumentum zárójelben: cos(3x)) ---------- */
  const KUL = {
    sin: { x: '\\sin x', T: (u) => `\\sin(${u})`, V: (u) => `\\sin ${u}`, dx: '\\cos x', d: (u) => `\\cos(${u})`, S: (u) => `sin(${u})`, co: 'cos', nev: 'a szinusz' },
    cos: { x: '\\cos x', T: (u) => `\\cos(${u})`, V: (u) => `\\cos ${u}`, dx: '-\\sin x', d: (u) => `-\\sin(${u})`, neg: true, S: (u) => `cos(${u})`, co: 'sin', nev: 'a koszinusz' },
    tg: { x: `${TG}x`, T: (u) => `${TG}(${u})`, V: (u) => `${TG}${u}`, dx: '\\frac{1}{\\cos^2 x}', d: (u) => `\\frac{1}{\\cos^2(${u})}`, S: (u) => `tg(${u})`, nev: 'a tangens' },
    exp: { x: 'e^x', T: (u) => `e^{${u}}`, V: (u) => `e^{${u}}`, dx: 'e^x', d: (u) => `e^{${u}}`, S: (u) => `e^(${u})` },
  };

  /** Összetett tényező kx belső függvénnyel: sin(6x), cos(3x), e^{2x} — a részletezés a [GY8M 8.] szerint. */
  function lancLin(fn, k, [g, h], hanyadik) {
    const K = KUL[fn], u = `${k}x`, T = K.T(u);
    const dT = fn === 'exp' ? `${k}e^{${u}}` : `${K.neg ? '-' : ''}${k}\\${K.co}(${u})`;
    return {
      T, V: K.V(u), kind: 'lanc', dT, z: !!K.neg,
      reszlet: [
        sz(`Külső függvény: $${g}(x) = ${K.x}$.`), sz(`Belső függvény: $${h}(x) = ${u}$.`), sz('Ezeknek a deriváltjai:'),
        `${g}'(x) = (${K.x})' = ${K.dx}`, `${h}'(x) = (${u})' = ${k}`,
        sz(`Ezek alapján ${hanyadik} tényező deriváltja:`),
        `(${T})' = ${K.d(u)} \\cdot ${k} = ${dT}`,
      ],
      chip: `(${T})' = ${dT}`,
    };
  }

  /* =====================================================================
     Hatványra hozás [GY8M 1., 2.; C minta (a)]
     ===================================================================== */
  const kt = (q) => (q.q === 1 ? String(q.p) : `${q.p}/${q.q}`);
  const xh = (q) => (q.q === 1 && q.p === 1 ? 'x' : `x^{${kt(q)}}`);
  const cx = (c, q) => `${egyh(c)}${xh(q)}`;

  function hatvany(p, o = {}) {
    const nev = o.nev || 'f';
    let fT, fS, r, c = Q(1), atal, mi, csalad;
    if (p.alak === 'szorzat') { // xᵖ·ⁿ√x
      r = Q(p.p * p.n + 1, p.n); csalad = 'hatvány: xᵖ·ⁿ√x';
      fT = `${xp(p.p)} \\cdot ${gyT(p.n, 'x')}`; fS = `x^${p.p}*x^(1/${p.n})`;
      const koz = `${xp(p.p)} \\cdot x^{1/${p.n}}`;
      atal = [`${nev}(x) = ${fT} = ${koz}`, sz('Alakítsuk ezt egyetlen hatvánnyá.'), `${nev}(x) = ${koz} = x^{(${p.p}+1/${p.n})} = ${xh(r)}`];
      mi = 'a szorzatra vonatkozó';
    } else if (p.alak === 'tort') { // xᵖ/ⁿ√x vagy ⁿ√x/xᵖ
      const a = xp(p.p), bh = `x^{1/${p.n}}`;
      r = p.ford ? Q(1 - p.p * p.n, p.n) : Q(p.p * p.n - 1, p.n); csalad = p.ford ? 'hatvány: ⁿ√x/xᵖ' : 'hatvány: xᵖ/ⁿ√x';
      fT = p.ford ? `\\frac{${gyT(p.n, 'x')}}{${a}}` : `\\frac{${a}}{${gyT(p.n, 'x')}}`;
      fS = p.ford ? `x^(1/${p.n})/x^${p.p}` : `x^${p.p}/x^(1/${p.n})`;
      const koz = p.ford ? `\\frac{${bh}}{${a}}` : `\\frac{${a}}{${bh}}`;
      atal = [`${nev}(x) = ${fT} = ${koz}`, sz('A törtet írjuk egyetlen hatványként.'), `${nev}(x) = ${koz} = x^{(${p.ford ? `1/${p.n}-${p.p}` : `${p.p}-1/${p.n}`})} = ${xh(r)}`];
      mi = 'a törtekre vonatkozó';
    } else { // c/ⁿ√(xᵖ·√x)
      c = Q(p.c); csalad = 'hatvány: c/ⁿ√(xᵖ·√x)';
      const bel = Q(2 * p.p + 1, 2), kit = Q.div(bel, p.n), a = xp(p.p), T = (t) => `\\frac{${p.c}}{${t}}`;
      r = Q.neg(kit);
      fT = T(gyT(p.n, `${a}\\sqrt{x}`)); fS = `${p.c}/(x^${p.p}*x^(1/2))^(1/${p.n})`;
      atal = [
        `${nev}(x) = ${fT} = ${T(gyT(p.n, `${a} \\cdot x^{1/2}`))} = ${T(gyT(p.n, `x^{(${p.p}+1/2)}`))} =`,
        `= ${T(gyT(p.n, xh(bel)))} = ${T(`(${xh(bel)})^{1/${p.n}}`)} =`,
        `= ${T(`x^{(${kt(bel)} \\cdot 1/${p.n})}`)} = ${T(xh(kit))}`,
        sz('A törtet írjuk egyetlen hatványként.'),
        `${nev}(x) = ${T(xh(kit))} = ${cx(c, r)}`,
      ];
      mi = 'a törtekre vonatkozó';
    }
    const s = Q.sub(r, 1), cd = Q.mul(c, r), hatv = cx(cd, s), nyers = `${qt(r)}x^{(${kt(r)}-1)}`;
    const sorok = c.p === 1 && c.q === 1
      ? [`${nev}'(x) = (${xh(r)})' = ${nyers} = ${hatv}`]
      : [`${nev}'(x) = (${cx(c, r)})' = ${qt(c)}(${xh(r)})' = ${qt(c)}${zar(nyers)} =`, `= ${hatv}`];
    let dT = hatv;
    if (s.p < 0) {
      dT = `${cd.p < 0 ? '-' : ''}\\frac{${Math.abs(cd.p)}}{${cd.q === 1 ? '' : cd.q}${gyT(s.q, xp(-s.p))}}`;
      sorok.push(sz('Ezt gyakran inkább gyökös formában írjuk.'), `${nev}'(x) = ${hatv} = ${dT}`);
    }
    return kesz({
      ...o, fT, fS, dT, dS: `(${qs(cd)})*x^(${qs(s)})`, tart: [0.4, 3], nez: [0.05, 4], csalad,
      rossz: [`(${qs(cd)})*x^(${qs(r)})`, `(${qs(c)})*x^(${qs(s)})`],
      tipp: `Írja át a függvényt egyetlen hatvánnyá, utána: $(x^n)' = n \\cdot x^{n-1}$.`,
      lepesek: [
        { cim: 'Átalakítás', miert: 'Deriválás előtt célszerű átalakítani a függvényt. A gyök helyett írjunk törtkitevős hatványt.', sorok: atal, chip: `${nev}(x) = ${cx(c, r)}` },
        {
          cim: 'Deriválás',
          miert: 'Ebből az alakból célszerű deriválni, mert így egy elemi alapfüggvényt kell csak deriválnunk. Tudjuk, hogy hatványfüggvény deriváltja a következő:',
          sorok: [`(x^n)' = n \\cdot x^{n-1}`, sz('Ennek alapján a feladatban szereplő függvény deriváltja:'), ...sorok],
          megj: `Természetesen alkalmazhattuk volna ${mi} deriválási szabályt is, de úgy hosszabb lenne a megoldás.`,
        },
      ],
    });
  }

  /* =====================================================================
     Szorzat [GY8M 3., 8., 11.]
     Tényező: { T, Tt? (tényezőként, ha összeg), Td? (kijelölt derivált), kind: 'elemi' | 'gyok' | 'lanc', dT, z? (zárójel kell), reszlet?, chip? }
     ===================================================================== */
  const HOSSZU = 'Olyan szorzatot kell deriválnunk, aminek második tényezője összetett. Ebből következően két deriválási szabályt is kell alkalmaznunk, csak az a kérdés, melyiket kell először, s melyiket másodszor. '
    + 'Általánosságban elmondható, hogy a függvény képzése során későbbi műveletre kell először alkalmaznunk a megfelelő szabályt, s utána arra a műveletre, mely a függvény előállítása során az első volt. '
    + 'Ebben a példában nyilván úgy képezzük a függvényt, hogy elsőként elő kell állítani a második tényezőt, azaz végrehajtani az összetételt, majd utána végezzük el a szorzást. '
    + 'Az összetétel tehát az első, s a szorzás a második művelet a sorban. A deriválás során fordítva kell haladnunk, először a szorzásra vonatkozó szabályt használjuk, majd a megfelelő részen az összetételre vonatkozó szabályt. Ennek alapján a következőket írhatjuk:';
  const ELSO = 'Olyan szorzatot kell deriválnunk, aminek első tényezője összetett. Elsőként alkalmazzuk a szorzat deriválási szabályát.';

  function szorzat(o) {
    const nev = o.nev || 'f', { A, B } = o, [g, h] = betuk(nev)[0];
    const AT = A.Tt || A.T, BT = B.Tt || B.T;
    const szab = `${A.Td || `(${A.T})'`} \\cdot ${BT} + ${AT} \\cdot ${B.Td || `(${B.T})'`}`;
    const veg = egyedi([`${beh(A)} \\cdot ${BT} + ${AT} \\cdot ${beh(B)}`, o.rend]);
    const reszl = [A, B].filter((t) => t.kind !== 'elemi').length;
    const szabaly = `(${g} \\cdot ${h})' = ${g}' \\cdot ${h} + ${g} \\cdot ${h}'`;
    const lep = [];
    if (!reszl) {
      lep.push({
        cim: 'A szorzat deriválási szabálya',
        miert: `Egy szorzatot kell deriválnunk, s most nem tudjuk elkerülni a szorzatra vonatkozó $${szabaly}$ szabály alkalmazását. Ebbe kell most behelyettesítenünk.`,
        sorok: [`${nev}'(x) = (${AT} \\cdot ${BT})' = ${szab} =`, ...lancSor(veg)],
      });
    } else {
      lep.push({ cim: 'A szorzat deriválási szabálya', miert: B.kind === 'lanc' ? HOSSZU : ELSO, sorok: [`${nev}'(x) = (${AT} \\cdot ${BT})' = ${szab}`] });
      [A, B].forEach((t, i) => {
        if (t.kind === 'elemi') return;
        const be = reszl === 2
          ? (i === 0 ? `A szabály használata után két helyen szerepel még deriválás. Nézzük az elsőt: $${t.T}$.` : `Ezután foglalkozzunk a másik olyan részlettel, ahol még deriválni kell: $${t.T}$.`)
          : `${i === 0 ? 'Az első' : 'A második'} tényező deriválását részletezzük.`;
        lep.push({
          cim: i === 0 ? 'Az első tényező deriváltja' : 'A második tényező deriváltja',
          miert: be + (t.kind === 'gyok' ? GYOK_MONDAT : ' Itt szerepel az összetétel, ezért felbontjuk külső és belső függvényre.'),
          sorok: t.reszlet, chip: t.chip,
        });
      });
      lep.push({
        cim: 'Vissza az eredeti függvényhez',
        miert: reszl === 2 ? 'Részeredményeinket felhasználva írjuk fel az eredeti függvény deriváltját.' : 'Térjünk vissza az eredeti függvény deriválásához.',
        sorok: [`${nev}'(x) = ${szab} =`, ...lancSor(veg)], megj: o.megj,
      });
    }
    if (o.kiem) lep.push({ cim: 'Kiemelés', miert: o.kiemMiert || 'A deriváltból kiemelhetünk, így az alábbi alakban is írható.', sorok: [`${nev}'(x) = ${o.kiem}`] });
    return kesz({ ...o, megj: undefined, dT: o.kiem || veg[veg.length - 1], lepesek: lep, tipp: `A szorzat deriváltja: $${szabaly}$.` });
  }

  /* ---------- aˣ·sin(kx), aˣ·cos(kx); a = 'e' is lehet. k = 1: [GY8M 3.], k > 1: D minta (a) ---------- */
  function szAlapTrig(p, o = {}) {
    const nev = o.nev || 'f', e = p.a === 'e', K = KUL[p.fn], k = p.k, elo = K.neg ? '-' : '+';
    const aT = e ? 'e^x' : `${p.a}^x`, aS = e ? 'e^x' : `${p.a}^x`, ln = e ? '' : `\\ln ${p.a} \\cdot `;
    const arg = k === 1 ? ' x' : `(${k}x)`, co = `\\${K.co}${arg}`, uS = `${k}*x`;
    const A = { T: aT, kind: 'elemi', dT: e ? aT : `${aT} \\cdot \\ln ${p.a}`, z: !e };
    const B = k === 1 ? { T: K.x, V: K.x, kind: 'elemi', dT: K.dx, z: !!K.neg } : lancLin(p.fn, k, betuk(nev)[0], 'a második');
    const kk = k === 1 ? '' : e ? `${k}` : `${k} \\cdot `;
    const dS = `${aS}*(${e ? '' : `ln(${p.a})*`}${p.fn}(${uS}) ${elo} ${k}*${K.co}(${uS}))`;
    return szorzat({
      ...o, A, B, fT: `${aT} \\cdot ${B.V}`, fS: `${aS}*${p.fn}(${uS})`, dS,
      rend: `${ln}${aT} \\cdot ${B.T} ${elo} ${kk}${aT} \\cdot ${co}`,
      kiem: `${aT}(${ln}${B.T} ${elo} ${k === 1 ? '' : k}${co})`,
      rossz: [`${aS}*${e ? '' : `ln(${p.a})*`}${k}*${K.co}(${uS})`, `${aS}*(${e ? '' : `ln(${p.a})*`}${p.fn}(${uS}) ${elo === '+' ? '-' : '+'} ${k}*${K.co}(${uS}))`],
      tart: [-1.5, 1.5], nez: [-2.5, 2.5], csalad: k === 1 ? 'szorzat: aˣ·trig x' : 'szorzat: aˣ·trig(kx)',
    });
  }

  /* ---------- ⁿ√x·sin(kx), ⁿ√x·cos(kx) [GY8M 8.; A minta (a)] ---------- */
  function szGyokTrig(p, o = {}) {
    const nev = o.nev || 'f', K = KUL[p.fn], k = p.k, elo = K.neg ? '-' : '+', G = gyok(p.n), u = `(${k}x)`, uS = `${k}*x`;
    const A = { T: G.T, kind: 'gyok', dT: G.dT, reszlet: G.sorok, chip: G.chip };
    const B = lancLin(p.fn, k, betuk(nev)[0], 'a második');
    return szorzat({
      ...o, A, B, fT: `${G.T} \\cdot ${B.V}`, fS: `${G.S}*${p.fn}(${uS})`,
      dS: `${p.fn}(${uS})/${G.dNevS} ${elo} ${k}*${G.S}*${K.co}(${uS})`,
      rend: `\\frac{\\${p.fn}${u}}{${G.dNev}} ${elo} ${k}${G.T} \\cdot \\${K.co}${u}`,
      rossz: [`${K.co}(${uS})*${k}/${G.dNevS}`, `${p.fn}(${uS})/${G.dNevS} ${elo} ${G.S}*${K.co}(${uS})`],
      tart: [0.4, 2.6], nez: [0.05, 3.2], csalad: 'szorzat: ⁿ√x·trig(kx)',
    });
  }

  /* ---------- e^{kx}·(u(x) ± c) [GY8M 11.; C minta (b)] ---------- */
  const TAG = {
    tg: { T: `${TG}x`, d: '\\frac{1}{\\cos^2 x}', S: 'tg(x)', dS: '1/cos(x)^2' },
    ctg: { T: `${CTG}x`, d: '\\frac{1}{\\sin^2 x}', neg: true, S: 'ctg(x)', dS: '1/sin(x)^2' },
    ln: { T: '\\ln x', d: '\\frac{1}{x}', S: 'ln(x)', dS: '1/x' },
    arctg: { T: `${ARCTG}x`, d: '\\frac{1}{1+x^2}', S: 'arctg(x)', dS: '1/(1 + x^2)' },
  };
  function szExpOsszeg(p, o = {}) {
    const nev = o.nev || 'f', U = TAG[p.u], k = p.k, eT = `e^{${k}x}`, elo = U.neg ? '-' : '+';
    const cT = p.c === 'pi' ? '\\pi' : String(p.c), ossz = `${U.T} ${p.elo} ${cT}`, osszS = `${U.S} ${p.elo} ${p.c}`;
    const A = lancLin('exp', k, betuk(nev)[0], 'az első');
    const B = { T: ossz, Tt: `(${ossz})`, Td: `(${ossz})'`, kind: 'elemi', dT: (U.neg ? '-' : '') + U.d, z: !!U.neg };
    return szorzat({
      ...o, A, B, fT: `${eT} \\cdot (${ossz})`, fS: `e^(${k}*x)*(${osszS})`,
      dS: `e^(${k}*x)*(${k}*(${osszS}) ${elo} ${U.dS})`,
      rend: U.neg ? `${k}${eT} \\cdot (${ossz}) - ${eT} \\cdot ${U.d}` : null,
      kiem: `${eT}\\left(${k}(${ossz}) ${elo} ${U.d}\\right)`,
      kiemMiert: `Egy ${U.neg ? 'különbséget' : 'összeget'} kaptunk, amiből $${eT}$ kiemelhető. Az ilyen kiemelési lehetőséggel célszerű élni, tehát hajtsuk végre ezt az átalakítást.`,
      megj: `A második tényezőben ${SEG.nv(cT)} konstans, a deriváltja $0$.`,
      rossz: [`${k}*e^(${k}*x)*(${U.neg ? '-' : ''}${U.dS})`, `e^(${k}*x)*((${osszS}) ${elo} ${U.dS})`],
      tart: [0.3, 1.3], nez: [0.1, 1.45], csalad: 'szorzat: e^{kx}·(u ± c)',
    });
  }

  /* ---------- Generátorok ---------- */
  function genHatvany(r) {
    const t = r.pick(['szorzat', 'tort', 'tort', 'gyokben', 'gyokben']);
    if (t === 'szorzat') return hatvany({ alak: 'szorzat', p: r.int(1, 3), n: r.pick([2, 3, 4, 5]) });
    if (t === 'tort') return hatvany({ alak: 'tort', p: r.int(1, 3), n: r.pick([2, 3, 4, 5]), ford: r.chance(0.5) });
    return hatvany({ alak: 'gyokben', c: r.int(1, 6), p: r.pick([1, 1, 2]), n: r.pick([2, 3, 3, 5]) });
  }
  function genSzorzat(r) {
    const t = SEG.sulyos(r, [{ w: 15, k: 'alap1' }, { w: 30, k: 'alapk' }, { w: 30, k: 'gyok' }, { w: 25, k: 'exp' }]).k;
    const fn = r.pick(['sin', 'cos']);
    if (t === 'alap1') return szAlapTrig({ a: r.pick([2, 3, 5, 'e']), fn, k: 1 });
    if (t === 'alapk') return szAlapTrig({ a: r.pick([2, 3, 3, 5, 'e']), fn, k: r.int(2, 7) });
    if (t === 'gyok') return szGyokTrig({ n: r.pick([2, 3, 4, 5]), fn, k: r.int(2, 6) });
    return szExpOsszeg({ k: r.int(2, 5), u: r.pick(['tg', 'tg', 'ctg', 'ln', 'arctg']), elo: r.pick(['+', '-']), c: r.pick(['pi', 1, 2, 3, 4, 5]) });
  }

  MAT.tipus({
    id: 'dhatvany', vf: 3, resz: 'a', nev: 'Hatványra hozás', rovid: 'Gyökök átírása törtkitevőre', het: 8, pont: 4,
    leiras: 'Gyökös szorzat vagy tört átírása egyetlen hatvánnyá, utána a hatványfüggvény deriválása.', gen: genHatvany,
  });
  MAT.tipus({
    id: 'dszorzat', vf: 3, resz: 'a', nev: 'Szorzat deriválása', rovid: 'Szorzatszabály, kiemelés', het: 8, pont: 4,
    leiras: 'Szorzat deriválása; a tényezők között gyök vagy összetett függvény is lehet.', gen: genSzorzat,
  });

  MAT._der = { kesz, gyok, KUL, lancLin, betuk, zar, beh, egyedi, lancSor, xp, TG, CTG, ARCTG, GYOK_MONDAT, hatvany, szAlapTrig, szGyokTrig, szExpOsszeg };
})();
