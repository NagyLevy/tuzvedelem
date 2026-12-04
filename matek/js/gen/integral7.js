/* 7. feladat (a)–(b): parciális integrálás és integrálás helyettesítéssel.
   A menet és a mondatok Lukács Antal megoldásait követik:
   [G2M F7] polinom · sin x, [G2M F8–F9] polinom · a^x, polinom · e^{kx}, [G2M F10], [L12 10–11] polinom · ln x,
   [L12 13] t = √x, [L12 16] t = e^x (összetett tényező), [L12 20] gyökös tört, [L12 21, 23] exponenciális tört.
   A helyettesítésre nincs gyakorlati megoldás, csak az előadás (L12) kidolgozott példái: a mondatok onnan valók.
   A toldalékos képleteket („u(x)-nek”, „x-re”) átfogalmaztuk, a forrás elírásait nem vettük át.
   A képletek kézzel írt TeX-ek; a primitív függvényt a motor deriválással, számszerűen ellenőrzi. */
(function () {
  'use strict';
  const { M, MAT, SEG } = window;
  const Q = M.Q;
  const sz = SEG.sz, qt = SEG.qt, qs = SEG.qs, egyh = SEG.egyh;
  const egyedi = (l) => l.filter((t, i) => t != null && (!i || t !== l[i - 1]));
  const absQ = (q) => Q(Math.abs(q.p), q.q);
  const I = (t) => `\\int ${t}\\,dx`;
  const pm = (k) => `${k < 0 ? '-' : '+'} ${Math.abs(k)}`;
  const egy = (m) => (m === 1 ? '' : String(m));

  /* ---------- polinomok ---------- */
  const xk = (k) => (k === 0 ? '' : k === 1 ? 'x' : `x^{${k}}`);
  /** Egy tag előjel nélkül: 4x^{2}, \frac{x^{3}}{3}, \frac{3}{2}x^{2} */
  const monoT = (c, k) => (k === 0 ? qt(c) : c.q !== 1 && c.p === 1 ? `\\frac{${xk(k)}}{${c.q}}` : egyh(c) + xk(k));
  const fuz = (ts, f) => ts.map(([c, k], i) => (i ? (c.p < 0 ? ' - ' : ' + ') : c.p < 0 ? '-' : '') + f(absQ(c), k)).join('');
  const polT = (ts) => fuz(ts, monoT);
  const polS = (ts) => ts.map(([c, k]) => `(${qs(c)})*x^(${k})`).join(' + ');
  const polBe = (ts) => fuz(ts, (c, k) => (k === 0 ? qs(c) : (c.p === c.q ? '' : qs(c) + '*') + (k === 1 ? 'x' : `x^${k}`)));

  /* =====================================================================
     7(a) — parciális integrálás
     ===================================================================== */
  const SZABALY = "\\int u(x) \\cdot v'(x)\\,dx = u(x) \\cdot v(x) - \\int u'(x) \\cdot v(x)\\,dx";
  const POLI_U = 'Válasszuk a polinomot az $u(x)$ szerepére, mert így a szabály alkalmazása után visszamaradó integrálban majd ezen polinom deriváltja fog megjelenni, ami már csak egy konstans. Így a parciális integrálás után már nem szorzatfüggvény áll majd az integrandusban.';
  const V_INT = "Az ismert $v'(x)$ függvényből integrálással kaptuk meg a $v(x)$ függvényt.";
  const szerep = (uT, dvT, duT, vT) => [
    sz('Legyen tehát'), `u(x) = ${uT} \\quad\\text{és}\\quad v'(x) = ${dvT}`,
    sz('Ekkor'), `u'(x) = ${duT} \\quad\\text{és}\\quad v(x) = ${vT}`,
  ];

  function parcKesz(o) {
    const [a, b] = o.tart;
    SEG.derivOk(o.FS, o.fS, [0.21, 0.52, 0.83].map((t) => a + t * (b - a)), 'parcialis/' + o.csalad);
    return {
      szoveg: o.minta ? `$\\displaystyle${I(o.fT)}=$` : `Határozza meg az alábbi határozatlan integrált!$$${I(o.fT)}$$`,
      valaszok: [{
        tipus: 'kif', primitiv: true, nev: '\\int f(x)\\,dx =', helyes: M.parse(o.FS), tex: o.FT + ' + c', tart: o.tart,
        be: o.be, rossz: o.rossz,
      }],
      tipp: "Parciális integrálás: $\\int u \\cdot v' = u \\cdot v - \\int u' \\cdot v$. Ha a másik tényező $\\ln x$, akkor az legyen az $u$, különben a polinom.",
      lepesek: o.lepesek,
      csalad: o.csalad,
      param: { tipus: 'primitiv', fS: o.fS, tart: o.tart },
    };
  }

  /** Polinom · sin x, polinom · cos x [G2M F7] — A7a: (3x + 7)·cos x, C7a: 3x·sin x */
  function parcTrig(o) {
    const { a, b } = o, sin = o.fn === 'sin';
    if (a < 2) throw new Error('parcTrig: a ≥ 2 kell');
    const pT = SEG.lin(a, b), P = b === 0 ? pT : `(${pT})`;
    const fnT = sin ? '\\sin x' : '\\cos x';
    const fT = `${P} \\cdot ${fnT}`;
    const flip = sin && b < 0;                        // −(5x − 2) → (2 − 5x), ahogy a tanár
    const FT = sin ? `${flip ? `(${SEG.linF(-b, -a)})` : '-' + P} \\cdot \\cos x + ${a}\\sin x` : `${P} \\cdot \\sin x + ${a}\\cos x`;
    const beh = sin
      ? [`${I(fT)} = ${P} \\cdot (-\\cos x) - \\int ${a} \\cdot (-\\cos x)\\,dx =`, `= -${P} \\cdot \\cos x + \\int ${a}\\cos x\\,dx`]
      : [`${I(fT)} = ${P} \\cdot \\sin x - \\int ${a} \\cdot \\sin x\\,dx`];
    const marad = sin
      ? [`-${P} \\cdot \\cos x + \\int ${a}\\cos x\\,dx = -${P} \\cdot \\cos x + ${a}\\int \\cos x\\,dx =`,
        `= ${egyedi([`-${P} \\cdot \\cos x + ${a}\\sin x`, FT]).map((t) => t + ' + c').join(' = ')}`]
      : [`${P} \\cdot \\sin x - \\int ${a} \\cdot \\sin x\\,dx = ${P} \\cdot \\sin x - ${a}\\int \\sin x\\,dx =`,
        `= ${P} \\cdot \\sin x - ${a} \\cdot (-\\cos x) + c = ${FT} + c`];
    const lepesek = [
      {
        cim: 'A parciális integrálás szabálya',
        sorok: [sz(`Az integrandus szorzat, s azon belül is egyik tényezője polinom, a másik pedig ${SEG.nv(fnT)}. Ilyen esetben a parciális integrálás alkalmazásával érhetünk célt. Ennek szabálya röviden a következő:`), SZABALY],
      },
      { cim: 'A szereposztás', sorok: [sz(POLI_U), ...szerep(pT, fnT, String(a), sin ? '-\\cos x' : '\\sin x'), sz(V_INT)] },
      {
        cim: 'Behelyettesítés a szabályba', sorok: [sz('Helyettesítsünk be a szabályba.'), ...beh],
        megj: sin ? 'Figyeljünk az előjelekre: a szorzat előjelét előre írtuk, az integrál előtt pedig a két mínuszból plusz lett.' : undefined,
      },
      {
        cim: 'A visszamaradó integrál',
        sorok: [sz('A feladatot még nem oldottuk meg, hisz még van egy integrálunk. Ebből azonban a konstans szorzót kiemelhetjük, s utána már csak egy alapintegrál marad. Így az eredmény a következő lesz:'), ...marad],
        eredmeny: `${I(fT)} = ${FT} + c`,
      },
    ];
    const pS = `(${a}*x + (${b}))`;
    return parcKesz({
      csalad: o.fn, fT, FT, lepesek, tart: [-3, 3], minta: o.minta,
      fS: `${pS}*${o.fn}(x)`,
      FS: sin ? `-${pS}*cos(x) + ${a}*sin(x)` : `${pS}*sin(x) + ${a}*cos(x)`,
      be: (sin ? `-${pS}*cos(x) + ${a}*sin(x)` : `${pS}*sin(x) + ${a}*cos(x)`) + ' + c',
      rossz: [`${pS}*${o.fn}(x)`, sin ? `-${pS}*cos(x)` : `${pS}*sin(x)`],
    });
  }

  /** Polinom · a^x, polinom · e^{kx} [G2M F8–F9] */
  function parcExp(o) {
    const { a, b } = o, e = o.alap === 'e', k = e ? o.k || 1 : 1;
    if (a < 2) throw new Error('parcExp: a ≥ 2 kell');
    const pT = SEG.lin(a, b), P = b === 0 ? pT : `(${pT})`;
    const eT = e ? (k === 1 ? 'e^x' : `e^{${k}x}`) : `${o.alap}^x`;
    const eS = e ? `e^(${k}*x)` : `${o.alap}^x`;
    const osztS = e ? String(k) : `ln(${o.alap})`;
    const sima = e && k === 1;
    const vT = sima ? eT : `\\frac{${eT}}{${e ? k : `\\ln ${o.alap}`}}`;
    const kiT = e ? qt(Q(a, k)) : `\\frac{${a}}{\\ln ${o.alap}}`;          // a kiemelt konstans
    const fT = `${P} \\cdot ${eT}`;
    const nyers = sima ? `${P} \\cdot ${eT} - ${a}${eT}` : `${P} \\cdot ${vT} - ${kiT} \\cdot ${vT}`;
    /* kiemelés [G2M F8, F9] */
    const z = (t) => (t.includes('\\frac') ? `\\left(${t}\\right)` : `(${t})`);
    const allando = Q.sub(b, Q(a, k));
    const kiemelt = e
      ? egyedi([`${vT}${z(SEG.osszeg([[a, 'x'], [b, ''], [Q(-a, k), '']]))}`, allando.p === 0 ? `${a}x \\cdot ${vT}` : `${vT}${z(SEG.osszeg([[a, 'x'], [allando, '']]))}`])
      : [`${vT}\\left(${pT} - ${kiT}\\right)`];
    const FT = kiemelt[kiemelt.length - 1];
    const lepesek = [
      {
        cim: 'A parciális integrálás szabálya',
        sorok: [sz(`Az integrandus egy szorzat, melynek első tényezője egy polinom, második tényezője pedig ${SEG.nv(eT)}. Ilyen esetben a parciális integrálás vezet célhoz. Ennek szabálya röviden a következő:`), SZABALY],
      },
      {
        cim: 'A szereposztás', sorok: [sz(POLI_U), ...szerep(pT, eT, String(a), vT), sz(V_INT)],
        megj: e && k !== 1 ? `${SEG.nv(eT, true)} integrálásakor ne felejtsünk el osztani a belső függvényből $x$ együtthatójával.` : undefined,
      },
      { cim: 'Behelyettesítés a szabályba', sorok: [sz('Helyettesítsünk be a szabályba.'), `${I(fT)} = ${P} \\cdot ${vT} - \\int ${a} \\cdot ${vT}\\,dx`] },
      {
        cim: 'A visszamaradó integrál',
        sorok: [
          sz(`A még meghatározandó integrálból emeljük ki ${sima ? 'a konstanst' : 'a konstansokat'}, így már csak egy alapintegrál marad majd, amit meghatározunk.`),
          `${P} \\cdot ${vT} - \\int ${a} \\cdot ${vT}\\,dx = ${P} \\cdot ${vT} - ${sima ? a : kiT}\\int ${eT}\\,dx =`,
          `= ${nyers} + c`,
        ],
      },
      {
        cim: 'Kiemelés',
        sorok: [sz(`Az eredményt rövidebben írhatjuk, ha kiemelünk${e ? ', és összevonunk' : ''}.`), ...SEG.lanc(`${nyers} + c`, kiemelt.map((t) => t + ' + c'), 1)],
        eredmeny: `${I(fT)} = ${FT} + c`,
      },
    ];
    const pS = `(${a}*x + (${b}))`;
    const FS = `${pS}*${eS}/${osztS} - ${a}*${eS}/(${osztS})^2`;
    return parcKesz({
      csalad: e ? (k === 1 ? 'e' : 'ekx') : 'exp', fT, FT, lepesek, tart: [-2, 2], minta: o.minta,
      fS: `${pS}*${eS}`, FS, be: FS + ' + c', rossz: [`${pS}*${eS}`, `${pS}*${eS}/${osztS}`],
    });
  }

  /** Polinom · ln x [G2M F10], [L12 10–11] — B7a: (6x − 7)·ln x, D7a: (x² − 7)·ln x.  o.ts: [[együttható, kitevő]] */
  function parcLn(o) {
    const ts = o.ts.map(([c, k]) => [Q.of(c), k]);
    if (ts[0][0].p < 0) throw new Error('parcLn: az első együttható legyen pozitív');
    const zj = (t, l) => (l.length > 1 ? `\\left(${t}\\right)` : t);
    const pT = polT(ts), fT = `${ts.length > 1 ? `(${pT})` : pT} \\cdot \\ln x`;
    const V = ts.map(([c, k]) => [Q.div(c, k + 1), k + 1]);      // v(x)
    const E = V.map(([c, k]) => [c, k - 1]);                     // v(x)·1/x
    const W = E.map(([c, k]) => [Q.div(c, k + 1), k + 1]);       // ∫ v(x)/x dx
    const vT = polT(V), VP = zj(vT, V), eT = polT(E), WP = zj(polT(W), W);
    const FT = `${VP} \\cdot \\ln x - ${WP}`;
    const lepesek = [
      {
        cim: 'A parciális integrálás szabálya',
        sorok: [sz(`Szorzatot kell integrálnunk, melynek egyik tényezője ${ts.length > 1 ? 'polinom' : 'hatvány'}, a másik pedig ${SEG.nv('\\ln x')}. Ilyen esetben a parciális integrálás alkalmazásával érhetünk célt. Ennek szabálya röviden a következő:`), SZABALY],
      },
      {
        cim: 'A szereposztás',
        sorok: [
          sz(`Ha a másik tényező $\\sin x$, $\\cos x$ vagy $a^x$ lenne, akkor a polinomot választanánk az $u(x)$ szerepére, hiszen azok alapintegrálok. ${SEG.nv('\\ln x', true)} nem ilyen függvény. Ezért nem célszerű őt a $v'(x)$ szerepére választani, hiszen akkor a $v(x)$ függvényt nem könnyű meghatározni. A szereposztás most a parciális integrálás során a következő:`),
          ...szerep('\\ln x', pT, '\\frac{1}{x}', vT).slice(1),
        ],
      },
      { cim: 'Behelyettesítés a szabályba', sorok: [sz('Helyettesítsünk ezután a szabályba.'), `${I(fT)} = ${VP} \\cdot \\ln x - \\int ${VP} \\cdot \\frac{1}{x}\\,dx`] },
      {
        cim: 'A visszamaradó integrál',
        sorok: [
          sz('A még meghatározandó integrálban egyszerűsítsünk, majd végezzük el az integrálást.'),
          `${VP} \\cdot \\ln x - \\int ${VP} \\cdot \\frac{1}{x}\\,dx = ${VP} \\cdot \\ln x - \\int ${eT}\\,dx =`,
          `= ${FT} + c`,
        ],
        megj: 'Ha az egyik tényező $\\ln x$, akkor a visszamaradó integrálban mindig lehet egyszerűsíteni.',
        eredmeny: `${I(fT)} = ${FT} + c`,
      },
    ];
    return parcKesz({
      csalad: 'ln', fT, FT, lepesek, tart: [0.3, 4], minta: o.minta,
      fS: `(${polS(ts)})*ln(x)`, FS: `(${polS(V)})*ln(x) - (${polS(W)})`,
      be: `(${polBe(V)})*ln(x) - (${polBe(W)}) + c`,
      rossz: [`(${polS(ts)})*ln(x)`, `(${polBe(V)})*ln(x)`],
    });
  }

  function genParcialis(r) {
    const cs = SEG.sulyos(r, [{ w: 35, k: 'trig' }, { w: 20, k: 'exp' }, { w: 45, k: 'ln' }]).k;
    if (cs === 'trig') return parcTrig({ a: r.int(2, 7), b: r.chance(0.2) ? 0 : r.nz(-9, 9), fn: r.pick(['sin', 'cos']) });
    if (cs === 'exp') {
      const alap = r.pick([2, 3, 'e', 'e', 'e']);
      return parcExp({ a: r.int(2, 6), b: r.chance(0.15) ? 0 : r.nz(-7, 7), alap, k: alap === 'e' ? r.pick([1, 1, 2, 3, 4, 5]) : 1 });
    }
    const v = SEG.sulyos(r, [{ w: 50, k: 'lin' }, { w: 25, k: 'n' }, { w: 10, k: 'nx' }, { w: 15, k: 'mono' }]).k;
    if (v === 'lin') return parcLn({ ts: [[r.int(1, 9), 1], [r.nz(-9, 9), 0]] });
    if (v === 'n') return parcLn({ ts: [[r.pick([1, 1, 3, 6]), 2], [r.nz(-9, 9), 0]] });
    if (v === 'nx') return parcLn({ ts: [[r.pick([3, 6]), 2], [r.nz(-8, 8), 1]] });
    return parcLn({ ts: [[r.pick([1, 1, 2, 3, 4]), r.int(1, 4)]] });
  }

  /* =====================================================================
     7(b) — integrálás helyettesítéssel
     ===================================================================== */
  const It = (t) => `\\int ${t}\\,dt`;
  const BELSO = (tT) => `Ilyenkor a belső függvényt célszerű egy új változóval helyettesíteni. A belső függvényt helyettesítjük az új változóval, azaz $t = ${tT}$. Rendezzük is ezt az egyenletet az $x$ változóra.`;

  /** h: { csalad, fT, fS, nyito: [mondat], tT, xT, dT, helySz, helyL, intSz, intL, FtT, FxT, FS, be, tart, minta? } */
  function helyFeladat(h) {
    const [a, b] = h.tart;
    SEG.derivOk(h.FS, h.fS, [0.21, 0.52, 0.83].map((t) => a + t * (b - a)), 'helyett/' + h.csalad);
    const lepesek = [
      { cim: 'Az új változó', sorok: [...h.nyito.map(sz), `t = ${h.tT} \\Rightarrow x = ${h.xT}`] },
      {
        cim: 'Áttérés az új változóra',
        sorok: [sz('Deriváljuk mindkét oldalt $t$ szerint, majd formális szorzással fejezzük ki a $dx$ tényezőt.'), `\\frac{dx}{dt} = ${h.dT} \\Rightarrow dx = ${h.dT}\\,dt`],
        megj: 'A helyettesítés után nem keveredhet a két változó: az átalakított integrálban már csak az új változó szerepelhet. Ezért nem lehet $dx$ helyett egyszerűen csak $dt$ az integrál végén!',
      },
      { cim: 'A helyettesítés végrehajtása', sorok: [sz(h.helySz), ...h.helyL] },
      { cim: 'Integrálás', sorok: [sz(h.intSz), ...h.intL], chip: h.FtT },
      {
        cim: 'Visszahelyettesítés',
        sorok: [sz(`Utolsóként helyettesítsünk vissza az eredeti változóra, azaz $t = ${h.tT}$.`), `${h.FtT} + c = ${h.FxT} + c`],
        eredmeny: `${I(h.fT)} = ${h.FxT} + c`,
      },
    ];
    return {
      szoveg: h.minta ? `$\\displaystyle${I(h.fT)}=$` : `Határozza meg az alábbi határozatlan integrált!$$${I(h.fT)}$$`,
      valaszok: [{
        tipus: 'kif', primitiv: true, nev: '\\int f(x)\\,dx =', helyes: M.parse(h.FS), tex: h.FxT + ' + c', tart: h.tart,
        be: h.be, rossz: [h.fS, `2*(${h.FS}) + c`],
      }],
      tipp: 'Vezessen be új változót: $t$ legyen a gyökös kifejezés, illetve az exponenciális függvény. Fejezze ki az $x$ változót, deriválással a $dx$ tényezőt, és csak ezután integráljon.',
      lepesek,
      csalad: h.csalad,
      param: { tipus: 'primitiv', fS: h.fS, tart: h.tart },
    };
  }

  /** Gyökös tört [L12 20] — A7b: 1/(x − (∛x)²), D7b: 1/(x + 3√x).  m/(x + k·(ⁿ√x)^{n−1}) */
  function helyGyok(o) {
    const { n, k, m = 1 } = o, ak = Math.abs(k), C = m * n, e = k < 0 ? '-' : '+';
    const gyT = n === 2 ? '\\sqrt{x}' : `\\sqrt[${n}]{x}`, gyP = n === 2 ? gyT : `(${gyT})^${n - 1}`;
    const gyS = n === 2 ? 'sqrt(x)' : `x^(1/${n})`;
    const fT = `\\frac{${m}}{x ${e} ${egy(ak)}${gyP}}`;
    const tn1 = n === 2 ? 't' : `t^{${n - 1}}`, dT = `${n}${tn1}`, tk = `t ${pm(k)}`;
    const x0 = k < 0 ? Math.pow(ak, n) : 0;
    return helyFeladat({
      csalad: 'gyok', fT, minta: o.minta,
      fS: `(${m})/(x + (${k})*x^(${n - 1}/${n}))`,
      nyito: [`Olyan törtet kell integrálnunk, amiben szerepel ${SEG.nv(gyT)}. Ezt jó lenne eltüntetni, ezért helyettesítsük őt egy új változóval. Arra számítunk, hogy a helyettesítés után egyszerűbb törtfüggvényt kapunk majd.`],
      tT: gyT, xT: `t^{${n}}`, dT,
      helySz: 'Hajtsuk végre a helyettesítést az integrandusban, és egyszerűsítsük a kapott függvényt. A nevezőben kiemelhetünk, a konstans szorzót pedig az integrál elé vihetjük.',
      helyL: [
        `${I(fT)} = \\int \\frac{${m}}{t^{${n}} ${e} ${egy(ak)}${tn1}} \\cdot ${dT}\\,dt = ${C}\\int \\frac{1}{${tn1}(${tk})} \\cdot ${tn1}\\,dt =`,
        `= ${C}${It(`\\frac{1}{${tk}}`)}`,
      ],
      intSz: 'A várakozásnak megfelelően egy egyszerűbb törtfüggvényt kaptunk, melyet már tudunk integrálni.',
      intL: [`${C}${It(`\\frac{1}{${tk}}`)} = ${C}\\ln|${tk}| + c`],
      FtT: `${C}\\ln|${tk}|`, FxT: `${C}\\ln|${gyT} ${pm(k)}|`,
      FS: `(${C})*ln(abs(${gyS} + (${k})))`, be: `${C}*ln|${gyS} ${pm(k)}| + c`,
      tart: [x0 + 0.3, x0 + 4],
    });
  }

  /** Exponenciális tört [L12 21, 23] — B7b: e^x/(e^x + 2)².  m·e^x/(e^x + k)^p */
  function helyExp(o) {
    const { k, p, m = 1 } = o;
    const nev = (v) => (p === 1 ? `${v} ${pm(k)}` : `(${v} ${pm(k)})^{${p}}`);
    const fT = `\\frac{${egy(m)}e^x}{${nev('e^x')}}`;
    const tk = `t ${pm(k)}`, ek = `e^x ${pm(k)}`;
    const c0 = Q(m, p - 1 || 1), hv = (v) => (p === 2 ? v : `(${v})^{${p - 1}}`);
    const Ft = (v) => (p === 1 ? `${egy(m)}\\ln|${v}|` : `-\\frac{${c0.p}}{${egy(c0.q)}${hv(v)}}`);
    const lanc = [`${It(`\\frac{${egy(m)}t}{${nev('t')}} \\cdot \\frac{1}{t}`)}`, It(`\\frac{${m}}{${nev('t')}}`), m === 1 ? null : `${m}${It(`\\frac{1}{${nev('t')}}`)}`].filter(Boolean);
    const utolso = lanc[lanc.length - 1];
    const x0 = k < 0 ? Math.log(-k) : null;
    return helyFeladat({
      csalad: p === 1 ? 'exp-ln' : 'exp-hatv', fT, minta: o.minta,
      fS: `(${m})*e^x/(e^x + (${k}))^(${p})`,
      nyito: ['Mivel olyan törtet kell integrálnunk, aminek számlálójában és nevezőjében is szerepel az exponenciális függvény, célszerű próbálkozni az exponenciális helyettesítésével.'],
      tT: 'e^x', xT: '\\ln t', dT: '\\frac{1}{t}',
      helySz: `Írjuk be ezeket az integrandusba, ${m === 1 ? 'és egyszerűsítsünk' : 'egyszerűsítsünk, és emeljük ki a konstans szorzót az integrálból'}.`,
      helyL: SEG.lanc(I(fT), lanc, 2),
      intSz: p === 1 ? 'A helyettesítés után egyszerűbb törtfüggvényt kaptunk, melyet tudunk integrálni.'
        : 'A helyettesítés után egyszerűbb törtfüggvényt kaptunk, melyet úgy integrálhatunk, ha tört helyett negatív kitevős hatványt írunk.',
      intL: p === 1 ? [`${utolso} = ${Ft(tk)} + c`]
        : [`${utolso} = ${egy(m)}${It(`(${tk})^{-${p}}`)} = ${egy(m)}\\frac{(${tk})^{-${p - 1}}}{-${p - 1}} + c = ${Ft(tk)} + c`],
      FtT: Ft(tk), FxT: Ft(ek),
      FS: p === 1 ? `(${m})*ln(abs(e^x + (${k})))` : `(${qs(Q(m, 1 - p))})*(e^x + (${k}))^(${1 - p})`,
      be: p === 1 ? `${m}*ln|e^x ${pm(k)}| + c` : `-${c0.p}/(${c0.q}*(e^x ${pm(k)})^${p - 1}) + c`,
      tart: x0 === null ? [-2, 2] : [x0 + 0.3, x0 + 2.5],
    });
  }

  /** Összetett tényező, t = e^x [L12 16] — C7b: e^x·sin e^x.  m·e^x·sin e^x, m·e^x·cos e^x, m·e^x·(e^x + k)^n */
  function helyBelso(o) {
    const { kul, m = 1, k, n } = o, M_ = egy(m);
    let fT, fS, kT, kS, intSz, intL, Ft;
    if (kul === 'hatv') {
      const c = Q(m, n + 1), g = (v) => `(${v} ${pm(k)})`;
      fT = `${M_}e^x \\cdot ${g('e^x')}^{${n}}`; fS = `(${m})*e^x*(e^x + (${k}))^(${n})`;
      kT = `${g('t')}^{${n}}`;
      Ft = (v) => `${egyh(c)}${g(v)}^{${n + 1}}`;
      intSz = 'Egyszerűsítés után egy olyan hatványt kell integrálnunk, amelynek belső függvénye elsőfokú.';
      intL = [`${M_}${It(kT)} = ${egyedi([`${M_}\\frac{${g('t')}^{${n + 1}}}{${n + 1}}`, Ft('t')]).map((t) => t + ' + c').join(' = ')}`];
      kS = `(${qs(c)})*(e^x + (${k}))^(${n + 1})`;
    } else {
      const sin = kul === 'sin', F = sin ? '\\cos' : '\\sin';
      fT = `${M_}e^x \\cdot \\${kul} e^x`; fS = `(${m})*e^x*${kul}(e^x)`;
      kT = `\\${kul} t`;
      Ft = (v) => `${sin ? '-' : ''}${M_}${F} ${v}`;
      intSz = 'Egyszerűsítés után már csak egy alapintegrál maradt.';
      intL = [`${M_}${It(kT)} = ${Ft('t')} + c`];
      kS = `(${sin ? -m : m})*${sin ? 'cos' : 'sin'}(e^x)`;
    }
    return helyFeladat({
      csalad: 'belso-' + kul, fT, fS, minta: o.minta,
      nyito: [`Az integrandus egyik tényezője összetett függvény. ${BELSO('e^x')}`],
      tT: 'e^x', xT: '\\ln t', dT: '\\frac{1}{t}',
      helySz: `Helyettesítsük be ezeket az integrandusba, majd egyszerűsítsünk${m === 1 ? '' : ', és emeljük ki a konstans szorzót'}.`,
      helyL: [`${I(fT)} = ${It(`${M_}t \\cdot ${kT} \\cdot \\frac{1}{t}`)} = ${M_}${It(kT)}`],
      intSz, intL, FtT: Ft('t'), FxT: Ft('e^x'), FS: kS, be: kS + ' + c', tart: [-1.5, 1.5],
    });
  }

  /** Összetett számláló, t = √x [L12 13].  m·sin√x/√x, m·cos√x/√x, m·e^{√x}/√x */
  function helyNegyzetgyok(o) {
    const { kul, m = 1 } = o, M_ = egy(m), C = 2 * m, gy = '\\sqrt{x}';
    const kif = (v) => (kul === 'e' ? `e^{${v}}` : `\\${kul} ${v}`);
    const sin = kul === 'sin';
    const Ft = (v) => (kul === 'e' ? `${C}e^{${v}}` : `${sin ? '-' : ''}${C}${sin ? '\\cos' : '\\sin'} ${v}`);
    const fT = `\\frac{${M_}${kif(gy)}}{${gy}}`;
    const FS = kul === 'e' ? `${C}*e^(sqrt(x))` : `(${sin ? -C : C})*${sin ? 'cos' : 'sin'}(sqrt(x))`;
    return helyFeladat({
      csalad: 'gyok-' + kul, fT, minta: o.minta,
      fS: kul === 'e' ? `(${m})*e^(sqrt(x))/sqrt(x)` : `(${m})*${kul}(sqrt(x))/sqrt(x)`,
      nyito: [`Az integrandus számlálója összetett függvény. ${BELSO(gy)}`],
      tT: gy, xT: 't^{2}', dT: '2t',
      helySz: 'Helyettesítsük be ezeket az integrandusba. Utána egyszerűsítsünk, és emeljük ki a konstans szorzót.',
      helyL: [`${I(fT)} = ${It(`\\frac{${M_}${kif('t')}}{t} \\cdot 2t`)} = ${C}${It(kif('t'))}`],
      intSz: 'Már csak egy alapintegrál maradt, végezzük el az integrálást.',
      intL: [`${C}${It(kif('t'))} = ${Ft('t')} + c`],
      FtT: Ft('t'), FxT: Ft(gy), FS, be: FS + ' + c', tart: [0.3, 4],
    });
  }

  function genHelyett(r) {
    const cs = SEG.sulyos(r, [{ w: 35, k: 'gyok' }, { w: 30, k: 'exp' }, { w: 20, k: 'belso' }, { w: 15, k: 'ngy' }]).k;
    if (cs === 'gyok') return helyGyok({ n: r.pick([2, 2, 3, 3, 4]), k: r.nz(-5, 5), m: r.pick([1, 1, 1, 2, 3, 4]) });
    if (cs === 'exp') return helyExp({ m: r.pick([1, 1, 2, 3, 4, 5]), k: r.nz(-5, 5), p: r.pick([1, 2, 2, 3]) });
    if (cs === 'belso') {
      const kul = r.pick(['sin', 'cos', 'hatv']);
      return helyBelso({ kul, m: r.pick([1, 1, 2, 3]), k: r.nz(-4, 4), n: r.int(2, 4) });
    }
    return helyNegyzetgyok({ kul: r.pick(['sin', 'cos', 'e']), m: r.pick([1, 1, 2, 3, 5]) });
  }

  /* ---------- Típusok ---------- */
  MAT.tipus({
    id: 'parcialis', vf: 7, resz: 'a', nev: 'Parciális integrálás', rovid: 'Szorzat: polinom és sin, cos, aˣ, ln', het: 12, pont: 6,
    leiras: 'Szereposztás (u és v′), behelyettesítés a szabályba, majd a visszamaradó integrál.', gen: genParcialis,
  });
  MAT.tipus({
    id: 'helyett', vf: 7, resz: 'b', nev: 'Integrálás helyettesítéssel', rovid: 'Új változó: t = √x, t = eˣ', het: 12, pont: 6,
    leiras: 'Új változó bevezetése, a dx kifejezése, integrálás, majd visszahelyettesítés.', gen: genHelyett,
  });

  /* ---------- A mintavizsgák 7. feladata ---------- */
  MAT.minta = MAT.minta || {};
  const ket = (a, b) => [{ ...a, resz: 'a' }, { ...b, resz: 'b' }];
  MAT.minta.A7 = () => ket(parcTrig({ a: 3, b: 7, fn: 'cos', minta: true }), helyGyok({ n: 3, k: -1, minta: true }));
  MAT.minta.B7 = () => ket(parcLn({ ts: [[6, 1], [-7, 0]], minta: true }), helyExp({ k: 2, p: 2, minta: true }));
  MAT.minta.C7 = () => ket(parcTrig({ a: 3, b: 0, fn: 'sin', minta: true }), helyBelso({ kul: 'sin', minta: true }));
  MAT.minta.D7 = () => ket(parcLn({ ts: [[1, 2], [-7, 0]], minta: true }), helyGyok({ n: 2, k: 3, minta: true }));
})();
